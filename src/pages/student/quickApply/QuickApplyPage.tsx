import { Container, Stack, Typography } from '@mui/material'
import { Navigate, useParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { selectJobById } from '../../../store/jobs/selectors'
import { selectUser } from '../../../store/user/selectors'
import QuickApplyActions from './QuickApplyActions'
import QuickApplyJobSummary from './QuickApplyJobSummary'
import RequiredDocumentsSection from './RequiredDocumentsSection'
import { upsertApplication } from '../../../store/applications/reducer'
import { advanceTutorial } from '../../../store/user/reducer'
import { selectApplicationByJobId } from '../../../store/applications/selectors'
import { useState } from 'react'
import ApplicationSubmittedDialog from '../jobs/ApplicationSubmittedDialog'

function QuickApplyPage() {
  const [isSubmittedDialogOpen, setSubmittedDialogOpen] = useState(false)
  const dispatch = useAppDispatch()
  const { jobId } = useParams()
  const job = useAppSelector((state) =>
    jobId ? selectJobById(state, jobId) : undefined,
  )
  const { documents } = useAppSelector(selectUser)
  const application = useAppSelector((state) =>
    jobId ? selectApplicationByJobId(state, jobId) : undefined,
  )

  if (!job || !job.quickApply) {
    return <Navigate to="/student/current-postings" replace />
  }

  const canApply = job.requiredDocuments.every((title) =>
    documents.some(
      (document) =>
        document.file_title === title && document.file_name.trim() !== '',
    ),
  )
  const uploadedCount = job.requiredDocuments.filter((title) =>
    documents.some(
      (document) =>
        document.file_title === title && document.file_name.trim() !== '',
    ),
  ).length
  const missingCount = job.requiredDocuments.length - uploadedCount
  const handleApply = () => {
    const today = new Date().toISOString().slice(0, 10)
    dispatch(upsertApplication({
      jobId: job.id,
      dateApplied: today,
      lastUpdated: today,
      updatedBy: 'Quick Apply',
      status: 'Submitted',
      notificationsEnabled: true,
    }))
    dispatch(advanceTutorial({ from: 5, to: 6 }))
    setSubmittedDialogOpen(true)
  }

  return (
    <Container
      maxWidth={false}
      sx={{
        px: { xs: 2, sm: 3, md: 5 },
        pt: { xs: 2, sm: 3 },
        pb: { xs: 4, sm: 5 },
      }}
    >
      <Typography
        component="h1"
        variant="h5"
        sx={{ mb: 0.5, color: '#202a35', fontWeight: 700 }}
      >
        Quick Apply
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Review your required documents before submitting your application.
      </Typography>
      <Stack spacing={2}>
        <QuickApplyJobSummary job={job} />
        <RequiredDocumentsSection job={job} />
        <QuickApplyActions
          postingPath={`/student/current-postings/${job.id}`}
          canApply={canApply}
          missingCount={missingCount}
          onApply={handleApply}
          hasApplied={Boolean(application)}
        />
      </Stack>
      <ApplicationSubmittedDialog
        job={job}
        open={isSubmittedDialogOpen}
        onClose={() => setSubmittedDialogOpen(false)}
      />
    </Container>
  )
}

export default QuickApplyPage

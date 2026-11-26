import { useEffect, useState } from 'react'
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined'
import {
  Box,
  Button,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  Typography,
} from '@mui/material'
import { Link, Navigate, useParams } from 'react-router-dom'
import StudentTutorialDialog from '../../../components/StudentTutorialDialog'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { advanceTutorial } from '../../../store/user/reducer'
import { selectUser } from '../../../store/user/selectors'
import { toggleSaved } from '../../../store/jobs/reducer'
import { selectJobById } from '../../../store/jobs/selectors'
import JobDescriptionSection from './JobDescriptionSection'
import JobDetailHeader from './JobDetailHeader'
import ExternalApplicationDialog from './ExternalApplicationDialog'
import PostingDetailsSection from './PostingDetailsSection'
import ApplicationSubmittedDialog from './ApplicationSubmittedDialog'
import { selectApplicationByJobId } from '../../../store/applications/selectors'

function JobDetailPage() {
  const [isExternalApplicationDialogOpen, setExternalApplicationDialogOpen] =
    useState(false)
  const [isSubmittedDialogOpen, setSubmittedDialogOpen] = useState(false)
  const [isReportIssueDialogOpen, setReportIssueDialogOpen] = useState(false)
  const { jobId } = useParams()
  const job = useAppSelector((state) =>
    jobId ? selectJobById(state, jobId) : undefined,
  )
  const dispatch = useAppDispatch()
  const { tutorial_enabled: isTutorialEnabled, tutorial_step: tutorialStep } =
    useAppSelector(selectUser)
  const application = useAppSelector((state) =>
    jobId ? selectApplicationByJobId(state, jobId) : undefined,
  )

  useEffect(() => {
    if (job && isTutorialEnabled && tutorialStep === 4) {
      dispatch(advanceTutorial({ from: 4, to: 5 }))
    }
  }, [dispatch, isTutorialEnabled, job, tutorialStep])

  if (!job) {
    return <Navigate to="/student/current-postings" replace />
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
      <Button
        component={Link}
        to="/student/current-postings"
        startIcon={<ArrowBackOutlinedIcon />}
        variant="outlined"
        sx={{ mb: 2 }}
      >
        Back to postings
      </Button>
      <JobDetailHeader
        job={job}
        onToggleSaved={() => dispatch(toggleSaved(job.id))}
        onExternalApply={() => setExternalApplicationDialogOpen(true)}
        hasApplied={Boolean(application)}
        highlightApply={isTutorialEnabled && tutorialStep === 5}
      />
      {isTutorialEnabled && tutorialStep === 5 && (
        <StudentTutorialDialog step={5} />
      )}
      <ExternalApplicationDialog
        job={job}
        open={isExternalApplicationDialogOpen}
        onClose={() => setExternalApplicationDialogOpen(false)}
        onApplied={() => {
          dispatch(advanceTutorial({ from: 5, to: 6 }))
          setSubmittedDialogOpen(true)
        }}
      />
      <ApplicationSubmittedDialog
        job={job}
        open={isSubmittedDialogOpen}
        onClose={() => setSubmittedDialogOpen(false)}
      />
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            md: 'minmax(0, 3fr) minmax(17rem, 1.15fr)',
          },
          gap: 2,
          alignItems: 'stretch',
        }}
      >
        <JobDescriptionSection job={job} />
        <PostingDetailsSection job={job} />
      </Box>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{
          alignItems: { xs: 'stretch', sm: 'center' },
          justifyContent: 'space-between',
          mt: 2,
          pt: 2,
          borderTop: '1px solid #e1e5eb',
        }}
      >
        <Typography variant="body2" color="text.secondary">
          Something inaccurate about this posting?
        </Typography>
        <Button
          variant="outlined"
          onClick={() => setReportIssueDialogOpen(true)}
        >
          Report issue with posting
        </Button>
      </Stack>
      <Dialog
        open={isReportIssueDialogOpen}
        onClose={() => setReportIssueDialogOpen(false)}
        aria-labelledby="report-issue-dialog-title"
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle
          id="report-issue-dialog-title"
          sx={{ color: '#202a35', fontWeight: 700 }}
        >
          Report an issue with this posting
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Reporting issues for individual postings was not implemented due to
            our project scope reduction after a team member left the group.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button
            onClick={() => setReportIssueDialogOpen(false)}
            variant="contained"
            sx={{ bgcolor: '#304d72' }}
          >
            Got it
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  )
}

export default JobDetailPage

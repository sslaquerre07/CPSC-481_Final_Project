import { useMemo, useState } from 'react'
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined'
import {
  Box,
  Button,
  Chip,
  Container,
  Link as MuiLink,
  Stack,
  Typography,
} from '@mui/material'
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import ConfirmDialog from '../../../components/ConfirmDialog'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { removeJob } from '../../../store/jobs/reducer'
import { selectJobById } from '../../../store/jobs/selectors'
import { saveDraft } from '../../../store/staff/reducer'
import { selectReports } from '../../../store/staff/selectors'
import JobDescriptionSection from '../../student/jobs/JobDescriptionSection'
import PostingDetailsSection from '../../student/jobs/PostingDetailsSection'
import { formatDate } from '../../student/postings/utils'
import type { StaffNoticeState } from '../StaffTablePage'
import ViewTabs from '../components/ViewTabs'
import { draftFromJob } from '../drafts/draftUtils'
import PostingInsightsTab from './PostingInsightsTab'

export interface FromReportState {
  fromReportId?: string
  reportSubject?: string
}

function HeaderStat({ label, value }: { label: string; value: string }) {
  return (
    <Box>
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="body1" sx={{ fontWeight: 600, color: '#202a35' }}>
        {value}
      </Typography>
    </Box>
  )
}

function PublishedPostingPage() {
  const { jobId = '' } = useParams()
  const job = useAppSelector((state) => selectJobById(state, jobId))
  const allReports = useAppSelector(selectReports)
  const reports = useMemo(
    () => allReports.filter((report) => report.jobId === jobId),
    [allReports, jobId],
  )
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const fromReport = location.state as FromReportState | null
  const [tab, setTab] = useState<'overview' | 'insights'>('overview')
  const [isSetToDraftOpen, setSetToDraftOpen] = useState(false)
  const [isLeaving, setLeaving] = useState(false)

  if (!job) {
    return isLeaving ? null : <Navigate to="/staff/published" replace />
  }

  const handleSetToDraft = () => {
    const draft = draftFromJob(job)
    setLeaving(true)
    navigate(`/staff/drafts/${draft.id}`, {
      state: {
        notice: `"${job.title}" was set to draft. Students can no longer see it.`,
      } satisfies StaffNoticeState,
    })
    dispatch(saveDraft(draft))
    dispatch(removeJob(job.id))
  }

  const back = fromReport?.fromReportId
    ? {
        to: `/staff/reports/${fromReport.fromReportId}`,
        label: `Back to report: ${fromReport.reportSubject ?? 'Student report'}`,
      }
    : { to: '/staff/published', label: 'Back to Published Postings' }

  return (
    <Container
      maxWidth={false}
      sx={{ px: { xs: 2, sm: 3, md: 5 }, pt: { xs: 2, sm: 3 }, pb: { xs: 4, sm: 5 } }}
    >
      <MuiLink
        component={Link}
        to={back.to}
        underline="hover"
        sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, mb: 2, fontWeight: 600, color: '#304d72' }}
      >
        <ArrowBackOutlinedIcon fontSize="small" />
        {back.label}
      </MuiLink>

      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={3}
        sx={{ mb: 2, justifyContent: 'space-between', alignItems: { md: 'flex-start' } }}
      >
        <Box>
          <Typography variant="overline" sx={{ color: '#596579', fontWeight: 600, lineHeight: 1.5 }}>
            Published posting
          </Typography>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
            <Typography component="h1" variant="h4" sx={{ color: '#202a35', fontWeight: 700 }}>
              {job.title}
            </Typography>
            <Chip label="Published" size="small" sx={{ borderRadius: 1, bgcolor: '#edf2f8', color: '#304d72', fontWeight: 600 }} />
          </Stack>
          <Typography variant="body1" color="text.secondary">
            {job.company} &nbsp;|&nbsp; {job.location}
          </Typography>
        </Box>
        <Stack direction="row" spacing={5} sx={{ alignItems: 'flex-start' }}>
          <HeaderStat label="Date published" value={formatDate(job.postingDate)} />
          <HeaderStat label="Application deadline" value={formatDate(job.applicationDeadline)} />
          <Button
            variant="contained"
            onClick={() => setSetToDraftOpen(true)}
            sx={{ bgcolor: '#304d72', whiteSpace: 'nowrap', textTransform: 'none', fontWeight: 600 }}
          >
            Set to draft
          </Button>
        </Stack>
      </Stack>

      <Box sx={{ mb: 2 }}>
        <ViewTabs
          label="Published posting sections"
          value={tab}
          onChange={setTab}
          options={[
            { value: 'overview', label: 'Overview' },
            { value: 'insights', label: 'Insights & reports' },
          ]}
        />
      </Box>

      {tab === 'overview' ? (
        <>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 3fr) minmax(17rem, 1.15fr)' },
              gap: 2,
              alignItems: 'stretch',
            }}
          >
            <JobDescriptionSection job={job} />
            <PostingDetailsSection job={job} />
          </Box>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
            Published content is read-only. Set this posting to draft to make changes.
          </Typography>
        </>
      ) : (
        <PostingInsightsTab job={job} reports={reports} />
      )}

      <ConfirmDialog
        open={isSetToDraftOpen}
        title="Set this posting to draft?"
        confirmLabel="Set to draft"
        onConfirm={handleSetToDraft}
        onCancel={() => setSetToDraftOpen(false)}
      >
        Students will no longer see &ldquo;{job.title}&rdquo; in Current Postings. It moves to
        Drafts, where you can edit it and publish it again.
      </ConfirmDialog>
    </Container>
  )
}

export default PublishedPostingPage

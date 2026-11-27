import { useMemo, useState } from 'react'
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined'
import { Box, Button, Container, Stack, Typography } from '@mui/material'
import {
  Link,
  Navigate,
  useLocation,
  useNavigate,
  useParams,
} from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { addJob, removeJob, updateJob } from '../../../store/jobs/reducer'
import { selectJobById, selectJobs } from '../../../store/jobs/selectors'
import { removePendingPosting } from '../../../store/staff/reducer'
import {
  selectPendingPostingById,
  selectPendingPostings,
} from '../../../store/staff/selectors'
import type { PostingDraft } from '../../../store/staff/types'
import type { StaffNoticeState } from '../StaffTablePage'
import type { FromReportState } from '../reports/StudentReportPage'
import PostingDetailsForm from './PostingDetailsForm'
import PostingOverview from './PostingOverview'
import {
  draftFromJob,
  draftFromPendingPosting,
  getMissingItems,
  jobFieldsFromDraft,
  todayIsoDate,
} from './postingDraft'

type PostingSource = 'pending' | 'published'

interface PostingReviewPageProps {
  source: PostingSource
}

interface PostingReviewProps {
  source: PostingSource
  postingId: string
  initialDraft: PostingDraft
}

function PostingReview({ source, postingId, initialDraft }: PostingReviewProps) {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const fromReportId = (location.state as FromReportState | null)?.fromReportId
  const jobs = useAppSelector(selectJobs)
  const pendingPostings = useAppSelector(selectPendingPostings)
  const [draft, setDraft] = useState(initialDraft)
  const [view, setView] = useState<'overview' | 'details'>('overview')
  const missingItems = getMissingItems(draft)
  const title = draft.title.trim() || 'Untitled posting'

  const programOptions = useMemo(
    () =>
      [
        ...new Set([
          ...jobs.flatMap((job) => job.programs),
          ...pendingPostings.flatMap((posting) => posting.eligiblePrograms),
        ]),
      ].sort(),
    [jobs, pendingPostings],
  )

  const back = fromReportId
    ? { label: 'Back to Report', to: `/staff/reports/${fromReportId}` }
    : source === 'pending'
      ? { label: 'Back to Pending', to: '/staff/pending' }
      : { label: 'Back to Published', to: '/staff/published' }

  const goWithNotice = (to: string, notice: string) =>
    navigate(to, { state: { notice } satisfies StaffNoticeState })

  const publish = () => {
    const fields = jobFieldsFromDraft(draft)

    if (source === 'pending') {
      dispatch(addJob({ ...fields, saved: false, postingDate: todayIsoDate() }))
      dispatch(removePendingPosting(postingId))
      goWithNotice(
        '/staff/published',
        `"${fields.title}" was published and is now visible to students.`,
      )
      return
    }

    dispatch(updateJob({ id: postingId, changes: fields }))
    goWithNotice(
      '/staff/published',
      `Your changes to "${fields.title}" were published.`,
    )
  }

  const discard = () => {
    if (source === 'pending') {
      dispatch(removePendingPosting(postingId))
      goWithNotice('/staff/pending', `"${title}" was discarded.`)
      return
    }

    dispatch(removeJob(postingId))
    goWithNotice(
      '/staff/published',
      `"${title}" was removed from published postings.`,
    )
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
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{
          justifyContent: 'space-between',
          alignItems: { xs: 'stretch', sm: 'flex-start' },
          mb: 2,
        }}
      >
        <Box>
          <Typography
            component="h1"
            variant="h4"
            sx={{ color: '#202a35', fontWeight: 700 }}
          >
            {view === 'overview' ? title : 'Posting Details'}
          </Typography>
          {view === 'overview' && (
            <Typography variant="body2" color="text.secondary">
              {draft.company} &nbsp;|&nbsp; {draft.location}
            </Typography>
          )}
        </Box>
        <Stack direction="row" spacing={1}>
          {view === 'overview' ? (
            <>
              <Button
                component={Link}
                to={back.to}
                startIcon={<ArrowBackOutlinedIcon />}
                variant="outlined"
                sx={{ whiteSpace: 'nowrap' }}
              >
                {back.label}
              </Button>
              <Button
                variant="contained"
                onClick={() => setView('details')}
                sx={{ bgcolor: '#304d72', whiteSpace: 'nowrap' }}
              >
                Posting Details
              </Button>
            </>
          ) : (
            <Button
              startIcon={<ArrowBackOutlinedIcon />}
              variant="outlined"
              onClick={() => setView('overview')}
              sx={{ whiteSpace: 'nowrap' }}
            >
              Back to Overview
            </Button>
          )}
        </Stack>
      </Stack>

      {view === 'overview' ? (
        <PostingOverview
          draft={draft}
          programOptions={programOptions}
          missingItems={missingItems}
          onChange={setDraft}
          onPublish={publish}
          onDiscard={discard}
        />
      ) : (
        <PostingDetailsForm draft={draft} onChange={setDraft} />
      )}
    </Container>
  )
}

function PostingReviewPage({ source }: PostingReviewPageProps) {
  const { postingId = '' } = useParams()
  const pendingPosting = useAppSelector((state) =>
    source === 'pending' ? selectPendingPostingById(state, postingId) : undefined,
  )
  const job = useAppSelector((state) =>
    source === 'published' ? selectJobById(state, postingId) : undefined,
  )
  const [initialDraft] = useState(() =>
    pendingPosting
      ? draftFromPendingPosting(pendingPosting)
      : job
        ? draftFromJob(job)
        : undefined,
  )

  if (!initialDraft) {
    return <Navigate to={`/staff/${source}`} replace />
  }

  return (
    <PostingReview
      source={source}
      postingId={postingId}
      initialDraft={initialDraft}
    />
  )
}

export default PostingReviewPage

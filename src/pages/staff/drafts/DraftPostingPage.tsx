import { useMemo, useState } from 'react'
import { nanoid } from '@reduxjs/toolkit'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Stack,
  Typography,
} from '@mui/material'
import { Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import ConfirmDialog from '../../../components/ConfirmDialog'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { insertJob } from '../../../store/jobs/reducer'
import { selectJobs } from '../../../store/jobs/selectors'
import { removeDraft, saveDraft } from '../../../store/staff/reducer'
import { selectDraftById, selectDrafts } from '../../../store/staff/selectors'
import type { DraftPosting } from '../../../store/staff/types'
import type { StaffNoticeState } from '../StaffTablePage'
import ViewTabs from '../components/ViewTabs'
import DraftDetailsTab from './DraftDetailsTab'
import DraftOverviewTab from './DraftOverviewTab'
import PublishPostingDialog from './PublishPostingDialog'
import {
  createEmptyDraft,
  getMissingFields,
  jobFromDraft,
  todayIsoDate,
} from './draftUtils'

type DraftTab = 'overview' | 'details'

interface DraftEditorProps {
  initialDraft: DraftPosting
  isSaved: boolean
}

function DraftEditor({ initialDraft, isSaved: initiallySaved }: DraftEditorProps) {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const jobs = useAppSelector(selectJobs)
  const drafts = useAppSelector(selectDrafts)
  const [draft, setDraft] = useState(initialDraft)
  const [savedDraft, setSavedDraft] = useState(initiallySaved ? initialDraft : null)
  const [tab, setTab] = useState<DraftTab>('overview')
  const [showErrors, setShowErrors] = useState(false)
  const [message, setMessage] = useState<string | undefined>(
    (location.state as StaffNoticeState | null)?.notice,
  )
  const [isDiscardOpen, setDiscardOpen] = useState(false)
  const [isPublishOpen, setPublishOpen] = useState(false)
  const [publishedJobId, setPublishedJobId] = useState<string | null>(null)

  const missing = getMissingFields(draft)
  const errors = new Set(showErrors ? missing.map(({ field }) => field) : [])
  const hasUnsavedChanges = JSON.stringify(draft) !== JSON.stringify(savedDraft)
  const title = draft.title.trim() || 'Untitled posting'

  const programOptions = useMemo(
    () =>
      [
        ...new Set([
          ...jobs.flatMap((job) => job.programs),
          ...drafts.flatMap((item) => item.eligiblePrograms),
        ]),
      ].sort(),
    [jobs, drafts],
  )

  const handleSave = () => {
    dispatch(saveDraft(draft))
    setSavedDraft(draft)
    setMessage('Draft saved.')
    if (!initiallySaved) {
      navigate(`/staff/drafts/${draft.id}`, { replace: true })
    }
  }

  const handleDiscard = () => {
    setDiscardOpen(false)
    dispatch(removeDraft(draft.id))
    navigate('/staff/drafts', {
      state: { notice: `The draft "${title}" was discarded.` } satisfies StaffNoticeState,
    })
  }

  const handlePublishClick = () => {
    if (missing.length > 0) {
      setShowErrors(true)
      setMessage(undefined)
      return
    }
    setPublishOpen(true)
  }

  const handlePublish = () => {
    const jobId = `job-${nanoid(8)}`
    dispatch(insertJob(jobFromDraft(draft, jobId, todayIsoDate())))
    dispatch(removeDraft(draft.id))
    setPublishedJobId(jobId)
  }

  const missingOnOtherTab = missing.filter((item) => item.tab !== tab)

  // Discard sits apart from Save and is red, so the two are hard to confuse.
  const draftButtons = (
    <Stack direction="row" spacing={3} sx={{ alignItems: 'center' }}>
      <Button style={{ textTransform: 'none' }} variant="outlined" color="error" onClick={() => setDiscardOpen(true)}>
        Discard draft
      </Button>
      <Button style={{ textTransform: 'none' }} variant="outlined" onClick={handleSave} disabled={!hasUnsavedChanges}>
        Save draft
      </Button>
    </Stack>
  )
  const publishButton = (
    <Button style={{ textTransform: 'none' }} variant="contained" onClick={handlePublishClick} sx={{ bgcolor: '#304d72' }}>
      Publish posting
    </Button>
  )

  return (
    <Container
      maxWidth={false}
      sx={{ px: { xs: 2, sm: 3, md: 5 }, pt: { xs: 2, sm: 3 }, pb: { xs: 4, sm: 5 } }}
    >
      <Typography component="h1" variant="h5" sx={{ mb: 1.5, color: '#202a35', fontWeight: 700 }}>
        Draft Posting
      </Typography>
      <Stack direction="row" sx={{ mb: 1.5, alignItems: 'center', justifyContent: 'space-between' }}>
        <ViewTabs
          label="Draft posting sections"
          value={tab}
          onChange={setTab}
          options={[
            { value: 'overview', label: 'Overview' },
            { value: 'details', label: 'Posting Details' },
          ]}
        />
        {tab === 'details' && (
          <Typography variant="caption" color="text.secondary">
            Draft Mode
          </Typography>
        )}
      </Stack>

      <Card variant="outlined" sx={{ borderColor: '#d5dde7', borderRadius: 1.5 }}>
        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
          {message && (
            <Alert severity="success" onClose={() => setMessage(undefined)} sx={{ mb: 2 }}>
              {message}
            </Alert>
          )}
          {showErrors && missing.length > 0 && (
            <Alert severity="error" sx={{ mb: 2 }}>
              This posting can&apos;t be published yet. Complete:{' '}
              {missing.map((item) => item.label).join(', ')}.
              {missingOnOtherTab.length > 0 && (
                <>
                  {' '}
                  Some of these are on the{' '}
                  <Box
                    component="button"
                    type="button"
                    onClick={() => setTab(tab === 'overview' ? 'details' : 'overview')}
                    sx={{
                      p: 0,
                      border: 0,
                      bgcolor: 'transparent',
                      color: 'inherit',
                      font: 'inherit',
                      fontWeight: 700,
                      textDecoration: 'underline',
                      cursor: 'pointer',
                    }}
                  >
                    {tab === 'overview' ? 'Posting Details' : 'Overview'} tab
                  </Box>
                  .
                </>
              )}
            </Alert>
          )}

          {tab === 'overview' ? (
            <DraftOverviewTab
              draft={draft}
              errors={errors}
              programOptions={programOptions}
              onChange={setDraft}
            />
          ) : (
            <DraftDetailsTab draft={draft} errors={errors} onChange={setDraft} />
          )}

          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            sx={{
              mt: 3,
              pt: 2,
              borderTop: '1px solid #e1e5eb',
              alignItems: { xs: 'stretch', sm: 'center' },
              justifyContent: 'space-between',
            }}
          >
            {tab === 'overview' ? (
              <>
                {draftButtons}
                {publishButton}
              </>
            ) : (
              <>
                <Typography variant="caption" color="text.secondary">
                  {hasUnsavedChanges ? 'Save draft to keep your changes.' : 'All changes saved.'}
                </Typography>
                <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                  {draftButtons}
                  {publishButton}
                </Stack>
              </>
            )}
          </Stack>
        </CardContent>
      </Card>

      <ConfirmDialog
        open={isDiscardOpen}
        title="Discard this draft?"
        confirmLabel="Discard draft"
        cancelLabel="Keep editing"
        destructive
        onConfirm={handleDiscard}
        onCancel={() => setDiscardOpen(false)}
      >
        &ldquo;{title}&rdquo; will be deleted permanently. This can&apos;t be undone.
      </ConfirmDialog>

      <PublishPostingDialog
        open={isPublishOpen}
        title={title}
        company={draft.company}
        location={draft.location}
        onReturnToDraft={() => setPublishOpen(false)}
        onPublish={handlePublish}
        onGoToPosting={() => navigate(`/staff/published/${publishedJobId}`)}
        onReviewAnotherDraft={() => navigate('/staff/drafts')}
      />
    </Container>
  )
}

function DraftPostingPage() {
  const { draftId = 'new' } = useParams()
  const savedDraft = useAppSelector((state) => selectDraftById(state, draftId))
  // Read once: after publishing or discarding, the draft leaves the store
  // but the page must stay up to show the result.
  const [initial] = useState(() =>
    draftId === 'new'
      ? { draft: createEmptyDraft(), isSaved: false }
      : savedDraft
        ? { draft: savedDraft, isSaved: true }
        : null,
  )

  if (!initial) {
    return <Navigate to="/staff/drafts" replace />
  }

  return <DraftEditor key={initial.draft.id} initialDraft={initial.draft} isSaved={initial.isSaved} />
}

export default DraftPostingPage

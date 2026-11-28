import { useEffect, useState } from 'react'
import { CheckCircleOutlined } from '@mui/icons-material'
import {
  Box,
  Button,
  Checkbox,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  LinearProgress,
  Stack,
  Typography,
} from '@mui/material'

const criteria = [
  'Legitimate Company',
  'Pay/Hours Stated',
  'Suitable For Students',
] as const

type Stage = 'confirm' | 'publishing' | 'published'

interface PublishPostingDialogProps {
  open: boolean
  title: string
  company: string
  location: string
  onReturnToDraft: () => void
  /** Called once every criterion is confirmed and Publish is pressed. */
  onPublish: () => void
  onGoToPosting: () => void
  onReviewAnotherDraft: () => void
}

function PostingSummary({ title, company, location }: { title: string; company: string; location: string }) {
  return (
    <Box sx={{ p: 1.5, borderRadius: 1, bgcolor: '#f4f6f9', border: '1px solid #e1e5eb' }}>
      <Typography variant="body2" sx={{ fontWeight: 700, color: '#202a35' }}>
        {title}
      </Typography>
      <Typography variant="caption" color="text.secondary">
        {company} &nbsp;|&nbsp; {location}
      </Typography>
    </Box>
  )
}

function PublishPostingDialog({
  open,
  title,
  company,
  location,
  onReturnToDraft,
  onPublish,
  onGoToPosting,
  onReviewAnotherDraft,
}: PublishPostingDialogProps) {
  const [stage, setStage] = useState<Stage>('confirm')
  const [checked, setChecked] = useState<string[]>([])
  const confirmedCount = checked.length

  useEffect(() => {
    if (stage !== 'publishing') {
      return
    }
    const timer = window.setTimeout(() => setStage('published'), 1400)
    return () => window.clearTimeout(timer)
  }, [stage])

  const handlePublish = () => {
    onPublish()
    setStage('publishing')
  }

  return (
    <Dialog
      open={open}
      onClose={stage === 'confirm' ? onReturnToDraft : undefined}
      fullWidth
      maxWidth="xs"
      aria-labelledby="publish-posting-title"
    >
      {stage === 'confirm' && (
        <>
          <DialogTitle id="publish-posting-title" sx={{ color: '#202a35', fontWeight: 700 }}>
            Publish posting
          </DialogTitle>
          <DialogContent>
            <PostingSummary title={title} company={company} location={location} />
            <Typography variant="body2" sx={{ mt: 2, mb: 0.5, fontWeight: 700, color: '#202a35' }}>
              Does this posting meet the organizational criteria?
            </Typography>
            <Stack>
              {criteria.map((criterion) => (
                <FormControlLabel
                  key={criterion}
                  label={criterion}
                  control={
                    <Checkbox
                      size="small"
                      checked={checked.includes(criterion)}
                      onChange={(event) =>
                        setChecked((current) =>
                          event.target.checked
                            ? [...current, criterion]
                            : current.filter((item) => item !== criterion),
                        )
                      }
                    />
                  }
                />
              ))}
            </Stack>
            <Typography variant="caption" sx={{ display: 'block', mt: 1, fontWeight: 600, color: '#202a35' }}>
              {confirmedCount} of {criteria.length} criteria confirmed
            </Typography>
            <LinearProgress
              variant="determinate"
              value={(confirmedCount / criteria.length) * 100}
              aria-label="Criteria confirmed"
              sx={{
                mt: 0.5,
                height: 4,
                borderRadius: 2,
                bgcolor: '#e1e5eb',
                '& .MuiLinearProgress-bar': { bgcolor: '#304d72' },
              }}
            />
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.75 }}>
              Every criterion must be checked before publishing.
            </Typography>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5, justifyContent: 'space-between' }}>
            <Button style={{ textTransform: 'none' }} variant="outlined" onClick={onReturnToDraft}>
              Return to draft
            </Button>
            <Button style={{ textTransform: 'none' }}
              variant="contained"
              disabled={confirmedCount < criteria.length}
              onClick={handlePublish}
              sx={{ bgcolor: '#304d72' }}
            >
              Publish
            </Button>
          </DialogActions>
        </>
      )}

      {stage === 'publishing' && (
        <DialogContent sx={{ py: 4, textAlign: 'center' }} role="status" aria-live="polite">
          <CircularProgress size={32} sx={{ color: '#304d72' }} />
          <Typography id="publish-posting-title" variant="h6" sx={{ mt: 2, fontWeight: 700, color: '#202a35' }}>
            Publishing posting...
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Please wait.
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1.5 }}>
            {title} &middot; {company} &middot; {location}
          </Typography>
        </DialogContent>
      )}

      {stage === 'published' && (
        <>
          <DialogContent sx={{ pt: 4, textAlign: 'center' }} role="status" aria-live="polite">
            <CheckCircleOutlined sx={{ fontSize: 40, color: '#304d72' }} />
            <Typography id="publish-posting-title" variant="h6" sx={{ mt: 1, fontWeight: 700, color: '#202a35' }}>
              Posting successfully published
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600, color: '#202a35' }}>
              {title}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {company} &nbsp;|&nbsp; {location}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
              Students can now see this posting in Current Postings.
            </Typography>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5, justifyContent: 'center', gap: 1 }}>
            <Button style={{ textTransform: 'none' }} variant="contained" onClick={onGoToPosting} sx={{ bgcolor: '#304d72' }}>
              Go to posting
            </Button>
            <Button style={{ textTransform: 'none' }} variant="outlined" onClick={onReviewAnotherDraft}>
              Review another draft
            </Button>
          </DialogActions>
        </>
      )}
    </Dialog>
  )
}

export default PublishPostingDialog

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from '@mui/material'
import type { Job } from '../../../store/jobs/types'
import { useAppDispatch } from '../../../store/hooks'
import { upsertApplication } from '../../../store/applications/reducer'

interface ExternalApplicationDialogProps {
  job: Job
  open: boolean
  onClose: () => void
  onApplied: () => void
}

function ExternalApplicationDialog({
  job,
  open,
  onClose,
  onApplied,
}: ExternalApplicationDialogProps) {
  const dispatch = useAppDispatch()

  const handleApplied = () => {
    const today = new Date().toISOString().slice(0, 10)
    dispatch(upsertApplication({
      jobId: job.id,
      dateApplied: today,
      lastUpdated: today,
      updatedBy: 'Employer',
      status: 'Submitted',
      notificationsEnabled: true,
    }))
    onClose()
    onApplied()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      slotProps={{ paper: { sx: { maxWidth: 500 } } }}
      aria-labelledby="external-application-dialog-title"
    >
      <DialogTitle
        id="external-application-dialog-title"
        sx={{ color: '#202a35', fontWeight: 700 }}
      >
        Did you apply to {job.title}?
      </DialogTitle>
      <DialogContent>
        <Typography
          variant="caption"
          sx={{ mb: 1.5, color: '#718096', display: 'block' }}
        >
          You opened {job.company}&apos;s application page. If you have submitted
          an application, we&apos;ll add it to Current Applications so you can
          keep track of it.
        </Typography>
        <Typography variant="caption" sx={{ color: '#718096', display: 'block' }}>
          For external applications, you can update the status yourself in
          Current Applications.
        </Typography>
      </DialogContent>
      <DialogActions
        sx={{
          px: 3,
          pb: 2.5,
          gap: 2,
          justifyContent: 'space-between',
        }}
      >
        <Button onClick={onClose} variant="outlined" sx={{ flexShrink: 0 }}>
          Not yet
        </Button>
        <Button
          onClick={handleApplied}
          variant="contained"
          sx={{ bgcolor: '#304d72', flexShrink: 0 }}
        >
          Yes, I applied
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ExternalApplicationDialog

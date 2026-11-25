import { Check } from '@mui/icons-material'
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  Typography,
} from '@mui/material'
import { Link } from 'react-router-dom'
import { useAppSelector } from '../../../store/hooks'
import { selectUser } from '../../../store/user/selectors'
import type { Job } from '../../../store/jobs/types'

interface ApplicationSubmittedDialogProps {
  job: Job
  open: boolean
  onClose: () => void
}

function ApplicationSubmittedDialog({
  job,
  open,
  onClose,
}: ApplicationSubmittedDialogProps) {
  const { documents } = useAppSelector(selectUser)

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      slotProps={{ paper: { sx: { maxWidth: 460 } } }}
      aria-labelledby="application-submitted-title"
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
          <Box
            sx={{
              width: 38,
              height: 38,
              borderRadius: '50%',
              bgcolor: '#e1f2e7',
              color: '#478365',
              display: 'grid',
              placeItems: 'center',
              flexShrink: 0,
            }}
          >
            <Check />
          </Box>
          <Typography
            id="application-submitted-title"
            component="span"
            variant="h6"
            sx={{ color: '#202a35', fontWeight: 700 }}
          >
            Application submitted
          </Typography>
        </Stack>
      </DialogTitle>
      <DialogContent>
        <Typography variant="body2" sx={{ color: '#355375', mb: 1.5 }}>
          {job.title}
          {'  -  '}
          {job.company}
          {'  |  '}
          {job.location}
        </Typography>
        {job.quickApply && (
          <Box
            sx={{
              border: '1px solid #d5dde7',
              borderRadius: 1,
              bgcolor: '#f8fafc',
              p: 1.5,
              mb: 1.5,
            }}
          >
            <Typography variant="body2" sx={{ fontWeight: 700, mb: 0.75 }}>
              Documents sent
            </Typography>
            <Stack spacing={0.25}>
              {job.requiredDocuments.map((title) => {
                const fileName = documents.find(
                  (document) => document.file_title === title,
                )?.file_name
                return (
                  <Typography
                    key={title}
                    variant="caption"
                    sx={{ color: '#355375' }}
                  >
                    ✓ {title} — {fileName || 'Document uploaded'}
                  </Typography>
                )
              })}
            </Stack>
          </Box>
        )}
        <Typography variant="caption" sx={{ color: '#718096', display: 'block' }}>
          This application now appears in Current Applications with the status
          Submitted.
        </Typography>
      </DialogContent>
      <DialogActions
        sx={{
          px: 2,
          pb: 2.5,
          gap: 1,
          justifyContent: 'space-between',
        }}
      >
        <Button
          component={Link}
          to={`/student/current-postings/${job.id}`}
          onClick={onClose}
          variant="outlined"
          sx={{
            minWidth: 0,
            px: 1,
            flexShrink: 0,
            fontSize: '0.7rem',
            letterSpacing: 0,
            textTransform: 'none',
            whiteSpace: 'nowrap',
          }}
        >
          Back to posting
        </Button>
        <Button
          component={Link}
          to="/student/current-applications"
          onClick={onClose}
          variant="contained"
          sx={{
            bgcolor: '#304d72',
            minWidth: 0,
            px: 1,
            flexShrink: 0,
            fontSize: '0.7rem',
            letterSpacing: 0,
            textTransform: 'none',
            whiteSpace: 'nowrap',
          }}
        >
          View in Current Applications
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ApplicationSubmittedDialog

import type { ReactNode } from 'react'
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from '@mui/material'

interface ConfirmDialogProps {
  open: boolean
  title: string
  children: ReactNode
  confirmLabel: string
  cancelLabel?: string
  destructive?: boolean
  onConfirm: () => void
  onCancel: () => void
}

function ConfirmDialog({
  open,
  title,
  children,
  confirmLabel,
  cancelLabel = 'Cancel',
  destructive = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={onCancel}
      fullWidth
      maxWidth="xs"
      aria-labelledby="confirm-dialog-title"
    >
      <DialogTitle
        id="confirm-dialog-title"
        sx={{ color: '#202a35', fontWeight: 700 }}
      >
        {title}
      </DialogTitle>
      <DialogContent>
        <Typography variant="body2" component="div" sx={{ color: '#455468' }}>
          {children}
        </Typography>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5, justifyContent: 'space-between' }}>
        <Button style={{ textTransform: 'none' }} onClick={onCancel} variant="outlined">
          {cancelLabel}
        </Button>
        <Button style={{ textTransform: 'none' }}
          onClick={onConfirm}
          variant="contained"
          color={destructive ? 'error' : 'primary'}
          sx={destructive ? undefined : { bgcolor: '#304d72' }}
        >
          {confirmLabel}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ConfirmDialog

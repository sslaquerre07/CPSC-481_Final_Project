import { useState } from 'react'
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from '@mui/material'
import type { TutorialStep } from '../store/user/types'

interface StudentTutorialDialogProps {
  step: TutorialStep
  onDismiss?: () => void
  onAction?: () => void
  actionLabel?: string
}

const tutorialContent: Record<
  TutorialStep,
  { title: string; description: string }
> = {
  1: {
    title: 'Prepare your application materials',
    description:
      'Review your personal information and keep your resume, transcript, and cover letter current in User Settings. These documents are used for Quick Apply. Add custom documents if you need them.',
  },
  2: {
    title: 'Set your preferences',
    description:
      'Choose how you want to be contacted, then set defaults such as work type, location, work permit, year of study, program, minimum pay, and Quick Apply only. Saved job preferences are used on the Postings page and can be adjusted for each search.',
  },
  3: {
    title: "Let's look at eligible job postings",
    description:
      'Your saved preferences help narrow down the opportunities that may be a good fit. Open the postings to review available jobs.',
  },
  4: {
    title: 'Choose a posting that fits your preferences',
    description:
      'Use Advanced Search to adjust your saved preferences for this search without returning to Settings. Then compare job titles, companies, locations, and details, and open a posting to review its requirements and application method.',
  },
  5: {
    title: 'Review the application before applying',
    description:
      "Select Apply to continue. For Quick Apply, check that every required document is ready before submitting. Other postings direct you to the employer's application process.",
  },
  6: {
    title: 'Keep track of your applications',
    description:
      "Current Applications shows each application and its latest status. Statuses for applications made on an employer's site can be updated here, and you can use the alerts control to manage application notifications.",
  },
}

function StudentTutorialDialog({
  step,
  onDismiss,
  onAction,
  actionLabel,
}: StudentTutorialDialogProps) {
  const [open, setOpen] = useState(true)
  const { title, description } = tutorialContent[step]

  const handleClose = () => {
    if (!open) {
      return
    }

    setOpen(false)
    onDismiss?.()
  }

  const handleAction = () => {
    handleClose()
    onAction?.()
  }

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
      aria-labelledby="student-tutorial-title"
    >
      <DialogTitle
        id="student-tutorial-title"
        sx={{ color: '#202a35', fontWeight: 700 }}
      >
        Step {step}: {title}
      </DialogTitle>
      <DialogContent>
        <Typography variant="body2" sx={{ color: '#455468' }}>
          {description}
        </Typography>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button onClick={handleClose} variant="outlined">
          Close
        </Button>
        {onAction && (
          <Button
            onClick={handleAction}
            variant="contained"
            sx={{ bgcolor: '#304d72' }}
          >
            {actionLabel ?? 'Continue'}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  )
}

export default StudentTutorialDialog

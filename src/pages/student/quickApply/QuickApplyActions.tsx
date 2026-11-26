import { Button, Stack } from '@mui/material'
import { Link } from 'react-router-dom'

interface QuickApplyActionsProps {
  postingPath: string
  canApply: boolean
  onApply: () => void
  hasApplied: boolean
}

function QuickApplyActions({
  postingPath,
  canApply,
  onApply,
  hasApplied,
}: QuickApplyActionsProps) {
  return (
    <Stack
      direction="row"
      sx={{
        justifyContent: 'space-between',
        alignItems: 'center',
        mt: 0.5,
      }}
    >
      <Button component={Link} to={postingPath} variant="outlined">
        Return to posting
      </Button>
      <Button
        variant="contained"
        disabled={!canApply || hasApplied}
        onClick={onApply}
        sx={{ bgcolor: hasApplied ? '#98a2ae' : '#304d72' }}
      >
        {hasApplied ? 'Applied' : 'Apply'}
      </Button>
    </Stack>
  )
}

export default QuickApplyActions

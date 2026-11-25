import { Button } from '@mui/material'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { selectUser } from '../store/user/selectors'
import { setTutorialEnabled } from '../store/user/reducer'

function StudentTutorialToggle() {
  const {
    tutorial_enabled: isEnabled,
    tutorial_completed: isCompleted,
  } = useAppSelector(selectUser)
  const dispatch = useAppDispatch()

  if (isCompleted) {
    return null
  }

  return (
    <Button
      size="small"
      variant={isEnabled ? 'contained' : 'outlined'}
      aria-pressed={isEnabled}
      onClick={() => dispatch(setTutorialEnabled(!isEnabled))}
      sx={{
        position: 'fixed',
        right: 'clamp(1rem, 3vw, 2rem)',
        bottom: 'clamp(1rem, 3vh, 2rem)',
        zIndex: (theme) => theme.zIndex.appBar,
        flexShrink: 0,
        color: isEnabled ? 'common.white' : '#355375',
        bgcolor: isEnabled ? '#304d72' : 'transparent',
        borderColor: '#355375',
        boxShadow: 3,
        whiteSpace: 'nowrap',
        '&:hover': {
          bgcolor: isEnabled ? '#263f5e' : '#edf2f8',
          borderColor: '#355375',
        },
      }}
    >
      Tutorial: {isEnabled ? 'On' : 'Off'}
    </Button>
  )
}

export default StudentTutorialToggle

import { Box } from '@mui/material'
import { Outlet, useLocation } from 'react-router-dom'
import PortalHeader from './PortalHeader'
import StudentTutorialToggle from './StudentTutorialToggle'

type PortalView = 'student' | 'staff'

interface PortalLayoutProps {
  view: PortalView
}

function PortalLayout({ view }: PortalLayoutProps) {
  const { pathname } = useLocation()
  const section = pathname.split('/')[2] ?? ''

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f4f6f9' }}>
      <PortalHeader view={view} section={section} />
      <Outlet />
      {view === 'student' && <StudentTutorialToggle />}
    </Box>
  )
}

export default PortalLayout

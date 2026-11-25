import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined'
import FolderOpenOutlinedIcon from '@mui/icons-material/FolderOpenOutlined'
import TuneOutlinedIcon from '@mui/icons-material/TuneOutlined'
import DashboardLayout from '../../components/DashboardLayout'
import NavigationTile from '../../components/NavigationTile'
import StudentTutorialToggle from '../../components/StudentTutorialToggle'
import { useAppSelector } from '../../store/hooks'
import { selectUser } from '../../store/user/selectors'

function StudentHomePage() {
  const { tutorial_enabled: isTutorialEnabled, tutorial_step: tutorialStep } =
    useAppSelector(selectUser)

  return (
    <>
      <DashboardLayout title="Welcome Sam:">
        <NavigationTile
          to="/student/current-postings"
          icon={<DescriptionOutlinedIcon sx={{ fontSize: 58 }} />}
          title="Current Postings"
          description="8 new postings"
          highlighted={
            isTutorialEnabled && (tutorialStep === 3 || tutorialStep === 4)
          }
        />
        <NavigationTile
          to="/student/current-applications"
          icon={<FolderOpenOutlinedIcon sx={{ fontSize: 58 }} />}
          title="Current Applications"
          description="3 status updates"
        />
        <NavigationTile
          to="/student/settings"
          icon={<TuneOutlinedIcon sx={{ fontSize: 58 }} />}
          title="User Settings"
          highlighted={isTutorialEnabled && tutorialStep === 1}
        />
      </DashboardLayout>
      <StudentTutorialToggle />
    </>
  )
}

export default StudentHomePage

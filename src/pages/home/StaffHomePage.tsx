import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import PendingActionsOutlinedIcon from '@mui/icons-material/PendingActionsOutlined'
import ReportProblemOutlinedIcon from '@mui/icons-material/ReportProblemOutlined'
import DashboardLayout from '../../components/DashboardLayout'
import NavigationTile from '../../components/NavigationTile'
import { useAppSelector } from '../../store/hooks'
import { selectDrafts, selectReports } from '../../store/staff/selectors'

function StaffHomePage() {
  const drafts = useAppSelector(selectDrafts)
  const reports = useAppSelector(selectReports)
  const pendingReports = reports.filter((report) => report.status === 'Pending').length

  return (
    <DashboardLayout title="Welcome - Career Centre Staff:">
      <NavigationTile
        to="/staff/drafts"
        icon={<PendingActionsOutlinedIcon sx={{ fontSize: 58 }} />}
        title="Drafts"
        description={`${drafts.length} drafts to review`}
      />
      <NavigationTile
        to="/staff/published"
        icon={<CheckCircleIcon sx={{ fontSize: 58, color: '#3b9965' }} />}
        title="Published Postings"
      />
      <NavigationTile
        to="/staff/reports"
        icon={<ReportProblemOutlinedIcon sx={{ fontSize: 58, color: '#d29a1f' }} />}
        title="Student Reports"
        description={`${pendingReports} pending`}
      />
    </DashboardLayout>
  )
}

export default StaffHomePage

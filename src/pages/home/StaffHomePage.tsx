import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import PendingActionsOutlinedIcon from '@mui/icons-material/PendingActionsOutlined'
import ReportProblemOutlinedIcon from '@mui/icons-material/ReportProblemOutlined'
import DashboardLayout from '../../components/DashboardLayout'
import NavigationTile from '../../components/NavigationTile'

function StaffHomePage() {
  return (
    <DashboardLayout title="Welcome - Career Centre Staff:">
      <NavigationTile
        to="/staff/pending"
        icon={<PendingActionsOutlinedIcon sx={{ fontSize: 58 }} />}
        title="Pending Review"
      />
      <NavigationTile
        to="/staff/published"
        icon={<CheckCircleIcon sx={{ fontSize: 58, color: '#3b9965' }} />}
        title="Active Postings"
      />
      <NavigationTile
        to="/staff/reports"
        icon={<ReportProblemOutlinedIcon sx={{ fontSize: 58, color: '#d29a1f' }} />}
        title="Student Reports"
      />
    </DashboardLayout>
  )
}

export default StaffHomePage

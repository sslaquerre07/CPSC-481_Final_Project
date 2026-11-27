import { useMemo } from 'react'
import { Button } from '@mui/material'
import { Link } from 'react-router-dom'
import { useAppSelector } from '../../../store/hooks'
import { selectJobs } from '../../../store/jobs/selectors'
import { selectReports } from '../../../store/staff/selectors'
import { formatDate } from '../../student/postings/utils'
import StaffTablePage from '../StaffTablePage'

function StudentReportsPage() {
  const reports = useAppSelector(selectReports)
  const jobs = useAppSelector(selectJobs)
  const rows = useMemo(
    () =>
      reports
        .filter((report) => !report.resolved)
        .map((report) => ({
          ...report,
          position:
            jobs.find((job) => job.id === report.jobId)?.title ??
            'Removed posting',
        })),
    [jobs, reports],
  )

  return (
    <StaffTablePage
      title="Student Reports"
      searchLabel="Search student reports"
      searchPlaceholder="Search subject or position..."
      rows={rows}
      getSearchText={(report) => [report.subject, report.position]}
      getRowKey={(report) => report.id}
      firstColumn={{
        id: 'subject',
        label: 'Subject',
        getSortValue: (report) => report.subject,
        renderCell: (report) => report.subject,
        linkTo: (report) => `/staff/reports/${report.id}`,
      }}
      columns={[
        {
          id: 'position',
          label: 'Position',
          getSortValue: (report) => report.position,
          renderCell: (report) => report.position,
        },
        {
          id: 'dateReported',
          label: 'Date Reported (MM/DD/YY)',
          getSortValue: (report) => report.dateReported,
          renderCell: (report) => formatDate(report.dateReported),
        },
      ]}
      actionColumn={{
        label: '',
        renderCell: (report) => (
          <Button
            component={Link}
            to={`/staff/reports/${report.id}`}
            variant="outlined"
            size="small"
          >
            View
          </Button>
        ),
      }}
      emptyMessage="There are no open student reports."
    />
  )
}

export default StudentReportsPage

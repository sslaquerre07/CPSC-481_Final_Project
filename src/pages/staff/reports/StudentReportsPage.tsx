import { useMemo, useState } from 'react'
import { Button, Chip, Stack, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import { useAppSelector } from '../../../store/hooks'
import { selectJobs } from '../../../store/jobs/selectors'
import { selectReports } from '../../../store/staff/selectors'
import type { ReportStatus } from '../../../store/staff/types'
import { formatDate } from '../../student/postings/utils'
import StaffTablePage from '../StaffTablePage'
import ReportStatusChip from '../components/ReportStatusChip'
import { reportStatusDescriptions } from '../components/reportStatus'

const statusFilters = ['All', 'Pending', 'Resolved', 'Closed'] as const
type StatusFilter = (typeof statusFilters)[number]

function StudentReportsPage() {
  const reports = useAppSelector(selectReports)
  const jobs = useAppSelector(selectJobs)
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All')

  const rows = useMemo(
    () =>
      reports
        .filter((report) => statusFilter === 'All' || report.status === statusFilter)
        .map((report) => ({
          ...report,
          jobTitle: jobs.find((job) => job.id === report.jobId)?.title ?? report.jobTitle,
        })),
    [jobs, reports, statusFilter],
  )

  const filters = (
    <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
      <Typography variant="body2" sx={{ fontWeight: 600, mr: 0.5 }}>
        Status:
      </Typography>
      {statusFilters.map((status) => {
        const selected = statusFilter === status
        return (
          <Chip
            key={status}
            label={status}
            size="small"
            clickable
            aria-pressed={selected}
            onClick={() => setStatusFilter(status)}
            sx={{
              bgcolor: selected ? '#304d72' : 'common.white',
              color: selected ? 'common.white' : '#355375',
              border: '1px solid #b8c8dc',
              '&:hover': { bgcolor: selected ? '#263f5e' : '#edf2f8' },
            }}
          />
        )
      })}
    </Stack>
  )

  return (
    <StaffTablePage
      title="Student Reports"
      searchLabel="Search student reports"
      searchPlaceholder="Search subject or job title..."
      rows={rows}
      getSearchText={(report) => [report.subject, report.jobTitle]}
      filters={filters}
      footnote={(['Pending', 'Resolved', 'Closed'] as ReportStatus[])
        .map((status) => `${status}: ${reportStatusDescriptions[status]}`)
        .join('  ')}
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
          id: 'jobTitle',
          label: 'Job Title',
          getSortValue: (report) => report.jobTitle,
          renderCell: (report) => report.jobTitle,
        },
        {
          id: 'dateReported',
          label: 'Date Reported (MM/DD/YY)',
          getSortValue: (report) => report.dateReported,
          renderCell: (report) => formatDate(report.dateReported),
        },
        {
          id: 'status',
          label: 'Status',
          getSortValue: (report) => report.status,
          renderCell: (report) => <ReportStatusChip status={report.status} />,
        },
        {
          id: 'comments',
          label: 'Comments',
          align: 'right',
          getSortValue: (report) => report.comments.length,
          renderCell: (report) => report.comments.length,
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
            sx={{ textTransform: 'none' }}
          >
            View
          </Button>
        ),
      }}
      emptyMessage="No reports match this filter."
    />
  )
}

export default StudentReportsPage

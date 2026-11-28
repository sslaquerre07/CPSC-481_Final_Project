import { Button } from '@mui/material'
import { Link } from 'react-router-dom'
import { useAppSelector } from '../../../store/hooks'
import { selectJobs } from '../../../store/jobs/selectors'
import { formatDate } from '../../student/postings/utils'
import StaffTablePage from '../StaffTablePage'

function PublishedPostingsPage() {
  const jobs = useAppSelector(selectJobs)

  return (
    <StaffTablePage
      title="Published Postings"
      searchLabel="Search published postings"
      searchPlaceholder="Search job title or company..."
      rows={jobs}
      getSearchText={(job) => [job.title, job.company]}
      getRowKey={(job) => job.id}
      firstColumn={{
        id: 'title',
        label: 'Job Title',
        getSortValue: (job) => job.title,
        renderCell: (job) => job.title,
        linkTo: (job) => `/staff/published/${job.id}`,
      }}
      columns={[
        {
          id: 'company',
          label: 'Company',
          getSortValue: (job) => job.company,
          renderCell: (job) => job.company,
        },
        {
          id: 'postingDate',
          label: 'Date Published (MM/DD/YY)',
          getSortValue: (job) => job.postingDate,
          renderCell: (job) => formatDate(job.postingDate),
        },
        {
          id: 'applicationDeadline',
          label: 'Application Deadline (MM/DD/YY)',
          getSortValue: (job) => job.applicationDeadline,
          renderCell: (job) => formatDate(job.applicationDeadline),
        },
      ]}
      actionColumn={{
        label: '',
        renderCell: (job) => (
          <Button
            component={Link}
            to={`/staff/published/${job.id}`}
            variant="outlined"
            size="small"
            sx={{ textTransform: 'none' }}
          >
            View
          </Button>
        ),
      }}
      emptyMessage="No postings have been published."
    />
  )
}

export default PublishedPostingsPage

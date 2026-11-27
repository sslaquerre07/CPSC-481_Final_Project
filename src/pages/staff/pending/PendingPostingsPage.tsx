import { Button } from '@mui/material'
import { Link } from 'react-router-dom'
import { useAppSelector } from '../../../store/hooks'
import { selectPendingPostings } from '../../../store/staff/selectors'
import { formatDate } from '../../student/postings/utils'
import StaffTablePage from '../StaffTablePage'

function PendingPostingsPage() {
  const postings = useAppSelector(selectPendingPostings)

  return (
    <StaffTablePage
      title="Postings Awaiting Review"
      searchLabel="Search pending postings"
      searchPlaceholder="Search job title or company..."
      rows={postings}
      getSearchText={(posting) => [posting.title, posting.company]}
      getRowKey={(posting) => posting.id}
      firstColumn={{
        id: 'title',
        label: 'Job Title',
        getSortValue: (posting) => posting.title,
        renderCell: (posting) => posting.title,
        linkTo: (posting) => `/staff/pending/${posting.id}`,
      }}
      columns={[
        {
          id: 'company',
          label: 'Company',
          getSortValue: (posting) => posting.company,
          renderCell: (posting) => posting.company,
        },
        {
          id: 'dateReceived',
          label: 'Date Received (MM/DD/YY)',
          getSortValue: (posting) => posting.dateReceived,
          renderCell: (posting) => formatDate(posting.dateReceived),
        },
      ]}
      actionColumn={{
        label: '',
        renderCell: (posting) => (
          <Button
            component={Link}
            to={`/staff/pending/${posting.id}`}
            variant="outlined"
            size="small"
          >
            Review
          </Button>
        ),
      }}
      emptyMessage="No postings are awaiting review."
    />
  )
}

export default PendingPostingsPage

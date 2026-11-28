import { Add } from '@mui/icons-material'
import { Button } from '@mui/material'
import { Link } from 'react-router-dom'
import { useAppSelector } from '../../../store/hooks'
import { selectDrafts } from '../../../store/staff/selectors'
import { formatDate } from '../../student/postings/utils'
import StaffTablePage from '../StaffTablePage'

function DraftsPage() {
  const drafts = useAppSelector(selectDrafts)

  return (
    <StaffTablePage
      title="Drafts"
      searchLabel="Search drafts"
      searchPlaceholder="Search drafts..."
      rows={drafts}
      getSearchText={(draft) => [draft.title, draft.company]}
      action={
        <Button style={{ textTransform: 'none' }}
          component={Link}
          to="/staff/drafts/new"
          variant="contained"
          startIcon={<Add />}
          sx={{ bgcolor: '#304d72', whiteSpace: 'nowrap' }}
        >
          Create new posting
        </Button>
      }
      getRowKey={(draft) => draft.id}
      firstColumn={{
        id: 'title',
        label: 'Job Title',
        getSortValue: (draft) => draft.title,
        renderCell: (draft) => draft.title || 'Untitled posting',
        linkTo: (draft) => `/staff/drafts/${draft.id}`,
      }}
      columns={[
        {
          id: 'company',
          label: 'Company',
          getSortValue: (draft) => draft.company,
          renderCell: (draft) => draft.company,
        },
        {
          id: 'dateReceived',
          label: 'Date Received (MM/DD/YY)',
          getSortValue: (draft) => draft.dateReceived,
          renderCell: (draft) => formatDate(draft.dateReceived),
        },
      ]}
      actionColumn={{
        label: 'Action',
        renderCell: (draft) => (
          <Button
            component={Link}
            to={`/staff/drafts/${draft.id}`}
            variant="outlined"
            size="small"
            sx={{ textTransform: 'none', whiteSpace: 'nowrap' }}
          >
            Edit draft
          </Button>
        ),
      }}
      emptyMessage="There are no drafts. Use Create new posting to start one."
    />
  )
}

export default DraftsPage

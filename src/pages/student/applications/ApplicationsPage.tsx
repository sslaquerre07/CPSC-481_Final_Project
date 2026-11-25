import { useMemo, useState } from 'react'
import { Notifications, NotificationsNone } from '@mui/icons-material'
import {
  Chip,
  Container,
  IconButton,
  InputAdornment,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { Search } from '@mui/icons-material'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { completeTutorial } from '../../../store/user/reducer'
import { selectApplications } from '../../../store/applications/selectors'
import {
  toggleApplicationNotifications,
  updateApplicationStatus,
} from '../../../store/applications/reducer'
import {
  ApplicationStatus,
  type Application,
  type ApplicationStatus as ApplicationStatusType,
} from '../../../store/applications/types'
import { selectJobs } from '../../../store/jobs/selectors'
import SortableTable from '../../../components/SortableTable'
import type { SortableTableColumn } from '../../../components/SortableTable'
import StudentTutorialDialog from '../../../components/StudentTutorialDialog'
import { selectUser } from '../../../store/user/selectors'

type ApplicationRow = {
  application: Application
  title: string
  company: string
  location: string
  quickApply: boolean
}

const statusFilters = ['All', ...Object.values(ApplicationStatus)] as const

function formatDate(date: string) {
  const [year, month, day] = date.split('-')
  return `${month}/${day}/${year.slice(-2)}`
}

function statusChip(status: ApplicationStatusType) {
  const colorByStatus: Record<ApplicationStatusType, { fg: string; bg: string }> =
    {
      Submitted: { fg: '#355375', bg: '#edf2f8' },
      'In Review': { fg: '#9a6900', bg: '#fff2c7' },
      Offer: { fg: '#478365', bg: '#dff0e6' },
      Rejected: { fg: '#b13c3c', bg: '#f8dddd' },
    }
  const colors = colorByStatus[status]

  return (
    <Chip
      label={status}
      size="small"
      sx={{
        color: colors.fg,
        bgcolor: colors.bg,
        fontWeight: 600,
        borderRadius: 1,
      }}
    />
  )
}

function ApplicationsPage() {
  const applications = useAppSelector(selectApplications)
  const jobs = useAppSelector(selectJobs)
  const { tutorial_enabled: isTutorialEnabled, tutorial_step: tutorialStep } =
    useAppSelector(selectUser)
  const dispatch = useAppDispatch()
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] =
    useState<(typeof statusFilters)[number]>('All')

  const rows = useMemo<ApplicationRow[]>(
    () =>
      applications.flatMap((application) => {
        const job = jobs.find((item) => item.id === application.jobId)
        return job
          ? [{
              application,
              title: job.title,
              company: job.company,
              location: job.location,
              quickApply: job.quickApply,
            }]
          : []
      }),
    [applications, jobs],
  )

  const filteredRows = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return rows.filter((row) => {
      const matchesQuery =
        !normalizedQuery ||
        row.title.toLowerCase().includes(normalizedQuery) ||
        row.company.toLowerCase().includes(normalizedQuery)
      const matchesStatus =
        statusFilter === 'All' || row.application.status === statusFilter
      return matchesQuery && matchesStatus
    })
  }, [query, rows, statusFilter])

  const columns: SortableTableColumn<ApplicationRow>[] = [
    {
      id: 'company',
      label: 'Company',
      getSortValue: (row) => row.company,
      renderCell: (row) => row.company,
    },
    {
      id: 'dateApplied',
      label: 'Date Applied (MM/DD/YY)',
      getSortValue: (row) => row.application.dateApplied,
      renderCell: (row) => formatDate(row.application.dateApplied),
    },
    {
      id: 'lastUpdated',
      label: 'Last Update',
      getSortValue: (row) => row.application.lastUpdated,
      renderCell: (row) =>
        `${formatDate(row.application.lastUpdated)} - ${row.application.updatedBy}`,
    },
    {
      id: 'status',
      label: 'Status',
      getSortValue: (row) => row.application.status,
      renderCell: (row) =>
        !row.quickApply ? (
          <TextField
            select
            size="small"
            value={row.application.status}
            onChange={(event) =>
              dispatch(
                updateApplicationStatus({
                  jobId: row.application.jobId,
                  status: event.target.value as ApplicationStatusType,
                }),
              )
            }
            aria-label={`Status for ${row.title}`}
            sx={{ minWidth: 128, bgcolor: 'common.white' }}
          >
            {Object.values(ApplicationStatus)
              .map((status) => (
                <MenuItem key={status} value={status}>
                  {status}
                </MenuItem>
              ))}
          </TextField>
        ) : (
          statusChip(row.application.status)
        ),
    },
  ]

  return (
    <Container
      maxWidth={false}
      sx={{
        px: { xs: 3, sm: 5, md: 7 },
        pt: { xs: 3, sm: 4 },
        pb: { xs: 5, sm: 7 },
      }}
    >
      {isTutorialEnabled && tutorialStep === 6 && (
        <StudentTutorialDialog
          step={6}
          onAction={() => dispatch(completeTutorial())}
          actionLabel="Finish tutorial"
        />
      )}
      <Typography
        component="h1"
        variant="h5"
        sx={{
          mb: 2,
          color: '#202a35',
          fontWeight: 700,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
        }}
      >
        Current Applications
      </Typography>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={2}
        sx={{ alignItems: { xs: 'stretch', md: 'center' }, mb: 2 }}
      >
        <TextField
          size="small"
          placeholder="Search job title or company..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          slotProps={{
            htmlInput: { 'aria-label': 'Search applications' },
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Search fontSize="small" />
                </InputAdornment>
              ),
            },
          }}
          sx={{ width: { xs: '100%', sm: 440 }, bgcolor: 'common.white' }}
        />
        <Stack
          direction="row"
          spacing={0.75}
          useFlexGap
          sx={{ alignItems: 'center', flexWrap: 'wrap' }}
        >
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            Status:
          </Typography>
          {statusFilters.map((status) => (
            <Chip
              key={status}
              label={status}
              onClick={() => setStatusFilter(status)}
              variant={statusFilter === status ? 'filled' : 'outlined'}
              sx={{
                bgcolor:
                  statusFilter === status ? '#304d72' : 'common.white',
                color: statusFilter === status ? 'common.white' : '#355375',
                borderColor: '#b8c8dc',
              }}
            />
          ))}
        </Stack>
      </Stack>
      <SortableTable<ApplicationRow>
        rows={filteredRows}
        getRowKey={(row) => row.application.jobId}
        firstColumn={{
          id: 'title',
          label: 'Job Title',
          getSortValue: (row) => row.title,
          renderCell: (row) => row.title,
          linkTo: (row) =>
            `/student/current-postings/${row.application.jobId}`,
        }}
        columns={columns}
        actionColumn={{
          label: 'Alerts',
          renderCell: (row) => (
            <IconButton
              aria-label={
                row.application.notificationsEnabled
                  ? 'Disable application alerts'
                  : 'Enable application alerts'
              }
              onClick={() =>
                dispatch(
                  toggleApplicationNotifications(row.application.jobId),
                )
              }
              sx={{ color: '#355375' }}
            >
              {row.application.notificationsEnabled ? (
                <Notifications />
              ) : (
                <NotificationsNone />
              )}
            </IconButton>
          ),
        }}
      />
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1.5 }}>
        Statuses are updated by the employer or the Career Centre. For
        applications made on an employer&apos;s site, you can update the status
        yourself.
      </Typography>
    </Container>
  )
}

export default ApplicationsPage

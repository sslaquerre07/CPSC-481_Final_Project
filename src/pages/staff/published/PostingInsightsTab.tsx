import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import { Link } from 'react-router-dom'
import type { Job } from '../../../store/jobs/types'
import type { StudentReport } from '../../../store/staff/types'
import { formatDate } from '../../student/postings/utils'
import ReportStatusChip from '../components/ReportStatusChip'

// Views and applications are illustrative: the prototype has no analytics backend.
function exampleCounts(jobId: string) {
  const seed = [...jobId].reduce((total, char) => total + char.charCodeAt(0), 0)
  return { views: 600 + ((seed * 37) % 900), applications: 12 + ((seed * 7) % 45) }
}

function lastSevenDays() {
  const end = new Date()
  const start = new Date(end)
  start.setDate(end.getDate() - 6)
  const format = (date: Date) =>
    `${String(date.getMonth() + 1).padStart(2, '0')}/${String(date.getDate()).padStart(2, '0')}/${String(date.getFullYear()).slice(-2)}`
  return `${format(start)}–${format(end)}`
}

function StatCard({ label, value, caption }: { label: string; value: string; caption: string }) {
  return (
    <Card variant="outlined" sx={{ flex: 1, borderColor: '#d5dde7', borderRadius: 1.5 }}>
      <CardContent>
        <Typography variant="body2" color="text.secondary">
          {label}
        </Typography>
        <Typography variant="h4" sx={{ fontWeight: 700, color: '#202a35' }}>
          {value}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {caption}
        </Typography>
      </CardContent>
    </Card>
  )
}

interface PostingInsightsTabProps {
  job: Job
  reports: StudentReport[]
}

function PostingInsightsTab({ job, reports }: PostingInsightsTabProps) {
  const { views, applications } = exampleCounts(job.id)
  const count = (status: StudentReport['status']) =>
    reports.filter((report) => report.status === status).length

  return (
    <Stack spacing={3}>
      <Box>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          sx={{ mb: 1.5, alignItems: { sm: 'center' }, justifyContent: 'space-between', gap: 1 }}
        >
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <Typography component="h2" variant="h6" sx={{ fontWeight: 700, color: '#202a35' }}>
              Posting performance
            </Typography>
            <Chip label="Example data" size="small" sx={{ borderRadius: 1, bgcolor: '#edf2f8', color: '#49698f' }} />
          </Stack>
          <Typography variant="body2" color="text.secondary">
            Last 7 days &middot; {lastSevenDays()}
          </Typography>
        </Stack>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
          <StatCard label="Views" value={views.toLocaleString()} caption="Posting views" />
          <StatCard label="Applications" value={String(applications)} caption="Submitted applications" />
          <StatCard
            label="Student reports"
            value={String(reports.length)}
            caption={`${count('Pending')} pending · ${count('Resolved')} resolved · ${count('Closed')} closed`}
          />
        </Stack>
      </Box>

      <Box>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          sx={{ mb: 1.5, alignItems: { sm: 'flex-end' }, justifyContent: 'space-between', gap: 1 }}
        >
          <Box>
            <Typography component="h2" variant="h6" sx={{ fontWeight: 700, color: '#202a35' }}>
              Student reports
            </Typography>
            <Typography variant="body2" color="text.secondary">
              For {job.title} at {job.company}
            </Typography>
          </Box>
          <Typography variant="body2" color="text.secondary">
            Pending {count('Pending')} &nbsp; Resolved {count('Resolved')} &nbsp; Closed {count('Closed')}
          </Typography>
        </Stack>
        <TableContainer component={Paper} variant="outlined" sx={{ borderColor: '#d5dde7', borderRadius: 2 }}>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: '#edf2f8' }}>
                {['Subject', 'Reported date', 'Status', 'Comments', 'Action'].map((heading) => (
                  <TableCell key={heading} sx={{ fontWeight: 600, color: '#202a35' }}>
                    {heading}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {reports.length > 0 ? (
                reports.map((report) => (
                  <TableRow key={report.id}>
                    <TableCell>{report.subject}</TableCell>
                    <TableCell>{formatDate(report.dateReported)}</TableCell>
                    <TableCell>
                      <ReportStatusChip status={report.status} />
                    </TableCell>
                    <TableCell>{report.comments.length}</TableCell>
                    <TableCell>
                      <Button
                        component={Link}
                        to={`/staff/reports/${report.id}`}
                        variant="outlined"
                        size="small"
                        sx={{ textTransform: 'none' }}
                      >
                        View report
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    No students have reported this posting.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Showing {reports.length} of {reports.length} reports for this posting
        </Typography>
      </Box>
    </Stack>
  )
}

export default PostingInsightsTab

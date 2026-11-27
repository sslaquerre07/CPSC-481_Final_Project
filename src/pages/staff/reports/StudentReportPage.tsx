import { useState } from 'react'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { selectJobById } from '../../../store/jobs/selectors'
import { resolveReport } from '../../../store/staff/reducer'
import { selectReportById } from '../../../store/staff/selectors'
import { formatDate } from '../../student/postings/utils'
import type { StaffNoticeState } from '../StaffTablePage'

export interface FromReportState {
  fromReportId?: string
}

function StudentReportPage() {
  const { reportId = '' } = useParams()
  const report = useAppSelector((state) => selectReportById(state, reportId))
  const job = useAppSelector((state) =>
    report ? selectJobById(state, report.jobId) : undefined,
  )
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [reply, setReply] = useState('')
  const [replySent, setReplySent] = useState(false)
  const [isResolving, setResolving] = useState(false)

  if (!report || (report.resolved && !isResolving)) {
    return <Navigate to="/staff/reports" replace />
  }

  const hasReply = reply.trim().length > 0

  const sendReply = () => {
    setReply('')
    setReplySent(true)
  }

  const replyAndResolve = () => {
    setResolving(true)
    navigate('/staff/reports', {
      state: {
        notice: `Your reply was sent and the report "${report.subject}" was resolved.`,
      } satisfies StaffNoticeState,
    })
    dispatch(resolveReport(report.id))
  }

  return (
    <Container
      maxWidth={false}
      sx={{
        px: { xs: 2, sm: 3, md: 5 },
        pt: { xs: 2, sm: 3 },
        pb: { xs: 4, sm: 5 },
      }}
    >
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{
          justifyContent: 'space-between',
          alignItems: { xs: 'stretch', sm: 'flex-start' },
          mb: 2,
        }}
      >
        <Box>
          <Typography
            component="h1"
            variant="h4"
            sx={{ color: '#202a35', fontWeight: 700 }}
          >
            Subject: {report.subject}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Position: {job?.title ?? 'Removed posting'} &nbsp;|&nbsp;{' '}
            {formatDate(report.dateReported)}
          </Typography>
        </Box>
        <Button
          component={Link}
          to={job ? `/staff/published/${job.id}` : '#'}
          state={{ fromReportId: report.id } satisfies FromReportState}
          disabled={!job}
          variant="outlined"
          sx={{ whiteSpace: 'nowrap' }}
        >
          View/Edit Posting
        </Button>
      </Stack>

      <Card
        variant="outlined"
        sx={{ borderColor: '#d5dde7', borderRadius: 1.5, bgcolor: 'white' }}
      >
        <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
          <Typography
            component="h2"
            variant="subtitle1"
            sx={{ mb: 1, color: '#202a35', fontWeight: 700 }}
          >
            Report Details:
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {report.details}
          </Typography>

          <Typography
            component="label"
            htmlFor="report-reply"
            variant="subtitle1"
            sx={{
              display: 'block',
              mt: 3,
              mb: 1,
              color: '#202a35',
              fontWeight: 700,
            }}
          >
            Reply:
          </Typography>
          {replySent && (
            <Alert
              severity="success"
              onClose={() => setReplySent(false)}
              sx={{ mb: 1.5 }}
            >
              Your reply was sent to the student. The report is still open.
            </Alert>
          )}
          <TextField
            id="report-reply"
            multiline
            minRows={5}
            fullWidth
            value={reply}
            onChange={(event) => {
              setReply(event.target.value)
              setReplySent(false)
            }}
            placeholder="Type your reply to the student..."
          />
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={1.5}
            sx={{ mt: 2, alignItems: { xs: 'stretch', sm: 'center' } }}
          >
            <Button variant="outlined" disabled={!hasReply} onClick={sendReply}>
              Reply
            </Button>
            <Button
              variant="contained"
              disabled={!hasReply}
              onClick={replyAndResolve}
              sx={{ bgcolor: '#304d72' }}
            >
              Reply & Resolve
            </Button>
          </Stack>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: 'block', mt: 1 }}
          >
            Reply sends your message and keeps the report open. Reply &
            Resolve sends your message and closes the report.
          </Typography>
        </CardContent>
      </Card>
    </Container>
  )
}

export default StudentReportPage

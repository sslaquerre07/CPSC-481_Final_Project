import { useState } from 'react'
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined'
import { CheckCircleOutlined } from '@mui/icons-material'
import {
  Box,
  Button,
  Card,
  Chip,
  Container,
  Divider,
  Link as MuiLink,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material'
import { nanoid } from '@reduxjs/toolkit'
import { Link, Navigate, useParams } from 'react-router-dom'
import ConfirmDialog from '../../../components/ConfirmDialog'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { selectJobById } from '../../../store/jobs/selectors'
import { addReportComment, setReportStatus } from '../../../store/staff/reducer'
import { selectReportById } from '../../../store/staff/selectors'
import type { ReportComment } from '../../../store/staff/types'
import { formatDate } from '../../student/postings/utils'
import ReportStatusChip from '../components/ReportStatusChip'
import type { FromReportState } from '../published/PublishedPostingPage'

const STAFF_NAME = 'Alex Morgan'

function formatTimestamp(iso: string) {
  const date = new Date(iso)
  const day = formatDate(iso.slice(0, 10))
  const time = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
  return `${day} at ${time}`
}

function localIsoNow() {
  const now = new Date()
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}:00`
}

function CommentItem({ comment, isNew }: { comment: ReportComment; isNew: boolean }) {
  return (
    <Box sx={{ px: 2.5, py: 2, bgcolor: isNew ? '#f2f8f4' : 'transparent' }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 0.75 }}>
        <Typography variant="body2" sx={{ fontWeight: 700, color: '#202a35' }}>
          {comment.author}
        </Typography>
        <Chip
          label={comment.role}
          size="small"
          sx={{ height: 20, borderRadius: 1, bgcolor: '#edf2f8', color: '#49698f', fontSize: '0.7rem' }}
        />
        {isNew && (
          <Chip
            label="Just sent"
            size="small"
            sx={{ height: 20, borderRadius: 1, bgcolor: '#e4f4ea', color: '#2e7d4f', fontSize: '0.7rem' }}
          />
        )}
        <Typography variant="caption" color="text.secondary" sx={{ ml: 'auto !important' }}>
          {formatTimestamp(comment.timestamp)}
        </Typography>
      </Stack>
      <Typography variant="body2" sx={{ color: '#455468', whiteSpace: 'pre-line' }}>
        {comment.text}
      </Typography>
    </Box>
  )
}

function StudentReportPage() {
  const { reportId = '' } = useParams()
  const report = useAppSelector((state) => selectReportById(state, reportId))
  const job = useAppSelector((state) => (report ? selectJobById(state, report.jobId) : undefined))
  const dispatch = useAppDispatch()
  const [reply, setReply] = useState('')
  const [feedback, setFeedback] = useState<'sent' | 'resolved' | null>(null)
  const [newCommentIds, setNewCommentIds] = useState<string[]>([])
  const [isResolveOpen, setResolveOpen] = useState(false)

  if (!report) {
    return <Navigate to="/staff/reports" replace />
  }

  const isLocked = report.status !== 'Pending'
  const hasReply = reply.trim().length > 0

  const postReply = () => {
    const comment: ReportComment = {
      id: `c-${nanoid(8)}`,
      author: STAFF_NAME,
      role: 'University administrator',
      timestamp: localIsoNow(),
      text: reply.trim(),
    }
    dispatch(addReportComment({ reportId: report.id, comment }))
    setNewCommentIds((ids) => [...ids, comment.id])
    setReply('')
  }

  const handleReply = () => {
    postReply()
    setFeedback('sent')
  }

  const handleReplyAndResolve = () => {
    setResolveOpen(false)
    postReply()
    dispatch(setReportStatus({ reportId: report.id, status: 'Resolved' }))
    setFeedback('resolved')
  }

  return (
    <Container
      maxWidth={false}
      sx={{ px: { xs: 2, sm: 3, md: 5 }, pt: { xs: 2, sm: 3 }, pb: { xs: 4, sm: 5 } }}
    >
      <MuiLink
        component={Link}
        to="/staff/reports"
        underline="hover"
        sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, mb: 1.5, fontWeight: 600, color: '#304d72' }}
      >
        <ArrowBackOutlinedIcon fontSize="small" />
        Back to Student Reports
      </MuiLink>

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{ justifyContent: 'space-between', alignItems: { sm: 'flex-start' }, mb: 2 }}
      >
        <Box>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
            <Typography component="h1" variant="h5" sx={{ color: '#202a35', fontWeight: 700 }}>
              Subject: {report.subject}
            </Typography>
            <ReportStatusChip status={report.status} />
          </Stack>
          <Typography variant="body2" color="text.secondary">
            {job?.title ?? report.jobTitle} &nbsp;|&nbsp; {formatDate(report.dateReported)}
          </Typography>
        </Box>
        <Tooltip title={job ? '' : 'This posting is not published right now.'}>
          <span>
            <Button
              component={Link}
              to={job ? `/staff/published/${job.id}` : '#'}
              state={{ fromReportId: report.id, reportSubject: report.subject } satisfies FromReportState}
              disabled={!job}
              variant="outlined"
              sx={{ whiteSpace: 'nowrap', textTransform: 'none', fontWeight: 600 }}
            >
              View/Edit Posting
            </Button>
          </span>
        </Tooltip>
      </Stack>

      <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#202a35' }}>
        Report Details:
      </Typography>
      <Typography variant="body2" sx={{ color: '#455468', mb: 3 }}>
        {report.details}
      </Typography>

      <Card variant="outlined" sx={{ borderColor: '#d5dde7', borderRadius: 1.5 }}>
        <Box sx={{ px: 2.5, py: 1.5, bgcolor: '#edf2f8' }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#202a35' }}>
            Comments{' '}
            <Box component="span" sx={{ color: 'text.secondary', fontWeight: 400 }}>
              ({report.comments.length})
            </Box>
          </Typography>
        </Box>
        {report.comments.map((comment, index) => (
          <Box key={comment.id}>
            {index > 0 && <Divider />}
            <CommentItem comment={comment} isNew={newCommentIds.includes(comment.id)} />
          </Box>
        ))}
        <Divider />
        <Box sx={{ px: 2.5, py: 2 }}>
          <Typography
            component="label"
            htmlFor="report-reply"
            variant="body2"
            sx={{ display: 'block', mb: 1, fontWeight: 700, color: '#202a35' }}
          >
            Reply to student
          </Typography>
          {isLocked ? (
            <Box
              sx={{ p: 2, borderRadius: 1, bgcolor: '#eceff3', color: 'text.secondary', border: '1px solid #d5dde7' }}
            >
              <Typography variant="body2">
                This report is {report.status.toLowerCase()}. New replies are closed.
              </Typography>
            </Box>
          ) : (
            <TextField
              id="report-reply"
              fullWidth
              multiline
              minRows={3}
              placeholder="Write a reply or share any additional details..."
              value={reply}
              onChange={(event) => {
                setReply(event.target.value)
                setFeedback(null)
              }}
            />
          )}

          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={2}
            sx={{ mt: 1.5, alignItems: { md: 'center' }, justifyContent: 'space-between' }}
          >
            {feedback ? (
              <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center', color: '#2e7d4f' }} role="status">
                <CheckCircleOutlined fontSize="small" />
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {feedback === 'sent'
                    ? 'Reply sent to the student. The report stays open (Pending).'
                    : 'Reply sent and report resolved. The student was notified and the report is now closed.'}
                </Typography>
              </Stack>
            ) : (
              <Typography variant="caption" color="text.secondary">
                {isLocked
                  ? 'Resolved and closed reports are locked for both the student and staff.'
                  : 'Reply sends your message and keeps the report open. Reply & Resolve sends it and closes the report.'}
              </Typography>
            )}
            {!isLocked && (
              <Stack direction="row" spacing={4} sx={{ flexShrink: 0 }}>
                <Button
                  variant="outlined"
                  disabled={!hasReply}
                  onClick={() => setResolveOpen(true)}
                  sx={{ textTransform: 'none', fontWeight: 600 }}
                >
                  Reply &amp; Resolve
                </Button>
                <Button
                  variant="contained"
                  disabled={!hasReply}
                  onClick={handleReply}
                  sx={{ bgcolor: '#304d72', textTransform: 'none', fontWeight: 600, px: 3 }}
                >
                  Reply
                </Button>
              </Stack>
            )}
          </Stack>
        </Box>
      </Card>

      <ConfirmDialog
        open={isResolveOpen}
        title="Reply and resolve this report?"
        confirmLabel="Reply & Resolve"
        onConfirm={handleReplyAndResolve}
        onCancel={() => setResolveOpen(false)}
      >
        Your reply will be sent and the report will be marked Resolved. The student is notified
        and no new replies can be added by either side.
      </ConfirmDialog>
    </Container>
  )
}

export default StudentReportPage

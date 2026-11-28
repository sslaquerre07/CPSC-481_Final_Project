import { Chip, Tooltip } from '@mui/material'
import type { ReportStatus } from '../../../store/staff/types'
import { reportStatusDescriptions } from './reportStatus'

const colors: Record<ReportStatus, { color: string; bgcolor: string }> = {
  Pending: { color: '#9a5b00', bgcolor: '#fff3d6' },
  Resolved: { color: '#2e7d4f', bgcolor: '#e4f4ea' },
  Closed: { color: '#596579', bgcolor: '#eceff3' },
}

function ReportStatusChip({ status }: { status: ReportStatus }) {
  return (
    <Tooltip title={reportStatusDescriptions[status]}>
      <Chip
        label={status}
        size="small"
        sx={{ fontWeight: 600, borderRadius: 1, ...colors[status] }}
      />
    </Tooltip>
  )
}

export default ReportStatusChip

import type { ReportStatus } from '../../../store/staff/types'

export const reportStatusDescriptions: Record<ReportStatus, string> = {
  Pending: 'Waiting for a staff response. Replies are still open.',
  Resolved: 'Staff answered the report and closed it. The student was notified.',
  Closed: 'Closed without a staff answer, for example a duplicate or withdrawn report.',
}

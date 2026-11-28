import type { VisaRequirement, YearOfStudy } from '../../types/job'
import type { RequiredDocument } from '../user/types'

export interface DraftPosting {
  id: string
  dateReceived: string
  title: string
  company: string
  location: string
  salary: number | null
  applicationDeadline: string
  eligibleYears: YearOfStudy[]
  eligiblePrograms: string[]
  visaRequirement: VisaRequirement | null
  quickApply: boolean
  requiredDocuments: RequiredDocument[]
  recruiterEmail: string
  applicationLink: string
  description: string
  requirements: string
  jobTags: string[]
}

export type ReportStatus = 'Pending' | 'Resolved' | 'Closed'

export interface ReportComment {
  id: string
  author: string
  role: 'Student' | 'University administrator'
  timestamp: string
  text: string
}

export interface StudentReport {
  id: string
  subject: string
  jobId: string
  jobTitle: string
  dateReported: string
  details: string
  status: ReportStatus
  comments: ReportComment[]
}

export interface StaffState {
  schemaVersion: number
  drafts: DraftPosting[]
  reports: StudentReport[]
}

import type { VisaRequirement, YearOfStudy } from '../../types/job'
import type { RequiredDocument } from '../user/types'

export interface ScreeningChecklist {
  legitimateCompany: boolean
  payAndHoursStated: boolean
  suitableForStudents: boolean
}

export interface PostingDraft {
  title: string
  company: string
  location: string
  salary: number | null
  startDate: string
  applicationDeadline: string
  description: string
  requirements: string
  jobTags: string[]
  screening: ScreeningChecklist
  eligibleYears: YearOfStudy[]
  eligiblePrograms: string[]
  visaRequirement: VisaRequirement | null
  requiredDocuments: RequiredDocument[]
}

export interface PendingPosting extends PostingDraft {
  id: string
  dateReceived: string
}

export interface StudentReport {
  id: string
  subject: string
  jobId: string
  dateReported: string
  details: string
  resolved: boolean
}

export interface StaffState {
  schemaVersion: number
  pendingPostings: PendingPosting[]
  reports: StudentReport[]
}

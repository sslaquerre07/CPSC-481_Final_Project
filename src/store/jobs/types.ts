import type { EntityState } from '@reduxjs/toolkit'
import type {
  JobType,
  VisaRequirement,
  YearOfStudy,
} from '../../types/job'
import type { RequiredDocument } from '../user/types'

export type { JobType } from '../../types/job'

export interface Job {
  id: string
  title: string
  type: JobType
  company: string
  postingDate: string
  applicationDeadline: string
  location: string
  saved: boolean
  programs: string[]
  yearsOfStudy: YearOfStudy[]
  minimumPay: number
  visaRequirement: VisaRequirement
  quickApply: boolean
  description: string[]
  qualifications: string[]
  jobTags: string[]
  requiredDocuments: RequiredDocument[]
  applicationLink?: string
  recruiterEmail?: string
}

export type JobsState = EntityState<Job, string> & { schemaVersion: number }

import { nanoid } from '@reduxjs/toolkit'
import type { Job } from '../../../store/jobs/types'
import type { DraftPosting } from '../../../store/staff/types'
import { jobTypes } from '../../../types/job'
import type { JobType } from '../../../types/job'

export function todayIsoDate() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

export function createEmptyDraft(): DraftPosting {
  return {
    id: `draft-${nanoid(8)}`,
    dateReceived: todayIsoDate(),
    title: '',
    company: '',
    location: '',
    salary: null,
    applicationDeadline: '',
    eligibleYears: [],
    eligiblePrograms: [],
    visaRequirement: null,
    quickApply: false,
    requiredDocuments: [],
    recruiterEmail: '',
    applicationLink: '',
    description: '',
    requirements: '',
    jobTags: [],
  }
}

export function draftFromJob(job: Job): DraftPosting {
  return {
    id: `draft-${nanoid(8)}`,
    dateReceived: todayIsoDate(),
    title: job.title,
    company: job.company,
    location: job.location,
    salary: job.minimumPay,
    applicationDeadline: job.applicationDeadline,
    eligibleYears: [...job.yearsOfStudy],
    eligiblePrograms: [...job.programs],
    visaRequirement: job.visaRequirement,
    quickApply: job.quickApply,
    requiredDocuments: [...job.requiredDocuments],
    recruiterEmail: job.recruiterEmail ?? '',
    applicationLink: job.applicationLink ?? '',
    description: job.description.join('\n\n'),
    requirements: job.qualifications.join('\n'),
    jobTags: job.jobTags.includes(job.type) ? [...job.jobTags] : [job.type, ...job.jobTags],
  }
}

export function getJobType(draft: DraftPosting): JobType | undefined {
  return jobTypes.find((type) => draft.jobTags.includes(type))
}

export type DraftField =
  | 'title'
  | 'company'
  | 'location'
  | 'salary'
  | 'applicationDeadline'
  | 'eligibleYears'
  | 'eligiblePrograms'
  | 'visaRequirement'
  | 'requiredDocuments'
  | 'recruiterEmail'
  | 'applicationLink'
  | 'description'
  | 'requirements'
  | 'jobTags'

export interface MissingField {
  field: DraftField
  label: string
  tab: 'overview' | 'details'
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Everything a student-facing posting needs before it can be published.
export function getMissingFields(draft: DraftPosting): MissingField[] {
  const missing: MissingField[] = []
  const add = (field: DraftField, label: string, tab: MissingField['tab']) =>
    missing.push({ field, label, tab })

  if (!draft.title.trim()) add('title', 'Job Title', 'overview')
  if (!draft.company.trim()) add('company', 'Company', 'overview')
  if (!draft.location.trim()) add('location', 'Location', 'overview')
  if (draft.salary === null || draft.salary <= 0) add('salary', 'Salary', 'overview')
  if (!draft.applicationDeadline) add('applicationDeadline', 'Application Deadline', 'overview')
  if (draft.eligibleYears.length === 0) add('eligibleYears', 'Eligible Years', 'overview')
  if (draft.eligiblePrograms.length === 0) add('eligiblePrograms', 'Eligible Programs', 'overview')
  if (!draft.visaRequirement) add('visaRequirement', 'Visa Requirement', 'overview')
  if (draft.quickApply) {
    if (draft.requiredDocuments.length === 0) {
      add('requiredDocuments', 'Required Documents', 'overview')
    }
    if (!emailPattern.test(draft.recruiterEmail.trim())) {
      add('recruiterEmail', 'a valid Recruiter email', 'overview')
    }
  } else if (!draft.applicationLink.trim()) {
    add('applicationLink', 'Application link/instructions', 'overview')
  }
  if (!draft.description.trim()) add('description', 'Job Description', 'details')
  if (!draft.requirements.trim()) add('requirements', 'Job Requirements', 'details')
  if (!getJobType(draft)) {
    add('jobTags', 'a job type tag (Internship, Full-Time or Part-Time)', 'details')
  }
  return missing
}

export function jobFromDraft(
  draft: DraftPosting,
  id: string,
  postingDate: string,
): Job {
  return {
    id,
    title: draft.title.trim(),
    type: getJobType(draft) ?? 'Full-Time',
    company: draft.company.trim(),
    postingDate,
    applicationDeadline: draft.applicationDeadline,
    location: draft.location.trim(),
    saved: false,
    programs: [...draft.eligiblePrograms],
    yearsOfStudy: [...draft.eligibleYears],
    minimumPay: draft.salary ?? 0,
    visaRequirement: draft.visaRequirement ?? 'Any',
    quickApply: draft.quickApply,
    description: draft.description
      .split(/\n\s*\n/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean),
    qualifications: draft.requirements
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean),
    jobTags: [...draft.jobTags],
    requiredDocuments: draft.quickApply ? [...draft.requiredDocuments] : [],
    recruiterEmail: draft.quickApply ? draft.recruiterEmail.trim() : undefined,
    applicationLink: draft.quickApply ? undefined : draft.applicationLink.trim(),
  }
}

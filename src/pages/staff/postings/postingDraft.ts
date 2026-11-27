import type { Job } from '../../../store/jobs/types'
import type { PendingPosting, PostingDraft } from '../../../store/staff/types'
import { jobTypes } from '../../../types/job'
import type { JobType } from '../../../types/job'

export const quickApplyTag = 'Quick Apply'

export function draftFromPendingPosting(posting: PendingPosting): PostingDraft {
  const { id: _id, dateReceived: _dateReceived, ...draft } = posting
  return draft
}

export function draftFromJob(job: Job): PostingDraft {
  const jobTags = job.jobTags.includes(job.type)
    ? [...job.jobTags]
    : [job.type, ...job.jobTags]

  return {
    title: job.title,
    company: job.company,
    location: job.location,
    salary: job.minimumPay,
    startDate: job.startDate,
    applicationDeadline: job.applicationDeadline,
    description: job.description.join('\n\n'),
    requirements: job.qualifications.join('\n'),
    jobTags: job.quickApply ? [...jobTags, quickApplyTag] : jobTags,
    screening: {
      legitimateCompany: true,
      payAndHoursStated: true,
      suitableForStudents: true,
    },
    eligibleYears: [...job.yearsOfStudy],
    eligiblePrograms: [...job.programs],
    visaRequirement: job.visaRequirement,
    requiredDocuments: [...job.requiredDocuments],
  }
}

function getJobType(draft: PostingDraft): JobType | undefined {
  return jobTypes.find((type) => draft.jobTags.includes(type))
}

export function getMissingItems(draft: PostingDraft): string[] {
  const missing: string[] = []
  const { screening } = draft

  if (
    !screening.legitimateCompany ||
    !screening.payAndHoursStated ||
    !screening.suitableForStudents
  ) {
    missing.push('complete the screening checklist')
  }
  if (draft.eligibleYears.length === 0) missing.push('eligible years')
  if (draft.eligiblePrograms.length === 0) missing.push('eligible programs')
  if (!draft.visaRequirement) missing.push('visa requirement')
  if (draft.requiredDocuments.length === 0) missing.push('required documents')
  if (!draft.title.trim()) missing.push('job title')
  if (!draft.company.trim()) missing.push('company')
  if (!draft.location.trim()) missing.push('location')
  if (draft.salary === null) missing.push('salary')
  if (!draft.startDate) missing.push('start date')
  if (!draft.applicationDeadline) missing.push('application deadline')
  if (!draft.description.trim()) missing.push('job description')
  if (!draft.requirements.trim()) missing.push('job requirements')
  if (!getJobType(draft)) {
    missing.push('a job type tag (Internship, Full-Time or Part-Time)')
  }

  return missing
}

export function jobFieldsFromDraft(
  draft: PostingDraft,
): Omit<Job, 'id' | 'saved' | 'postingDate'> {
  return {
    title: draft.title.trim(),
    type: getJobType(draft) ?? 'Full-Time',
    company: draft.company.trim(),
    applicationDeadline: draft.applicationDeadline,
    startDate: draft.startDate,
    location: draft.location.trim(),
    programs: [...draft.eligiblePrograms],
    yearsOfStudy: [...draft.eligibleYears],
    minimumPay: draft.salary ?? 0,
    visaRequirement: draft.visaRequirement ?? 'Any',
    quickApply: draft.jobTags.includes(quickApplyTag),
    description: draft.description
      .split(/\n\s*\n/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean),
    qualifications: draft.requirements
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean),
    jobTags: draft.jobTags.filter((tag) => tag !== quickApplyTag),
    requiredDocuments: [...draft.requiredDocuments],
  }
}

export function todayIsoDate() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

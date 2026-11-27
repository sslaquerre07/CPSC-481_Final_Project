export type JobType = 'Internship' | 'Full-Time' | 'Part-Time'

export const jobTypes: JobType[] = ['Internship', 'Full-Time', 'Part-Time']

export type YearOfStudy =
  | '1st'
  | '2nd'
  | '3rd'
  | '4th'
  | '5th+'
  | 'Graduate'
  | 'Doctoral'

export const yearOfStudyOptions: YearOfStudy[] = [
  '1st',
  '2nd',
  '3rd',
  '4th',
  '5th+',
  'Graduate',
  'Doctoral',
]

export type VisaRequirement = 'Canadian/PR' | 'International' | 'Any'

export const visaRequirementOptions: VisaRequirement[] = [
  'Canadian/PR',
  'International',
  'Any',
]

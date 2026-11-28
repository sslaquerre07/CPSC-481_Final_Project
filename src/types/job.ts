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

// Staff pick years as 1st / 2nd / 3rd / 4th+, where 4th+ covers every later year.
export const fourthPlusYears: YearOfStudy[] = ['4th', '5th+', 'Graduate', 'Doctoral']

export const staffYearOptions: { label: string; years: YearOfStudy[] }[] = [
  { label: '1st', years: ['1st'] },
  { label: '2nd', years: ['2nd'] },
  { label: '3rd', years: ['3rd'] },
  { label: '4th+', years: fourthPlusYears },
]

export function joinWithAnd(items: string[]) {
  if (items.length < 2) {
    return items[0] ?? ''
  }
  return `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`
}

export function formatYears(years: readonly YearOfStudy[]) {
  const hasFourthPlus = fourthPlusYears.every((year) => years.includes(year))
  const labels = hasFourthPlus
    ? [...years.filter((year) => !fourthPlusYears.includes(year)), '4th+']
    : [...years]
  return labels.length === 1 ? `${labels[0]} year` : joinWithAnd(labels)
}

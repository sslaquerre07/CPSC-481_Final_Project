export const ApplicationStatus = {
  Submitted: 'Submitted',
  InReview: 'In Review',
  Offer: 'Offer',
  Rejected: 'Rejected',
} as const

export type ApplicationStatus =
  (typeof ApplicationStatus)[keyof typeof ApplicationStatus]

export interface Application {
  jobId: string
  dateApplied: string
  lastUpdated: string
  updatedBy: 'Quick Apply' | 'Employer' | 'Career Centre'
  status: ApplicationStatus
  notificationsEnabled: boolean
}

export interface ApplicationsState {
  schemaVersion: number
  applications: Application[]
}

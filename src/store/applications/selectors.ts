import type { RootState } from '../index'

export const selectApplications = (state: RootState) =>
  state.applications.applications
export const selectApplicationByJobId = (
  state: RootState,
  jobId: string,
) =>
  state.applications.applications.find(
    (application) => application.jobId === jobId,
  )

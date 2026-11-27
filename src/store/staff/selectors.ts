import type { RootState } from '../index'

export const selectPendingPostings = (state: RootState) =>
  state.staff.pendingPostings

export const selectPendingPostingById = (state: RootState, id: string) =>
  state.staff.pendingPostings.find((posting) => posting.id === id)

export const selectReports = (state: RootState) => state.staff.reports

export const selectReportById = (state: RootState, id: string) =>
  state.staff.reports.find((report) => report.id === id)

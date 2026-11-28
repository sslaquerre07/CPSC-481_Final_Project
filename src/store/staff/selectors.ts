import type { RootState } from '../index'

export const selectDrafts = (state: RootState) => state.staff.drafts

export const selectDraftById = (state: RootState, id: string) =>
  state.staff.drafts.find((draft) => draft.id === id)

export const selectReports = (state: RootState) => state.staff.reports

export const selectReportById = (state: RootState, id: string) =>
  state.staff.reports.find((report) => report.id === id)


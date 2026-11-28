import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import draftsSeed from '../../data/drafts.json'
import reportsSeed from '../../data/reports.json'
import type {
  DraftPosting,
  ReportComment,
  ReportStatus,
  StaffState,
  StudentReport,
} from './types'

export const staffSchemaVersion = 2

const initialState: StaffState = {
  schemaVersion: staffSchemaVersion,
  drafts: draftsSeed as DraftPosting[],
  reports: reportsSeed as StudentReport[],
}

const staffSlice = createSlice({
  name: 'staff',
  initialState,
  reducers: {
    saveDraft: (state, action: PayloadAction<DraftPosting>) => {
      const index = state.drafts.findIndex(({ id }) => id === action.payload.id)
      if (index === -1) {
        state.drafts.unshift(action.payload)
      } else {
        state.drafts[index] = action.payload
      }
    },
    removeDraft: (state, action: PayloadAction<string>) => {
      state.drafts = state.drafts.filter(({ id }) => id !== action.payload)
    },
    addReportComment: (
      state,
      action: PayloadAction<{ reportId: string; comment: ReportComment }>,
    ) => {
      const report = state.reports.find(({ id }) => id === action.payload.reportId)
      report?.comments.push(action.payload.comment)
    },
    setReportStatus: (
      state,
      action: PayloadAction<{ reportId: string; status: ReportStatus }>,
    ) => {
      const report = state.reports.find(({ id }) => id === action.payload.reportId)
      if (report) {
        report.status = action.payload.status
      }
    },
  },
})

export const { addReportComment, removeDraft, saveDraft, setReportStatus } =
  staffSlice.actions
export default staffSlice.reducer

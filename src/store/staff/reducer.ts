import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import pendingPostingsSeed from '../../data/pendingPostings.json'
import reportsSeed from '../../data/reports.json'
import type { PendingPosting, StaffState, StudentReport } from './types'

export const staffSchemaVersion = 1

const initialState: StaffState = {
  schemaVersion: staffSchemaVersion,
  pendingPostings: pendingPostingsSeed as PendingPosting[],
  reports: reportsSeed as StudentReport[],
}

const staffSlice = createSlice({
  name: 'staff',
  initialState,
  reducers: {
    removePendingPosting: (state, action: PayloadAction<string>) => {
      state.pendingPostings = state.pendingPostings.filter(
        (posting) => posting.id !== action.payload,
      )
    },
    resolveReport: (state, action: PayloadAction<string>) => {
      const report = state.reports.find(({ id }) => id === action.payload)
      if (report) {
        report.resolved = true
      }
    },
  },
})

export const { removePendingPosting, resolveReport } = staffSlice.actions
export default staffSlice.reducer

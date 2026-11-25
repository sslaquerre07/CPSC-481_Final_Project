import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type {
  Application,
  ApplicationStatus,
  ApplicationsState,
} from './types'

const initialState: ApplicationsState = {
  schemaVersion: 4,
  applications: [],
}

const applicationsSlice = createSlice({
  name: 'applications',
  initialState,
  reducers: {
    upsertApplication: (
      state,
      action: PayloadAction<Application>,
    ) => {
      const existing = state.applications.find(
        (application) => application.jobId === action.payload.jobId,
      )
      if (existing) {
        Object.assign(existing, action.payload)
      } else {
        state.applications.push(action.payload)
      }
    },
    updateApplicationStatus: (
      state,
      action: PayloadAction<{ jobId: string; status: ApplicationStatus }>,
    ) => {
      const application = state.applications.find(
        (item) => item.jobId === action.payload.jobId,
      )
      if (application) {
        application.status = action.payload.status
        application.lastUpdated = new Date().toISOString().slice(0, 10)
        application.updatedBy = 'Career Centre'
      }
    },
    toggleApplicationNotifications: (
      state,
      action: PayloadAction<string>,
    ) => {
      const application = state.applications.find(
        (item) => item.jobId === action.payload,
      )
      if (application) {
        application.notificationsEnabled =
          !application.notificationsEnabled
      }
    },
  },
})

export const {
  toggleApplicationNotifications,
  updateApplicationStatus,
  upsertApplication,
} = applicationsSlice.actions
export default applicationsSlice.reducer

import { combineReducers, configureStore } from '@reduxjs/toolkit'
import jobsReducer from './jobs/reducer'
import type { JobsState } from './jobs/types'
import applicationsReducer from './applications/reducer'
import type { ApplicationsState } from './applications/types'
import userReducer from './user/reducer'
import staffReducer, { staffSchemaVersion } from './staff/reducer'
import type { StaffState } from './staff/types'
import {
  applicationsStorageKey,
  jobsStorageKey,
  loadState,
  saveState,
  staffStorageKey,
} from './persistence'

const rootReducer = combineReducers({
  jobs: jobsReducer,
  applications: applicationsReducer,
  user: userReducer,
  staff: staffReducer,
})

export type RootState = ReturnType<typeof rootReducer>

const persistedState = loadState<RootState>()
const persistedJobs = loadState<JobsState>(jobsStorageKey)
const persistedApplications = loadState<ApplicationsState>(applicationsStorageKey)
const persistedStaff = loadState<StaffState>(staffStorageKey)
const isValidPersistedJobs = (
  state: Partial<JobsState> | undefined,
): state is JobsState =>
  state?.schemaVersion === 7 &&
  Array.isArray(state.ids) &&
  typeof state.entities === 'object' &&
  state.entities !== null
const isValidPersistedApplications = (
  state: Partial<ApplicationsState> | undefined,
): state is ApplicationsState =>
  state?.schemaVersion === 4 &&
  Array.isArray(state.applications)
const isValidPersistedStaff = (
  state: Partial<StaffState> | undefined,
): state is StaffState =>
  state?.schemaVersion === staffSchemaVersion &&
  Array.isArray(state.pendingPostings) &&
  Array.isArray(state.reports)

export const store = configureStore({
  reducer: rootReducer,
  preloadedState: {
    user: persistedState?.user,
    jobs: isValidPersistedJobs(persistedJobs) ? persistedJobs : undefined,
    applications: isValidPersistedApplications(persistedApplications)
      ? persistedApplications
      : undefined,
    staff: isValidPersistedStaff(persistedStaff) ? persistedStaff : undefined,
  },
})

store.subscribe(() => {
  const state = store.getState()
  saveState({ user: state.user })
  saveState(state.jobs, jobsStorageKey)
  saveState(state.applications, applicationsStorageKey)
  saveState(state.staff, staffStorageKey)
})

export type AppDispatch = typeof store.dispatch

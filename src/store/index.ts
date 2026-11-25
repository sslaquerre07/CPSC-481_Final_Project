import { combineReducers, configureStore } from '@reduxjs/toolkit'
import jobsReducer from './jobs/reducer'
import type { JobsState } from './jobs/types'
import applicationsReducer from './applications/reducer'
import type { ApplicationsState } from './applications/types'
import userReducer from './user/reducer'
import {
  applicationsStorageKey,
  jobsStorageKey,
  loadState,
  saveState,
} from './persistence'

const rootReducer = combineReducers({
  jobs: jobsReducer,
  applications: applicationsReducer,
  user: userReducer,
})

export type RootState = ReturnType<typeof rootReducer>

const persistedState = loadState<RootState>()
const persistedJobs = loadState<JobsState>(jobsStorageKey)
const persistedApplications = loadState<ApplicationsState>(applicationsStorageKey)
const isValidPersistedJobs = (
  state: Partial<JobsState> | undefined,
): state is JobsState =>
  state?.schemaVersion === 5 &&
  Array.isArray(state.ids) &&
  typeof state.entities === 'object' &&
  state.entities !== null
const isValidPersistedApplications = (
  state: Partial<ApplicationsState> | undefined,
): state is ApplicationsState =>
  state?.schemaVersion === 4 &&
  Array.isArray(state.applications)

export const store = configureStore({
  reducer: rootReducer,
  preloadedState: {
    user: persistedState?.user,
    jobs: isValidPersistedJobs(persistedJobs) ? persistedJobs : undefined,
    applications: isValidPersistedApplications(persistedApplications)
      ? persistedApplications
      : undefined,
  },
})

store.subscribe(() => {
  const state = store.getState()
  saveState({ user: state.user })
  saveState(state.jobs, jobsStorageKey)
  saveState(state.applications, applicationsStorageKey)
})

export type AppDispatch = typeof store.dispatch

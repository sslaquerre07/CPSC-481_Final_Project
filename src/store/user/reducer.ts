import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction, UnknownAction } from '@reduxjs/toolkit'
import { RequiredDocument } from './types'
import type {
  ContactInfo,
  JobPreferences,
  PersonalInfo,
  TutorialStep,
  UserState,
} from './types'

const initialState: UserState = {
  personal_info: {
    name: 'Steven Smith',
    location: 'Calgary, AB',
    program: '',
  },
  documents: [
    {
      file_title: RequiredDocument.Resume,
      file_name: 'SteveResume.pdf',
      isCustom: false,
    },
    {
      file_title: RequiredDocument.Transcript,
      file_name: '',
      isCustom: false,
    },
    {
      file_title: RequiredDocument.CoverLetter,
      file_name: '',
      isCustom: false,
    },
  ],
  contact_info: { notifications_enabled: false },
  job_preferences: {
    work_types: [],
    willing_to_relocate: null,
    require_work_permit: null,
    year_of_study: null,
    program: '',
    preferred_location: '',
    minimum_pay: null,
    quick_apply_only: false,
  },
  tutorial_enabled: true,
  tutorial_step: 1,
  tutorial_completed: false,
}

function isTutorialStep(value: unknown): value is TutorialStep {
  return (
    value === 1 ||
    value === 2 ||
    value === 3 ||
    value === 4 ||
    value === 5 ||
    value === 6
  )
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    updatePersonalInfo: (
      state,
      action: PayloadAction<{ field: keyof PersonalInfo; value: string }>,
    ) => {
      state.personal_info[action.payload.field] = action.payload.value
    },
    setContactInfo: (state, action: PayloadAction<ContactInfo>) => {
      state.contact_info = action.payload
    },
    setJobPreferences: (state, action: PayloadAction<JobPreferences>) => {
      state.job_preferences = action.payload
    },
    setTutorialEnabled: (state, action: PayloadAction<boolean>) => {
      state.tutorial_enabled = action.payload
    },
    completeTutorial: (state) => {
      state.tutorial_enabled = false
      state.tutorial_completed = true
    },
    advanceTutorial: (
      state,
      action: PayloadAction<{ from: TutorialStep; to: TutorialStep }>,
    ) => {
      if (
        state.tutorial_enabled &&
        state.tutorial_step === action.payload.from
      ) {
        state.tutorial_step = action.payload.to
      }
    },
    saveRequiredDocument: (
      state,
      action: PayloadAction<{ file_title: RequiredDocument; file_name: string }>,
    ) => {
      const existingDocument = state.documents.find(
        ({ file_title }) => file_title === action.payload.file_title,
      )

      if (existingDocument) {
        existingDocument.file_name = action.payload.file_name
        existingDocument.isCustom = false
      } else {
        state.documents.push({
          ...action.payload,
          isCustom: false,
        })
      }
    },
    updateDocument: (
      state,
      action: PayloadAction<{
        index: number
        field: 'file_title' | 'file_name'
        value: string
      }>,
    ) => {
      const document = state.documents[action.payload.index]
      if (document && (action.payload.field !== 'file_title' || document.isCustom)) {
        document[action.payload.field] = action.payload.value
      }
    },
    addDocument: (state) => {
      state.documents.push({
        file_title: '',
        file_name: '',
        isCustom: true,
      })
    },
    removeCustomDocument: (state, action: PayloadAction<number>) => {
      if (state.documents[action.payload]?.isCustom) {
        state.documents.splice(action.payload, 1)
      }
    },
  },
})

function userReducer(
  state: UserState | undefined,
  action: UnknownAction,
): UserState {
  if (state === undefined) {
    return userSlice.reducer(state, action)
  }

  const needsMigration =
    !state.contact_info ||
    !state.job_preferences ||
    typeof state.tutorial_enabled !== 'boolean' ||
    !isTutorialStep(state.tutorial_step) ||
    typeof state.tutorial_completed !== 'boolean' ||
    state.documents.some((document) => typeof document.isCustom !== 'boolean')

  if (!needsMigration) {
    return userSlice.reducer(state, action)
  }

  const migratedState: UserState = {
    ...initialState,
    ...state,
    personal_info: { ...initialState.personal_info, ...state.personal_info },
    documents: state.documents.map((document, index) => ({
      ...document,
      isCustom:
        typeof document.isCustom === 'boolean'
          ? document.isCustom
          : index >= Object.values(RequiredDocument).length,
    })),
    contact_info: state.contact_info ?? initialState.contact_info,
    job_preferences: {
      ...initialState.job_preferences,
      ...state.job_preferences,
    },
    tutorial_enabled:
      typeof state.tutorial_enabled === 'boolean'
        ? state.tutorial_enabled
        : initialState.tutorial_enabled,
    tutorial_step: isTutorialStep(state.tutorial_step)
      ? state.tutorial_step
      : initialState.tutorial_step,
    tutorial_completed:
      typeof state.tutorial_completed === 'boolean'
        ? state.tutorial_completed
        : state.tutorial_enabled === false && state.tutorial_step === 6,
  }

  return userSlice.reducer(migratedState, action)
}

export const {
  addDocument,
  advanceTutorial,
  completeTutorial,
  removeCustomDocument,
  saveRequiredDocument,
  setTutorialEnabled,
  setContactInfo,
  setJobPreferences,
  updateDocument,
  updatePersonalInfo,
} = userSlice.actions
export default userReducer

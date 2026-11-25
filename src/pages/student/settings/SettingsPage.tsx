import { useState } from 'react'
import { Container, Stack, Tab, Tabs } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import StudentTutorialDialog from '../../../components/StudentTutorialDialog'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { selectUser } from '../../../store/user/selectors'
import { advanceTutorial } from '../../../store/user/reducer'
import DocumentsSection from './DocumentsSection'
import PersonalInfoSection from './PersonalInfoSection'
import PreferencesSection from './PreferencesSection'

type SettingsTab = 'materials' | 'preferences'

function SettingsPage() {
  const [selectedTab, setSelectedTab] = useState<SettingsTab>('materials')
  const [preferencesSavedCount, setPreferencesSavedCount] = useState(0)
  const [stepOneModalDismissed, setStepOneModalDismissed] = useState(false)
  const [stepTwoModalDismissed, setStepTwoModalDismissed] = useState(false)
  const { tutorial_enabled: isTutorialEnabled, tutorial_step: tutorialStep } =
    useAppSelector(selectUser)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const shouldShowTutorial =
    isTutorialEnabled &&
    ((tutorialStep === 1 &&
      selectedTab === 'materials' &&
      !stepOneModalDismissed) ||
      (tutorialStep === 2 &&
        selectedTab === 'preferences' &&
        !stepTwoModalDismissed) ||
      (tutorialStep === 3 && preferencesSavedCount > 0))

  return (
    <Container
      maxWidth={false}
      sx={{
        px: { xs: 2, sm: 3, md: 5 },
        pt: { xs: 2, sm: 3 },
        pb: { xs: 3, sm: 4 },
      }}
    >
      <Tabs
        value={selectedTab}
        onChange={(_, value: SettingsTab) => setSelectedTab(value)}
        aria-label="Settings sections"
        sx={{
          mb: 1.5,
          minHeight: 'auto',
          '& .MuiTabs-indicator': { display: 'none' },
        }}
      >
        <Tab
          value="materials"
          label="Application Materials"
          disableRipple
          sx={{
            minHeight: 'auto',
            px: 1.5,
            py: 0.75,
            mr: 1,
            border: '1px solid transparent',
            borderRadius: 1,
            color: '#596579',
            fontSize: '0.75rem',
            fontWeight: 700,
            '&.Mui-selected': {
              color: '#304d72',
              borderColor: '#304d72',
            },
          }}
        />
        <Tab
          value="preferences"
          label="Preferences"
          disableRipple
          sx={{
            minHeight: 'auto',
            px: 1.5,
            py: 0.75,
            mr: 1,
            border: '1px solid transparent',
            borderRadius: 1,
            color: '#596579',
            fontSize: '0.75rem',
            fontWeight: 700,
            '&.Mui-selected': {
              color: '#304d72',
              borderColor: '#304d72',
            },
            ...(isTutorialEnabled &&
            tutorialStep === 2 &&
            selectedTab !== 'preferences'
              ? {
                  outline: '3px solid #e4a927',
                  outlineOffset: 2,
                  boxShadow: '0 0 0 6px rgba(240, 191, 88, 0.3)',
                  bgcolor: '#fff2c7',
                }
              : {}),
          }}
        />
      </Tabs>
      {shouldShowTutorial && (
        <StudentTutorialDialog
          key={
            tutorialStep === 3
              ? `step-3-save-${preferencesSavedCount}`
              : `${tutorialStep}-${selectedTab}`
          }
          step={tutorialStep}
          onDismiss={
            tutorialStep === 1
              ? () => setStepOneModalDismissed(true)
              : tutorialStep === 2
                ? () => setStepTwoModalDismissed(true)
                : tutorialStep === 3
                  ? () => dispatch(advanceTutorial({ from: 3, to: 4 }))
                  : undefined
          }
          onAction={
            tutorialStep === 3
              ? () => navigate('/student/current-postings')
              : undefined
          }
          actionLabel={tutorialStep === 3 ? 'Go to postings' : undefined}
        />
      )}
      {selectedTab === 'materials' && (
        <Stack spacing={1.5}>
          <PersonalInfoSection />
          <DocumentsSection
            highlighted={
              isTutorialEnabled &&
              tutorialStep === 1 &&
              stepOneModalDismissed
            }
          />
        </Stack>
      )}
      {selectedTab === 'preferences' && (
        <PreferencesSection
          highlightJobPreferences={
            isTutorialEnabled &&
            tutorialStep === 2 &&
            stepTwoModalDismissed
          }
          onPreferencesSaved={() => {
            if (
              isTutorialEnabled &&
              (tutorialStep === 2 || tutorialStep === 3)
            ) {
              setPreferencesSavedCount((count) => count + 1)
            }
          }}
        />
      )}
    </Container>
  )
}

export default SettingsPage

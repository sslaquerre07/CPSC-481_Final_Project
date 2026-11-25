import { Stack } from '@mui/material'
import ContactPreferencesSection from './ContactPreferencesSection'
import JobPreferencesSection from './JobPreferencesSection'

interface PreferencesSectionProps {
  highlightJobPreferences: boolean
  onPreferencesSaved: () => void
}

function PreferencesSection({
  highlightJobPreferences,
  onPreferencesSaved,
}: PreferencesSectionProps) {
  return (
    <Stack spacing={1.5}>
      <ContactPreferencesSection />
      <JobPreferencesSection
        highlighted={highlightJobPreferences}
        onPreferencesSaved={onPreferencesSaved}
      />
    </Stack>
  )
}

export default PreferencesSection

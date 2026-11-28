import { Box, Stack, TextField } from '@mui/material'
import type { DraftPosting } from '../../../store/staff/types'
import { jobTypes } from '../../../types/job'
import ChipListField from '../components/ChipListField'
import DraftField from './DraftField'
import type { DraftField as DraftFieldName } from './draftUtils'

const jobTagOptions = [...jobTypes, 'Hybrid', 'Remote', 'On-site']

interface DraftDetailsTabProps {
  draft: DraftPosting
  errors: Set<DraftFieldName>
  onChange: (draft: DraftPosting) => void
}

function DraftDetailsTab({ draft, errors, onChange }: DraftDetailsTabProps) {
  return (
    <Stack spacing={2.5}>
      <DraftField
        label="Job Description"
        htmlFor="draft-description"
        required
        error={errors.has('description')}
        helper="Separate paragraphs with a blank line."
      >
        <TextField
          id="draft-description"
          fullWidth
          multiline
          minRows={5}
          value={draft.description}
          error={errors.has('description')}
          onChange={(event) => onChange({ ...draft, description: event.target.value })}
          sx={{ bgcolor: 'common.white' }}
        />
      </DraftField>
      <DraftField
        label="Job Requirements"
        htmlFor="draft-requirements"
        required
        error={errors.has('requirements')}
        helper="Put each requirement on its own line."
      >
        <TextField
          id="draft-requirements"
          fullWidth
          multiline
          minRows={5}
          value={draft.requirements}
          error={errors.has('requirements')}
          onChange={(event) => onChange({ ...draft, requirements: event.target.value })}
          sx={{ bgcolor: 'common.white' }}
        />
      </DraftField>
      <DraftField
        label="Job Tags"
        id="draft-tags-label"
        error={errors.has('jobTags')}
        helper="Include Internship, Full-Time or Part-Time to set the job type."
      >
        <Box role="group" aria-labelledby="draft-tags-label">
          <ChipListField
            label="Job tag"
            values={draft.jobTags}
            options={jobTagOptions}
            freeSolo
            onChange={(jobTags) => onChange({ ...draft, jobTags })}
          />
        </Box>
      </DraftField>
    </Stack>
  )
}

export default DraftDetailsTab

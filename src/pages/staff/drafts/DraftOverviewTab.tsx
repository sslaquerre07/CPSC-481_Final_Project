import {
  Box,
  FormControlLabel,
  InputAdornment,
  Radio,
  RadioGroup,
  Stack,
  Switch,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material'
import selectionToggleGroupSx from '../../student/settings/selectionToggleGroupSx'
import { RequiredDocument } from '../../../store/user/types'
import type { DraftPosting } from '../../../store/staff/types'
import { staffYearOptions, visaRequirementOptions } from '../../../types/job'
import type { VisaRequirement } from '../../../types/job'
import ChipListField from '../components/ChipListField'
import DraftField from './DraftField'
import type { DraftField as DraftFieldName } from './draftUtils'

const requiredDocumentOptions = Object.values(RequiredDocument)

interface DraftOverviewTabProps {
  draft: DraftPosting
  errors: Set<DraftFieldName>
  programOptions: string[]
  onChange: (draft: DraftPosting) => void
}

function DraftOverviewTab({
  draft,
  errors,
  programOptions,
  onChange,
}: DraftOverviewTabProps) {
  const set = <Key extends keyof DraftPosting>(key: Key, value: DraftPosting[Key]) =>
    onChange({ ...draft, [key]: value })

  const textInput = (
    key: 'title' | 'company' | 'location' | 'recruiterEmail',
    label: string,
    placeholder?: string,
  ) => (
    <DraftField label={label} htmlFor={`draft-${key}`} required error={errors.has(key)}>
      <TextField
        id={`draft-${key}`}
        fullWidth
        size="small"
        value={draft[key]}
        placeholder={placeholder}
        error={errors.has(key)}
        onChange={(event) => set(key, event.target.value)}
        sx={{ bgcolor: 'common.white' }}
      />
    </DraftField>
  )

  const selectedYearLabels = staffYearOptions
    .filter((option) => option.years.some((year) => draft.eligibleYears.includes(year)))
    .map((option) => option.label)

  return (
    <Stack spacing={2}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
          columnGap: 4,
          rowGap: 2,
        }}
      >
        {textInput('title', 'Job Title')}
        {textInput('company', 'Company')}
        {textInput('location', 'Location')}
        <DraftField label="Salary" htmlFor="draft-salary" required error={errors.has('salary')}>
          <TextField
            id="draft-salary"
            fullWidth
            size="small"
            type="number"
            value={draft.salary ?? ''}
            error={errors.has('salary')}
            onChange={(event) =>
              set('salary', event.target.value === '' ? null : Number(event.target.value))
            }
            slotProps={{
              htmlInput: { min: 0 },
              input: {
                startAdornment: <InputAdornment position="start">$</InputAdornment>,
                endAdornment: <InputAdornment position="end">/hr</InputAdornment>,
              },
            }}
            sx={{ bgcolor: 'common.white' }}
          />
        </DraftField>
        <DraftField
          label="Eligible Years"
          id="draft-years-label"
          required
          error={errors.has('eligibleYears')}
        >
          <ToggleButtonGroup
            value={selectedYearLabels}
            onChange={(_, labels: string[]) =>
              set(
                'eligibleYears',
                staffYearOptions
                  .filter((option) => labels.includes(option.label))
                  .flatMap((option) => option.years),
              )
            }
            size="small"
            aria-labelledby="draft-years-label"
            sx={selectionToggleGroupSx}
          >
            {staffYearOptions.map((option) => (
              <ToggleButton key={option.label} value={option.label} sx={{ textTransform: 'none', px: 1.75 }}>
                {option.label}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        </DraftField>
        <DraftField
          label="Application Deadline"
          htmlFor="draft-deadline"
          required
          error={errors.has('applicationDeadline')}
        >
          <TextField
            id="draft-deadline"
            fullWidth
            size="small"
            type="date"
            value={draft.applicationDeadline}
            error={errors.has('applicationDeadline')}
            onChange={(event) => set('applicationDeadline', event.target.value)}
            sx={{ bgcolor: 'common.white' }}
          />
        </DraftField>
      </Box>

      <DraftField
        label="Eligible Programs"
        id="draft-programs-label"
        required
        error={errors.has('eligiblePrograms')}
      >
        <Box role="group" aria-labelledby="draft-programs-label">
          <ChipListField
            label="Eligible program"
            values={draft.eligiblePrograms}
            options={programOptions}
            freeSolo
            onChange={(programs) => set('eligiblePrograms', programs)}
          />
        </Box>
      </DraftField>

      <DraftField
        label="Visa Requirement"
        id="draft-visa-label"
        required
        error={errors.has('visaRequirement')}
      >
        <RadioGroup
          row
          aria-labelledby="draft-visa-label"
          value={draft.visaRequirement ?? ''}
          onChange={(event) => set('visaRequirement', event.target.value as VisaRequirement)}
        >
          {visaRequirementOptions.map((option) => (
            <FormControlLabel
              key={option}
              value={option}
              control={<Radio size="small" />}
              label={option}
            />
          ))}
        </RadioGroup>
      </DraftField>

      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
        <Typography component="label" htmlFor="draft-quick-apply" variant="body2" sx={{ fontWeight: 700 }}>
          Quick Apply?
        </Typography>
        <Switch
          id="draft-quick-apply"
          checked={draft.quickApply}
          onChange={(event) => set('quickApply', event.target.checked)}
        />
        <Typography variant="caption" color="text.secondary">
          {draft.quickApply
            ? 'Students apply in Career Search with their saved documents.'
            : 'Students apply on the employer’s site.'}
        </Typography>
      </Stack>

      {draft.quickApply ? (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
            columnGap: 4,
            rowGap: 2,
          }}
        >
          <DraftField
            label="Required Documents"
            id="draft-documents-label"
            required
            error={errors.has('requiredDocuments')}
          >
            <Box role="group" aria-labelledby="draft-documents-label">
              <ChipListField
                label="Required document"
                values={draft.requiredDocuments}
                options={requiredDocumentOptions}
                onChange={(documents) =>
                  set(
                    'requiredDocuments',
                    requiredDocumentOptions.filter((document) => documents.includes(document)),
                  )
                }
              />
            </Box>
          </DraftField>
          {textInput('recruiterEmail', 'Recruiter email', 'Recruiter email address')}
        </Box>
      ) : (
        <DraftField
          label="Application link/instructions"
          htmlFor="draft-application-link"
          required
          error={errors.has('applicationLink')}
        >
          <TextField
            id="draft-application-link"
            fullWidth
            multiline
            minRows={2}
            size="small"
            placeholder="Enter application link or instructions..."
            value={draft.applicationLink}
            error={errors.has('applicationLink')}
            onChange={(event) => set('applicationLink', event.target.value)}
            sx={{ bgcolor: 'common.white' }}
          />
        </DraftField>
      )}
    </Stack>
  )
}

export default DraftOverviewTab

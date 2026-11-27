import type { ReactNode } from 'react'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  FormControlLabel,
  Radio,
  RadioGroup,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material'
import selectionToggleGroupSx from '../../student/settings/selectionToggleGroupSx'
import { RequiredDocument } from '../../../store/user/types'
import type {
  PostingDraft,
  ScreeningChecklist,
} from '../../../store/staff/types'
import { visaRequirementOptions, yearOfStudyOptions } from '../../../types/job'
import type { VisaRequirement, YearOfStudy } from '../../../types/job'
import ChipListField from './ChipListField'

const screeningItems: { key: keyof ScreeningChecklist; label: string }[] = [
  { key: 'legitimateCompany', label: 'Legitimate Company' },
  { key: 'payAndHoursStated', label: 'Pay/Hours Stated' },
  { key: 'suitableForStudents', label: 'Suitable for Students' },
]

const requiredDocumentOptions = Object.values(RequiredDocument)

interface OverviewRowProps {
  label: string
  id: string
  children: ReactNode
}

function OverviewRow({ label, id, children }: OverviewRowProps) {
  return (
    <Box
      role="group"
      aria-labelledby={id}
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '11rem minmax(0, 1fr)' },
        alignItems: 'center',
        gap: 1,
      }}
    >
      <Typography id={id} variant="body2" sx={{ fontWeight: 700 }}>
        {label}:
      </Typography>
      <Box>{children}</Box>
    </Box>
  )
}

interface PostingOverviewProps {
  draft: PostingDraft
  programOptions: string[]
  missingItems: string[]
  onChange: (draft: PostingDraft) => void
  onPublish: () => void
  onDiscard: () => void
}

function PostingOverview({
  draft,
  programOptions,
  missingItems,
  onChange,
  onPublish,
  onDiscard,
}: PostingOverviewProps) {
  return (
    <Card
      variant="outlined"
      sx={{ borderColor: '#d5dde7', borderRadius: 1.5, bgcolor: 'white' }}
    >
      <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
        <Stack spacing={2.5}>
          <OverviewRow label="Screening Checklist" id="screening-label">
            <Stack direction="row" useFlexGap sx={{ flexWrap: 'wrap' }}>
              {screeningItems.map(({ key, label }) => (
                <FormControlLabel
                  key={key}
                  label={label}
                  control={
                    <Checkbox
                      checked={draft.screening[key]}
                      onChange={(event) =>
                        onChange({
                          ...draft,
                          screening: {
                            ...draft.screening,
                            [key]: event.target.checked,
                          },
                        })
                      }
                    />
                  }
                />
              ))}
            </Stack>
          </OverviewRow>

          <OverviewRow label="Eligible Years" id="eligible-years-label">
            <ToggleButtonGroup
              value={draft.eligibleYears}
              onChange={(_, value: YearOfStudy[]) =>
                onChange({
                  ...draft,
                  eligibleYears: yearOfStudyOptions.filter((year) =>
                    value.includes(year),
                  ),
                })
              }
              size="small"
              aria-labelledby="eligible-years-label"
              sx={selectionToggleGroupSx}
            >
              {yearOfStudyOptions.map((year) => (
                <ToggleButton key={year} value={year}>
                  {year}
                </ToggleButton>
              ))}
            </ToggleButtonGroup>
          </OverviewRow>

          <OverviewRow label="Eligible Programs" id="eligible-programs-label">
            <ChipListField
              label="Eligible program"
              values={draft.eligiblePrograms}
              options={programOptions}
              freeSolo
              onChange={(eligiblePrograms) =>
                onChange({ ...draft, eligiblePrograms })
              }
            />
          </OverviewRow>

          <OverviewRow label="Visa Requirement" id="visa-requirement-label">
            <RadioGroup
              row
              value={draft.visaRequirement ?? ''}
              onChange={(event) =>
                onChange({
                  ...draft,
                  visaRequirement: event.target.value as VisaRequirement,
                })
              }
              aria-labelledby="visa-requirement-label"
            >
              {visaRequirementOptions.map((option) => (
                <FormControlLabel
                  key={option}
                  value={option}
                  control={<Radio />}
                  label={option}
                />
              ))}
            </RadioGroup>
          </OverviewRow>

          <OverviewRow
            label="Required Documents"
            id="required-documents-label"
          >
            <ChipListField
              label="Required document"
              values={draft.requiredDocuments}
              options={requiredDocumentOptions}
              onChange={(requiredDocuments) =>
                onChange({
                  ...draft,
                  requiredDocuments: requiredDocumentOptions.filter(
                    (document) => requiredDocuments.includes(document),
                  ),
                })
              }
            />
          </OverviewRow>
        </Stack>

        {missingItems.length > 0 && (
          <Alert severity="warning" sx={{ mt: 3 }}>
            Complete the following before publishing: {missingItems.join(', ')}.
          </Alert>
        )}

        <Stack direction="row" spacing={1.5} sx={{ mt: 3 }}>
          <Button
            variant="contained"
            disabled={missingItems.length > 0}
            onClick={onPublish}
            sx={{ bgcolor: '#304d72' }}
          >
            Publish
          </Button>
          <Button variant="outlined" color="error" onClick={onDiscard}>
            Discard
          </Button>
        </Stack>
      </CardContent>
    </Card>
  )
}

export default PostingOverview

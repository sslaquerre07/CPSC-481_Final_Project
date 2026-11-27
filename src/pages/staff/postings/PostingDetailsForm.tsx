import { useState } from 'react'
import type { ReactNode } from 'react'
import { Check, EditOutlined } from '@mui/icons-material'
import {
  Box,
  Button,
  Card,
  CardContent,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import type { PostingDraft } from '../../../store/staff/types'
import { jobTypes } from '../../../types/job'
import ChipListField from './ChipListField'
import { quickApplyTag } from './postingDraft'

type EditableField =
  | 'title'
  | 'company'
  | 'location'
  | 'salary'
  | 'startDate'
  | 'applicationDeadline'
  | 'description'
  | 'requirements'

const jobTagOptions = [
  ...jobTypes,
  quickApplyTag,
  'Hybrid',
  'Remote',
  'On-site',
]

interface DetailFieldProps {
  label: string
  isEditing: boolean
  onToggleEdit: () => void
  children: (isEditing: boolean) => ReactNode
}

function DetailField({
  label,
  isEditing,
  onToggleEdit,
  children,
}: DetailFieldProps) {
  return (
    <Box>
      <Typography variant="body2" sx={{ mb: 0.5, fontWeight: 700 }}>
        {label}*
      </Typography>
      <Stack direction="row" spacing={1} sx={{ alignItems: 'flex-start' }}>
        <Box sx={{ flex: 1, minWidth: 0 }}>{children(isEditing)}</Box>
        <Button
          size="small"
          variant={isEditing ? 'contained' : 'outlined'}
          color={isEditing ? 'success' : 'primary'}
          startIcon={isEditing ? <Check /> : <EditOutlined />}
          onClick={onToggleEdit}
          aria-label={
            isEditing
              ? `Done editing ${label.toLowerCase()}`
              : `Edit ${label.toLowerCase()}`
          }
          sx={{ mt: 0.5, minWidth: 76 }}
        >
          {isEditing ? 'Done' : 'Edit'}
        </Button>
      </Stack>
    </Box>
  )
}

interface PostingDetailsFormProps {
  draft: PostingDraft
  onChange: (draft: PostingDraft) => void
}

function PostingDetailsForm({ draft, onChange }: PostingDetailsFormProps) {
  const [editingField, setEditingField] = useState<EditableField | null>(null)

  const fieldProps = (field: EditableField, label: string) => ({
    label,
    isEditing: editingField === field,
    onToggleEdit: () =>
      setEditingField((current) => (current === field ? null : field)),
  })

  const inputSx = (isEditing: boolean) => ({
    '& .MuiInputBase-root': {
      bgcolor: isEditing ? 'common.white' : '#f8fafc',
    },
  })

  const textField = (
    field: 'title' | 'company' | 'location' | 'description' | 'requirements',
    label: string,
    multiline = false,
  ) => (
    <DetailField {...fieldProps(field, label)}>
      {(isEditing) => (
        <TextField
          fullWidth
          size="small"
          multiline={multiline}
          minRows={multiline ? 4 : undefined}
          value={draft[field]}
          onChange={(event) =>
            onChange({ ...draft, [field]: event.target.value })
          }
          slotProps={{
            htmlInput: { 'aria-label': label, readOnly: !isEditing },
          }}
          sx={inputSx(isEditing)}
        />
      )}
    </DetailField>
  )

  const dateField = (
    field: 'startDate' | 'applicationDeadline',
    label: string,
  ) => (
    <DetailField {...fieldProps(field, label)}>
      {(isEditing) => (
        <TextField
          fullWidth
          size="small"
          type="date"
          value={draft[field]}
          onChange={(event) =>
            onChange({ ...draft, [field]: event.target.value })
          }
          slotProps={{
            htmlInput: { 'aria-label': label, readOnly: !isEditing },
          }}
          sx={inputSx(isEditing)}
        />
      )}
    </DetailField>
  )

  return (
    <Card
      variant="outlined"
      sx={{ borderColor: '#d5dde7', borderRadius: 1.5, bgcolor: 'white' }}
    >
      <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
            gap: 2,
          }}
        >
          {textField('title', 'Job Title')}
          {textField('company', 'Company')}
          {textField('location', 'Location')}
          <DetailField {...fieldProps('salary', 'Salary')}>
            {(isEditing) => (
              <TextField
                fullWidth
                size="small"
                type="number"
                value={draft.salary ?? ''}
                onChange={(event) =>
                  onChange({
                    ...draft,
                    salary:
                      event.target.value === ''
                        ? null
                        : Number(event.target.value),
                  })
                }
                slotProps={{
                  htmlInput: {
                    'aria-label': 'Salary',
                    readOnly: !isEditing,
                    min: 0,
                  },
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">$</InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">/hr</InputAdornment>
                    ),
                  },
                }}
                sx={inputSx(isEditing)}
              />
            )}
          </DetailField>
          {dateField('startDate', 'Start Date')}
          {dateField('applicationDeadline', 'Application Deadline')}
        </Box>
        <Stack spacing={2} sx={{ mt: 2 }}>
          {textField('description', 'Job Description', true)}
          {textField('requirements', 'Job Requirements', true)}
          <Box>
            <Typography
              id="job-tags-label"
              variant="body2"
              sx={{ mb: 0.75, fontWeight: 700 }}
            >
              Job Tags:
            </Typography>
            <Box role="group" aria-labelledby="job-tags-label">
              <ChipListField
                label="Job tag"
                values={draft.jobTags}
                options={jobTagOptions}
                freeSolo
                onChange={(jobTags) => onChange({ ...draft, jobTags })}
              />
            </Box>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ display: 'block', mt: 0.75 }}
            >
              Add Internship, Full-Time or Part-Time to set the job type, and
              Quick Apply to let students apply with their saved documents.
            </Typography>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  )
}

export default PostingDetailsForm

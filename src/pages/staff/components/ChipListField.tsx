import { useState } from 'react'
import { Add, Check, Close } from '@mui/icons-material'
import {
  Autocomplete,
  Chip,
  IconButton,
  Stack,
  TextField,
  Tooltip,
} from '@mui/material'

interface ChipListFieldProps {
  label: string
  values: readonly string[]
  options: readonly string[]
  freeSolo?: boolean
  onChange: (values: string[]) => void
}

const chipSx = {
  color: '#49698f',
  borderColor: '#b8c8dc',
  bgcolor: '#edf2f8',
}

function ChipListField({
  label,
  values,
  options,
  freeSolo = false,
  onChange,
}: ChipListFieldProps) {
  const [isAdding, setAdding] = useState(false)
  const [input, setInput] = useState('')
  const availableOptions = options.filter((option) => !values.includes(option))

  const closeInput = () => {
    setAdding(false)
    setInput('')
  }

  const addValue = (value: string) => {
    const trimmed = value.trim()
    if (trimmed && !values.includes(trimmed)) {
      onChange([...values, trimmed])
    }
    closeInput()
  }

  return (
    <Stack
      direction="row"
      spacing={0.75}
      useFlexGap
      sx={{ flexWrap: 'wrap', alignItems: 'center' }}
    >
      {values.map((value) => (
        <Chip
          key={value}
          label={value}
          size="small"
          variant="outlined"
          onDelete={() => onChange(values.filter((item) => item !== value))}
          sx={chipSx}
        />
      ))}
      {isAdding ? (
        <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
          <Autocomplete
            freeSolo={freeSolo}
            autoHighlight
            openOnFocus
            options={availableOptions}
            inputValue={input}
            onInputChange={(_, value) => setInput(value)}
            onChange={(_, value) => {
              if (typeof value === 'string') {
                addValue(value)
              }
            }}
            sx={{ width: 220 }}
            renderInput={(params) => (
              <TextField
                {...params}
                autoFocus
                size="small"
                placeholder={freeSolo ? 'Select or type' : 'Select'}
                slotProps={{
                  ...params.slotProps,
                  htmlInput: {
                    ...params.slotProps.htmlInput,
                    'aria-label': `Add ${label.toLowerCase()}`,
                  },
                }}
              />
            )}
          />
          {freeSolo && (
            <IconButton
              aria-label={`Confirm ${label.toLowerCase()}`}
              size="small"
              onClick={() => addValue(input)}
              sx={{ color: '#37865b' }}
            >
              <Check fontSize="small" />
            </IconButton>
          )}
          <IconButton
            aria-label={`Cancel adding ${label.toLowerCase()}`}
            size="small"
            onClick={closeInput}
          >
            <Close fontSize="small" />
          </IconButton>
        </Stack>
      ) : (
        (freeSolo || availableOptions.length > 0) && (
          <Tooltip title={`Add ${label.toLowerCase()}`}>
            <IconButton
              aria-label={`Add ${label.toLowerCase()}`}
              size="small"
              onClick={() => setAdding(true)}
              sx={{
                border: '1px solid #b8c8dc',
                borderRadius: 1,
                color: '#355375',
                p: 0.25,
              }}
            >
              <Add fontSize="small" />
            </IconButton>
          </Tooltip>
        )
      )}
    </Stack>
  )
}

export default ChipListField

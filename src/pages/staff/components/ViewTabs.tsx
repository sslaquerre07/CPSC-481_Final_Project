import { Button, Stack } from '@mui/material'

interface ViewTabsProps<Value extends string> {
  label: string
  value: Value
  options: { value: Value; label: string }[]
  onChange: (value: Value) => void
}

// Button-style tabs used on the staff posting pages (Overview / Posting Details, etc.).
function ViewTabs<Value extends string>({
  label,
  value,
  options,
  onChange,
}: ViewTabsProps<Value>) {
  return (
    <Stack direction="row" spacing={1} role="tablist" aria-label={label}>
      {options.map((option) => {
        const selected = option.value === value
        return (
          <Button
            key={option.value}
            role="tab"
            aria-selected={selected}
            size="small"
            variant={selected ? 'contained' : 'outlined'}
            onClick={() => onChange(option.value)}
            sx={{
              px: 2,
              textTransform: 'none',
              fontWeight: 600,
              bgcolor: selected ? '#304d72' : 'common.white',
              borderColor: '#304d72',
              color: selected ? 'common.white' : '#304d72',
              boxShadow: 'none',
              '&:hover': {
                bgcolor: selected ? '#263f5e' : '#edf2f8',
                borderColor: '#304d72',
                boxShadow: 'none',
              },
            }}
          >
            {option.label}
          </Button>
        )
      })}
    </Stack>
  )
}

export default ViewTabs

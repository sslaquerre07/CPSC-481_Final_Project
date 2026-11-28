import type { ReactNode } from 'react'
import { Box, Typography } from '@mui/material'

interface DraftFieldProps {
  label: string
  htmlFor?: string
  id?: string
  required?: boolean
  error?: boolean
  helper?: string
  children: ReactNode
}

// A label above its control, as in the Figma draft posting page ("Job Title*").
function DraftField({
  label,
  htmlFor,
  id,
  required = false,
  error = false,
  helper,
  children,
}: DraftFieldProps) {
  return (
    <Box>
      <Typography
        id={id}
        component={htmlFor ? 'label' : 'p'}
        htmlFor={htmlFor}
        variant="body2"
        sx={{
          display: 'block',
          mb: 0.5,
          fontWeight: 700,
          color: error ? 'error.main' : '#202a35',
        }}
      >
        {label}
        {required && (
          <Box component="span" aria-hidden sx={{ color: error ? 'error.main' : 'inherit' }}>
            *
          </Box>
        )}
        {!required && ':'}
      </Typography>
      {children}
      {helper && (
        <Typography
          variant="caption"
          sx={{ display: 'block', mt: 0.5, color: error ? 'error.main' : 'text.secondary' }}
        >
          {helper}
        </Typography>
      )}
    </Box>
  )
}

export default DraftField

import { useState } from 'react'
import type { ReactNode } from 'react'
import { Search } from '@mui/icons-material'
import {
  Alert,
  Box,
  Container,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { useLocation } from 'react-router-dom'
import SortableTable from '../../components/SortableTable'
import type { SortableTableProps } from '../../components/SortableTable'

interface StaffTablePageProps<Row>
  extends Omit<SortableTableProps<Row>, 'rows' | 'height' | 'maxHeight'> {
  title: string
  searchLabel: string
  searchPlaceholder: string
  rows: readonly Row[]
  getSearchText: (row: Row) => string[]
  /** Controls shown beside the search box, e.g. status filter chips. */
  filters?: ReactNode
  /** Primary action shown at the right of the toolbar. */
  action?: ReactNode
  /** Text shown under the table, before the result count. */
  footnote?: ReactNode
}

export interface StaffNoticeState {
  notice?: string
}

function StaffTablePage<Row>({
  title,
  searchLabel,
  searchPlaceholder,
  rows,
  getSearchText,
  filters,
  action,
  footnote,
  ...tableProps
}: StaffTablePageProps<Row>) {
  const location = useLocation()
  const [query, setQuery] = useState('')
  const [notice, setNotice] = useState(
    (location.state as StaffNoticeState | null)?.notice,
  )
  const normalizedQuery = query.trim().toLowerCase()
  const filteredRows = rows.filter(
    (row) =>
      !normalizedQuery ||
      getSearchText(row).some((value) =>
        value.toLowerCase().includes(normalizedQuery),
      ),
  )

  return (
    <Container
      maxWidth={false}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        boxSizing: 'border-box',
        height: 'calc(100dvh - 4rem)',
        minHeight: 0,
        px: { xs: 3, sm: 5, md: 7 },
        pt: { xs: 3, sm: 4 },
        pb: { xs: 5, sm: 7 },
      }}
    >
      <Typography
        component="h1"
        variant="h5"
        sx={{
          mb: 2,
          color: '#202a35',
          fontWeight: 700,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
        }}
      >
        {title}
      </Typography>
      {notice && (
        <Alert
          severity="success"
          onClose={() => setNotice(undefined)}
          sx={{ mb: 2 }}
        >
          {notice}
        </Alert>
      )}
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={2}
        useFlexGap
        sx={{ mb: 2, alignItems: { xs: 'stretch', md: 'center' } }}
      >
        <TextField
          size="small"
          placeholder={searchPlaceholder}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          slotProps={{
            htmlInput: { 'aria-label': searchLabel },
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Search fontSize="small" />
                </InputAdornment>
              ),
            },
          }}
          sx={{
            width: { xs: '100%', md: 'min(28rem, 40vw)' },
            bgcolor: 'common.white',
          }}
        />
        {filters}
        {action && <Box sx={{ ml: { md: 'auto' } }}>{action}</Box>}
      </Stack>
      <Box sx={{ flex: '1 1 0', minHeight: 0, display: 'flex' }}>
        <SortableTable
          {...tableProps}
          rows={filteredRows}
          height="100%"
          maxHeight="100%"
        />
      </Box>
      {footnote && (
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: 'block', mt: 1 }}
        >
          {footnote}
        </Typography>
      )}
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        Showing {filteredRows.length} of {rows.length} results
      </Typography>
    </Container>
  )
}

export default StaffTablePage

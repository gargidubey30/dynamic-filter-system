// src/components/filter/FilterBuilder.tsx
import { Paper, Stack } from "@mui/material"
import { useState } from "react"
import { Button } from "@mui/material"
import { v4 as uuid } from "uuid"
import type { FilterCondition, FieldConfig } from "./filter.types"
import { FilterRow } from "./FilterRow"

interface Props<T> {
  fields: FieldConfig<T>[]
  onFiltersChange: (filters: FilterCondition[]) => void
}

export function FilterBuilder<T>({
  fields,
  onFiltersChange,
}: Props<T>) {
  const [filters, setFilters] = useState<FilterCondition[]>([])

  const updateFilters = (updated: FilterCondition[]) => {
    setFilters(updated)
    onFiltersChange(updated)
  }

  const addFilter = () => {
    updateFilters([
      ...filters,
      { id: uuid(), field: "", operator: "equals", value: "" },
    ])
  }

  const updateFilter = (index: number, filter: FilterCondition) => {
    const newFilters = [...filters]
    newFilters[index] = filter
    updateFilters(newFilters)
  }

  const removeFilter = (index: number) => {
    updateFilters(filters.filter((_, i) => i !== index))
  }

  return (
      <Paper sx={{ p: 3, mb: 3 }}>
    <Stack spacing={2}>
      {filters.map((filter, index) => (
        <FilterRow
          key={filter.id}
          fields={fields}
          filter={filter}
          onChange={(f) => updateFilter(index, f)}
          onDelete={() => removeFilter(index)}
        />
      ))}

     <Stack direction="row" spacing={2}>
      <Button variant="contained" onClick={addFilter}>
        Add Filter
      </Button>

      {filters.length > 0 && (
        <Button
          variant="outlined"
          color="error"
          onClick={() => updateFilters([])}
        >
          Clear All
        </Button>
      )}
       </Stack>
    </Stack>
  </Paper>
  )
}
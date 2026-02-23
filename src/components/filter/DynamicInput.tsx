// src/components/filter/DynamicInput.tsx

import {
  TextField,
  Select,
  MenuItem,
  Switch,
  Autocomplete,
  FormControlLabel,
} from "@mui/material"
import { DatePicker } from "@mui/x-date-pickers"
import dayjs from "dayjs"
import type { FieldConfig } from "./filter.types"

interface Props<T> {
  fieldConfig: FieldConfig<T>
  value: any
  isInvalid?: boolean
  onChange: (val: any) => void
}

export function DynamicInput<T>({
  fieldConfig,
  value,
  isInvalid,
  onChange,
}: Props<T>) {
  const { type, options } = fieldConfig

  switch (type) {
    case "text":
      return (
        <TextField
          size="small"
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
        />
      )

    case "number":
      return (
        <TextField
          type="number"
          size="small"
          value={value || ""}
          onChange={(e) => onChange(Number(e.target.value))}
        />
      )

    case "date":
      return (
        <div style={{ display: "flex", gap: 8 }}>
          <DatePicker
            label="From"
          
            value={value?.min ? dayjs(value.min) : null}
            onChange={(newValue) =>
              onChange({
                ...value,
                min: newValue?.toISOString(),
              })
            }
          />
          <DatePicker
            label="To"
            value={value?.max ? dayjs(value.max) : null}
            onChange={(newValue) =>
              onChange({
                ...value,
                max: newValue?.toISOString(),
              })
            }
          />
        </div>
      )

    case "currency":
      return (
        <div style={{ display: "flex", gap: 8 }}>
          <TextField
            type="number"
            label="Min"
            size="small"
            value={value?.min || ""}
            error={isInvalid}
            helperText={isInvalid ? "Min cannot exceed Max" : ""}

            onChange={(e) =>
              onChange({
                ...value,
                min: Number(e.target.value),
              })
            }
          />
          <TextField
            type="number"
            label="Max"
            size="small"
            value={value?.max || ""}
            error={isInvalid}
            helperText={isInvalid ? "Min cannot exceed Max" : ""}
            onChange={(e) =>
              onChange({
                ...value,
                max: Number(e.target.value),
              })
            }
          />
        </div>
      )

    case "singleSelect":
      return (
        <Select
          size="small"
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
        >
          {options?.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>
      )

    case "multiSelect":
  return (
    <Autocomplete
      multiple
      size="small"
      options={options || []}
      getOptionLabel={(option) => option.label}
      value={
        options?.filter((opt) =>
          value?.includes(opt.value)
        ) || []
      }
      onChange={(_, newValue) =>
        onChange(newValue.map((v) => v.value))
      }
      renderInput={(params) => (
        <TextField {...params} label="Select" size="small" />
      )}
    />
  )

    case "boolean":
      return (
        <FormControlLabel
          control={
            <Switch
              checked={!!value}
              onChange={(e) => onChange(e.target.checked)}
            />
          }
          label=""
        />
      )

    default:
      return null
  }
}
import {
  Select,
  MenuItem,
  IconButton,
} from "@mui/material"
import { Trash2 } from "lucide-react"
import { DynamicInput } from "./DynamicInput"
import { operatorMap } from "./operators"
import type { FieldConfig, FilterCondition } from "./filter.types"

interface Props<T> {
  fields: FieldConfig<T>[]
  filter: FilterCondition
  onChange: (filter: FilterCondition) => void
  onDelete: () => void
}

export function FilterRow<T>({
  fields,
  filter,
  onChange,
  onDelete,
}: Props<T>) {
  const selectedField = fields.find(
    (f) => f.key === filter.field
  )

  return (
    <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
      
      {/* Field Selector */}
      <Select
        size="small"
        value={filter.field}
        onChange={(e) =>
          onChange({
            ...filter,
            field: e.target.value,
            value: "", // reset value when field changes
          })
        }
      >
        {fields.map((field) => (
          <MenuItem
            key={field.key as string}
            value={field.key as string}
          >
            {field.label}
          </MenuItem>
        ))}
      </Select>

      {/* Operator Selector */}
      {selectedField && (
        <Select
          size="small"
          value={filter.operator}
          onChange={(e) =>
            onChange({
              ...filter,
              operator: e.target.value as any,
            })
          }
        >
          {operatorMap[selectedField.type].map((op) => (
            <MenuItem key={op.value} value={op.value}>
              {op.label}
            </MenuItem>
          ))}
        </Select>
      )}

      {/* Dynamic Input */}
      {selectedField && (
        <DynamicInput
          fieldConfig={selectedField}
          value={filter.value}
          onChange={(val) =>
            onChange({
              ...filter,
              value: val,
            })
          }
        />
      )}

      {/* Delete Button */}
      <IconButton onClick={onDelete}>
        <Trash2 size={16} />
      </IconButton>
    </div>
  )
}
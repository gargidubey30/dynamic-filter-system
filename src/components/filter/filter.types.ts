// src/components/filter/filter.types.ts

export type FieldType =
  | "text"
  | "number"
  | "date"
  | "boolean"
  | "singleSelect"
  | "multiSelect"
  | "currency"

export type Operator =
  | "equals"
  | "contains"
  | "startsWith"
  | "endsWith"
  | "gt"
  | "lt"
  | "gte"
  | "lte"
  | "between"
  | "in"
  | "notIn"
  | "is"

export interface FieldConfig<T> {
  key: keyof T | string
  label: string
  type: FieldType
  options?: { label: string; value: any }[]
}

export interface FilterCondition {
  id: string
  field: string
  operator: Operator
  value: any
}
// src/components/filter/operators.ts

import type { FieldType, Operator } from "./filter.types"

export const operatorMap: Record<
  FieldType,
  { label: string; value: Operator }[]
> = {
  text: [
    { label: "Equals", value: "equals" },
    { label: "Contains", value: "contains" },
    { label: "Starts With", value: "startsWith" },
    { label: "Ends With", value: "endsWith" },
  ],
  number: [
    { label: "Equals", value: "equals" },
    { label: "Greater Than", value: "gt" },
    { label: "Less Than", value: "lt" },
    { label: "Greater or Equal", value: "gte" },
    { label: "Less or Equal", value: "lte" },
  ],
  currency: [
    { label: "Between", value: "between" },
  ],
  date: [
    { label: "Between", value: "between" },
  ],
  boolean: [
    { label: "Is", value: "is" },
  ],
  singleSelect: [
    { label: "Is", value: "equals" },
  ],
  multiSelect: [
    { label: "In", value: "in" },
    { label: "Not In", value: "notIn" },
  ],
}
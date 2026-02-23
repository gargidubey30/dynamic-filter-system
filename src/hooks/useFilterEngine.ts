// src/hooks/useFilterEngine.ts
import { useMemo } from "react"
import type{ FilterCondition } from "../components/filter/filter.types"
import { getNestedValue } from "../utils/getNestedValue"

export const useFilterEngine = <T,>(
  data: T[],
  filters: FilterCondition[]
) => {
  const applyFilters = () => {
    if (!filters.length) return data

    const grouped = filters.reduce((acc, filter) => {
      if (!acc[filter.field]) acc[filter.field] = []
      acc[filter.field].push(filter)
      return acc
    }, {} as Record<string, FilterCondition[]>)

    return data.filter((record) =>
      Object.values(grouped).every((group) =>
        group.some((filter) =>
          evaluateFilter(record, filter)
        )
      )
    )
  }

  const evaluateFilter = (record: any, filter: FilterCondition) => {
    const value = getNestedValue(record, filter.field)
    const filterValue = filter.value

    switch (filter.operator) {
      case "contains":
        if (!value) return false
return String(value).toLowerCase().includes(String(filterValue).toLowerCase())

      case "equals":
        return value === filterValue

      case "startsWith":
        return value?.toLowerCase().startsWith(filterValue.toLowerCase())

      case "endsWith":
        return value?.toLowerCase().endsWith(filterValue.toLowerCase())

      case "gt":
        return value > filterValue

      case "lt":
        return value < filterValue

      case "gte":
        return value >= filterValue

      case "lte":
        return value <= filterValue

        

        

    case "between":
  if (!value || !filterValue?.min || !filterValue?.max)
    return false

  const dateValue = new Date(value).getTime()
  const min = new Date(filterValue.min).getTime()
  const max = new Date(filterValue.max).getTime()

  return dateValue >= min && dateValue <= max

      case "in":
  if (Array.isArray(value)) {
    return value.some((item) => filterValue.includes(item))
  }
  return filterValue.includes(value)

      case "notIn":
  if (Array.isArray(value)) {
    return !value.some((item) =>
      filterValue.includes(item)
    )
  }
  return !filterValue.includes(value)

      case "is":
        return value === filterValue

      default:
        return true
    }
  }

 return useMemo(() => applyFilters(), [data, filters])
}
import { useState } from "react"
import { useEffect } from "react"
import { employees } from "./data/employees"
import type{ Employee } from "./types/employee"
import { FilterBuilder } from "./components/filter/FilterBuilder"
import { DataTable } from "./components/table/DataTable"
import type{ FieldConfig } from "./components/filter/filter.types"
import { useFilterEngine } from "./hooks/useFilterEngine"
import type { FilterCondition } from "./components/filter/filter.types"

import { useDebounce } from "./hooks/useDebounce"
import { Button } from "@mui/material"
function App() {
 const [filters, setFilters] = useState<FilterCondition[]>([])

 useEffect(() => {
  const saved = localStorage.getItem("filters")
  if (saved) {
    setFilters(JSON.parse(saved))
  }
}, [])



useEffect(() => {
  localStorage.setItem("filters", JSON.stringify(filters))
}, [filters])


const fields: FieldConfig<Employee>[] = [
  { key: "name", label: "Name", type: "text" },
  { key: "email", label: "Email", type: "text" },
  { key: "salary", label: "Salary", type: "number" },
  { key: "salary", label: "Salary", type: "currency" },
 // { key: "department", label: "Department", type: "text" },
  { key: "joinDate", label: "Join Date", type: "date" },
  { key: "isActive", label: "Active", type: "boolean" },
{
  key: "skills",
  label: "Skills",
  type: "multiSelect",
  options: [
    { label: "React", value: "React" },
    { label: "TypeScript", value: "TypeScript" },
    { label: "Node.js", value: "Node.js" },
    { label: "GraphQL", value: "GraphQL" },
  ],
},
  {
  key: "skills",
  label: "Skills",
  type: "multiSelect",
  options: [
    { label: "React", value: "React" },
    { label: "TypeScript", value: "TypeScript" },
    { label: "Node.js", value: "Node.js" },
  ],
},
  { key: "isActive", label: "Active", type: "boolean" },
  { key: "address.city", label: "City", type: "text" },
  {
  key: "department",
  label: "Department",
  type: "singleSelect",
  options: [
    { label: "Engineering", value: "Engineering" },
    { label: "HR", value: "HR" },
    { label: "Sales", value: "Sales" },
  ],
}
]




const debouncedFilters = useDebounce(filters, 300)
const filteredData = useFilterEngine(employees, debouncedFilters)

const exportCSV = () => {
  const headers = Object.keys(filteredData[0] || {})
  const rows = filteredData.map((row) =>
    headers.map((h) => (row as any)[h]).join(",")
  )

  const csvContent =
    [headers.join(","), ...rows].join("\n")

  const blob = new Blob([csvContent], {
    type: "text/csv",
  })

  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = "employees.csv"
  a.click()
  URL.revokeObjectURL(url)
}

  return (
    <div style={{ padding: 20 }}>
      <h2>Dynamic Filter System</h2>

     <FilterBuilder<Employee>
  fields={fields}
  onFiltersChange={setFilters}
/>

     <div style={{ marginBottom: 16 }}>
  <Button variant="outlined" onClick={exportCSV}>
    Export CSV
  </Button>
</div>

<DataTable data={filteredData} total={employees.length} />
    </div>
  )
}

export default App
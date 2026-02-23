// src/components/table/DataTable.tsx

import { Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material"
import type { Employee } from "../../types/employee"

interface Props {
  data: Employee[]
  total: number
}

export const DataTable = ({ data,total }: Props) => {
  return (
    <>
     <p>
  Showing {data.length} of {total} records
</p>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Department</TableCell>
            <TableCell>Salary</TableCell>
            <TableCell>City</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {data.map((emp) => (
            <TableRow key={emp.id}>
              <TableCell>{emp.name}</TableCell>
              <TableCell>{emp.department}</TableCell>
              <TableCell>{emp.salary}</TableCell>
              <TableCell>{emp.address.city}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {!data.length && <p>No results found</p>}
    </>
  )
}
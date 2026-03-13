import { useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import "../agGridSetup";

import { employees } from "../data/employees";

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";

const EmployeeGrid = () => {

  const columnDefs = useMemo(() => [
    {
      headerName: "ID",
      field: "id",
      maxWidth: 90
    },
    {
      headerName: "Name",
      valueGetter: (params) =>
        `${params.data.firstName} ${params.data.lastName}`
    },
    {
      headerName: "Email",
      field: "email"
    },
    {
      headerName: "Department",
      field: "department"
    },
    {
      headerName: "Position",
      field: "position"
    },
    {
      headerName: "Salary",
      field: "salary",
      valueFormatter: (params) =>
        `$${params.value.toLocaleString()}`
    },
    {
      headerName: "Hire Date",
      field: "hireDate"
    },
    {
      headerName: "Age",
      field: "age",
      maxWidth: 100
    },
    {
      headerName: "Location",
      field: "location"
    },
    {
      headerName: "Rating",
      field: "performanceRating",
      maxWidth: 110
    },
    {
      headerName: "Projects",
      field: "projectsCompleted",
      maxWidth: 120
    },
    {
      headerName: "Status",
      field: "isActive",
      cellRenderer: (params) => (
        <span
          style={{
            color: params.value ? "green" : "red",
            fontWeight: "bold"
          }}
        >
          {params.value ? "Active" : "Inactive"}
        </span>
      )
    },
    {
      headerName: "Manager",
      field: "manager",
      valueFormatter: (params) => params.value || "-"
    }
  ], []);

  const defaultColDef = useMemo(() => ({
    sortable: true,
    filter: true,
    resizable: true,
    flex: 1,
    minWidth: 120
  }), []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Employee Dashboard</h2>

      <div
        className="ag-theme-quartz"
        style={{
          height: "550px",
          width: "100%",
          marginTop: "20px"
        }}
      >
        <AgGridReact
          rowData={employees}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          pagination={true}
          paginationPageSize={10}
        />
      </div>
    </div>
  );
};

export default EmployeeGrid;
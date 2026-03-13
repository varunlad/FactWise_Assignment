import EmployeeGrid from "../components/EmployeeGrid";
import { employees } from "../data/employees";

const Dashboard = () => {

return (
<div style={{ padding: "20px" }}>

<h2>Employee Dashboard</h2>

<EmployeeGrid rowData={employees} />

</div>
);

};

export default Dashboard;
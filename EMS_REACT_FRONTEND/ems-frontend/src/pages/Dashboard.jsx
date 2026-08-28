import { useEffect, useState } from "react";
import { getEmployees } from "../services/employeeService";
import { getDepartments } from "../services/departmentService";
import { getProjects } from "../services/projectService";

function Dashboard() {
  const [employeeCount, setEmployeeCount] = useState(0);
  const [departmentCount, setDepartmentCount] = useState(0);
  const [projectCount, setProjectCount] = useState(0);

  useEffect(() => {
    const loadDashboard = async () => {
      const employeeResponse = await getEmployees();
      setEmployeeCount(employeeResponse.data.length);
      const departmentResponse = await getDepartments();
      setDepartmentCount(departmentResponse.data.length);
      const projectResponse = await getProjects();
      setProjectCount(projectResponse.data.length);
    };

    loadDashboard();
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      <div className="row">
        <div className="col-md-4">
          <div className="card bg-primary text-white p-3">
            <h5>Total Employees</h5>
            <h3>{employeeCount}</h3>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card bg-success text-white p-3">
            <h5>Total Departments</h5>
            <h3> {departmentCount}</h3>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card bg-dark text-white p-3">
            <h5>Total Projects</h5>
            <h3>{projectCount}</h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

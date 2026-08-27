import { useEffect, useState } from "react";
import {
  getDepartments,
  deleteDepartment,
} from "../services/departmentService";
import DepartmentForm from "./DepartmentForm";

function DepartmentList() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [departmentToEdit, setDepartmentToEdit] = useState(null);

  const loadDepartments = async () => {
    try {
      const response = await getDepartments();
      if (response) {
        setDepartments(response.data);
      }
    } catch {
      setError("Unable to load departments");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Do u want to delete department?");
    if (!confirmed) {
      return;
    }

    await deleteDepartment(id);
    loadDepartments();
  };

  useEffect(() => {
    // ooks/set-state-in-effect
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadDepartments();
  }, []);

  return (
    // React Fragment
    <>
      <h2>Departments</h2>
      {loading && <div className="alert alert-info">Loading....</div>}
      {error && <div className="alert alert-danger">{error}</div>}
      <table className="table table-bordered table-hover">
        <thead>
          <tr>
            <th>ID</th>
            <th>Department Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {departments.map((department) => (
            <tr key={department.DepartmentId}>
              <td>{department.DepartmentId}</td>
              <td>{department.DepartmentName}</td>
              <td>
                <button
                  className="btn btn-warning btn-sm"
                  onClick={() => setDepartmentToEdit(department)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger btn-sm ms-2"
                  onClick={() => handleDelete(department.DepartmentId)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <DepartmentForm
        departmentToEdit={departmentToEdit}
        setDepartmentToEdit={setDepartmentToEdit}
        loadDepartments={loadDepartments}
      />
    </>
  );
}

export default DepartmentList;

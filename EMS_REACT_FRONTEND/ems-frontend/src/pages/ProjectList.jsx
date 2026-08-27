import { useState, useEffect } from "react";
import { deleteProjects, getProjects } from "../services/projectService";

function ProjectList() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadProjects = async () => {
        try {
            const response = await getProjects()

            if (response) {
                setProjects(response.data)
            }
        }
        catch {
            setError("Unable to load projects")
        }
        finally {
            setLoading(false)
        }
    }

    const handleDelete = async (id) => {
        const confirmed = window.confirm("Do u want to delete project?");
        if (!confirmed) {
            return;
        }

        await deleteProjects(id)
        loadProjects();
    }

    useEffect(() => {
        console.log("useeffect:::::::::::::::::::::");

        // eslint-disable-next-line react-hooks/set-state-in-effect
        loadProjects();
    }, [])

    return (
        <>
            <h2>Projects</h2>
            {loading && <div className="alert alert-info">Loading....</div>}
            {error && <div className="alert alert-danger">{error}</div>}
            <table className="table table-bordered table-hover">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Project Name</th>
                        <th>Employees</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {projects.map((project) => (
                        <tr key={project.id}>
                            <td>{project.id}</td>
                            <td>{project.name}</td>
                            <td>
                                {project.employee_details
                                    .map((emp) => emp.EmployeeName)
                                    .join(", ")}
                            </td>
                            <td>
                                <button className="btn btn-warning btn-sm">Edit</button>
                                <button className="btn btn-danger btn-sm ms-2" onClick={() => handleDelete(project.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </>
    );
}

export default ProjectList
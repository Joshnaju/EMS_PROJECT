import { useNavigate, useParams } from "react-router-dom";
import { getEmployee } from "../services/employeeService";
import { useEffect, useState } from "react";
import EmployeeForm from "./EmployeeForm";

function EmployeeEdit() {
    const { id } = useParams();
    const [employee, setEmployee] = useState(null);
    const navigate = useNavigate();

    //on page load when the id variable changes
    useEffect(() => {
        const loadEmployee = async () => {
            try {
                const response = await getEmployee(id)
                if (response.data) {
                    setEmployee(response.data);
                    console.log("data:::::::::::", response.data);

                }
            } catch {
                console.log("::::::::::::error:::::::::::::");
            }
        };

        loadEmployee();
    }, [id])


    if (!employee) {
        return <p>Loading Employee Details...</p>;
    }
    return (
        <div>
            <EmployeeForm employeeToEdit={employee}
                onSaved={() => { navigate("/employees") }} />
        </div>
    )
}

export default EmployeeEdit;
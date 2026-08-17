import api from "../services/api";
import { useEffect } from "react";

function Dashboard() {
  useEffect(() => {
    api
      .get("departments/")
      .then((response) => {
        console.log("connected to backend");
        console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div className="container mt-5">
      <h2>Dashboard</h2>
      <p>Dashboard loaded!!</p>
    </div>
  );
}

export default Dashboard;

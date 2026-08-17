import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import DepartmentList from "./pages/DepartmentList";
import EmployeeList from "./pages/EmployeeList";
import Dashboard from "./pages/Dashboard";
import ProjectsList from "./pages/ProjectsList";
import UserDetailsList from "./pages/UserDetailsList";
import NotFound from "./pages/NotFound";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/departments" element={<DepartmentList />} />
        <Route path="/employees" element={<EmployeeList />} />
        <Route path="/projects" element={<ProjectsList />} />
        <Route path="/userdetails" element={<UserDetailsList />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

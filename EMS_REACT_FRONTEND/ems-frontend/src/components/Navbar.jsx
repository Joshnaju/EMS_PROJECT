import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate(); //create navigate variable
  const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/dashboard">
          EMS
        </Link>
      </div>
      <div className="navbar-nav">
        <Link className="btn btn-secondary me-2" to="/dashboard">
          Dashboard
        </Link>
        <Link className="btn btn-secondary me-2" to="/departments">
          Departments
        </Link>
        <Link className="btn btn-secondary me-2" to="/employees">
          Employees
        </Link>
        <Link className="btn btn-secondary me-2" to="/projects">
          Projects
        </Link>
        <button className="btn btn-danger me-2" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;

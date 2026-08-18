import { Navigate } from "react-router-dom";
// global/common component for protecting routes
// this will check user have a valid token
// if not ,redirected back to login

//we will enclose our components inside the protected routes
// and that will be received here as the "children"
function ProtectedRoute({ children }) {
  console.log("children:::::::::::::", children);
  const token = localStorage.getItem("access");
  if (!token) {
    return <Navigate to="/" replace />;
  }

  //otherwise return the actual cild component to display
  return children;
}

export default ProtectedRoute;

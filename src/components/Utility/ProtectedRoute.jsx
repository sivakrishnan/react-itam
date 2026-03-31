import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { designation} = JSON.parse(localStorage.getItem("userData"));

   if (!designation) {
    return <Navigate to="/" />;
  }

  if (!allowedRoles.includes(designation)) {
    return <Navigate to="/unauthorized" />;
  }

  return <Outlet />;
};

export default ProtectedRoute;

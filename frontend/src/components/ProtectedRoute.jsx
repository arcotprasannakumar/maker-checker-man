import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRoles = [] }) {
  const savedUser = localStorage.getItem("user");
  const authToken = localStorage.getItem("authToken");

  if (!savedUser || !authToken) {
    return <Navigate to="/login" replace />;
  }

  const user = JSON.parse(savedUser);
  const userRoles = user.roles || [];

  const hasAccess =
    allowedRoles.length === 0 ||
    allowedRoles.some((role) => userRoles.includes(role));

  if (!hasAccess) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;

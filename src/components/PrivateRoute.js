import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  // If token exists → allow access
  // If not → send back to login page
  return token ? children : <Navigate to="/" />;
};

export default PrivateRoute;

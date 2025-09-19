import { Navigate } from "react-router-dom";
import { getSession } from "../services/authService";

export default function PrivateRoute({ children }) {
  const user = getSession();
  return user ? children : <Navigate to="/login" />;
}

import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../contexts/useAuth";

function RutaProtegida() {
  const { autenticado } = useAuth();
  const location = useLocation();

  if (!autenticado) {
    return <Navigate to="/login" replace state={{ desde: location }} />;
  }

  return <Outlet />;
}

export default RutaProtegida;

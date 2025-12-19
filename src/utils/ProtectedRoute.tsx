import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../store/Hooks.ts";
import { authSelector } from "../store/authReducer.ts";

export default function ProtectedRoute({ redirectPath = "/" }) {
  const isAdmin = useAppSelector(authSelector.isAdmin);

  if (!isAdmin) {
    return <Navigate to={redirectPath} replace />
  }

  return <Outlet />
}
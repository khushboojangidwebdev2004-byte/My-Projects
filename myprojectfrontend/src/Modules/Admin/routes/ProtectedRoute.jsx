
import { Navigate, Outlet } from "react-router-dom";
import { getAdminToken } from "../utils/adminStorage";

const ProtectedRoute = () => {
    if (!getAdminToken()) {
        return <Navigate to="/admin/login" replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;

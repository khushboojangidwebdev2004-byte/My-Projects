
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";

import ProtectedRoute from "./ProtectedRoute";
import AdminLayout from "../layouts/AdminLayout";
import Profile from "../pages/Profile";
const AdminRoutes = () => {
    return (
        <Routes>

            <Route path="login" element={<Login />} />

            <Route path="register" element={<Register />} />

            <Route element={<ProtectedRoute />}>
                <Route element={<AdminLayout />}>
                    <Route
                        path="dashboard"
                        element={<Dashboard />}
                    />
                    <Route path="profile" element={<Profile />} />
                </Route>
            </Route>

            <Route
                path="*"
                element={<Navigate to="/admin/login" replace />}
            />

        </Routes>
    );
};

export default AdminRoutes;

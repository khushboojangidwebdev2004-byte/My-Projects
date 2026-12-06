
import axios from "axios";

const API_URL =
    import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api";

const adminAPI = axios.create({
    baseURL: API_URL,
    headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
    },
});

// REGISTER
export const adminRegister = async (data) => {
    const response = await adminAPI.post("/admin/register", data);
    return response.data;
};

// LOGIN
export const adminLogin = async (data) => {
    const response = await adminAPI.post("/admin/login", data);
    return response.data;
};

// LOGOUT
export const adminLogout = async () => {
    const token = localStorage.getItem("adminToken");

    try {
        if (token) {
            await adminAPI.post(
                "/admin/logout",
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
        }
    } finally {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("admin");
    }
};

// PROFILE
export const getAdminProfile = async () => {
    const token = localStorage.getItem("adminToken");

    const response = await adminAPI.get("/admin/profile", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    return response.data;
};

export default adminAPI;


const TOKEN_KEY = "adminToken";
const ADMIN_KEY = "adminData";

export const getAdminToken = () => {
    return localStorage.getItem(TOKEN_KEY);
};

export const getAdmin = () => {
    try {
        const admin = localStorage.getItem(ADMIN_KEY);
        return admin ? JSON.parse(admin) : null;
    } catch {
        return null;
    }
};

export const setAdminAuth = (token, admin) => {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(ADMIN_KEY, JSON.stringify(admin));
};

export const clearAdminAuth = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ADMIN_KEY);
};

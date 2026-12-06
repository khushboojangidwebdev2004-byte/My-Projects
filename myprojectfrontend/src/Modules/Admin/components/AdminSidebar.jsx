
import { NavLink, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    ShieldCheck,
    LogOut,
    X,
    PanelLeftClose,
    UserCircle
} from "lucide-react";

import { adminLogout } from "../services/adminAuthService";

const AdminSidebar = ({ open, setOpen }) => {
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await adminLogout();
        } catch (error) {
            console.error("Logout failed:", error);
        } finally {
            localStorage.removeItem("adminToken");
            localStorage.removeItem("admin");
            navigate("/admin/login", { replace: true });
        }
    };

    const links = [
        {
            name: "Dashboard",
            path: "/admin/dashboard",
            icon: LayoutDashboard,
        },
        {
            name: "My Profile",
            path: "/admin/profile",
            icon: UserCircle,
        },
    ];

    return (
        <>
            {open && (
                <div
                    onClick={() => setOpen(false)}
                    className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                />
            )}

            <aside
                className={`
                    fixed left-0 top-0 z-50
                    flex h-screen w-72 flex-col
                    overflow-y-auto
                    bg-slate-950 text-white
                    transition-transform duration-300
                    ${open ? "translate-x-0" : "-translate-x-full"}
                    lg:translate-x-0
                `}
            >
                {/* BRAND */}
                <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-white/10 px-5">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600">
                            <ShieldCheck size={23} />
                        </div>

                        <div>
                            <h2 className="text-lg font-bold">
                                Admin Panel
                            </h2>
                            <p className="text-xs text-slate-400">
                                Management System
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => setOpen(false)}
                        className="text-slate-400 hover:text-white lg:hidden"
                    >
                        <X size={21} />
                    </button>
                </div>

                {/* MENU TITLE */}
                <div className="px-5 pb-3 pt-6 text-xs font-bold uppercase tracking-widest text-slate-500">
                    Main Menu
                </div>

                {/* NAVIGATION */}
                <nav className="flex-1 space-y-2 px-4">
                    {links.map((link) => {
                        const Icon = link.icon;

                        return (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                onClick={() => setOpen(false)}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                                        isActive
                                            ? "bg-indigo-600 text-white shadow-lg shadow-indigo-950/40"
                                            : "text-slate-400 hover:bg-white/5 hover:text-white"
                                    }`
                                }
                            >
                                <Icon size={20} />
                                <span>{link.name}</span>
                            </NavLink>
                        );
                    })}
                </nav>

                {/* BOTTOM SECTION */}
                <div className="shrink-0 border-t border-white/10 p-4">
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-500/10"
                    >
                        <LogOut size={20} />
                        Logout
                    </button>

                    <div className="mt-3 flex items-center gap-2 px-3 text-xs text-slate-500">
                        <PanelLeftClose size={15} />
                        Admin Management v1.0
                    </div>
                </div>
            </aside>
        </>
    );
};

export default AdminSidebar;

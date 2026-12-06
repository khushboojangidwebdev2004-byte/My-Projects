
import { useState, useEffect, useRef } from "react";

import {
    Bell,
    ChevronDown,
    User,
    Settings,
    LogOut,
    ShieldCheck,
    LayoutDashboard,
    X,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import { getAdmin } from "../utils/adminStorage";
import { adminLogout } from "../services/adminAuthService";

const AdminNavbar = () => {
    const navigate = useNavigate();

    const dropdownRef = useRef(null);

    const [profileOpen, setProfileOpen] = useState(false);
    const [notificationOpen, setNotificationOpen] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);

    const admin = getAdmin();

    const adminName = admin?.name || "Khushboo Jangid";
    const adminEmail = admin?.email || "admin@example.com";

    const initial = adminName.charAt(0).toUpperCase();

    // --------------------------------
    // CLOSE DROPDOWN OUTSIDE CLICK
    // --------------------------------

    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setProfileOpen(false);
                setNotificationOpen(false);
            }
        };

        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setProfileOpen(false);
                setNotificationOpen(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);
        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
            document.removeEventListener("keydown", handleEscape);
        };
    }, []);

    // --------------------------------
    // LOGOUT
    // --------------------------------

    const handleLogout = async () => {
        if (loggingOut) return;

        setLoggingOut(true);

        try {
            await adminLogout();
        } catch (error) {
            console.error(
                "Admin logout error:",
                error.response?.data || error.message
            );
        } finally {
            localStorage.removeItem("adminToken");
            localStorage.removeItem("admin");

            setProfileOpen(false);
            setNotificationOpen(false);

            navigate("/admin/login", { replace: true });
        }
    };

    // --------------------------------
    // PROFILE MENU
    // --------------------------------

    const handleProfile = () => {
        setProfileOpen(false);
        // Add profile route when available.
    };

    const handleSettings = () => {
        setProfileOpen(false);
        // Add settings route when available.
    };

    return (
        <header
            className="
                sticky top-0 z-40
                w-full h-[76px]
                bg-white
                border-b border-slate-200
                px-4 sm:px-6 lg:px-8
                flex items-center justify-between
                shrink-0
            "
        >
            {/* LEFT SECTION */}

            <div className="min-w-0">
                <div className="flex items-center gap-2">

                    <LayoutDashboard
                        size={21}
                        className="text-indigo-600 hidden sm:block"
                    />

                    <h1 className="text-lg sm:text-xl font-bold text-slate-900 truncate">
                        Admin Dashboard
                    </h1>

                </div>

                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                    Manage your administration
                </p>
            </div>

            {/* RIGHT SECTION */}

            <div className="flex items-center gap-2 sm:gap-5">

                {/* NOTIFICATION */}

                <div className="relative">

                    <button
                        type="button"
                        onClick={() => {
                            setNotificationOpen(!notificationOpen);
                            setProfileOpen(false);
                        }}
                        aria-label="Notifications"
                        className="
                            relative w-10 h-10
                            flex items-center justify-center
                            rounded-xl
                            text-slate-500
                            hover:bg-indigo-50
                            hover:text-indigo-600
                            transition
                        "
                    >
                        <Bell size={21} />

                        <span className="
                            absolute top-2 right-2
                            w-2 h-2 rounded-full
                            bg-red-500
                            ring-2 ring-white
                        " />
                    </button>

                    {notificationOpen && (
                        <div className="
                            absolute right-0 top-14
                            w-72 sm:w-80
                            bg-white
                            border border-slate-200
                            rounded-2xl
                            shadow-xl
                            overflow-hidden
                            z-50
                        ">

                            <div className="px-4 py-4 border-b border-slate-100 flex justify-between items-center">

                                <h3 className="font-bold text-slate-800">
                                    Notifications
                                </h3>

                                <button
                                    onClick={() => setNotificationOpen(false)}
                                    className="text-slate-400 hover:text-slate-700"
                                >
                                    <X size={18} />
                                </button>

                            </div>

                            <div className="p-5 text-center">

                                <div className="w-12 h-12 mx-auto rounded-full bg-indigo-50 flex items-center justify-center">
                                    <Bell className="text-indigo-600" size={22} />
                                </div>

                                <p className="text-sm font-semibold text-slate-700 mt-3">
                                    No notifications yet
                                </p>

                                <p className="text-xs text-slate-400 mt-1">
                                    Your latest updates will appear here.
                                </p>

                            </div>

                        </div>
                    )}

                </div>

                <div className="hidden sm:block h-9 w-px bg-slate-200" />

                {/* PROFILE DROPDOWN */}

                <div className="relative" ref={dropdownRef}>

                    <button
                        type="button"
                        onClick={() => {
                            setProfileOpen(!profileOpen);
                            setNotificationOpen(false);
                        }}
                        aria-expanded={profileOpen}
                        className="
                            flex items-center gap-2 sm:gap-3
                            rounded-xl
                            px-2 py-1.5
                            hover:bg-slate-50
                            transition
                            max-w-full
                        "
                    >

                        {/* AVATAR */}

                        <div className="
                            w-10 h-10 sm:w-12 sm:h-12
                            shrink-0
                            rounded-full
                            bg-indigo-100
                            text-indigo-700
                            flex items-center justify-center
                            font-bold text-lg
                            ring-2 ring-indigo-50
                        ">
                            {initial}
                        </div>

                        {/* ADMIN INFORMATION */}

                        <div className="hidden sm:block text-left min-w-0">

                            <p className="text-sm font-bold text-slate-800 truncate max-w-[150px]">
                                {adminName}
                            </p>

                            <div className="flex items-center gap-1 mt-0.5">

                                <ShieldCheck
                                    size={13}
                                    className="text-indigo-500"
                                />

                                <span className="text-xs text-slate-400">
                                    Administrator
                                </span>

                            </div>

                        </div>

                        <ChevronDown
                            size={17}
                            className={`text-slate-400 transition-transform ${
                                profileOpen ? "rotate-180" : ""
                            }`}
                        />

                    </button>

                    {/* DROPDOWN CONTENT */}

                    {profileOpen && (

                        <div className="
                            absolute right-0 top-14
                            w-[280px] sm:w-72
                            bg-white
                            border border-slate-200
                            rounded-2xl
                            shadow-xl
                            overflow-hidden
                            z-50
                            animate-in fade-in slide-in-from-top-2 duration-200
                        ">

                            {/* PROFILE HEADER */}

                            <div className="
                                p-5
                                bg-gradient-to-r from-indigo-50 to-blue-50
                                border-b border-slate-100
                            ">

                                <div className="flex items-center gap-3">

                                    <div className="
                                        w-12 h-12
                                        rounded-full
                                        bg-indigo-600
                                        text-white
                                        flex items-center justify-center
                                        text-lg font-bold
                                    ">
                                        {initial}
                                    </div>

                                    <div className="min-w-0">

                                        <p className="font-bold text-slate-800 text-sm truncate">
                                            {adminName}
                                        </p>

                                        <p className="text-xs text-slate-500 mt-1 break-all">
                                            {adminEmail}
                                        </p>

                                    </div>

                                </div>

                                <div className="
                                    inline-flex items-center gap-1.5
                                    mt-4 px-3 py-1.5
                                    bg-emerald-50
                                    text-emerald-700
                                    rounded-full
                                    text-xs font-semibold
                                ">

                                    <span className="w-2 h-2 rounded-full bg-emerald-500" />

                                    Active Administrator

                                </div>

                            </div>

                            {/* MENU ITEMS */}

                            <div className="p-2">

                                <button
                                    type="button"
                                    onClick={handleProfile}
                                    className="
                                        w-full flex items-center gap-3
                                        px-3 py-3
                                        rounded-xl
                                        text-sm font-medium
                                        text-slate-600
                                        hover:bg-indigo-50
                                        hover:text-indigo-600
                                        transition
                                    "
                                >
                                    <User size={18} />

                                    My Profile

                                </button>

                                <button
                                    type="button"
                                    onClick={handleSettings}
                                    className="
                                        w-full flex items-center gap-3
                                        px-3 py-3
                                        rounded-xl
                                        text-sm font-medium
                                        text-slate-600
                                        hover:bg-indigo-50
                                        hover:text-indigo-600
                                        transition
                                    "
                                >
                                    <Settings size={18} />

                                    Account Settings

                                </button>

                                <div className="border-t border-slate-100 my-2" />

                                {/* LOGOUT */}

                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    disabled={loggingOut}
                                    className="
                                        w-full flex items-center gap-3
                                        px-3 py-3
                                        rounded-xl
                                        text-sm font-semibold
                                        text-red-500
                                        hover:bg-red-50
                                        transition
                                        disabled:opacity-50
                                    "
                                >

                                    <LogOut size={18} />

                                    {loggingOut ? "Logging out..." : "Logout"}

                                </button>

                            </div>

                            {/* FOOTER */}

                            <div className="
                                px-4 py-3
                                bg-slate-50
                                border-t border-slate-100
                                text-center
                            ">

                                <p className="text-[11px] text-slate-400">
                                    Admin Management System v1.0
                                </p>

                            </div>

                        </div>

                    )}

                </div>

            </div>

        </header>
    );
};

export default AdminNavbar;

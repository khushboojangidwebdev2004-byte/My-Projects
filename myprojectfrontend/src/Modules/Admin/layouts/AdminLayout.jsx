
import { useState } from "react";
import { Outlet } from "react-router-dom";

import AdminSidebar from "../components/AdminSidebar";
import AdminNavbar from "../components/AdminNavbar";

const AdminLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen w-full overflow-x-hidden bg-slate-50">

            {/* SIDEBAR */}
            <AdminSidebar
                open={sidebarOpen}
                setOpen={setSidebarOpen}
            />

            {/* MAIN CONTENT */}
            <div
                className="
                    flex min-h-screen min-w-0 flex-col
                    w-full
                    lg:ml-72
                    lg:w-[calc(100%-18rem)]
                "
            >
                {/* NAVBAR */}
                <AdminNavbar
                    onMenuClick={() => setSidebarOpen(true)}
                />

                {/* PAGE CONTENT */}
                <main
                    className="
                        min-h-[calc(100vh-76px)]
                        w-full min-w-0 flex-1
                        overflow-x-hidden
                        px-4 py-4
                        sm:px-5
                        lg:px-6 lg:py-5
                    "
                >
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;


import {
    Users,
    UserCheck,
    ShieldCheck,
    Activity,
    TrendingUp,
    CalendarDays,
} from "lucide-react";

import { getAdmin } from "../utils/adminStorage";

const Dashboard = () => {
    const admin = getAdmin();

    const cards = [
        {
            title: "Total Admins",
            value: "01",
            description: "Registered administrators",
            icon: Users,
            color: "bg-blue-50 text-blue-600",
        },
        {
            title: "Active Admins",
            value: "01",
            description: "Currently active",
            icon: UserCheck,
            color: "bg-emerald-50 text-emerald-600",
        },
        {
            title: "Account Status",
            value: admin?.status ? "Active" : "Inactive",
            description: "Current admin account",
            icon: ShieldCheck,
            color: "bg-violet-50 text-violet-600",
        },
        {
            title: "System Status",
            value: "Online",
            description: "Administration portal",
            icon: Activity,
            color: "bg-orange-50 text-orange-600",
        },
    ];

    return (
        <div className="space-y-7">

            {/* PAGE HEADING */}

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                <div>
                    <p className="text-sm text-indigo-600 font-semibold">
                        OVERVIEW
                    </p>

                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                        Welcome back, {admin?.name || "Admin"}!
                    </h2>

                    <p className="text-slate-500 mt-2 text-sm">
                        Here is what's happening in your admin panel today.
                    </p>
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-500 bg-white border border-slate-200 px-4 py-3 rounded-xl">
                    <CalendarDays size={18} />
                    {new Date().toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                    })}
                </div>

            </div>

            {/* STATISTICS CARDS */}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

                {cards.map((card) => {
                    const Icon = card.icon;

                    return (
                        <div
                            key={card.title}
                            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
                        >
                            <div className="flex items-center justify-between">

                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.color}`}>
                                    <Icon size={24} />
                                </div>

                                <TrendingUp size={19} className="text-slate-300" />

                            </div>

                            <p className="text-sm text-slate-500 mt-5">
                                {card.title}
                            </p>

                            <h3 className="text-2xl font-bold text-slate-900 mt-1">
                                {card.value}
                            </h3>

                            <p className="text-xs text-slate-400 mt-2">
                                {card.description}
                            </p>

                        </div>
                    );
                })}

            </div>

            {/* WELCOME CARD */}

            <div className="relative overflow-hidden bg-gradient-to-r from-indigo-700 to-blue-600 rounded-2xl p-7 sm:p-9 text-white">

                <div className="absolute -right-10 -top-20 w-64 h-64 bg-white/10 rounded-full" />
                <div className="absolute right-32 -bottom-28 w-64 h-64 bg-white/10 rounded-full" />

                <div className="relative z-10 max-w-2xl">

                    <div className="flex items-center gap-2 text-indigo-100 text-sm font-medium">
                        <ShieldCheck size={20} />
                        Admin Account Verified
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold mt-4">
                        Your workspace is ready!
                    </h3>

                    <p className="text-indigo-100 mt-3 leading-7">
                        You have successfully logged into your admin portal.
                        Manage your system from one centralized dashboard.
                    </p>

                    <div className="mt-6 inline-flex items-center gap-2 bg-white/15 border border-white/20 px-4 py-2 rounded-lg text-sm">
                        <span className="w-2 h-2 bg-emerald-400 rounded-full" />
                        Account Active
                    </div>

                </div>
            </div>

            {/* ADMIN DETAILS */}

            <div className="bg-white rounded-2xl border border-slate-200 p-6">

                <h3 className="font-bold text-lg text-slate-800 mb-5">
                    Admin Account Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                    <div>
                        <p className="text-xs text-slate-400 uppercase font-semibold">
                            Admin Name
                        </p>
                        <p className="font-semibold text-slate-800 mt-2">
                            {admin?.name || "Admin"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-400 uppercase font-semibold">
                            Email Address
                        </p>
                        <p className="font-semibold text-slate-800 mt-2 break-all">
                            {admin?.email || "-"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-400 uppercase font-semibold">
                            Account Status
                        </p>
                        <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${
                            admin?.status
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-red-50 text-red-700"
                        }`}>
                            {admin?.status ? "Active" : "Inactive"}
                        </span>
                    </div>

                    <div>
                        <p className="text-xs text-slate-400 uppercase font-semibold">
                            Account ID
                        </p>
                        <p className="font-semibold text-slate-800 mt-2">
                            #{admin?.id || "-"}
                        </p>
                    </div>

                </div>
            </div>

        </div>
    );
};

export default Dashboard;


import { useState } from "react";
import {
    User,
    Mail,
    ShieldCheck,
    CalendarDays,
    Clock,
    Phone,
    MapPin,
    Edit3,
    Lock,
    CheckCircle,
    Camera,
    ArrowLeft,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { getAdmin } from "../utils/adminStorage";

const Profile = () => {
    const navigate = useNavigate();

    const admin = getAdmin() || {};

    const [profileImage, setProfileImage] = useState(
        admin?.profile_image || ""
    );

    const adminName = admin?.name || "Admin User";
    const adminEmail = admin?.email || "admin@example.com";

    const adminPhone = admin?.phone || "Not provided";
    const adminRole = admin?.role || "Administrator";

    const createdAt = admin?.created_at
        ? new Date(admin.created_at).toLocaleDateString("en-IN")
        : "Not available";

    const initial = adminName.charAt(0).toUpperCase();

    const handleImageChange = (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            return;
        }

        const imageUrl = URL.createObjectURL(file);
        setProfileImage(imageUrl);
    };

    return (
        <div className="w-full min-w-0 space-y-6">

            {/* PAGE HEADER */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => navigate("/admin/dashboard")}
                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100"
                        >
                            <ArrowLeft size={18} />
                        </button>

                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">
                                My Profile
                            </h1>
                            <p className="mt-1 text-sm text-slate-500">
                                Manage your administrator account information.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="inline-flex items-center gap-2 self-start rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
                    <CheckCircle size={17} />
                    Account Active
                </div>
            </div>

            {/* PROFILE HERO */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                <div className="relative h-36 overflow-hidden bg-gradient-to-r from-indigo-700 via-indigo-600 to-blue-600 sm:h-44">
                    <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-white/10" />
                    <div className="absolute -bottom-28 right-40 h-64 w-64 rounded-full bg-white/10" />

                    <div className="absolute bottom-5 left-6 text-white sm:left-8">
                        <p className="text-sm font-medium text-indigo-100">
                            ADMINISTRATOR ACCOUNT
                        </p>
                        <h2 className="mt-1 text-xl font-bold sm:text-2xl">
                            Welcome, {adminName}
                        </h2>
                    </div>
                </div>

                <div className="flex flex-col gap-5 px-5 pb-6 sm:flex-row sm:items-end sm:px-8">

                    {/* PROFILE IMAGE */}
                    <div className="-mt-12 flex shrink-0 items-end">
                        <div className="relative">
                            <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-indigo-100 text-4xl font-bold text-indigo-700 shadow-lg">
                                {profileImage ? (
                                    <img
                                        src={profileImage}
                                        alt="Admin profile"
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    initial
                                )}
                            </div>

                            <label className="absolute -bottom-2 -right-2 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-indigo-600 text-white shadow-md transition hover:bg-indigo-700">
                                <Camera size={16} />
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={handleImageChange}
                                />
                            </label>
                        </div>
                    </div>

                    {/* PROFILE NAME */}
                    <div className="min-w-0 flex-1 pt-1 sm:pb-1">
                        <h2 className="truncate text-xl font-bold text-slate-900">
                            {adminName}
                        </h2>

                        <p className="mt-1 break-all text-sm text-slate-500">
                            {adminEmail}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700">
                                <ShieldCheck size={14} />
                                {adminRole}
                            </span>

                            <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                                <CheckCircle size={14} />
                                Active
                            </span>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => navigate("/admin/dashboard")}
                        className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 sm:mb-1"
                    >
                        <Edit3 size={16} />
                        Dashboard
                    </button>
                </div>
            </div>

            {/* PROFILE CONTENT */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

                {/* PERSONAL INFORMATION */}
                <div className="space-y-6 xl:col-span-2">

                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                        <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                                <User size={20} />
                            </div>

                            <div>
                                <h3 className="font-bold text-slate-800">
                                    Personal Information
                                </h3>
                                <p className="text-xs text-slate-400">
                                    Your registered account details
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-6">

                            <InfoItem
                                icon={User}
                                label="Full Name"
                                value={adminName}
                            />

                            <InfoItem
                                icon={Mail}
                                label="Email Address"
                                value={adminEmail}
                            />

                            <InfoItem
                                icon={Phone}
                                label="Phone Number"
                                value={adminPhone}
                            />

                            <InfoItem
                                icon={ShieldCheck}
                                label="Account Role"
                                value={adminRole}
                            />

                            <InfoItem
                                icon={CalendarDays}
                                label="Registration Date"
                                value={createdAt}
                            />

                            <InfoItem
                                icon={MapPin}
                                label="Account Type"
                                value="Admin Account"
                            />

                        </div>
                    </div>

                    {/* ACCOUNT SECURITY */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                                <Lock size={20} />
                            </div>

                            <div>
                                <h3 className="font-bold text-slate-800">
                                    Account Security
                                </h3>
                                <p className="text-xs text-slate-400">
                                    Administrator account protection
                                </p>
                            </div>
                        </div>

                        <div className="mt-5 flex flex-col gap-3 rounded-xl bg-emerald-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-center gap-3">
                                <CheckCircle
                                    size={21}
                                    className="shrink-0 text-emerald-600"
                                />

                                <div>
                                    <p className="text-sm font-bold text-emerald-800">
                                        Your account is active
                                    </p>
                                    <p className="mt-1 text-xs text-emerald-700">
                                        You are successfully logged in.
                                    </p>
                                </div>
                            </div>

                            <span className="rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-emerald-700">
                                Verified Session
                            </span>
                        </div>
                    </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="space-y-6">

                    {/* ACCOUNT OVERVIEW */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <h3 className="font-bold text-slate-800">
                            Account Overview
                        </h3>

                        <div className="mt-5 space-y-5">

                            <OverviewItem
                                icon={ShieldCheck}
                                title="Account Status"
                                value="Active"
                                color="text-emerald-600"
                                bg="bg-emerald-50"
                            />

                            <OverviewItem
                                icon={User}
                                title="Account Role"
                                value={adminRole}
                                color="text-indigo-600"
                                bg="bg-indigo-50"
                            />

                            <OverviewItem
                                icon={CalendarDays}
                                title="Member Since"
                                value={createdAt}
                                color="text-blue-600"
                                bg="bg-blue-50"
                            />

                            <OverviewItem
                                icon={Clock}
                                title="Session Status"
                                value="Logged In"
                                color="text-violet-600"
                                bg="bg-violet-50"
                            />

                        </div>
                    </div>

                    {/* HELP CARD */}
                    <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-700 to-blue-600 p-6 text-white shadow-sm">
                        <ShieldCheck size={30} />

                        <h3 className="mt-4 text-lg font-bold">
                            Admin Workspace
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-indigo-100">
                            Manage your administration account and keep your
                            account information up to date.
                        </p>

                        <button
                            type="button"
                            onClick={() => navigate("/admin/dashboard")}
                            className="mt-5 rounded-xl bg-white/15 px-4 py-2.5 text-sm font-semibold transition hover:bg-white/25"
                        >
                            Back to Dashboard
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};

const InfoItem = ({ icon: Icon, label, value }) => (
    <div className="flex min-w-0 items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-500">
            <Icon size={18} />
        </div>

        <div className="min-w-0">
            <p className="text-xs font-medium text-slate-400">
                {label}
            </p>
            <p className="mt-1 break-words text-sm font-semibold text-slate-800">
                {value}
            </p>
        </div>
    </div>
);

const OverviewItem = ({ icon: Icon, title, value, color, bg }) => (
    <div className="flex items-center gap-3">
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${bg} ${color}`}>
            <Icon size={19} />
        </div>

        <div className="min-w-0">
            <p className="text-xs text-slate-400">{title}</p>
            <p className="mt-1 truncate text-sm font-bold text-slate-800">
                {value}
            </p>
        </div>
    </div>
);

export default Profile;

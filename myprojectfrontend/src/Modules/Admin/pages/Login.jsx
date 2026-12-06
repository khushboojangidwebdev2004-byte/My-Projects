
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import {
    ShieldCheck,
    Mail,
    LockKeyhole,
    ArrowRight,
    Eye,
    EyeOff,
    LayoutDashboard,
    CheckCircle,
    AlertCircle,
} from "lucide-react";

import { adminLogin } from "../services/adminAuthService";

const Login = () => {

    const navigate = useNavigate();
    const location = useLocation();

    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const successMessage = location.state?.message || "";

    // FORM CHANGE
    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));

        setError("");
    };

    // LOGIN SUBMIT
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        if (!form.email.trim() || !form.password) {
            setError("Please enter your email and password.");
            return;
        }

        setLoading(true);

        try {
            const response = await adminLogin({
                email: form.email.trim(),
                password: form.password,
            });

            // SUPPORT COMMON API RESPONSE FORMATS
            const result = response?.data || response;

            const token =
                result?.token ||
                result?.access_token ||
                result?.data?.token;

            const admin =
                result?.admin ||
                result?.user ||
                result?.data?.admin ||
                result?.data?.user;

            if (!token) {
                throw new Error(
                    "Login successful response did not contain an authentication token."
                );
            }

            // SAVE AUTHENTICATION DATA
            localStorage.setItem("adminToken", token);

            if (admin) {
                localStorage.setItem("admin", JSON.stringify(admin));
            }

            // DASHBOARD REDIRECT
            navigate("/admin/dashboard", {
                replace: true,
            });

        } catch (err) {

            const validationErrors = err.response?.data?.errors;

            setError(
                validationErrors
                    ? Object.values(validationErrors).flat().join(" ")
                    : err.response?.data?.message ||
                      err.message ||
                      "Invalid email or password."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full flex bg-slate-50">

            {/* LEFT PANEL */}
            <div className="
                hidden lg:flex
                lg:w-1/2
                relative overflow-hidden
                bg-gradient-to-br from-indigo-950 via-indigo-900 to-blue-950
                p-12 xl:p-16
                flex-col justify-between
                text-white
            ">

                <div className="absolute -top-32 -right-20 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />

                <div className="absolute -bottom-32 -left-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />

                {/* BRAND */}
                <div className="relative z-10 flex items-center gap-3">

                    <div className="w-12 h-12 rounded-xl bg-white/15 border border-white/10 flex items-center justify-center">
                        <ShieldCheck size={28} />
                    </div>

                    <span className="text-xl font-bold tracking-wide">
                        Admin Portal
                    </span>

                </div>

                {/* CONTENT */}
                <div className="relative z-10 max-w-xl">

                    <span className="text-indigo-300 font-semibold text-sm uppercase tracking-widest">
                        Administration System
                    </span>

                    <h1 className="text-4xl xl:text-5xl font-bold leading-tight mt-5">
                        Manage your business with confidence.
                    </h1>

                    <p className="text-indigo-200 mt-6 leading-8 text-lg">
                        A secure and centralized workspace to manage
                        your administration and daily operations.
                    </p>

                    <div className="mt-10 flex flex-wrap items-center gap-3 text-indigo-200">

                        <LayoutDashboard size={22} />

                        <span className="text-sm">
                            Smart Dashboard · Secure Access
                        </span>

                    </div>

                </div>

                {/* FOOTER */}
                <div className="relative z-10 text-sm text-indigo-300">
                    © {new Date().getFullYear()} Admin Portal. All rights reserved.
                </div>

            </div>

            {/* RIGHT PANEL */}
            <div className="
                flex-1
                flex items-center justify-center
                px-5 py-10 sm:px-8
            ">

                <div className="w-full max-w-md">

                    {/* MOBILE LOGO */}
                    <div className="lg:hidden flex justify-center mb-8">

                        <div className="w-14 h-14 bg-indigo-600 text-white rounded-2xl flex items-center justify-center shadow-lg">
                            <ShieldCheck size={30} />
                        </div>

                    </div>

                    {/* HEADING */}
                    <div className="mb-8">

                        <p className="text-indigo-600 font-bold text-sm tracking-wider">
                            WELCOME BACK
                        </p>

                        <h2 className="text-3xl font-bold text-slate-900 mt-2">
                            Admin Login
                        </h2>

                        <p className="text-slate-500 mt-2">
                            Enter your credentials to access your account.
                        </p>

                    </div>

                    {/* SUCCESS MESSAGE */}
                    {successMessage && (
                        <div className="mb-5 flex items-start gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700">

                            <CheckCircle size={19} className="shrink-0 mt-0.5" />

                            <p className="text-sm">
                                {successMessage}
                            </p>

                        </div>
                    )}

                    {/* ERROR MESSAGE */}
                    {error && (
                        <div className="mb-5 flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700">

                            <AlertCircle size={19} className="shrink-0 mt-0.5" />

                            <p className="text-sm">
                                {error}
                            </p>

                        </div>
                    )}

                    {/* LOGIN FORM */}
                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* EMAIL */}
                        <div>

                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Email Address
                            </label>

                            <div className="relative">

                                <Mail
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    size={19}
                                />

                                <input
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="admin@example.com"
                                    autoComplete="email"
                                    required
                                    className="
                                        w-full h-13 pl-12 pr-4
                                        border border-slate-200
                                        rounded-xl
                                        outline-none
                                        text-slate-800
                                        placeholder:text-slate-400
                                        focus:border-indigo-500
                                        focus:ring-4 focus:ring-indigo-100
                                        transition
                                    "
                                />

                            </div>

                        </div>

                        {/* PASSWORD */}
                        <div>

                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Password
                            </label>

                            <div className="relative">

                                <LockKeyhole
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    size={19}
                                />

                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={form.password}
                                    onChange={handleChange}
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    required
                                    className="
                                        w-full h-13 pl-12 pr-12
                                        border border-slate-200
                                        rounded-xl
                                        outline-none
                                        text-slate-800
                                        placeholder:text-slate-400
                                        focus:border-indigo-500
                                        focus:ring-4 focus:ring-indigo-100
                                        transition
                                    "
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="
                                        absolute right-4 top-1/2
                                        -translate-y-1/2
                                        text-slate-400
                                        hover:text-indigo-600
                                    "
                                    aria-label="Toggle password visibility"
                                >
                                    {showPassword
                                        ? <EyeOff size={19} />
                                        : <Eye size={19} />
                                    }
                                </button>

                            </div>

                        </div>

                        {/* SUBMIT */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="
                                w-full h-13
                                flex items-center justify-center gap-2
                                bg-indigo-600
                                hover:bg-indigo-700
                                disabled:opacity-60
                                disabled:cursor-not-allowed
                                text-white font-semibold
                                rounded-xl
                                shadow-lg shadow-indigo-200
                                transition duration-200
                            "
                        >

                            {loading ? (
                                <>
                                    <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                                    Signing in...
                                </>
                            ) : (
                                <>
                                    Sign In
                                    <ArrowRight size={19} />
                                </>
                            )}

                        </button>

                    </form>

                    {/* REGISTER LINK */}
                    <p className="text-center text-sm text-slate-500 mt-8">

                        Don't have an admin account?{" "}

                        <Link
                            to="/admin/register"
                            className="text-indigo-600 font-semibold hover:text-indigo-800"
                        >
                            Create Account
                        </Link>

                    </p>

                    <p className="text-center text-xs text-slate-400 mt-10">
                        <ShieldCheck size={14} className="inline mr-1" />
                        Protected Admin Authentication
                    </p>

                </div>

            </div>

        </div>
    );
};

export default Login;

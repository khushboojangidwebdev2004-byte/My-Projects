
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    ShieldCheck,
    User,
    Mail,
    LockKeyhole,
    ArrowRight,
    Eye,
    EyeOff,
    CheckCircle,
    AlertCircle,
} from "lucide-react";

import { adminRegister } from "../services/adminAuthService";

const Register = () => {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // FORM CHANGE
    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));

        setError("");
    };

    // REGISTER SUBMIT
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        // PASSWORD VALIDATION
        if (form.password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        if (form.password !== form.password_confirmation) {
            setError("Password and confirm password do not match.");
            return;
        }

        setLoading(true);

        try {

            const response = await adminRegister({
                name: form.name.trim(),
                email: form.email.trim(),
                password: form.password,
                password_confirmation: form.password_confirmation,
            });

            const result = response?.data || response;

            // SUPPORT COMMON RESPONSE FORMATS
            const token =
                result?.token ||
                result?.access_token ||
                result?.data?.token;

            const admin =
                result?.admin ||
                result?.user ||
                result?.data?.admin ||
                result?.data?.user;

            // IF BACKEND RETURNS TOKEN
            if (token) {

                localStorage.setItem("adminToken", token);

                if (admin) {
                    localStorage.setItem(
                        "admin",
                        JSON.stringify(admin)
                    );
                }

                navigate("/admin/dashboard", {
                    replace: true,
                });

            } else {

                // IF REGISTER DOES NOT AUTO LOGIN
                navigate("/admin/login", {
                    replace: true,
                    state: {
                        message: "Your admin account has been created successfully. Please login.",
                    },
                });

            }

        } catch (err) {

            const validationErrors = err.response?.data?.errors;

            setError(
                validationErrors
                    ? Object.values(validationErrors).flat().join(" ")
                    : err.response?.data?.message ||
                      err.message ||
                      "Registration failed. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="
            min-h-screen w-full
            flex items-center justify-center
            bg-gradient-to-br from-indigo-50 via-white to-blue-50
            px-4 py-10
        ">

            <div className="
                w-full max-w-lg
                bg-white
                rounded-3xl
                shadow-xl shadow-indigo-100/70
                border border-slate-100
                p-6 sm:p-9
            ">

                {/* HEADER */}
                <div className="text-center mb-8">

                    <div className="
                        w-16 h-16 mx-auto
                        rounded-2xl
                        bg-indigo-600
                        flex items-center justify-center
                        text-white
                        shadow-lg shadow-indigo-200
                    ">
                        <ShieldCheck size={32} />
                    </div>

                    <p className="text-indigo-600 font-semibold text-xs tracking-widest mt-6">
                        ADMINISTRATION SYSTEM
                    </p>

                    <h2 className="text-3xl font-bold text-slate-900 mt-2">
                        Create Admin Account
                    </h2>

                    <p className="text-slate-500 mt-2 text-sm">
                        Register to access your administration portal.
                    </p>

                </div>

                {/* ERROR MESSAGE */}
                {error && (
                    <div className="
                        mb-5 p-4
                        rounded-xl
                        bg-red-50
                        border border-red-200
                        text-red-700
                        flex items-start gap-3
                    ">

                        <AlertCircle size={19} className="shrink-0 mt-0.5" />

                        <p className="text-sm">
                            {error}
                        </p>

                    </div>
                )}

                {/* REGISTER FORM */}
                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* FULL NAME */}
                    <div>

                        <label className="block text-sm font-semibold mb-2 text-slate-700">
                            Full Name
                        </label>

                        <div className="relative">

                            <User
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                size={19}
                            />

                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                autoComplete="name"
                                required
                                className="
                                    w-full h-13
                                    pl-12 pr-4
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

                    {/* EMAIL */}
                    <div>

                        <label className="block text-sm font-semibold mb-2 text-slate-700">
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
                                    w-full h-13
                                    pl-12 pr-4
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

                        <label className="block text-sm font-semibold mb-2 text-slate-700">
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
                                placeholder="Minimum 8 characters"
                                autoComplete="new-password"
                                minLength={8}
                                required
                                className="
                                    w-full h-13
                                    pl-12 pr-12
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

                    {/* CONFIRM PASSWORD */}
                    <div>

                        <label className="block text-sm font-semibold mb-2 text-slate-700">
                            Confirm Password
                        </label>

                        <div className="relative">

                            <LockKeyhole
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                size={19}
                            />

                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                name="password_confirmation"
                                value={form.password_confirmation}
                                onChange={handleChange}
                                placeholder="Confirm your password"
                                autoComplete="new-password"
                                required
                                className="
                                    w-full h-13
                                    pl-12 pr-12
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
                                onClick={() =>
                                    setShowConfirmPassword(!showConfirmPassword)
                                }
                                className="
                                    absolute right-4 top-1/2
                                    -translate-y-1/2
                                    text-slate-400
                                    hover:text-indigo-600
                                "
                                aria-label="Toggle confirm password visibility"
                            >
                                {showConfirmPassword
                                    ? <EyeOff size={19} />
                                    : <Eye size={19} />
                                }
                            </button>

                        </div>

                    </div>

                    {/* PASSWORD MATCH INDICATOR */}
                    {form.password_confirmation && (
                        <div className={`flex items-center gap-2 text-xs font-medium ${
                            form.password === form.password_confirmation
                                ? "text-emerald-600"
                                : "text-red-500"
                        }`}>

                            <CheckCircle size={15} />

                            {form.password === form.password_confirmation
                                ? "Passwords match"
                                : "Passwords do not match"
                            }

                        </div>
                    )}

                    {/* SUBMIT */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="
                            w-full h-13
                            flex justify-center items-center gap-2
                            bg-indigo-600
                            hover:bg-indigo-700
                            text-white
                            rounded-xl
                            font-semibold
                            shadow-lg shadow-indigo-200
                            transition duration-200
                            disabled:opacity-60
                            disabled:cursor-not-allowed
                        "
                    >

                        {loading ? (
                            <>
                                <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                                Creating Account...
                            </>
                        ) : (
                            <>
                                Create Account
                                <ArrowRight size={19} />
                            </>
                        )}

                    </button>

                </form>

                {/* LOGIN LINK */}
                <div className="text-center mt-7 text-sm text-slate-500">

                    Already have an account?{" "}

                    <Link
                        to="/admin/login"
                        className="font-semibold text-indigo-600 hover:text-indigo-800"
                    >
                        Login
                    </Link>

                </div>

                {/* FOOTER */}
                <div className="flex items-center justify-center gap-2 mt-8 text-xs text-slate-400">

                    <ShieldCheck size={15} />

                    Secure Admin Registration

                </div>

            </div>

        </div>
    );
};

export default Register;

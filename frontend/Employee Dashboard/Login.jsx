import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import vnexLogo from "../src/assets/VNEX_logo1.jpeg";
import { LuEye, LuEyeOff, LuMail, LuLock, LuShieldCheck } from "react-icons/lu";

const API_BASE = import.meta.env.DEV
    ? "https://vnex-india.onrender.com/api"
    : "https://vnex-india.onrender.com/api";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100";
const labelClass = "text-xs font-bold text-slate-700";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const res = await axios.post(`${API_BASE}/employee/login`, {
      email: email.trim().toLowerCase(),
      password,
    });

    const { token, employee } = res.data;

    if (!token || !employee || ![1, 3, 4].includes(Number(employee.type))) {
      throw new Error("Invalid employee login response.");
    }

    // Save common employee login details
    localStorage.setItem("employeeToken", token);
    localStorage.setItem("employeeType", String(employee.type));
    localStorage.setItem("employeeName", employee.empName);
    localStorage.setItem("employeeData", JSON.stringify(employee));

    const roleName = {
      1: "Admin",
      3: "Manager",
      4: "Staff",
    };

    await Swal.fire({
      title: `Welcome, ${roleName[employee.type]}!`,
      text: res.data.message || "Login successful",
      icon: "success",
      timer: 1400,
      showConfirmButton: false,
    });

    navigate("/employee/dashboard");
  } catch (err) {
    Swal.fire({
      title: "Login failed",
      text: err.response?.data?.message || err.message || "Something went wrong",
      icon: "error",
    });
  } finally {
    setLoading(false);
  }
};
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-100 px-3 py-6">
      {/* soft background glow */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-blue-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-orange-300/30 blur-3xl" />

      <section
        aria-labelledby="admin-login-title"
        className="relative grid w-full max-w-4xl overflow-hidden rounded-[1.75rem] bg-white shadow-2xl shadow-blue-950/20 md:grid-cols-[0.9fr_1.1fr]"
      >
        {/* ============ LEFT PANEL ============ */}
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-950 via-blue-800 to-blue-600 p-8 text-white md:flex">
          <div className="absolute -right-24 top-20 h-80 w-80 rounded-full border-[50px] border-white/5" />
          <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl" />

          <div className="relative rounded-2xl bg-white p-3 shadow-xl shadow-blue-950/20">
            <img
              src={vnexLogo}
              alt="VNEX India Group of Companies"
              className="h-auto w-full object-contain [clip-path:inset(0_0_2px_2px)]"
            />
          </div>

          <div className="relative mt-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-blue-50 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-orange-400" /> Admin Portal
            </span>
            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight lg:text-4xl">
              Manage your team.<br />
              <span className="text-orange-300">Grow with VNEX.</span>
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-6 text-blue-100">
              Sign in to register new employees and keep everything running smoothly.
            </p>
          </div>

          <div className="relative mt-8 flex items-center gap-2 text-xs font-medium text-blue-100">
            <LuShieldCheck size={16} className="text-orange-300" />
            <span>Authorised administrators only</span>
          </div>
        </aside>

        {/* ============ RIGHT PANEL ============ */}
        <div className="px-6 py-8 sm:px-10 md:px-10 md:py-10">
          <div className="mb-6 flex items-center justify-between gap-4 md:hidden">
            <img
              src="/vnex-logo.jpeg"
              alt="VNEX India Group of Companies"
              className="h-10 w-auto max-w-[72%] object-contain [clip-path:inset(0_0_2px_2px)]"
            />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-orange-500" />
          </div>

          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-orange-500">Admin login</p>
          <h1 id="admin-login-title" className="mt-1 text-3xl font-black tracking-tight text-blue-950 sm:text-4xl">
            Welcome back
          </h1>
          <p className="mt-1 text-sm font-medium text-slate-500">Enter your admin details to continue.</p>

          <form className="mt-7 space-y-4" onSubmit={handleLogin}>
            {/* Email */}
            <label className="block space-y-1.5">
              <span className={labelClass}>Admin email</span>
              <span className="relative block">
                <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-orange-500">
                  <LuMail size={18} />
                </span>
                <input
                  className={inputClass}
                  type="email"
                  name="email"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  required
                />
              </span>
            </label>

            {/* Password */}
            <label className="block space-y-1.5">
              <span className={labelClass}>Password</span>
              <span className="relative block">
                <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-orange-500">
                  <LuLock size={18} />
                </span>
                <input
                  className={`${inputClass} pr-12`}
                  type={showPassword ? "text" : "password"}
                  name="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute inset-y-0 right-2 my-auto flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-gray-400 hover:bg-blue-50 hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
                >
                  {showPassword ? <LuEyeOff size={18} /> : <LuEye size={18} />}
                </button>
              </span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-orange-500/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-orange-500/30 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
            >
              {loading ? "Signing in..." : "Sign in"}
              {!loading && (
                <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
              )}
            </button>
          </form>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400">
            <LuLock size={14} /> Your information is kept secure.
          </div>
        </div>
      </section>
    </div>
  );
}

import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LuEye, LuEyeOff, LuLogIn } from "react-icons/lu";
import vnexLogo from "../src/assets/VNEX_logo1.jpeg"; // use the same path as in EmployeeRegistration.jsx
import { API_BASE, dashboardByType, saveSession } from "./auth.js";
import Swal from "sweetalert2";
const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-100";
const labelClass = "text-xs font-bold text-slate-700";

export default function ULogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ empCode: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onChange = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await axios.post(`${API_BASE}/employee/login`, {
        empCode: form.empCode.trim(),
        password: form.password,
      });

      // one login for Admin (1), Manager (3) and Staff (4); the type decides the dashboard
      const path = dashboardByType[Number(data.employee?.type)];
      if (!data.status || !data.token || !path) {
        setError("This account cannot sign in here.");
        return;
      }

      saveSession({ token: data.token, employee: data.employee });
      navigate(path, { replace: true });
      Swal.fire({
title:"Success",
text:"Employee Login Successfully",
icon:"success"
      })
    } catch (err) {
      setError(err.response?.data?.message || "Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 px-4 py-10">
      <div className="pointer-events-none absolute -bottom-28 -left-20 h-96 w-96 rounded-full bg-orange-500/25 blur-3xl" />

      <form
        onSubmit={submit}
        className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white p-6 shadow-2xl shadow-blue-950/40 sm:p-8"
      >
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-orange-500 to-amber-400" />

        <div className="mx-auto w-55">
          <img src={vnexLogo} alt="VNEX India Group of Companies" className="h-auto w-full object-contain" />
        </div>

        <div className="mt-5 text-center leading-tight">
          <h1 className="text-2xl font-black tracking-tight text-blue-900">
             Login
          </h1>
          <p className="mt-1 text-sm font-medium text-slate-500">Admin, Manager and Staff sign in here.</p>
        </div>

        {error && (
          <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
            {error}
          </p>
        )}

        <div className="mt-6 space-y-4">
          <label className="block space-y-1.5">
            <span className={labelClass}>VIE Code</span>
            <input
              className={inputClass}
              type="text"
              name="empCode"
              value={form.empCode}
              onChange={onChange}
              placeholder="Enter your VIE code"
              autoComplete="username"
              style={{ textTransform: "uppercase" }}
              required
            />
          </label>

          <label className="block space-y-1.5">
            <span className={labelClass}>Password</span>
            <span className="relative block">
              <input
                className={`${inputClass} pr-11`}
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={onChange}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-2 my-auto flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-gray-400 hover:bg-orange-50 hover:text-orange-600"
              >
                {showPassword ? <LuEyeOff size={16} /> : <LuEye size={16} />}
              </button>
            </span>
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3 text-sm font-extrabold text-white shadow-lg
           shadow-orange-500/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-orange-500/30 
           focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200 disabled:cursor-not-allowed 
           disabled:opacity-70 disabled:hover:translate-y-0"
        >
          <LuLogIn size={18} />
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </div>
  );
}

import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import vnexIndiaLogo from "../src/assets/VNEX_logo1.jpeg";
import { LuEye,LuEyeOff } from "react-icons/lu";
const inputClass = "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

export default function UserLogin({ onClose, onCreateAccount }) {
  const [showPassword, setShowPassword] = useState(false);
  const [associateId, setAssociateId] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { data } = await axios.post(
        "https://vnex-backend.onrender.com/api/log", {
        associateId: associateId.trim().toUpperCase(),
        password,
      });
      localStorage.setItem("token", data.token);
      localStorage.setItem("vnexUser", JSON.stringify(data.user));
      onClose?.();
navigate("/shop");
    } catch (loginError) {
      setError(loginError.response?.data?.message || "Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/60 px-4 py-6 
      backdrop-blur-sm"
      onMouseDown={(event) => event.target === event.currentTarget && onClose?.()}
    >
      <section role="dialog" aria-modal="true" aria-labelledby="login-title" className="relative grid w-full max-w-4xl 
      overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-blue-950/30 md:grid-cols-[0.9fr_1.1fr]">
        <button type="button" onClick={onClose} aria-label="Close login form" className="absolute right-4 top-4 z-10 flex h-10
         w-10 items-center justify-center rounded-full cursor-pointer bg-white/90 text-slate-500 shadow-sm transition
          hover:bg-white hover:text-blue-800 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" 
          aria-hidden="true"><path d="m18 6-12 12M6 6l12 12" /></svg>
        </button>

        <aside className="relative hidden min-h-[500px] flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-950 via-blue-800 to-blue-600 p-10 text-white md:flex">
          <div className="absolute -right-24 top-20 h-80 w-80 rounded-full border-[50px] border-white/5" />
          <div className="relative rounded-2xl bg-white p-3 shadow-xl shadow-blue-950/20">
            <img src={vnexIndiaLogo} alt="VNEX India Group of Companies" className="h-auto w-full object-contain" />
          </div>
          <div className="relative mt-12">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-300">Welcome back</p>
            <h2 className="mt-4 text-4xl font-black leading-tight tracking-tight">Good to see<br />you again.</h2>
            <p className="mt-4 max-w-sm text-sm leading-6 text-blue-100">Sign in to continue with the VNEX family of services.</p>
          </div>
          <p className="relative text-xs font-medium text-blue-100">Shopping, wellness, travel and more</p>
        </aside>

        <div className="px-6 py-10 sm:px-10 sm:py-12 md:px-12">
          <div className="mb-7 flex items-center justify-between gap-4 md:hidden">
            <img src={vnexIndiaLogo} alt="VNEX India Group of Companies" className="h-12 w-auto max-w-[72%] object-contain" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-orange-500" />
          </div>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-orange-500">Sign in</p>
          <h1 id="login-title" className="mt-2 text-3xl font-black tracking-tight text-blue-950 sm:text-4xl">Welcome back</h1>
          <p className="mt-2 text-xs font-bold leading-6 text-slate-500">Enter your Associate ID and password to continue.</p>

          <form className="mt-8 space-y-5" onSubmit={handleLogin}>
            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-slate-700">Associate ID</span>
              <input className={inputClass} type="text" name="associateId" autoComplete="username" value={associateId} onChange={(event) => setAssociateId(event.target.value)} placeholder="e.g. VI123456" required />
            </label>
            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-slate-700">Password</span>
              <span className="relative block">
                <input className={`${inputClass} pr-16`} type={showPassword ? "text" : "password"} name="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" required />
                <button type="button" onClick={() => setShowPassword((visible) => !visible)} className="absolute inset-y-0 right-3 my-auto h-8 rounded-lg px-2 text-xs font-bold text-gray-400 cursor-pointer hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300">
                  {showPassword ? <LuEye size={18}/> : <LuEyeOff size={18} />  }
                  </button>
              </span>
            </label>
            <div className="flex items-center justify-between gap-3 text-sm">
              <label className="flex items-center gap-2 text-slate-600"><input type="checkbox" name="remember" className="h-4 w-4 rounded border-slate-300 accent-orange-500 focus:ring-orange-300" /> Remember me</label>
            </div>
            {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</p>}
            <button type="submit" disabled={loading} className=" cursor-pointer group disabled:cursor-not-allowed disabled:opacity-70 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-700 to-blue-600 px-5 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-blue-700/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-700/30 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-200">
              {loading ? "Signing in..." : "Sign in"} {!loading && <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">&#x2192;</span>}
            </button>
          </form>
          <p className="mt-7 text-center text-sm text-slate-500">New to VNEX INDIA? 
            <button type="button" onClick={onCreateAccount} className="font-bold cursor-pointer
             text-orange-600 hover:text-blue-700 focus:outline-none 
             focus-visible:underline">  Create an account</button></p>
        </div>
      </section>
    </div>
  );
}

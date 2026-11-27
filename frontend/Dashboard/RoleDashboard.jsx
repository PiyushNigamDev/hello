import { useNavigate } from "react-router-dom";
import { LuLogOut } from "react-icons/lu";
import { LOGIN_PATH, clearSession, getUser } from "./auth.js";

// Simple placeholder so the Manager and Staff redirects can be tested today.
// Replace it with your real dashboards when they are ready.
export default function RoleDashboard({ title }) {
  const navigate = useNavigate();
  const user = getUser();

  const logout = () => {
    clearSession();
    navigate(LOGIN_PATH, { replace: true });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <section className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white p-8 text-center shadow-xl">
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-orange-500 to-amber-400" />
        <h1 className="text-2xl font-black tracking-tight text-blue-950">
          {title} <span className="text-orange-500">Dashboard</span>
        </h1>
        <p className="mt-3 text-sm font-medium text-slate-500">
          Welcome{user?.empName ? `, ${user.empName}` : ""}.
        </p>
        {user?.empCode && <p className="mt-1 text-xs font-bold text-orange-600">{user.empCode}</p>}
        <button
          type="button"
          onClick={logout}
          className="mx-auto mt-6 flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-rose-500 transition hover:bg-rose-50"
        >
          <LuLogOut size={16} /> Logout
        </button>
      </section>
    </div>
  );
}
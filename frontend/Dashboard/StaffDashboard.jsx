import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import vnexLogo from "../src/assets/VNEX_logo1.jpeg";
import { API_BASE, LOGIN_PATH, authHeader, clearSession, getUser } from "./auth.js";
import {
  LuLayoutDashboard,
  LuUsers,
  LuUserCheck,
  LuUserX,
  LuMenu,
  LuX,
  LuLogOut,
  LuEye,
  LuPencil,
  LuSearch,
  LuSun,
  LuMoon,
  LuChevronDown,
  LuUser,
  LuClipboardList,
  LuClock,
  LuCheck,
  LuMail,
  LuPhone,
} from "react-icons/lu";

const BASE = `${API_BASE}/staff`;
const API = `${BASE}/users`;
const TASK_API = `${BASE}/tasks`;
const staffAuth = authHeader;

/* ------------------------------------------------------------------
   LIGHT / DARK THEMES
------------------------------------------------------------------ */
const themes = {
  light: {
    page: "bg-slate-100 text-slate-800",
    header: "bg-white/80 border-slate-200/70",
    card: "bg-white border-slate-100 shadow-sm",
    title: "text-blue-950",
    muted: "text-slate-500",
    faint: "text-slate-400",
    divide: "divide-slate-100",
    border: "border-slate-100",
    thead: "bg-slate-50 text-slate-400",
    rowHover: "hover:bg-orange-50/50",
    input: "border-slate-200 bg-white text-slate-800 placeholder:text-slate-400",
    tile: "bg-orange-50/70 ring-orange-100",
    menuBtn: "border-slate-200 bg-white text-blue-900 hover:bg-blue-50",
    closeBtn: "bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-blue-800",
    cancelBtn: "border-slate-200 bg-white text-slate-600 hover:bg-slate-50",
    dropdown: "bg-white border-slate-100",
    pill: "border-slate-200 bg-white",
    swalBg: "#ffffff",
    swalText: "#1e293b",
  },
  dark: {
    page: "bg-slate-950 text-slate-200",
    header: "bg-slate-900/80 border-slate-800",
    card: "bg-slate-900 border-slate-800 shadow-lg shadow-black/20",
    title: "text-white",
    muted: "text-slate-400",
    faint: "text-slate-500",
    divide: "divide-slate-800",
    border: "border-slate-800",
    thead: "bg-slate-800/60 text-slate-400",
    rowHover: "hover:bg-slate-800/60",
    input: "border-slate-700 bg-slate-800 text-slate-100 placeholder:text-slate-500",
    tile: "bg-slate-800/70 ring-slate-700",
    menuBtn: "border-slate-700 bg-slate-800 text-slate-100 hover:bg-slate-700",
    closeBtn: "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white",
    cancelBtn: "border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700",
    dropdown: "bg-slate-900 border-slate-800",
    pill: "border-slate-700 bg-slate-800",
    swalBg: "#0f172a",
    swalText: "#e2e8f0",
  },
};

const maskAadhaar = (a) => (a ? `XXXX XXXX ${String(a).slice(-4)}` : "—");
const formatDate = (d) => (d ? new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "—");
const genderLabel = { male: "Male", female: "Female", others: "Other" };
const userFields = [
  { title: "User details", fields: [["referralID", "User code"], ["referredBy", "Referred by"], ["name", "Name"], ["relationType", "Relation"], ["relationName", "Father / spouse name"], ["gender", "Gender"], ["contact_no", "Contact number"], ["email", "Email"], ["dob", "Date of birth"]] },
  { title: "Address", fields: [["fullAddress", "Full address"], ["state", "State"], ["district", "District"], ["city", "City"], ["pincode", "Pincode"]] },
  { title: "Nominee & operation", fields: [["nomineeName", "Nominee name"], ["nomineeMobile", "Nominee mobile"], ["nomineeRelation", "Nominee relation"], ["nomineeDob", "Nominee date of birth"], ["dateOfOperation", "Date of operation"]] },
];
const userDateFields = new Set(["dob", "nomineeDob", "dateOfOperation"]);

function StatusBadge({ status }) {
  const active = status === "active";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-extrabold ring-1 ${
        active ? "bg-emerald-500/15 text-emerald-500 ring-emerald-500/30" : "bg-rose-500/15 text-rose-500 ring-rose-500/30"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-emerald-500" : "bg-rose-500"}`} />
      {active ? "Active" : "Disabled"}
    </span>
  );
}

function TaskBadge({ status }) {
  const done = status === "completed";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-extrabold ring-1 ${
        done ? "bg-emerald-500/15 text-emerald-500 ring-emerald-500/30" : "bg-orange-500/15 text-orange-500 ring-orange-500/30"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${done ? "bg-emerald-500" : "bg-orange-500"}`} />
      {done ? "Completed" : "Pending"}
    </span>
  );
}

/* ====================================================================
   POPUP WRAPPER
==================================================================== */
function Modal({ th, onClose, label, children, wide = false }) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-slate-950/60 px-3 py-6 backdrop-blur-sm sm:items-center"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <section role="dialog" aria-modal="true" aria-label={label} className={`relative w-full ${wide ? "max-h-[calc(100dvh-2rem)] max-w-4xl overflow-y-auto" : "max-w-lg overflow-hidden"} rounded-3xl border p-6 shadow-2xl sm:p-8 ${th.card}`}>
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-orange-500 to-amber-400" />
        <button type="button" onClick={onClose} aria-label="Close" className={`absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition ${th.closeBtn}`}>
          <LuX size={18} />
        </button>
        {children}
      </section>
    </div>
  );
}

/* ====================================================================
   EDIT FORM  (staff can update contact details only)
==================================================================== */
function EditUserForm({ th, user, onClose, onSave }) {
  const [form, setForm] = useState({ name: user.name, email: user.email, contact_no: user.contact_no });
  const [saving, setSaving] = useState(false);

  const inputClass = `w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-200/40 ${th.input}`;
  const labelClass = `text-xs font-bold ${th.muted}`;

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const result = await onSave({ ...user, ...form });
    setSaving(false);
    if (result) onClose();
  };

  return (
    <form onSubmit={submit}>
      <h2 className={`text-xl font-black tracking-tight ${th.title}`}>
        Edit <span className="text-orange-500">User</span>
      </h2>
      <p className={`mt-1 text-sm font-medium ${th.muted}`}>Update the user's contact details.</p>

      <div className="mt-6 space-y-4">
        <label className="block space-y-1.5">
          <span className={labelClass}>Name</span>
          <input className={inputClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        </label>
        <label className="block space-y-1.5">
          <span className={labelClass}>Email ID</span>
          <input className={inputClass} type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        </label>
        <label className="block space-y-1.5">
          <span className={labelClass}>Contact no.</span>
          <input
            className={inputClass}
            type="tel"
            inputMode="numeric"
            maxLength={10}
            pattern="[0-9]{10}"
            value={form.contact_no}
            onChange={(e) => setForm({ ...form, contact_no: e.target.value.replace(/\D/g, "").slice(0, 10) })}
            required
          />
        </label>
      </div>

      <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button type="button" onClick={onClose} className={`cursor-pointer rounded-xl border px-6 py-2.5 text-sm font-bold transition ${th.cancelBtn}`}>
          Cancel
        </button>
        <button type="submit" disabled={saving} className="cursor-pointer rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-orange-500/25 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70">
          {saving ? "Saving..." : "Save changes"}
        </button>
      </div>
    </form>
  );
}

/* ====================================================================
   PAGE
==================================================================== */
export default function StaffDashboard({ staff: staffProp }) {
  const navigate = useNavigate();
  const [staff, setStaff] = useState(() => {
    const employee = staffProp || getUser() || {};
    return { ...employee, name: employee.empName || employee.name || "Staff", email: employee.empEmail || employee.email || "" };
  });

  const [view, setView] = useState("profile"); // "tasks" | "profile"
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [users, setUsers] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [query, setQuery] = useState("");
  const [taskFilter, setTaskFilter] = useState("all"); // "all" | "pending" | "completed"
  const [viewing, setViewing] = useState(null);
  const [editing, setEditing] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [profileError, setProfileError] = useState("");
  const profileRef = useRef(null);

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("dashboardTheme") === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });
  const th = themes[theme];
  const dark = theme === "dark";

  const toggleTheme = () => {
    const next = dark ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("dashboardTheme", next);
    } catch {
      /* ignore */
    }
  };

  const swal = (opts) => Swal.fire({ background: th.swalBg, color: th.swalText, ...opts });

  const forceLogin = () => {
    clearSession();
    navigate(LOGIN_PATH, { replace: true });
  };

  useEffect(() => {
    let cancelled = false;
    axios.get(`${API_BASE}/staff/profile`, authHeader())
      .then(({ data }) => {
        if (cancelled || !data.data) return;
        const employee = data.data;
        setStaff({ ...employee, id: employee._id || employee.id, name: employee.empName || "Staff", email: employee.empEmail || "", contact_no: employee.empMobile || "", staffId: employee.empCode || "" });
      })
      .catch((error) => {
        if (cancelled) return;
        if (error.response?.status === 401 || error.response?.status === 403) forceLogin();
        else setProfileError(error.response?.data?.message || "Unable to load your staff profile.");
      })
      .finally(() => { if (!cancelled) setProfileLoading(false); });
    return () => { cancelled = true; };
  }, []);

  /* ---------- close profile menu on outside click / Esc ---------- */
  useEffect(() => {
    const onDown = (e) => profileRef.current && !profileRef.current.contains(e.target) && setProfileOpen(false);
    const onKey = (e) => e.key === "Escape" && setProfileOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const logout = () => {
    clearSession();
    navigate(LOGIN_PATH, { replace: true });
  };

  /* ---------- actions ---------- */
  const saveUser = async (updated) => {
    try {
      const { data } = await axios.put(`${API}/${updated.id}`, updated, staffAuth());
      const saved = data.data || updated;
      setUsers((list) => list.map((u) => (u.id === updated.id ? saved : u)));
      setEditing(null);
      swal({ title: "Updated", text: "User details were saved.", icon: "success", timer: 1300, showConfirmButton: false });
      return true;
    } catch (err) {
      swal({ title: "Error", text: err.response?.data?.message || "Could not update the user", icon: "error" });
      return false;
    }
  };

  const toggleTask = async (t) => {
    const status = t.status === "completed" ? "pending" : "completed";
    try {
      const { data } = await axios.put(`${TASK_API}/${t.id}`, { status }, staffAuth());
      const saved = data.data || { ...t, status };
      setTasks((list) => list.map((x) => (x.id === t.id ? saved : x)));
    } catch (err) {
      swal({ title: "Error", text: err.response?.data?.message || "Could not update the task", icon: "error" });
    }
  };

   const q = query.trim().toLowerCase();
  const filtered = users.filter(
    (u) => !q || u.name?.toLowerCase().includes(q) || u.referralID?.toLowerCase().includes(q) || u.relationName?.toLowerCase().includes(q) || u.email?.toLowerCase().includes(q) || String(u.contact_no).includes(q)
  );
  const activeCount = users.filter((u) => u.status === "active").length;
  const completedCount = tasks.filter((t) => t.status === "completed").length;
  const pendingCount = tasks.length - completedCount;
  const visibleTasks = tasks.filter((t) => taskFilter === "all" || (taskFilter === "completed" ? t.status === "completed" : t.status !== "completed"));
  const recentUsers = [...users].slice(-5).reverse();
  const pendingTasks = tasks.filter((t) => t.status !== "completed").slice(0, 5);

  const menu = [
    // { id: "users", label: "Users", Icon: LuUsers },
        { id: "profile", label: "My Profile", Icon: LuUser },

    { id: "tasks", label: "My Tasks", Icon: LuClipboardList },
   ];

  return (
    <div className={`relative flex min-h-screen transition-colors duration-300 ${th.page}`}>
      {sidebarOpen && <div className="fixed inset-0 z-30 bg-slate-950/60 backdrop-blur-sm lg:hidden" onClick={() => setSidebarOpen(false)} aria-hidden="true" />}

      {/* ============ SIDEBAR ============ */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col overflow-hidden bg-gradient-to-b from-blue-950 via-blue-900 to-blue-700 text-white shadow-2xl shadow-blue-950/30 transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-orange-500/25 blur-3xl" />

        <div className="relative flex items-center justify-between px-5 pb-4 pt-5">
          <div className="w-44 rounded-2xl bg-white p-2.5 shadow-xl shadow-blue-950/25 ring-4 ring-white/10">
            <img src={vnexLogo} alt="VNEX India Group of Companies" className="h-auto w-full object-contain [clip-path:inset(0_0_2px_2px)]" />
          </div>
          <button type="button" onClick={() => setSidebarOpen(false)} aria-label="Close menu" className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20 lg:hidden">
            <LuX size={18} />
          </button>
        </div>

        <div className="relative mx-5 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

        <nav className="relative mt-5 flex-1 px-4" aria-label="Main menu">
          <p className="mb-3 px-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-blue-200/70">Menu</p>
          <ul className="space-y-2">
            {menu.map(({ id, label, Icon }) => {
              const active = view === id;
              return (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => {
                      setView(id);
                      setSidebarOpen(false);
                    }}
                    aria-current={active ? "page" : undefined}
                    className={`group flex w-full cursor-pointer items-center gap-3 rounded-2xl px-3.5 py-3 text-left text-sm font-bold transition focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-300/50 ${
                      active ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/30" : "text-blue-100 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span className={`flex h-9 w-9 items-center justify-center rounded-xl transition ${active ? "bg-white/20" : "bg-white/10 group-hover:bg-white/15"}`}>
                      <Icon size={18} />
                    </span>
                    {label}
                    {id === "tasks" && pendingCount > 0 && !active && (
                      <span className="ml-auto rounded-full bg-orange-500 px-2 py-0.5 text-[11px] font-extrabold text-white">{pendingCount}</span>
                    )}
                    {active && <span className="ml-auto h-2 w-2 rounded-full bg-white" />}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      {/* ============ MAIN ============ */}
      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        {/* ---------- top bar ---------- */}
        <header className={`sticky top-0 z-20 border-b backdrop-blur-xl transition-colors duration-300 ${th.header}`}>
          <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setSidebarOpen(true)} aria-label="Open menu" className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border shadow-sm transition lg:hidden ${th.menuBtn}`}>
                <LuMenu size={20} />
              </button>
              <h1 className={`text-sm font-black text-blue-950 tracking-tight sm:text-sm ${th.title}`}>
                Welcome,    <span className="text-lg sm:text-lg text-orange-600">{staff.name || "S"}</span> 
</h1>
            </div>

            <div className="flex items-center gap-3">
              {/* Theme switch */}
              <button
                type="button"
                onClick={toggleTheme}
                role="switch"
                aria-checked={dark}
                aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
                title={dark ? "Light theme" : "Dark theme"}
                className={`relative flex h-9 w-[4.25rem] shrink-0 cursor-pointer items-center rounded-full border p-1 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200/50 ${th.pill}`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-1 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-md shadow-orange-500/30 transition-transform duration-300 ${dark ? "translate-x-[2rem]" : "translate-x-0"}`}
                >
                  {dark ? <LuMoon size={15} /> : <LuSun size={15} />}
                </span>
                <span className="flex w-full items-center justify-between px-1.5 text-slate-400" aria-hidden="true">
                  <LuSun size={14} className={dark ? "" : "opacity-0"} />
                  <LuMoon size={14} className={dark ? "opacity-0" : ""} />
                </span>
              </button>

              {/* Profile + logout */}
              <div className="relative" ref={profileRef}>
                <button
                  type="button"
                  onClick={() => setProfileOpen((v) => !v)}
                  aria-haspopup="menu"
                  aria-expanded={profileOpen}
                  className={`group flex cursor-pointer items-center gap-2.5 rounded-full border py-1 pl-1 pr-3 shadow-sm transition hover:border-orange-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200/50 ${th.pill}`}
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/30">
                    <LuUser size={18} />
                  </span>
                  <span className={`hidden text-sm font-bold sm:block ${th.title}`}>Staff</span>
                  <LuChevronDown size={16} className={`transition ${profileOpen ? "rotate-180 text-orange-500" : "text-slate-400"}`} />
                </button>

                {profileOpen && (
                  <div role="menu" className={`absolute right-0 mt-2 w-60 overflow-hidden rounded-2xl border shadow-2xl shadow-black/20 ${th.dropdown}`}>
                    <div className={`flex items-center gap-3 border-b px-4 py-3.5 ${th.border}`}>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-sm font-black text-white">
                        {staff.name?.trim()?.[0]?.toUpperCase() || "S"}
                      </span>
                      <div className="min-w-0 leading-tight">
                        <p className={`truncate text-sm font-extrabold ${th.title}`}>{staff.name}</p>
                        <p className={`truncate text-xs ${th.muted}`}>{staff.email}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={logout}
                      className="flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left text-sm font-bold text-rose-500 transition hover:bg-rose-500/10"
                    >
                      <LuLogOut size={17} /> Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {/* =====================================================
              OVERVIEW
          ===================================================== */}
          {view === "overview" && (
            <div className="space-y-6">
              {/* welcome */}
              <div className={`relative overflow-hidden rounded-3xl border p-6 sm:p-8 ${th.card}`}>
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-orange-500 to-amber-400" />
                <div className="flex items-center gap-3">
                  <span className="h-9 w-1.5 rounded-full bg-orange-500" />
                  <div className="leading-tight">
                    <p className={`text-sm font-medium ${th.muted}`}>Welcome back</p>
                    <p className={`text-2xl font-black tracking-tight sm:text-3xl ${th.title}`}>{staff.name}</p>
                  </div>
                </div>

                <div className={`mt-6 grid divide-y border-t sm:grid-cols-3 sm:divide-x sm:divide-y-0 ${th.divide} ${th.border}`}>
                  {[
                    { label: "Total Staff", value: users.length, Icon: LuUsers, color: "text-orange-500" },
                    { label: "Active Staff", value: activeCount, Icon: LuUserCheck, color: "text-emerald-500" },
                    { label: "Disabled Staff", value: users.length - activeCount, Icon: LuUserX, color: "text-rose-500" },
                  ].map(({ label, value, Icon, color }) => (
                    <div key={label} className="flex items-center gap-3 py-4 sm:px-5 sm:first:pl-0">
                      <span className={`flex h-11 w-11 items-center justify-center rounded-xl ring-1 ${th.tile} ${color}`}>
                        <Icon size={20} />
                      </span>
                      <div className="leading-tight">
                        <p className={`text-[11px] font-bold uppercase tracking-[0.18em] ${th.faint}`}>{label}</p>
                        <p className={`text-2xl font-black ${th.title}`}>{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* my work + status */}
              <div className="grid gap-6 lg:grid-cols-2">
                <section className={`relative overflow-hidden rounded-3xl border p-6 ${th.card}`} aria-label="My work">
                  <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-orange-500 to-amber-400" />
                  <h2 className={`text-lg font-black ${th.title}`}>My Work</h2>
                  <p className={`mt-1 text-sm font-medium ${th.muted}`}>Tasks assigned to you</p>
                  <div className={`mt-5 grid divide-x border-t ${th.divide} ${th.border} grid-cols-3`}>
                    {[
                      { label: "Total", value: tasks.length, Icon: LuClipboardList, color: "text-orange-500" },
                      { label: "Pending", value: pendingCount, Icon: LuClock, color: "text-amber-500" },
                      { label: "Done", value: completedCount, Icon: LuCheck, color: "text-emerald-500" },
                    ].map(({ label, value, Icon, color }) => (
                      <div key={label} className="flex flex-col items-center gap-2 py-4 first:pl-0">
                        <span className={`flex h-11 w-11 items-center justify-center rounded-xl ring-1 ${th.tile} ${color}`}>
                          <Icon size={20} />
                        </span>
                        <div className="text-center leading-tight">
                          <p className={`text-[11px] font-bold uppercase tracking-[0.18em] ${th.faint}`}>{label}</p>
                          <p className={`text-2xl font-black ${th.title}`}>{value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className={`relative overflow-hidden rounded-3xl border p-6 ${th.card}`} aria-label="Active status">
                  <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-orange-500 to-amber-400" />
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h2 className={`text-lg font-black ${th.title}`}>Active Status</h2>
                      <p className={`mt-1 text-sm font-medium ${th.muted}`}>Your account status</p>
                    </div>
                    <StatusBadge status={String(staff.status || "disabled").toLowerCase()} />
                  </div>
                  <div className={`mt-5 space-y-3 border-t pt-4 ${th.border}`}>
                    <p className={`flex items-center gap-2.5 text-sm font-bold ${th.title}`}>
                      <LuMail size={16} className="text-orange-500" /> <span className="truncate">{staff.email || "—"}</span>
                    </p>
                    <p className={`flex items-center gap-2.5 text-sm font-bold ${th.title}`}>
                      <LuPhone size={16} className="text-orange-500" /> {staff.contact_no ? `+91 ${staff.contact_no}` : "—"}
                    </p>
                  </div>
                </section>
              </div>

              {/* pending tasks + recent users */}
              <div className="grid gap-6 lg:grid-cols-2">
                <section className={`relative overflow-hidden rounded-3xl border ${th.card}`} aria-label="Pending tasks">
                  <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-orange-500 to-amber-400" />
                  <div className={`flex items-center justify-between gap-3 border-b px-6 pb-4 pt-6 ${th.border}`}>
                    <h3 className={`text-base font-black ${th.title}`}>Pending tasks</h3>
                    <button type="button" onClick={() => setView("tasks")} className="cursor-pointer text-xs font-extrabold text-orange-500 hover:underline">
                      View all
                    </button>
                  </div>
                  {pendingTasks.length === 0 ? (
                    <div className="px-6 py-10 text-center">
                      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-500">
                        <LuClipboardList size={22} />
                      </span>
                      <p className={`mt-3 text-sm font-bold ${th.title}`}>No pending tasks</p>
                      <p className={`mt-1 text-xs ${th.muted}`}>You are all caught up.</p>
                    </div>
                  ) : (
                    <ul className={`divide-y ${th.divide}`}>
                      {pendingTasks.map((t) => (
                        <li key={t.id} className={`flex items-center justify-between gap-3 px-6 py-3.5 transition ${th.rowHover}`}>
                          <div className="min-w-0">
                            <p className={`truncate text-sm font-extrabold ${th.title}`}>{t.title}</p>
                            <p className={`text-xs font-medium ${th.muted}`}>Due {formatDate(t.dueDate)}</p>
                          </div>
                          <TaskBadge status={t.status} />
                        </li>
                      ))}
                    </ul>
                  )}
                </section>

                <section className={`relative overflow-hidden rounded-3xl border ${th.card}`} aria-label="Recent users">
                  <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-orange-500 to-amber-400" />
                  <div className={`flex items-center justify-between gap-3 border-b px-6 pb-4 pt-6 ${th.border}`}>
                    <h3 className={`text-base font-black ${th.title}`}>Recent Staff</h3>
                    <button type="button" onClick={() => setView("users")} className="cursor-pointer text-xs font-extrabold text-orange-500 hover:underline">
                      View all
                    </button>
                  </div>
                  {recentUsers.length === 0 ? (
                    <div className="px-6 py-10 text-center">
                      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-500">
                        <LuUsers size={22} />
                      </span>
                      <p className={`mt-3 text-sm font-bold ${th.title}`}>No users yet</p>
                    </div>
                  ) : (
                    <ul className={`divide-y ${th.divide}`}>
                      {recentUsers.map((u) => (
                        <li key={u.id} className={`flex items-center justify-between gap-3 px-6 py-3.5 transition ${th.rowHover}`}>
                          <div className="flex min-w-0 items-center gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-sm font-black text-white">
                              {u.name?.trim()?.[0]?.toUpperCase() || "U"}
                            </span>
                            <div className="min-w-0 leading-tight">
                              <p className={`truncate text-sm font-extrabold ${th.title}`}>{u.name}</p>
                              <p className={`truncate text-xs font-medium ${th.muted}`}>{u.email}</p>
                            </div>
                          </div>
                          <StatusBadge status={u.status} />
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              </div>
            </div>
          )}

          {/* =====================================================
              USERS
          ===================================================== */}
          {/* {view === "users" && (
            <div>
              <div className="flex items-center gap-3">
                <span className="h-9 w-1.5 rounded-full bg-gradient-to-b from-orange-500 to-amber-400" />
                <div className="leading-tight">
                  <h2 className={`text-2xl font-black tracking-tight sm:text-3xl ${th.title}`}>
                    All <span className="text-orange-500">Users</span>
                  </h2>
                  <p className={`text-sm font-medium ${th.muted}`}>View users and update their contact details.</p>
                </div>
              </div>

              <section className={`mt-6 overflow-hidden rounded-3xl border ${th.card}`} aria-label="Users">
                <div className={`flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4 sm:px-6 ${th.border}`}>
                  <div className="flex items-center gap-2.5">
                    <h3 className={`text-base font-black ${th.title}`}>User list</h3>
                    <span className="rounded-full bg-orange-500/10 px-3 py-1 text-xs font-extrabold text-orange-500 ring-1 ring-orange-500/20">{filtered.length}</span>
                  </div>

                  <label className="relative block w-full sm:w-72">
                    <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-orange-500">
                      <LuSearch size={16} />
                    </span>
                    <input
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search name, email or contact"
                      aria-label="Search users"
                      className={`w-full rounded-xl border py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-200/40 ${th.input}`}
                    />
                  </label>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[1100px] text-left text-sm">
                    <thead>
                      <tr className={`text-[11px] font-extrabold uppercase tracking-wider ${th.thead}`}>
                        <th className="px-5 py-3 sm:px-6">#</th>
                        <th className="px-4 py-3">User Code</th>
                        <th className="px-4 py-3">Name</th>
                        <th className="px-4 py-3">Father Name</th>
                        <th className="px-4 py-3">Gender</th>
                        <th className="px-4 py-3">Contact</th>
                        <th className="px-4 py-3">Email</th>
                        <th className="px-4 py-3">Aadhaar</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-5 py-3 text-right sm:px-6">Action</th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y ${th.divide}`}>
                      {filtered.length === 0 ? (
                        <tr>
                          <td colSpan={10} className="px-6 py-14 text-center">
                            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-500">
                              <LuUsers size={22} />
                            </span>
                            <p className={`mt-3 text-sm font-bold ${th.title}`}>No users found</p>
                            <p className={`mt-1 text-xs ${th.muted}`}>Try a different search.</p>
                          </td>
                        </tr>
                      ) : (
                        filtered.map((u, i) => (
                          <tr key={u.id} className={`transition ${th.rowHover}`}>
                            <td className={`px-5 py-3.5 font-bold sm:px-6 ${th.faint}`}>{i + 1}</td>
                            <td className={`px-4 py-3.5 font-bold text-orange-500`}>{u.referralID || "—"}</td>
                            <td className="px-4 py-3.5">
                              <div className="flex items-center gap-3">
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-sm font-black text-white">
                                  {u.name?.trim()?.[0]?.toUpperCase() || "U"}
                                </span>
                                <span className={`font-extrabold ${th.title}`}>{u.name}</span>
                              </div>
                            </td>
                            <td className={`px-4 py-3.5 font-medium ${th.muted}`}>{u.relationName || "—"}</td>
                            <td className={`px-4 py-3.5 font-medium ${th.muted}`}>{genderLabel[u.gender] || "—"}</td>
                            <td className={`px-4 py-3.5 font-medium ${th.muted}`}>{u.contact_no}</td>
                            <td className={`px-4 py-3.5 font-medium ${th.muted}`}>{u.email}</td>
                            <td className={`px-4 py-3.5 font-medium ${th.muted}`}>{maskAadhaar(u.aadhaar_no)}</td>
                            <td className="px-4 py-3.5">
                              <StatusBadge status={u.status} />
                            </td>
                            <td className="px-5 py-3.5 sm:px-6">
                              <div className="flex items-center justify-end gap-2">
                                <button type="button" onClick={() => setViewing(u)} className="flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-blue-500/10 px-3 py-1.5 text-xs font-bold text-blue-500 ring-1 ring-blue-500/20 transition hover:bg-blue-500/20">
                                  <LuEye size={14} /> View details
                                </button>
                                <button type="button" onClick={() => setEditing(u)} className="flex cursor-pointer items-center gap-1.5 rounded-lg bg-orange-500/10 px-3 py-1.5 text-xs font-bold text-orange-500 ring-1 ring-orange-500/20 transition hover:bg-orange-500/20">
                                  <LuPencil size={14} /> Edit
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )} */}

          {/* =====================================================
              MY TASKS
          ===================================================== */}
          {view === "tasks" && (
            <div>
              <div className="flex items-center gap-3">
                <span className="h-9 w-1.5 rounded-full bg-gradient-to-b from-orange-500 to-amber-400" />
                <div className="leading-tight">
                  <h2 className={`text-2xl font-black tracking-tight sm:text-3xl ${th.title}`}>
                    My <span className="text-orange-500">Tasks</span>
                  </h2>
                  <p className={`text-sm font-medium ${th.muted}`}>Track and complete the work assigned to you.</p>
                </div>
              </div>

              <section className={`mt-6 overflow-hidden rounded-3xl border ${th.card}`} aria-label="Tasks">
                <div className={`flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4 sm:px-6 ${th.border}`}>
                  <div className="flex items-center gap-2.5">
                    <h3 className={`text-base font-black ${th.title}`}>Task list</h3>
                    <span className="rounded-full bg-orange-500/10 px-3 py-1 text-xs font-extrabold text-orange-500 ring-1 ring-orange-500/20">{visibleTasks.length}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {[
                      ["all", "All"],
                      ["pending", "Pending"],
                      ["completed", "Completed"],
                    ].map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setTaskFilter(id)}
                        className={`cursor-pointer rounded-xl border px-4 py-2 text-xs font-bold transition ${
                          taskFilter === id ? "border-transparent bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/25" : th.cancelBtn
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {visibleTasks.length === 0 ? (
                  <div className="px-6 py-14 text-center">
                    <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-500">
                      <LuClipboardList size={22} />
                    </span>
                    <p className={`mt-3 text-sm font-bold ${th.title}`}>No tasks found</p>
                    <p className={`mt-1 text-xs ${th.muted}`}>Tasks assigned to you will show here.</p>
                  </div>
                ) : (
                  <ul className={`divide-y ${th.divide}`}>
                    {visibleTasks.map((t) => {
                      const done = t.status === "completed";
                      return (
                        <li key={t.id} className={`flex flex-wrap items-center justify-between gap-4 px-5 py-4 transition sm:px-6 ${th.rowHover}`}>
                          <div className="flex min-w-0 items-center gap-3">
                            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ${th.tile} ${done ? "text-emerald-500" : "text-orange-500"}`}>
                              {done ? <LuCheck size={20} /> : <LuClock size={20} />}
                            </span>
                            <div className="min-w-0 leading-tight">
                              <p className={`truncate text-sm font-extrabold ${th.title} ${done ? "line-through opacity-70" : ""}`}>{t.title}</p>
                              {t.description && <p className={`mt-0.5 truncate text-xs font-medium ${th.muted}`}>{t.description}</p>}
                              <p className={`mt-0.5 text-xs font-bold ${th.faint}`}>Due {formatDate(t.dueDate)}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <TaskBadge status={t.status} />
                            <button
                              type="button"
                              onClick={() => toggleTask(t)}
                              className={`flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-bold ring-1 transition ${
                                done ? "bg-orange-500/10 text-orange-500 ring-orange-500/20 hover:bg-orange-500/20" : "bg-emerald-500/10 text-emerald-500 ring-emerald-500/20 hover:bg-emerald-500/20"
                              }`}
                            >
                              <LuCheck size={14} /> {done ? "Mark pending" : "Mark done"}
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </section>
            </div>
          )}

          {/* =====================================================
              MY PROFILE
          ===================================================== */}
          {view === "profile" && (
            <div>
              <div className="flex items-center gap-3">
                <span className="h-9 w-1.5 rounded-full bg-gradient-to-b from-orange-500 to-amber-400" />
                <div className="leading-tight">
                  <h2 className={`text-2xl font-black tracking-tight sm:text-3xl ${th.title}`}>
                    My <span className="text-orange-500">Profile</span>
                  </h2>
                  <p className={`text-sm font-medium ${th.muted}`}>Your staff account details.</p>
                </div>
              </div>

              <section className={`relative mt-6 overflow-hidden rounded-3xl border p-6 sm:p-8 ${th.card}`} aria-label="Profile">
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-orange-500 to-amber-400" />
                {profileLoading && <p className={`mb-5 text-sm font-medium ${th.muted}`}>Loading your profile...</p>}
                {profileError && <p role="alert" className="mb-5 rounded-xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{profileError}</p>}
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                  {staff.photo ? <img src={staff.photo} alt={`${staff.empName || staff.name || "Staff"} profile`} className="h-36 w-36 shrink-0 rounded-2xl border border-slate-200 object-cover shadow-sm" /> : <div className="flex h-36 w-36 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-5xl font-black text-white">{(staff.empName || staff.name)?.trim()?.[0]?.toUpperCase() || "S"}</div>}
                  <div className="min-w-0 pt-1">
                    <h3 className={`text-2xl font-black ${th.title}`}>{staff.empName || staff.name}</h3>
                    <p className={`mt-1 text-sm font-medium ${th.muted}`}>Staff account � {staff.empCode || staff.staffId || ""}</p>
                    <div className="mt-3"><StatusBadge status={String(staff.status || "Inactive").toLowerCase()} /></div>
                  </div>
                </div>
                <h3 className={`mt-8 text-sm font-extrabold uppercase tracking-wider ${th.faint}`}>Personal and employment details</h3>
                <dl className={`mt-3 grid gap-x-8 rounded-2xl border px-4 sm:grid-cols-2 ${th.divide} ${th.border}`}>
                  {[
                    ["Employee code", staff.empCode || staff.staffId], ["Full name", staff.empName || staff.name],
                    ["Gender", genderLabel[staff.gender] || staff.gender], ["Relation", `${staff.relationType || ""} ${staff.relationName || ""}`.trim()],
                    ["Mobile number", staff.empMobile || staff.contact_no], ["Email address", staff.empEmail || staff.email],
                    ["PAN", staff.empPan], ["Aadhaar number", staff.empAadhaar], ["Date of birth", formatDate(staff.dob)],
                    ["Full address", staff.fullAddress], ["State", staff.state], ["District", staff.district], ["City", staff.city], ["Pincode", staff.pincode],
                    ["Bank account number", staff.bankAccountNumber], ["Bank name", staff.bankName], ["Branch name", staff.branchName],
                    ["Account type", staff.accountType], ["IFSC code", staff.ifscCode], ["Nominee name", staff.nomineeName],
                    ["Nominee mobile", staff.nomineeMobile], ["Nominee relation", staff.nomineeRelation], ["Nominee date of birth", formatDate(staff.nomineeDob)],
                    ["Salary", staff.salary == null ? "" : new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(staff.salary)],
                    ["Employment status", staff.status], ["Date of joining", formatDate(staff.dateOfOperation)],
                    ["Created by", staff.createdBy], ["Created", formatDate(staff.createdAt)], ["Last updated", formatDate(staff.updatedAt)],
                  ].map(([label, value]) => (
                    <div key={label} className={`flex min-w-0 items-start justify-between gap-4 border-b py-3 ${th.border}`}>
                      <dt className={`shrink-0 text-xs font-bold uppercase tracking-wider ${th.faint}`}>{label}</dt>
                      <dd className={`break-all text-right text-sm font-bold ${th.title}`}>{value || "�"}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            </div>
          )}
        </main>
      </div>

      {/* ============ POPUPS ============ */}
      {viewing && (
        <Modal th={th} onClose={() => setViewing(null)} label="User details" wide>
          <div className="flex items-center gap-4 pr-10">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-2xl font-black text-white shadow-lg shadow-orange-500/30">
              {viewing.name?.trim()?.[0]?.toUpperCase() || "U"}
            </span>
            <div className="min-w-0 leading-tight">
              <h2 className={`truncate text-xl font-black ${th.title}`}>{viewing.name}</h2>
              <div className="mt-1.5">
                <StatusBadge status={viewing.status} />
              </div>
            </div>
          </div>

          <dl className={`mt-6 divide-y rounded-2xl border ${th.divide} ${th.border}`}>
            {[
              ["Email ID", viewing.email],
              ["Contact no.", viewing.contact_no ? `+91 ${viewing.contact_no}` : "—"],
              ["Gender", genderLabel[viewing.gender] || "—"],
              ["Aadhaar no.", maskAadhaar(viewing.aadhaar_no)],
              ["Referral ID", viewing.referralId || "—"],
              ["Joined", formatDate(viewing.joined)],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between gap-4 px-4 py-3">
                <dt className={`text-xs font-bold uppercase tracking-wider ${th.faint}`}>{label}</dt>
                <dd className={`truncate text-right text-sm font-bold ${th.title}`}>{value}</dd>
              </div>
            ))}
          </dl>

          <h3 className={`mt-6 text-sm font-extrabold uppercase tracking-wider ${th.faint}`}>Full user record</h3>
          <dl className={`mt-2 grid gap-x-6 divide-y rounded-2xl border px-4 sm:grid-cols-2 ${th.divide} ${th.border}`}>
            {[
              ...userFields.flatMap(({ fields }) => fields.map(([key, label]) => [label, userDateFields.has(key) ? formatDate(viewing[key]) : key === "gender" ? genderLabel[viewing[key]] : viewing[key]])),
              ["Created", formatDate(viewing.createdAt)],
              ["Last updated", formatDate(viewing.updatedAt)],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between gap-3 py-3">
                <dt className={`text-xs font-bold uppercase tracking-wider ${th.faint}`}>{label}</dt>
                <dd className={`break-all text-right text-sm font-bold ${th.title}`}>{value || "—"}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button type="button" onClick={() => setViewing(null)} className={`cursor-pointer rounded-xl border px-6 py-2.5 text-sm font-bold transition ${th.cancelBtn}`}>
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                setEditing(viewing);
                setViewing(null);
              }}
              className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-orange-500/25 transition hover:-translate-y-0.5"
            >
              <LuPencil size={16} /> Edit
            </button>
          </div>
        </Modal>
      )}

      {editing && (
        <Modal th={th} onClose={() => setEditing(null)} label="Edit user">
          <EditUserForm th={th} user={editing} onClose={() => setEditing(null)} onSave={saveUser} />
        </Modal>
      )}
    </div>
  );
}
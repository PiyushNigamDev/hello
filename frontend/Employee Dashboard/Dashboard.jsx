import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import vnexLogo from "../src/assets/VNEX_logo1.jpeg";
import {
  LuUsers,
  LuUserPlus,
  LuLayoutDashboard,
  LuUserCheck,
  LuUserX,
  LuMenu,
  LuX,
  LuLogOut,
  LuEye,
  LuEyeOff,
  LuCopy,
  LuCheck,
  LuRefreshCw,
  LuUser,
  LuChevronDown,
  LuPencil,
  LuPlus,
} from "react-icons/lu";

const API_BASE = import.meta.env.DEV ? "https://vnex-india.onrender.com/api" : "https://vnex-india.onrender.com/api";
const API = `${API_BASE}/employees`;

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-100";
const labelClass = "text-xs font-bold text-slate-700";

const relationShort = { "Son of": "S/O", "Daughter of": "D/O", "Wife of": "W/O" };
const genderLabel = { male: "Male", female: "Female", others: "Other" };

const emptyForm = {
  name: "",
  relationType: "Son of",
  relationName: "",
  gender: "",
  contact_no: "",
  aadhaar_no: "",
  email: "",
  designation: "",
  joiningDate: "",
  status: "active",
};

// random 10-character password (no confusing characters like O/0, l/1)
const generatePassword = (length = 10) => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789@#$%";
  const values = new Uint32Array(length);
  crypto.getRandomValues(values);
  return Array.from(values, (v) => chars[v % chars.length]).join("");
};

const getId = (e) => e._id ?? e.id;
const formatDate = (d) => (d ? new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "—");
const maskAadhaar = (a) => (a ? `XXXX XXXX ${String(a).slice(-4)}` : "—");
const authHeader = () => ({ headers: { Authorization: `Bearer ${localStorage.getItem("adminToken")}` } });

const employeeFieldGroups = [
  { title: "Employee details", fields: [["empName", "Full Name", "text", true],["empMobile", "Mobile number", "tel", true], ["empEmail", "Email address", "email", true], ["gender", "Gender", "gender", true], ["relationName", "Father Name", "relationName", true]] },
  { title: "Identity & personal details", fields: [["empPan", "PAN", "text", true], ["empAadhaar", "Aadhaar number", "text", true], ["dob", "Date of birth", "date"], ["photoFile", "Employee photo (max 2 MB)", "file"]] },
  { title: "Address", fields: [["fullAddress", "Full address", "text"], ["state", "State", "text"], ["district", "District", "text"], ["city", "City", "text"], ["pincode", "Pincode", "text"]] },
  { title: "Bank details", fields: [["bankAccountNumber", "Bank account number", "text"], ["bankName", "Bank name", "text"], ["branchName", "Branch name", "text"], ["accountType", "Account type", "text"], ["ifscCode", "IFSC code", "text"]] },
  { title: "Nominee & operation", fields: [["nomineeName", "Nominee name", "text"], ["nomineeMobile", "Nominee mobile", "tel"], ["nomineeRelation", "Nominee relation", "text"], ["nomineeDob", "Nominee date of birth", "date"], ["dateOfOperation", "Date of Joining", "date"]] },
  { title: "Other details", fields: [["salary", "Salary", "number"], ["memberType", "Member type", "select"], ["status", "Employment status", "select"]] },
];
const employeeModelForm = { ...Object.fromEntries(employeeFieldGroups.flatMap(({ fields }) => fields.map(([key]) => [key, ""]))), relationType: "Son of", status: "Active" };

// employees saved without a status count as Active
const isActiveEmp = (e) => String(e.status ?? "Active").toLowerCase() === "active";

function StatusBadge({ status }) {
  const value = status || "Active";
  const normalized = value.toLowerCase();
  const active = normalized === "active";
  const tone = active ? "bg-emerald-50 text-emerald-700 ring-emerald-200" : normalized === "resigned" ? "bg-amber-50 text-amber-700 ring-amber-200" : normalized === "terminated" ? "bg-red-50 text-red-700 ring-red-200" : "bg-slate-100 text-slate-600 ring-slate-200";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-extrabold ring-1 ${tone}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-emerald-500" : normalized === "resigned" ? "bg-amber-500" : normalized === "terminated" ? "bg-red-500" : "bg-slate-500"}`} />
      {value}
    </span>
  );
}

/* ====================================================================
   ADD / EDIT FORM (popup)
==================================================================== */
function EmployeeFormModal({ mode, initial, onClose, onSaved, onUnauthorized }) {
  const isEdit = mode === "edit";

  const [form, setForm] = useState(initial ? { ...emptyForm, ...initial, joiningDate: initial.joiningDate?.slice(0, 10) || "" } : emptyForm);
  const [password, setPassword] = useState(() => generatePassword());
  const [showPassword, setShowPassword] = useState(false);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);

  const setField = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const onText = (e) => setField(e.target.name, e.target.value);

  const copyPassword = async () => {
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch (err) {
      console.log(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let saved;
      if (isEdit) {
        const res = await axios.put(`${API}/${getId(initial)}`, form, authHeader());
        saved = { ...initial, ...form, ...(res.data?.data || {}) };
      } else {
        const res = await axios.post(`${API}/register`, { ...form, password }, authHeader());
        saved = { ...form, ...(res.data?.data || {}), _id: res.data?.data?._id ?? Date.now() };
      }

      await Swal.fire({
        title: isEdit ? "Employee updated" : "Employee registered",
        text: isEdit ? "The details were saved." : "The employee was added successfully.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
      onSaved(saved, isEdit);
    } catch (err) {
      if (err.response?.status === 401) return onUnauthorized();
      Swal.fire({
        title: "Error",
        text: err.response?.data?.message || "Something went wrong",
        icon: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-slate-950/60 px-3 py-6 backdrop-blur-sm sm:items-center"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <form
        onSubmit={handleSubmit}
        role="dialog"
        aria-modal="true"
        aria-labelledby="emp-form-title"
        className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white p-6 shadow-2xl shadow-blue-950/30 sm:p-8"
      >
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-orange-500 to-amber-400" />

        <div className="flex items-start justify-between gap-4">
          <div className="leading-tight">
            <h2 id="emp-form-title" className="text-xl font-black tracking-tight text-blue-950 sm:text-2xl">
              {isEdit ? "Edit" : "Add New"} <span className="text-orange-500">Employee</span>
            </h2>
            <p className="mt-1 text-sm font-medium text-slate-500">
              {isEdit ? "Update the employee's details." : "Fill in the details to register an employee."}
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-blue-800">
            <LuX size={18} />
          </button>
        </div>

        <div className="mt-6 grid gap-x-4 gap-y-4 sm:grid-cols-2">
          {/* Name */}
          <label className="block space-y-1.5">
            <span className={labelClass}>Name</span>
            <input className={inputClass} type="text" name="name" value={form.name} onChange={onText} placeholder="e.g. Priya Sharma" autoComplete="off" required />
          </label>

          {/* S/O D/O W/O */}
          <div className="block space-y-1.5">
            <span className={labelClass}>S.O. / D.O. / W.O.</span>
            <div className="grid grid-cols-[5.5rem_1fr] gap-2">
              <select className={`${inputClass} cursor-pointer px-2.5 font-semibold text-blue-900`} name="relationType" value={form.relationType} onChange={onText} aria-label="Relation type">
                <option value="Son of">S/O</option>
                <option value="Daughter of">D/O</option>
                <option value="Wife of">W/O</option>
              </select>
              <input className={inputClass} type="text" name="relationName" value={form.relationName} onChange={onText} placeholder="Name" required />
            </div>
          </div>

          {/* Gender */}
          <fieldset className="space-y-1.5">
            <legend className={labelClass}>Gender</legend>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "Male", value: "male" },
                { label: "Female", value: "female" },
                { label: "Other", value: "others" },
              ].map((g, i) => (
                <label key={g.value} className="cursor-pointer">
                  <input type="radio" name="gender" value={g.value} checked={form.gender === g.value} onChange={onText} required={i === 0} className="peer sr-only" />
                  <span className="flex items-center justify-center rounded-xl border border-slate-200 bg-white py-2.5 text-sm font-semibold text-slate-600 transition hover:border-orange-300 hover:text-orange-600 peer-checked:border-transparent peer-checked:bg-gradient-to-r peer-checked:from-orange-500 peer-checked:to-amber-500 peer-checked:text-white peer-checked:shadow-md peer-checked:shadow-orange-500/25 peer-focus-visible:ring-4 peer-focus-visible:ring-orange-200">
                    {g.label}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          {/* Contact */}
          <label className="block space-y-1.5">
            <span className={labelClass}>Contact no.</span>
            <span className="relative block">
              <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm font-bold text-orange-500">+91</span>
              <input
                className={`${inputClass} pl-11`}
                type="tel"
                name="contact_no"
                inputMode="numeric"
                pattern="[0-9]{10}"
                maxLength={10}
                value={form.contact_no}
                onChange={(e) => setField("contact_no", e.target.value.replace(/\D/g, "").slice(0, 10))}
                placeholder="10-digit mobile number"
                required
              />
            </span>
          </label>

          {/* Aadhaar */}
          <label className="block space-y-1.5">
            <span className={labelClass}>Aadhaar no.</span>
            <input
              className={`${inputClass} tracking-widest`}
              type="text"
              name="aadhaar_no"
              inputMode="numeric"
              pattern="[0-9]{12}"
              maxLength={12}
              value={form.aadhaar_no}
              onChange={(e) => setField("aadhaar_no", e.target.value.replace(/\D/g, "").slice(0, 12))}
              placeholder="12-digit Aadhaar number"
              required
            />
          </label>

          {/* Email */}
          <label className="block space-y-1.5">
            <span className={labelClass}>Email ID</span>
            <input className={inputClass} type="email" name="email" value={form.email} onChange={onText} placeholder="employee@example.com" autoComplete="off" required />
          </label>

          {/* Designation */}
          <label className="block space-y-1.5">
            <span className={labelClass}>Designation</span>
            <input className={inputClass} type="text" name="designation" value={form.designation} onChange={onText} placeholder="e.g. Sales Executive" required />
          </label>

          {/* Joining date */}
          <label className="block space-y-1.5">
            <span className={labelClass}>Joining date</span>
            <input className={inputClass} type="date" name="joiningDate" value={form.joiningDate} onChange={onText} required />
          </label>

          {/* Status */}
          <label className="block space-y-1.5">
            <span className={labelClass}>Status</span>
            <select className={`${inputClass} cursor-pointer font-semibold text-blue-900`} name="status" value={form.status} onChange={onText}>
              <option value="active">Active</option>
              <option value="disabled">Disabled</option>
            </select>
          </label>

          {/* Password — only when adding */}
          {!isEdit && (
            <div className="block space-y-1.5">
              <span className={labelClass}>
                Password <span className="font-medium text-orange-500">(auto-generated)</span>
              </span>
              <span className="relative block">
                <input
                  className={`${inputClass} bg-slate-50 pr-28 font-mono font-semibold tracking-wider text-blue-900`}
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={password}
                  readOnly
                  aria-label="Auto-generated password"
                />
                <span className="absolute inset-y-0 right-2 my-auto flex h-8 items-center">
                  <button type="button" onClick={() => setShowPassword((v) => !v)} aria-label={showPassword ? "Hide password" : "Show password"} className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-gray-400 hover:bg-orange-50 hover:text-orange-600">
                    {showPassword ? <LuEyeOff size={16} /> : <LuEye size={16} />}
                  </button>
                  <button type="button" onClick={copyPassword} aria-label="Copy password" className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-gray-400 hover:bg-orange-50 hover:text-orange-600">
                    {copied ? <LuCheck size={16} className="text-emerald-500" /> : <LuCopy size={16} />}
                  </button>
                  <button type="button" onClick={() => setPassword(generatePassword())} aria-label="Generate a new password" className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-gray-400 hover:bg-orange-50 hover:text-orange-600">
                    <LuRefreshCw size={16} />
                  </button>
                </span>
              </span>
            </div>
          )}
        </div>

        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button type="button" onClick={onClose} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50">
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-orange-500/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-orange-500/30 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
          >
            {isEdit ? <LuCheck size={18} /> : <LuUserPlus size={18} />}
            {loading ? "Saving..." : isEdit ? "Save changes" : "Register employee"}
          </button>
        </div>
      </form>
    </div>
  );
}

function NewEmployeeFormModal({ mode = "add", initial, onClose, onSaved, onUnauthorized }) {
  const isEdit = mode === "edit";
  const [form, setForm] = useState(initial ? { ...employeeModelForm, ...initial, dob: initial.dob?.slice(0, 10) || "", nomineeDob: initial.nomineeDob?.slice(0, 10) || "", dateOfOperation: initial.dateOfOperation?.slice(0, 10) || "" } : employeeModelForm);
  const [loading, setLoading] = useState(false);
  const onChange = (event) => {
    const { name, value } = event.target;
    if (name === "photoFile") {
      setForm((current) => ({ ...current, photoFile: event.target.files?.[0] || "" }));
      return;
    }
    setForm((current) => ({ ...current, [name]: name === "empPan" || name === "ifscCode" ? value.toUpperCase() : value }));
  };
  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const payload = new FormData();
      for (const [key, value] of Object.entries(form)) {
        if (key === "photoFile") {
          if (value) payload.append("photo", value);
        } else if (["dob", "nomineeDob", "dateOfOperation"].includes(key)) {
          if (value) payload.append(key, value);
        } else if (value !== "" && value != null) {
          payload.append(key, value);
        }
      }
      const { data } = isEdit
        ? await axios.put(`${API}/${getId(initial)}`, payload, authHeader())
        : await axios.post(`${API}/register`, payload, authHeader());
      await Swal.fire({ title: isEdit ? "Employee updated" : "Employee registered", text: data.message || "The details were saved.", icon: "success", timer: 1500, showConfirmButton: false });
      onSaved({ ...initial, ...form, ...(data.data || {}), _id: data.data?._id ?? data.data?.id ?? getId(initial) }, isEdit);
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 403) return onUnauthorized();
      await Swal.fire({ title: isEdit ? "Update failed" : "Registration failed", text: error.response?.data?.message || (isEdit ? "Unable to update employee." : "Unable to register employee."), icon: "error" });
    } finally { setLoading(false); }
  };
  return <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-slate-950/60 px-3 py-6 backdrop-blur-sm sm:items-center" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <form onSubmit={submit} role="dialog" aria-modal="true" aria-labelledby="emp-form-title" className="relative my-auto max-h-[calc(100dvh-2rem)] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl shadow-blue-950/30 sm:p-8">
      <div className="sticky -top-6 z-10 -mx-6 -mt-6 mb-6 flex items-start justify-between gap-4 border-b border-slate-100 bg-white px-6 pb-4 pt-6 sm:-mx-8 sm:-mt-8 sm:px-8 sm:pt-8">
        <div><h2 id="emp-form-title" className="text-xl font-black tracking-tight text-blue-950 sm:text-2xl">{isEdit ? "Edit" : "Add New"} <span className="text-orange-500">Employee</span></h2><p className="mt-1 text-sm font-medium text-slate-500">{isEdit ? "Update the employee record details." : "Complete all employee record details."}</p></div>
        <button type="button" onClick={onClose} aria-label="Close" className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-blue-800"><LuX size={18} /></button>
      </div>
      {employeeFieldGroups.map((group) => (
        <fieldset key={group.title} className="mb-6">
          <legend className="mb-3 text-sm font-extrabold text-orange-600">{group.title}</legend>
          <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.fields.map(([key, label, type, required]) => (
              <label key={key} className="block space-y-1.5">
                <span className={labelClass}>{label}{required && " *"}</span>
                {type === "relationName" ? (
                  <div className="grid grid-cols-[5.5rem_1fr] gap-2">
                    <select className={`${inputClass} cursor-pointer px-2.5 font-semibold text-blue-900`} name="relationType" value={form.relationType} onChange={onChange} required aria-label="Relation type">
                      <option value="Son of">S/O</option>
                      <option value="Daughter of">D/O</option>
                      <option value="Wife of">W/O</option>
                    </select>
                    <input className={inputClass} type="text" name="relationName" value={form.relationName} onChange={onChange} required placeholder="Father / spouse name" />
                  </div>
                ) : type === "select" || type === "gender" ? (
                  <select className={`${inputClass} cursor-pointer`} name={key} value={form[key]} onChange={onChange} required>
                    {key === "memberType" ? <><option value="">Select member type</option><option value="Manager">Manager</option><option value="Staff">Staff</option></> : key === "gender" ? <><option value="">Select gender</option><option value="male">Male</option><option value="female">Female</option><option value="others">Other</option></> : <><option value="Active">Active</option><option value="Inactive">Inactive</option><option value="Resigned">Resigned</option><option value="Terminated">Terminated</option></>}
                  </select>
                ) : (
                  <input
                    className={inputClass}
                    type={type}
                    name={key}
                    value={type === "file" ? undefined : form[key]}
                    onChange={onChange}
                    accept={type === "file" ? "image/jpeg,image/png,image/webp,image/gif" : undefined}
                    placeholder={key === "empPan" ? "ABCDE1234F" : key === "empAadhaar" ? "12-digit Aadhaar number" : key === "empMobile" ? "10-digit mobile number" : key === "empEmail" ? "name@example.com" : key === "salary" ? "Enter salary amount" : key === "photo" ? "https://example.com/photo.jpg" : type === "date" ? "Select date" : `Enter ${label.toLowerCase()}`}
                    required={Boolean(required)}
                    maxLength={key === "empPan" ? 10 : key === "empAadhaar" ? 12 : key === "pincode" ? 10 : key === "nomineeMobile" ? 15 : undefined}
                    inputMode={key === "empAadhaar" ? "numeric" : undefined}
                    pattern={key === "empPan" ? "[A-Za-z]{5}[0-9]{4}[A-Za-z]" : key === "empAadhaar" ? "[0-9]{12}" : undefined}
                    min={key === "salary" ? "0" : undefined}
                    step={key === "salary" ? "0.01" : undefined}
                  />
                )}
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <div className="sticky -bottom-6 -mx-6 -mb-6 flex flex-col-reverse gap-3 border-t border-slate-100 bg-white px-6 py-4 sm:-mx-8 sm:-mb-8 sm:flex-row sm:justify-end sm:px-8"><button type="button" onClick={onClose} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50">Cancel</button><button type="submit" disabled={loading} className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-orange-500/25 disabled:opacity-70">{isEdit ? <LuCheck size={18} /> : <LuUserPlus size={18} />}{loading ? "Saving..." : isEdit ? "Save changes" : "Register employee"}</button></div>
    </form>
  </div>;
}

/* ====================================================================
   VIEW DETAILS (popup)
==================================================================== */
function ViewModal({ emp, onClose, onEdit }) {
  const rows = [
    ["Name", emp.name],
    ["S.O. / D.O. / W.O.", `${relationShort[emp.relationType] || ""} ${emp.relationName || ""}`.trim() || "—"],
    ["Gender", genderLabel[emp.gender] || "—"],
    ["Contact no.", emp.contact_no ? `+91 ${emp.contact_no}` : "—"],
    ["Aadhaar no.", maskAadhaar(emp.aadhaar_no)],
    ["Email ID", emp.email || "—"],
    ["Designation", emp.designation || "—"],
    ["Joining date", formatDate(emp.joiningDate)],
    ["Status", isActiveEmp(emp) ? "Active" : "Disabled"],
  ];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-slate-950/60 px-3 py-6 backdrop-blur-sm sm:items-center"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <section role="dialog" aria-modal="true" aria-label="Employee details" className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white p-6 shadow-2xl shadow-blue-950/30 sm:p-8">
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-orange-500 to-amber-400" />

        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-blue-800">
          <LuX size={18} />
        </button>

        <div className="flex items-center gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-2xl font-black text-white shadow-lg shadow-orange-500/30">
            {emp.name?.trim()?.[0]?.toUpperCase() || "E"}
          </span>
          <div className="min-w-0 leading-tight">
            <h2 className="truncate text-xl font-black text-blue-950">{emp.name}</h2>
            <p className="truncate text-sm font-semibold text-orange-500">{emp.designation}</p>
          </div>
        </div>

        <dl className="mt-6 divide-y divide-slate-100 rounded-2xl border border-slate-100">
          {rows.map(([label, value]) => (
            <div key={label} className="flex items-center justify-between gap-4 px-4 py-3">
              <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">{label}</dt>
              <dd className="truncate text-right text-sm font-bold text-blue-950">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button type="button" onClick={onClose} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-6 py-2.5 text-sm font-bold text-slate-600 transition hover:bg-slate-50">
            Close
          </button>
          <button type="button" onClick={onEdit} className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-orange-500/25 transition hover:-translate-y-0.5">
            <LuPencil size={16} /> Edit
          </button>
        </div>
      </section>
    </div>
  );
}

function FullEmployeeViewModal({ emp, onClose }) {
  const [details, setDetails] = useState(emp);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    axios.get(`${API}/${getId(emp)}`, authHeader())
      .then(({ data }) => { if (!cancelled) setDetails(data.data || emp); })
      .catch((requestError) => { if (!cancelled) setError(requestError.response?.data?.message || "Unable to load all employee details."); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [emp]);

  const rows = [
    ["Employee code", details.empCode], ["Full name", details.empName], ["Gender", genderLabel[details.gender] || details.gender],
    ["Relation", relationShort[details.relationType] || details.relationType], ["Father / spouse name", details.relationName],
    ["Mobile number", details.empMobile], ["Email address", details.empEmail], ["PAN", details.empPan], ["Aadhaar number", details.empAadhaar],
    ["Date of birth", formatDate(details.dob)], ["Full address", details.fullAddress], ["State", details.state], ["District", details.district],
    ["City", details.city], ["Pincode", details.pincode], ["Bank account number", details.bankAccountNumber], ["Bank name", details.bankName],
    ["Branch name", details.branchName], ["Account type", details.accountType], ["IFSC code", details.ifscCode],
    ["Nominee name", details.nomineeName], ["Nominee mobile", details.nomineeMobile], ["Nominee relation", details.nomineeRelation],
    ["Nominee date of birth", formatDate(details.nomineeDob)],
    ["Salary", details.salary == null ? "" : new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(details.salary)],
    ["Member type", details.memberType], ["Employment status", details.status], ["Date of joining", formatDate(details.dateOfOperation)],
    ["Created", formatDate(details.createdAt)], ["Last updated", formatDate(details.updatedAt)],
  ];

  return <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-slate-950/60 px-3 py-6 backdrop-blur-sm sm:items-center" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <section role="dialog" aria-modal="true" aria-label="Employee details" className="relative my-auto max-h-[calc(100dvh-2rem)] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl shadow-blue-950/30 sm:p-8">
      <div className="sticky -top-6 z-10 -mx-6 -mt-6 mb-6 flex items-center justify-between border-b border-slate-100 bg-white px-6 pb-4 pt-6 sm:-mx-8 sm:-mt-8 sm:px-8 sm:pt-8">
        <div className="flex items-center gap-4"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-lg font-black text-white">{details.empName?.trim()?.[0]?.toUpperCase() || "E"}</span><div><h2 className="text-xl font-black text-blue-950">Employee details</h2><p className="text-sm font-semibold text-orange-500">{details.empCode || ""}</p></div></div>
        <button type="button" onClick={onClose} aria-label="Close" className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-blue-800"><LuX size={18} /></button>
      </div>
      {details.photo && <img src={details.photo} alt={`${details.empName || "Employee"} photo`} className="mb-6 h-32 w-32 rounded-2xl object-cover" />}
      {loading && <p className="py-4 text-sm font-medium text-slate-500">Loading employee details...</p>}
      {error && <p role="alert" className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}
      <dl className="grid gap-x-8 rounded-2xl border border-slate-100 px-4 sm:grid-cols-2">
        {rows.map(([label, value]) => <div key={label} className="flex min-w-0 items-start justify-between gap-4 border-b border-slate-100 py-3"><dt className="shrink-0 text-xs font-bold uppercase tracking-wider text-slate-400">{label}</dt><dd className="break-all text-right text-sm font-bold text-blue-950">{value || "—"}</dd></div>)}
      </dl>
      <div className="mt-6 flex justify-end"><button type="button" onClick={onClose} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-6 py-2.5 text-sm font-bold text-slate-600 transition hover:bg-slate-50">Close</button></div>
    </section>
  </div>;
}

/* ====================================================================
   PAGE
==================================================================== */
export default function EmployeeRegistration({ admin: adminProp }) {
  const navigate = useNavigate();
  const profileRef = useRef(null);
  const [admin] = useState(() => {
    try { return adminProp || JSON.parse(localStorage.getItem("adminUser") || "null") || { name: "Admin", email: "" }; }
    catch { return adminProp || { name: "Admin", email: "" }; }
  });

  const [employees, setEmployees] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [formModal, setFormModal] = useState(null); // null | { mode: "add" | "edit", emp? }
  const [viewing, setViewing] = useState(null);
  const [view, setView] = useState("overview"); // "overview" | "employees"

  useEffect(() => {
    const closeProfile = (event) => {
      if (event.type === "keydown" && event.key === "Escape") setProfileOpen(false);
      if (event.type === "pointerdown" && profileRef.current && !profileRef.current.contains(event.target)) setProfileOpen(false);
    };
    document.addEventListener("pointerdown", closeProfile);
    document.addEventListener("keydown", closeProfile);
    return () => {
      document.removeEventListener("pointerdown", closeProfile);
      document.removeEventListener("keydown", closeProfile);
    };
  }, []);

  const goLogin = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    navigate("/employee/login");
  };

  // load saved employees
  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get(API, authHeader());
        setEmployees(res.data?.data || res.data?.employees || []);
      } catch (err) {
        if (err.response?.status === 401) goLogin();
        else console.log(err.message);
      }
    };
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSaved = (saved, wasEdit) => {
    setEmployees((list) =>
      wasEdit ? list.map((e) => (getId(e) === getId(saved) ? saved : e)) : [saved, ...list]
    );
    setFormModal(null);
  };

  const totalEmployees = employees.length;
  const activeCount = employees.filter(isActiveEmp).length;
  const disabledCount = totalEmployees - activeCount;
  const activePercent = totalEmployees ? Math.round((activeCount / totalEmployees) * 100) : 0;

  const menu = [
    { id: "overview", label: "Overview", Icon: LuLayoutDashboard },
    { id: "employees", label: "Manage Employees", Icon: LuUsers },
  ];

  return (
    <div className="relative flex min-h-screen bg-slate-100 text-slate-800">
      {sidebarOpen && (
        <div className="fixed inset-0 z-30 bg-slate-950/60 backdrop-blur-sm lg:hidden" onClick={() => setSidebarOpen(false)} aria-hidden="true" />
      )}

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
        <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setSidebarOpen(true)} aria-label="Open menu" className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-blue-900 shadow-sm transition hover:bg-blue-50 lg:hidden">
                <LuMenu size={20} />
              </button>
              <h1 className="text-lg font-black tracking-tight text-blue-950 sm:text-xl">Admin Dashboard</h1>
            </div>

            <div className="relative" ref={profileRef}>
              <button type="button" onClick={() => setProfileOpen((open) => !open)} aria-haspopup="menu" aria-expanded={profileOpen} className="group flex cursor-pointer items-center gap-2.5 rounded-full border border-slate-200 bg-white py-1 pl-1 pr-3 shadow-sm transition hover:border-orange-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200/50">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/30"><LuUser size={18} /></span>
                <span className="hidden text-sm font-bold text-blue-950 sm:block">Admin</span>
                <LuChevronDown size={16} className={`text-slate-400 transition ${profileOpen ? "rotate-180 text-orange-500" : ""}`} />
              </button>
              {profileOpen && <div role="menu" className="absolute right-0 z-50 mt-2 w-60 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-2xl shadow-black/20">
                <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-sm font-black text-white">{admin?.name?.trim()?.[0]?.toUpperCase() || "A"}</span>
                  <div className="min-w-0 leading-tight"><p className="truncate text-sm font-extrabold text-blue-950">{admin?.name || "Admin"}</p><p className="truncate text-xs text-slate-500">{admin?.email || ""}</p></div>
                </div>
                <button type="button" role="menuitem" onClick={goLogin} className="flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left text-sm font-bold text-rose-500 transition hover:bg-rose-500/10"><LuLogOut size={17} /> Logout</button>
              </div>}
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {/* =====================================================
              OVERVIEW
          ===================================================== */}
          {view === "overview" && (
            <div>
              <div className="flex items-center gap-3">
                <span className="h-9 w-1.5 rounded-full bg-gradient-to-b from-orange-500 to-amber-400" />
                <div className="leading-tight">
                  <h2 className="text-2xl font-black tracking-tight text-blue-950 sm:text-3xl">
                    Employee <span className="text-orange-500">Overview</span>
                  </h2>
                  <p className="text-sm font-medium text-slate-500">A quick look at your team.</p>
                </div>
              </div>

              {/* stat cards */}
              <div className="mt-6 grid gap-5 sm:grid-cols-3">
                {[
                  { label: "Total employees", value: totalEmployees, Icon: LuUsers, box: "from-blue-600 to-sky-500 shadow-blue-600/30", bar: "from-blue-600 to-sky-400", num: "text-blue-950" },
                  { label: "Active employees", value: activeCount, Icon: LuUserCheck, box: "from-emerald-500 to-teal-500 shadow-emerald-500/30", bar: "from-emerald-500 to-teal-400", num: "text-emerald-600" },
                  { label: "Disabled employees", value: disabledCount, Icon: LuUserX, box: "from-rose-500 to-pink-500 shadow-rose-500/30", bar: "from-rose-500 to-pink-400", num: "text-rose-600" },
                ].map(({ label, value, Icon, box, bar, num }) => (
                  <article key={label} className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/80">
                    <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${bar}`} />
                    <div className="flex items-center justify-between gap-3">
                      <div className="leading-tight">
                        <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-slate-400">{label}</p>
                        <p className={`mt-2 text-4xl font-black tracking-tight ${num}`}>{value}</p>
                      </div>
                      <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition duration-300 group-hover:scale-110 group-hover:-rotate-6 ${box}`}>
                        <Icon size={24} />
                      </span>
                    </div>
                  </article>
                ))}
              </div>

              {/* active status */}
              <section className="relative mt-6 overflow-hidden rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8" aria-label="Active status">
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-orange-500 to-amber-400" />

                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div className="leading-tight">
                    <h3 className="text-lg font-black text-blue-950">Active status</h3>
                    <p className="mt-1 text-sm font-medium text-slate-500">
                      {totalEmployees === 0
                        ? "No employees registered yet."
                        : `${activeCount} of ${totalEmployees} employees are active.`}
                    </p>
                  </div>
                  <p className="text-4xl font-black tracking-tight text-emerald-600">{activePercent}%</p>
                </div>

                <div
                  className="mt-5 h-3 w-full overflow-hidden rounded-full bg-rose-100"
                  role="progressbar"
                  aria-valuenow={activePercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Active employees"
                >
                  <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-700" style={{ width: `${activePercent}%` }} />
                </div>

                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold">
                  <span className="flex items-center gap-2 text-slate-600">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Active ({activeCount})
                  </span>
                  <span className="flex items-center gap-2 text-slate-600">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" /> Disabled ({disabledCount})
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setView("employees")}
                  className="mt-6 flex cursor-pointer items-center gap-2 text-sm font-bold text-blue-700 transition hover:text-orange-600"
                >
                  View all employees <span aria-hidden="true">→</span>
                </button>
              </section>
            </div>
          )}

          {/* =====================================================
              EMPLOYEES
          ===================================================== */}
          {view === "employees" && (
          <>
          {/* heading */}
          <div className="flex items-center gap-3">
            <span className="h-9 w-1.5 rounded-full bg-gradient-to-b from-orange-500 to-amber-400" />
            <div className="leading-tight">
              <h2 className="text-2xl font-black tracking-tight text-blue-950 sm:text-3xl">
                Employee <span className="text-orange-500">Registration</span>
              </h2>
              <p className="text-sm font-medium text-slate-500">Register and manage your team.</p>
            </div>
          </div>

          {/* table card */}
          <section className="mt-6 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm" aria-label="Employees">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
              <div className="flex items-center gap-2.5">
                <h3 className="text-base font-black text-blue-950">All employees</h3>
                <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-extrabold text-orange-600 ring-1 ring-orange-100">
                  {employees.length}
                </span>
              </div>

              {/* ADD button — top right */}
              <button
                type="button"
                onClick={() => setFormModal({ mode: "add" })}
                className="flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-orange-500/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-orange-500/30 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200"
              >
                <LuPlus size={18} /> Add New Employee
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-left text-sm">
                <thead>
                  <tr className="bg-slate-50 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                    <th className="px-5 py-3 sm:px-6">#</th>
                    <th className="px-4 py-3">Emp Code</th>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Designation</th>
                    <th className="px-4 py-3">Contact</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Joining date</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-5 py-3 text-right sm:px-6">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {employees.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="px-6 py-14 text-center">
                        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-500">
                          <LuUserPlus size={22} />
                        </span>
                        <p className="mt-3 text-sm font-bold text-blue-950">No employees registered yet</p>
                        <p className="mt-1 text-xs text-slate-500">Click “Add New Employee” to register the first one.</p>
                      </td>
                    </tr>
                  ) : (
                    employees.map((emp, i) => (
                      <tr key={getId(emp) ?? i} className="transition hover:bg-orange-50/40">
                        <td className="px-5 py-3.5 font-bold text-slate-400 sm:px-6">{i + 1}</td>
                        <td className="px-4 py-3.5 font-bold text-orange-600">{emp.empCode || "—"}</td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-sm font-black text-white">
                              {(emp.empName || emp.name)?.trim()?.[0]?.toUpperCase() || "E"}
                            </span>
                            <span className="font-extrabold text-blue-950">{emp.empName || emp.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3.5 font-medium text-slate-600">{emp.memberType || emp.designation || "—"}</td>
                        <td className="px-4 py-3.5 font-medium text-slate-600">{emp.empMobile || emp.contact_no || "—"}</td>
                        <td className="px-4 py-3.5 font-medium text-slate-600">{emp.empEmail || emp.email || "—"}</td>
                        <td className="whitespace-nowrap px-4 py-3.5 font-medium text-slate-600">{formatDate(emp.dateOfOperation || emp.createdAt || emp.joiningDate)}</td>
                        <td className="px-4 py-3.5"><StatusBadge status={emp.status} /></td>
                        <td className="px-5 py-3.5 sm:px-6">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setViewing(emp)}
                              className="flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700 transition hover:bg-blue-100"
                            >
                              <LuEye size={14} /> View details
                            </button>
                            <button
                              type="button"
                              onClick={() => setFormModal({ mode: "edit", emp })}
                              className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-orange-100 bg-orange-50 px-3 py-1.5 text-xs font-bold text-orange-600 transition hover:bg-orange-100"
                            >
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
          </>
          )}
        </main>
      </div>

      {/* ============ POPUPS ============ */}
      {formModal && (
        <NewEmployeeFormModal mode={formModal.mode} initial={formModal.emp} onClose={() => setFormModal(null)} onSaved={handleSaved} onUnauthorized={goLogin} />
      )}

      {viewing && (
        <FullEmployeeViewModal emp={viewing} onClose={() => setViewing(null)} />
      )}
    </div>
  );
}




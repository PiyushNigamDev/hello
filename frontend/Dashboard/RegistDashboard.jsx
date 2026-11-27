import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import * as XLSX from "xlsx";
import ExportButtons from "../Components/ExportButtons.jsx";
import vnexLogo from "../src/assets/VNEX_logo1.jpeg";
import {
  LuUsers,
  LuUserCog,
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
  LuSearch,
  LuChevronLeft,
  LuChevronRight,
  LuTrendingUp,
  LuBriefcase,
  LuLeaf,
  LuBuilding2,
  LuShieldCheck,
  LuShoppingCart,
  LuPlane,
  LuPackage,
  
} from "react-icons/lu";

import { API_BASE, LOGIN_PATH, authHeader, clearSession, getUser } from "./auth.js";

const API = `${API_BASE}/employees`;
const ASSOCIATES_API = `${API_BASE}/admin/associates`;
const RANKS_API = `${API_BASE}/admin/ranks`;
const CATEGORIES_API = `${API_BASE}/admin/categories`;
const BRANDS_API = `${API_BASE}/admin/brands`;
const SUBCATEGORIES_API = `${API_BASE}/admin/subcategories`;
const PRODUCTS_API = `${API_BASE}/admin/products`;
const BUSINESS_HISTORY_API = `${API_BASE}/admin/business-history`;
const bvSubCompanies = [
  { name: "VNEX Herbal", tag: "Natural care & wellness", bv: 3000, Icon: LuLeaf, bar: "from-emerald-500 to-teal-400", iconBox: "from-emerald-500 to-teal-500 shadow-emerald-500/30", glow: "bg-emerald-400", chip: "bg-emerald-50 text-emerald-700", value: "text-emerald-700" },
  { name: "Bandhan Real Estate", tag: "Real estate", bv: 3000, Icon: LuBuilding2, bar: "from-blue-700 to-sky-400", iconBox: "from-blue-700 to-sky-500 shadow-blue-600/30", glow: "bg-blue-500", chip: "bg-blue-50 text-blue-700", value: "text-blue-800" },
  { name: "Beema Bazaar", tag: "Insurance", bv: 3000, Icon: LuShieldCheck, bar: "from-orange-500 to-amber-400", iconBox: "from-orange-500 to-amber-500 shadow-orange-500/30", glow: "bg-orange-400", chip: "bg-orange-50 text-orange-700", value: "text-orange-600" },
  { name: "VNEX Mart", tag: "Online shopping", bv: 3000, Icon: LuShoppingCart, bar: "from-violet-600 to-fuchsia-400", iconBox: "from-violet-600 to-fuchsia-500 shadow-violet-500/30", glow: "bg-violet-400", chip: "bg-violet-50 text-violet-700", value: "text-violet-700" },
  { name: "VNEX Travels", tag: "Tours & travel", bv: 3000, Icon: LuPlane, bar: "from-rose-500 to-pink-400", iconBox: "from-rose-500 to-pink-500 shadow-rose-500/30", glow: "bg-rose-400", chip: "bg-rose-50 text-rose-700", value: "text-rose-600" },
];

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 cursor-pointer outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-100";
const labelClass = "text-xs font-bold text-slate-700";

const relationShort = { "Son of": "S/O", "Daughter of": "D/O", "Wife of": "W/O" };
const genderLabel = { male: "Male", female: "Female", others: "Other" };

const MAX_PHOTO_BYTES = 2 * 1024 * 1024;

// random 10-character password (no confusing characters like O/0, l/1)
const generatePassword = (length = 10) => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789@#$%";
  const values = new Uint32Array(length);
  crypto.getRandomValues(values);
  return Array.from(values, (v) => chars[v % chars.length]).join("");
};

const getId = (e) => e._id ?? e.id;
const BUSINESS_CATEGORIES = ["VNEX Herbal", "VNEX Mart", "VNEX Travels", "Bandhan", "Beema Bazaar"];
const getBusinessCategoryValue = (record) => record?.businessCategory || (BUSINESS_CATEGORIES.includes(record?.businessSource) ? record.businessSource : "");
const getBusinessSourceValue = (record) => ["api", "manual", "import"].includes(String(record?.businessSource || "").toLowerCase()) ? String(record.businessSource).toLowerCase() : "manual";
const formatDate = (d) => (d ? new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "-");
const formatDateTime = (d) => (d ? new Date(d).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true }) : "-");
const toDateInput = (d) => (d ? String(d).slice(0, 10) : "");
const escapeHtml = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const formatProductSpecifications = (specifications) => {
  if (typeof specifications === "string") return specifications;
  if (!specifications) return "";
  const entries = specifications instanceof Map ? [...specifications.entries()] : Object.entries(specifications);
  return entries.map(([key, value]) => `${key}: ${value}`).join("\n");
};

// [key, label, input type, required]
const employeeFieldGroups = [
  { title: "Employee details", fields: [["empName", "Full Name", "text", true], ["empMobile", "Mobile number", "tel", true], ["empEmail", "Email address", "email", true], ["gender", "Gender", "gender", true], ["relationName", "Father / spouse name", "relationName", true]] },
  { title: "Identity & personal details", fields: [["empPan", "PAN", "text", true], ["empAadhaar", "Aadhaar number", "text", true], ["dob", "Date of birth", "date"], ["photoFile", "Employee photo (max 2 MB)", "file"]] },
  { title: "Address Details", fields: [["fullAddress", "Full address", "text"], ["state", "State", "text"], ["district", "District", "text"], ["city", "City", "text"], ["pincode", "Pincode", "text"]] },
  { title: "Bank details", fields: [["bankAccountNumber", "Bank account number", "text"], ["bankName", "Bank name", "text"], ["branchName", "Branch name", "text"], ["accountType", "Account type", "text"], ["ifscCode", "IFSC code", "text"]] },
  { title: "Nominee & operation", fields: [["nomineeName", "Nominee name", "text"], ["nomineeMobile", "Nominee mobile", "tel"], ["nomineeRelation", "Nominee relation", "text"], ["nomineeDob", "Nominee date of birth", "date"], ["dateOfOperation", "Date of Joining", "date"]] },
  { title: "Other details", fields: [["salary", "Salary", "number"], ["memberType", "Member type", "select"], ["status", "Employment status", "select"]] },
];

// every field the form owns (the photo file is handled separately). Only these are ever sent to the server.
const FORM_KEYS = [
  ...employeeFieldGroups.flatMap(({ fields }) => fields.map(([key]) => key)).filter((key) => key !== "photoFile"),
  "relationType",
];
const DATE_KEYS = ["dob", "nomineeDob", "dateOfOperation"];

const emptyEmployeeForm = {
  ...Object.fromEntries(FORM_KEYS.map((key) => [key, ""])),
  photoFile: "",
  relationType: "Son of",
  status: "Active",
};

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
function EmployeeFormModal({ mode = "add", initial, onClose, onSaved, onUnauthorized }) {
  const isEdit = mode === "edit";
  const [form, setForm] = useState(emptyEmployeeForm);
  const [password, setPassword] = useState(() => generatePassword());
  const [showPassword, setShowPassword] = useState(false);
  const [isEditingPassword, setIsEditingPassword] = useState(false);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingDetails, setLoadingDetails] = useState(isEdit);

  // the table only carries a few columns, so load the full record before editing
  useEffect(() => {
    if (!isEdit) return undefined;
    let cancelled = false;
    axios
      .get(`${API}/${getId(initial)}`, authHeader())
      .then(({ data }) => {
        if (cancelled) return;
        const record = data.data || {};
        const next = Object.fromEntries(FORM_KEYS.map((key) => [key, record[key] == null ? "" : String(record[key])]));
        DATE_KEYS.forEach((key) => {
          next[key] = toDateInput(record[key]);
        });
        setForm({ ...emptyEmployeeForm, ...next, relationType: record.relationType || "Son of" });
      })
      .catch((error) => {
        if (cancelled) return;
        if (error.response?.status === 401) return onUnauthorized();
        Swal.fire({ title: "Could not load employee", text: error.response?.data?.message || "Unable to load employee details.", icon: "error" });
        onClose();
      })
      .finally(() => {
        if (!cancelled) setLoadingDetails(false);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onChange = (event) => {
    const { name, value } = event.target;

    if (name === "photoFile") {
      const file = event.target.files?.[0] || "";
      if (file && file.size > MAX_PHOTO_BYTES) {
        Swal.fire({ title: "Photo too large", text: "Please choose an image of 2 MB or smaller.", icon: "warning" });
        event.target.value = "";
        return;
      }
      setForm((current) => ({ ...current, photoFile: file }));
      return;
    }

    let next = value;
    if (name === "empPan" || name === "ifscCode") next = value.toUpperCase();
    if (name === "empMobile") next = value.replace(/\D/g, "").slice(0, 10);
    if (name === "empAadhaar") next = value.replace(/\D/g, "").slice(0, 12);
    setForm((current) => ({ ...current, [name]: next }));
  };

  const copyPassword = async () => {
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch (err) {
      console.log(err);
    }
  };

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      // send only the fields this form owns (never _id, type, createdAt, the old photo, ...)
      const payload = new FormData();
      for (const key of FORM_KEYS) {
        const value = form[key];
        // on edit, empty values are sent too so an optional field can be cleared
        if (isEdit || (value !== "" && value != null)) payload.append(key, value ?? "");
      }
      if (form.photoFile) payload.append("photo", form.photoFile);
      if (!isEdit) payload.append("password", password);

      const { data } = isEdit
        ? await axios.put(`${API}/${getId(initial)}`, payload, authHeader())
        : await axios.post(`${API}/register`, payload, authHeader());

      if (isEdit) {
        await Swal.fire({ title: "Employee updated", text: data.message || "The details were saved.", icon: "success", timer: 1500, showConfirmButton: false });
      } else {
        // the password exists only here, so show it once for the admin to share
        await Swal.fire({
          title: "Employee register successfully",
          icon: "success",
          html: `<p style="margin-bottom:10px">Share these login details with the employee. The password is shown only once.</p>
                 <p><b>Login email:</b> ${escapeHtml(form.empEmail)}</p>
                 <p><b>Password:</b> <code style="font-size:1.05em">${escapeHtml(password)}</code></p>`,
          confirmButtonText: "Done",
        });
      }

      const { photoFile, ...fields } = form; // eslint-disable-line no-unused-vars
      onSaved({ ...initial, ...fields, ...(data.data || {}), _id: data.data?._id ?? data.data?.id ?? (initial ? getId(initial) : undefined) }, isEdit);
    } catch (error) {
      if (error.response?.status === 401) return onUnauthorized();
      await Swal.fire({
        title: isEdit ? "Update failed" : "Registration failed",
        text: error.response?.data?.message || (isEdit ? "Unable to update employee." : "Unable to register employee."),
        icon: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto scrollbar-hide bg-slate-950/60 px-3 py-6 backdrop-blur-sm sm:items-center" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <form onSubmit={submit} role="dialog" aria-modal="true" aria-labelledby="emp-form-title" className="relative my-auto max-h-[calc(100dvh-2rem)] w-full max-w-4xl overflow-y-auto scrollbar-hide rounded-3xl bg-white p-6 shadow-2xl shadow-blue-950/30 sm:p-8">
        <div className="sticky -top-6 z-10 -mx-6 -mt-6 mb-6 flex items-start justify-between gap-4 border-b border-slate-100 bg-white px-6 pb-4 pt-6 sm:-mx-8 sm:-mt-8 sm:px-8 sm:pt-8">
          <div>
            <h2 id="emp-form-title" className="text-xl font-black tracking-tight text-blue-950 sm:text-2xl">
              {isEdit ? "Edit" : "Add New"} <span className="text-orange-500">Employee</span>
            </h2>
            <p className="mt-1 text-sm font-medium text-slate-500">{isEdit ? "Update the employee record details." : "Complete all employee record details."}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-blue-800">
            <LuX size={18} />
          </button>
        </div>

        {loadingDetails && <p className="mb-4 rounded-xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-500">Loading employee details...</p>}

        {employeeFieldGroups.map((group) => (
          <fieldset key={group.title} className="mb-6">
            <legend className="mb-3 w-full border-b border-slate-200 pb-2 text-sm font-extrabold text-orange-600">{group.title}</legend>
            <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.fields.map(([key, label, type, required]) => (
                <label key={key} className="block space-y-1.5">
                  <span className={labelClass}>
                    {label}
                    {required && " *"}
                  </span>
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
                      {key === "memberType" ? (
                        <>
                          <option value="">Select member type</option>
                          <option value="Manager">Manager</option>
                          <option value="Staff">Staff</option>
                        </>
                      ) : key === "gender" ? (
                        <>
                          <option value="">Select gender</option>
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="others">Other</option>
                        </>
                      ) : (
                        <>
                          <option value="Active">Active</option>
                          <option value="Inactive">Inactive</option>
                          <option value="Resigned">Resigned</option>
                          <option value="Terminated">Terminated</option>
                        </>
                      )}
                    </select>
                  ) : (
                    <input
                      className={inputClass}
                      type={type}
                      name={key}
                      value={type === "file" ? undefined : form[key]}
                      onChange={onChange}
                      accept={type === "file" ? "image/jpeg,image/png,image/webp,image/gif" : undefined}
                      placeholder={key === "empPan" ? "ABCDE1234F" : key === "empAadhaar" ? "12-digit Aadhaar number" : key === "empMobile" ? "10-digit mobile number" : key === "empEmail" ? "name@example.com" : key === "salary" ? "Enter salary amount" : type === "date" ? "Select date" : `Enter ${label.toLowerCase()}`}
                      required={Boolean(required)}
                      maxLength={key === "empPan" ? 10 : key === "empAadhaar" ? 12 : key === "empMobile" ? 10 : key === "pincode" ? 10 : key === "nomineeMobile" ? 15 : undefined}
                      inputMode={key === "empAadhaar" || key === "empMobile" ? "numeric" : undefined}
                      pattern={key === "empPan" ? "[A-Za-z]{5}[0-9]{4}[A-Za-z]" : key === "empAadhaar" ? "[0-9]{12}" : key === "empMobile" ? "[0-9]{10}" : undefined}
                      min={key === "salary" ? "0" : undefined}
                      step={key === "salary" ? "0.01" : undefined}
                      autoComplete={key === "empEmail" ? "off" : undefined}
                    />
                  )}
                </label>
              ))}
            </div>
          </fieldset>
        ))}

        {/* Login details ? only when adding */}
        {!isEdit && (
          <fieldset className="mb-6">
            <legend className="mb-3 text-sm font-extrabold text-orange-600">Login details</legend>
            <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <span className={labelClass}>Login email</span>
                <p className="truncate rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-600">
                  {form.empEmail || "Uses the email address above"}
                </p>
              </div>
              <div className="space-y-1.5">
                <span className={labelClass}>
                  Password <span className="font-medium text-orange-500">(auto-generated)</span>
                </span>
                <span className="relative block">
                  <input
                    className={`${inputClass} ${isEditingPassword ? "bg-white" : "bg-slate-50"} pr-36 font-mono font-semibold tracking-wider text-blue-900`}
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={password}
                    readOnly={!isEditingPassword}
                    minLength={8}
                    autoComplete="new-password"
                    aria-label="Employee password"
                    onChange={(event) => setPassword(event.target.value)}
                  />
                  <span className="absolute inset-y-0 right-2 my-auto flex h-8 items-center">
                    <button type="button" onClick={() => setShowPassword((v) => !v)} aria-label={showPassword ? "Hide password" : "Show password"} className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-gray-400 hover:bg-orange-50 hover:text-orange-600">
                      {showPassword ? <LuEyeOff size={16} /> : <LuEye size={16} />}
                    </button>
                    <button type="button" onClick={() => setIsEditingPassword((editing) => !editing)} aria-label={isEditingPassword ? "Finish editing password" : "Edit password"} className="rounded-lg px-2 text-xs font-bold  text-orange-600 hover:bg-orange-50">{isEditingPassword ? 
                    (
                          <svg viewBox="0 0 24 24" className="h-4 w-4 text-green-400" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5L20 7" /></svg>
                        ) : (
                          <svg viewBox="0 0 24 24" className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>
                        )}</button>
                    <button type="button" onClick={copyPassword} aria-label="Copy password" className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-gray-400 hover:bg-orange-50 hover:text-orange-600">
                      {copied ? <LuCheck size={16} className="text-emerald-500" /> : <LuCopy size={16} />}
                    </button>
                    <button type="button" onClick={() => setPassword(generatePassword())} aria-label="Generate a new password" className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-gray-400 hover:bg-orange-50 hover:text-orange-600">
                      <LuRefreshCw size={16} />
                    </button>
                  </span>
                </span>
              </div>
            </div>
          </fieldset>
        )}

        <div className="sticky -bottom-6 -mx-6 -mb-6 flex flex-col-reverse gap-3 border-t border-slate-100 bg-white px-6 py-4 sm:-mx-8 sm:-mb-8 sm:flex-row sm:justify-end sm:px-8">
          <button type="button" onClick={onClose} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-600 transition-all
        duration-200 active:scale-90 hover:bg-slate-50">
            Cancel
          </button>
          <button type="submit" disabled={loading || loadingDetails} className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-orange-500/25 disabled:cursor-not-allowed disabled:opacity-70">
            {isEdit ? <LuCheck size={18} /> : <LuUserPlus size={18} />}
            {loading ? "Saving..." : isEdit ? "Save changes" : "Register employee"}
          </button>
        </div>
      </form>
    </div>
  );
}


function FullEmployeeViewModal({ emp, onClose, onUnauthorized }) {
  const [details, setDetails] = useState(emp);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    axios
      .get(`${API}/${getId(emp)}`, authHeader())
      .then(({ data }) => {
        if (!cancelled) setDetails(data.data || emp);
      })
      .catch((requestError) => {
        if (cancelled) return;
        if (requestError.response?.status === 401) return onUnauthorized();
        setError(requestError.response?.data?.message || "Unable to load all employee details.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [emp]);

  const detailSections = [
    { title: "Personal Details", rows: [
      ["Employee code", details.empCode?.replace(/^EMP/i, "VIE")], ["Full name", details.empName], ["Gender", genderLabel[details.gender] || details.gender],
      ["Relation", relationShort[details.relationType] || details.relationType], ["Father / spouse name", details.relationName],
      ["Mobile number", details.empMobile], ["Email address", details.empEmail], ["PAN", details.empPan], ["Aadhaar number", details.empAadhaar], ["Date of birth", formatDate(details.dob)],
    ] },
    { title: "Address Details", rows: [
      ["Full address", details.fullAddress], ["State", details.state], ["District", details.district], ["City", details.city], ["Pincode", details.pincode],
    ] },
    { title: "Bank Account Details", rows: [
      ["Bank account number", details.bankAccountNumber], ["Bank name", details.bankName], ["Branch name", details.branchName], ["Account type", details.accountType], ["IFSC code", details.ifscCode],
    ] },
    { title: "Nominee Details", rows: [
      ["Nominee name", details.nomineeName], ["Nominee mobile", details.nomineeMobile], ["Nominee relation", details.nomineeRelation], ["Nominee date of birth", formatDate(details.nomineeDob)],
    ] },
    { title: "Employment Details", rows: [
      ["Created by (Emp ID)", details.createdBy], ["Salary", details.salary == null ? "" : new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(details.salary)],
      ["Member type", details.memberType], ["Employment status", details.status], ["Date of joining", formatDate(details.dateOfOperation)], ["Created", formatDate(details.createdAt)], ["Last updated", formatDate(details.updatedAt)],
    ] },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto scrollbar-hide bg-slate-950/60 px-3 py-6 backdrop-blur-sm sm:items-center" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section role="dialog" aria-modal="true" aria-label="Employee details" className="relative my-auto max-h-[calc(100dvh-2rem)] w-full max-w-4xl overflow-y-auto scrollbar-hide rounded-3xl bg-white p-6 shadow-2xl shadow-blue-950/30 sm:p-8">
        <div className="sticky -top-6 z-10 -mx-6 -mt-6 mb-6 flex items-center justify-between border-b border-slate-100 bg-white px-6 pb-4 pt-6 sm:-mx-8 sm:-mt-8 sm:px-8 sm:pt-8">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-lg font-black text-white">{details.empName?.trim()?.[0]?.toUpperCase() || "E"}</span>
            <div>
              <h2 className="text-xl font-black text-blue-950">Employee details</h2>
              <p className="text-sm font-semibold text-orange-500">{details.empCode?.replace(/^EMP/i, "VIE") || ""}</p>
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-blue-800">
            <LuX size={18} />
          </button>
        </div>
        {details.photo && <img src={details.photo} alt={`${details.empName || "Employee"} photo`} className="mb-6 h-32 w-32 rounded-2xl object-cover" />}
        {loading && <p className="py-4 text-sm font-medium text-slate-500">Loading employee details...</p>}
        {error && <p role="alert" className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}
                <dl className="space-y-6 rounded-2xl border border-slate-100 p-4 sm:p-6">
          {detailSections.map(({ title, rows: sectionRows }) => (
            <div key={title} className="grid gap-x-8 sm:grid-cols-2">
              <h3 className="col-span-full mb-2 border-b border-slate-200 pb-2 text-sm font-black uppercase tracking-wider text-blue-950">{title}</h3>
              {sectionRows.map(([label, value]) => (
                <div key={label} className="flex min-w-0 items-start justify-between gap-4 border-b border-slate-100 py-3">
                  <dt className="shrink-0 text-xs font-bold uppercase tracking-wider text-slate-400">{label}</dt>
                  <dd className="break-all text-right text-sm font-bold text-blue-950">{value || "-"}</dd>
                </div>
              ))}
            </div>
          ))}
        </dl>
        <div className="mt-6 flex justify-end">
          <button type="button" onClick={onClose} className="cursor-pointer rounded-xl border border-slate-200 bg-white px-6 py-2.5 text-sm font-bold text-slate-600 transition hover:bg-slate-50">
            Close
          </button>
        </div>
      </section>
    </div>
  );
}

const associateEditFields = [
  ["name", "Full name", "text"], ["relationType", "Relation", "relation"], ["relationName", "Father / spouse name", "text"],
  ["gender", "Gender", "gender"], ["contact_no", "Contact number", "tel"], ["email", "Email", "email"],
  ["aadhaar_no", "Aadhaar number", "text"], ["aadhaarPhoto", "Aadhaar photo", "file"], ["pan", "PAN", "text"], ["panPhoto", "PAN photo", "file"], ["photo", "Profile photo", "file"], ["dob", "Date of birth", "date"],
  ["fullAddress", "Full address", "text"], ["state", "State", "text"], ["district", "District", "text"], ["city", "City", "text"], ["pincode", "Pincode", "text"],
  ["bankAccountNumber", "Bank account number", "text"], ["bankName", "Bank name", "text"], ["branchName", "Branch name", "text"],
  ["accountType", "Account type", "text"], ["ifscCode", "IFSC code", "text"], ["nomineeName", "Nominee name", "text"],
  ["nomineeMobile", "Nominee mobile", "tel"], ["nomineeRelation", "Nominee relation", "text"], ["nomineeDob", "Nominee date of birth", "date"],
  ["dateOfOperation", "Date of joining", "date"],
  ["status", "Status", "status"],
];

const associateProfileSections = [
  { title: "Personal & Contact Details", keys: ["name", "relationType", "relationName", "gender", "contact_no", "email", "pan", "panPhoto", "aadhaar_no", "aadhaarPhoto", "dob"] },
  { title: "Address Details", keys: ["fullAddress", "state", "district", "city", "pincode"] },
  { title: "Bank Account Details", keys: ["bankAccountNumber", "bankName", "branchName", "accountType", "ifscCode"] },
  { title: "Nominee Details", keys: ["nomineeName", "nomineeMobile", "nomineeRelation", "nomineeDob"] },
  { title: "Status & Joining", keys: ["status", "dateOfOperation"] },
];

function AssociateProfileModal({ associate, onClose, onSaved, initialMode = "view" }) {
  const [form, setForm] = useState(() => Object.fromEntries(associateEditFields.map(([key, , type]) => [
    key,
    type === "date" ? toDateInput(associate[key] || (key === "dateOfOperation" ? associate.createdAt : "")) : key === "status" ? String(associate[key] || "active").toLowerCase() : associate[key] ?? "",
  ])));
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(initialMode === "edit");
  const completionFields = associateEditFields.filter(([key]) => !["photo", "aadhaarPhoto", "panPhoto"].includes(key));
  const completedFields = completionFields.filter(([key]) => String(associate[key] ?? "").trim() !== "").length;
  const completionPercent = completionFields.length ? Math.round((completedFields / completionFields.length) * 100) : 0;

  const resetForm = (record) => setForm(Object.fromEntries(associateEditFields.map(([key, , type]) => [
    key,
    type === "date" ? toDateInput(record[key] || (key === "dateOfOperation" ? record.createdAt : "")) : key === "status" ? String(record[key] || "active").toLowerCase() : record[key] ?? "",
  ])));

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const { data } = await axios.put(`${ASSOCIATES_API}/${getId(associate)}`, form, authHeader());
      await Swal.fire({ title: "Associate updated", text: data.message || "Associate details saved.", icon: "success", timer: 1400, showConfirmButton: false });
      onSaved(data.data);
      resetForm(data.data);
      setIsEditing(false);
    } catch (error) {
      await Swal.fire({ title: "Update failed", text: error.response?.data?.message || "Unable to update associate.", icon: "error" });
    } finally {
      setSaving(false);
    }
  };

  const renderEditField = (key) => {
    const [, label, type] = associateEditFields.find(([fieldKey]) => fieldKey === key) || [];
    if (!label) return null;
    return <label key={key} className="block space-y-1.5">
      <span className="text-xs font-bold text-slate-600">{label}</span>
      {type === "status" ? (
        <select required value={form[key]} onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))} className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100">
          <option value="active">Active</option><option value="disabled">Disabled</option>
        </select>
      ) : type === "relation" || type === "gender" ? (
        <select required={key === "relationType" || key === "gender"} value={form[key]} onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))} className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100">
          {type === "relation" ? <><option value="Son of">Son of</option><option value="Daughter of">Daughter of</option><option value="Wife of">Wife of</option></> : <><option value="male">Male</option><option value="female">Female</option><option value="others">Other</option></>}
        </select>
      ) : type === "file" ? (
        <div className="space-y-2">
          {form[key] && <img src={form[key]} alt={label} className="h-24 max-w-full rounded-xl border border-blue-100 object-contain" />}
          <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={(event) => {
            const file = event.target.files?.[0];
            if (!file) return;
            if (file.size > 700 * 1024) {
              event.target.value = "";
              Swal.fire({ title: "Image too large", text: "Choose an image smaller than 700 KB.", icon: "warning" });
              return;
            }
            const reader = new FileReader();
            reader.onload = () => setForm((current) => ({ ...current, [key]: String(reader.result || "") }));
            reader.onerror = () => Swal.fire({ title: "Unable to read image", text: "Choose another image.", icon: "error" });
            reader.readAsDataURL(file);
          }} className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:text-xs file:font-bold file:text-blue-700 hover:file:bg-blue-100" />
        </div>
      ) : type === "date" ? (
        <input type="date" value={form[key]} onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))} className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100" />
      ) : (
        <input type={type} value={form[key]} onChange={(event) => setForm((current) => ({ ...current, [key]: type === "email" ? event.target.value : key === "pan" || key === "ifscCode" ? event.target.value.toUpperCase() : event.target.value }))} className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100" />
      )}
    </label>;
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto scrollbar-hide bg-slate-950/60 px-3 py-6 backdrop-blur-sm sm:items-center">
      <section role="dialog" aria-modal="true" aria-labelledby="associate-edit-title" className="relative my-auto max-h-[calc(100dvh-2rem)] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
        <div className="flex flex-col gap-5 border-b border-slate-100 pb-6 sm:flex-row sm:items-center">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-xl font-black text-white shadow-md shadow-orange-500/30">
            {associate.photo ? <img src={associate.photo} alt={`${associate.name || "Associate"} profile`} className="h-full w-full object-cover" /> : associate.name?.trim()?.[0]?.toUpperCase() || "A"}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-orange-500">Manage associate profile</p>
            <h2 id="associate-edit-title" className="mt-1 truncate text-2xl font-black text-blue-950">{associate.name || "Associate"}</h2>
            <p className="mt-1 text-sm text-slate-500">{associate.email || "Email not provided"}</p>
          </div>
          <div className="w-full sm:w-52">
            <div className="flex justify-between text-xs font-bold text-slate-600"><span>Profile completion</span><span>{completionPercent}%</span></div>
            <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all" style={{ width: `${completionPercent}%` }} /></div>
            <p className="mt-1 text-[11px] text-slate-500">{completedFields} of {completionFields.length} details filled</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200"><LuX size={18} /></button>
        </div>
        {isEditing ? <form className="mt-8 space-y-5" onSubmit={submit}>
          <section className="rounded-2xl border border-slate-100 bg-white p-4 sm:p-5">
            <h3 className="mb-4 text-base font-black text-blue-950">Profile photo</h3>
            <div className="flex flex-wrap items-center gap-4">
              {form.photo ? <img src={form.photo} alt="Associate profile preview" className="h-20 w-20 rounded-full border-2 border-blue-100 object-cover shadow-sm" /> : <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 text-2xl font-black text-blue-700">{associate.name?.trim()?.[0]?.toUpperCase() || "A"}</div>}
              {renderEditField("photo")}
            </div>
          </section>
          {associateProfileSections.map((section) => (
            <section key={section.title} className="rounded-2xl border border-slate-100 bg-white p-4 sm:p-5">
              <h3 className="mb-4 border-b border-slate-200 pb-2 text-base font-black text-blue-950">{section.title}</h3>
              <div className="grid gap-4 sm:grid-cols-2">{section.keys.map(renderEditField)}</div>
            </section>
          ))}
          <div className="mt-6 flex justify-end gap-3">
            <button type="button" onClick={() => { resetForm(associate); setIsEditing(false); }} className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-bold text-slate-600">Cancel</button>
            <button type="submit" disabled={saving} className="rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2.5 text-sm font-extrabold text-white disabled:opacity-60">{saving ? "Saving..." : "Save changes"}</button>
          </div>
        </form> : <section className="mt-8 space-y-5">
          <section className="rounded-2xl border border-slate-100 bg-white p-4 sm:p-5">
            <h3 className="mb-4 text-base font-black text-blue-950">Profile photo</h3>
            <img src={associate.photo || "https://hancockogundiyapartners.com/wp-content/uploads/2019/07/dummy-profile-pic-300x300.jpg"} alt={`${associate.name || "Associate"} profile`} className="h-24 w-24 rounded-full border-2 border-blue-100 object-cover shadow-sm" />
          </section>
          <div className="rounded-2xl border border-blue-100 bg-blue-50/70 px-4 py-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600">Associate ID</p>
            <p className="mt-1 text-sm font-extrabold tracking-wide text-blue-950">{associate.referralID || "Not available"}</p>
          </div>
          {associateProfileSections.map((section) => (
            <section key={section.title} className="rounded-2xl border border-slate-100 bg-white p-4 sm:p-5">
              <h3 className="mb-4 border-b border-slate-200 pb-2 text-base font-black text-blue-950">{section.title}</h3>
              <dl className="grid gap-4 sm:grid-cols-2">
                {section.keys.map((key) => {
                  const [, label, type] = associateEditFields.find(([fieldKey]) => fieldKey === key) || [];
                  const value = associate[key];
                  return <div key={key} className="min-w-0 rounded-xl bg-slate-50 px-3.5 py-3">
                    <dt className="text-xs font-bold text-slate-500">{label}</dt>
                    <dd className="mt-1 break-words text-sm font-semibold text-slate-800">
                      {type === "file" ? (value ? <a href={value} target="_blank" rel="noreferrer"><img src={value} alt={label} className="h-28 max-w-full rounded-lg border border-slate-200 object-contain" /></a> : "Not provided") : type === "status" ? <StatusBadge status={value || "Active"} /> : type === "date" ? ((value || (key === "dateOfOperation" ? associate.createdAt : "")) ? formatDate(value || associate.createdAt) : "Not provided") : key === "gender" ? genderLabel[value] || value || "Not provided" : value || "Not provided"}
                    </dd>
                  </div>;
                })}
              </dl>
            </section>
          ))}
          <p className="text-xs text-slate-500">Registered {formatDate(associate.createdAt)}</p>
          <div className="mt-6 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-bold text-slate-600">Close</button>
            <button type="button" onClick={() => setIsEditing(true)} className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2.5 text-sm font-extrabold text-white"><LuPencil size={15} /> Edit</button>
          </div>
        </section>}
      </section>
    </div>
  );
}
//  ====================================================================
//    PAGE  (Admin dashboard, employee type 1)
// ====================================================================
export default function EmployeeRegister({ admin: adminProp }) {
  const navigate = useNavigate();
  const profileRef = useRef(null);
  const [admin] = useState(() => adminProp || getUser() || { empName: "Admin", empEmail: "" });

  const [employees, setEmployees] = useState([]);
  const [employeeSearch, setEmployeeSearch] = useState("");
  const [employeePage, setEmployeePage] = useState(1);
  const [associates, setAssociates] = useState([]);
  const [associateSearch, setAssociateSearch] = useState("");
  const [associatePage, setAssociatePage] = useState(1);
  const [ourTeamStack, setOurTeamStack] = useState([]);
  const [ourTeamSearch, setOurTeamSearch] = useState("");
  const [ourTeamPage, setOurTeamPage] = useState(1);
  const [ranks, setRanks] = useState([]);
  const [ranksLoading, setRanksLoading] = useState(false);
  const [ranksError, setRanksError] = useState("");
  const [showRankForm, setShowRankForm] = useState(false);
  const [rankSaving, setRankSaving] = useState(false);
  const [rankEditing, setRankEditing] = useState(null);
  const [rankForm, setRankForm] = useState({ rankName: "", rankPercent: "", promotion_target: "" });
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [brandsLoading, setBrandsLoading] = useState(false);
  const [brandsError, setBrandsError] = useState("");
  const [brandSearch, setBrandSearch] = useState("");
  const [brandPage, setBrandPage] = useState(1);
  const [showBrandForm, setShowBrandForm] = useState(false);
  const [brandSaving, setBrandSaving] = useState(false);
  const [brandEditing, setBrandEditing] = useState(null);
  const [brandForm, setBrandForm] = useState({ brandName: "", description: "", image: "", status: "Active" });
  const [categoriesLoading, setCategoriesLoading] = useState(false);
  const [categoriesError, setCategoriesError] = useState("");
  const [categorySearch, setCategorySearch] = useState("");
  const [categoryPage, setCategoryPage] = useState(1);
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [categorySaving, setCategorySaving] = useState(false);
  const [categoryEditing, setCategoryEditing] = useState(null);
  const [categoryForm, setCategoryForm] = useState({ title: "", description: "", image: "" });
  const [subCategories, setSubCategories] = useState([]);
  const [subCategoriesLoading, setSubCategoriesLoading] = useState(false);
  const [subCategoriesError, setSubCategoriesError] = useState("");
  const [subCategorySearch, setSubCategorySearch] = useState("");
  const [subCategoryPage, setSubCategoryPage] = useState(1);
  const [showSubCategoryForm, setShowSubCategoryForm] = useState(false);
  const [subCategorySaving, setSubCategorySaving] = useState(false);
  const [subCategoryEditing, setSubCategoryEditing] = useState(null);
  const [subCategoryForm, setSubCategoryForm] = useState({ category: "", title: "", description: "", image: "", status: "Active" });
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(false);
  const [productsError, setProductsError] = useState("");
  const [productSearch, setProductSearch] = useState("");
  const [productPage, setProductPage] = useState(1);
  const [showProductForm, setShowProductForm] = useState(false);
  const [productSaving, setProductSaving] = useState(false);
  const [productEditing, setProductEditing] = useState(null);
  const [productViewing, setProductViewing] = useState(null);
  const [productFiles, setProductFiles] = useState([null, null, null]);
  const [productForm, setProductForm] = useState({ category: "", subCategory: "", brand: "", pro_Name: "", pro_description: "", pro_mrp: "", pro_selling_price: "", pro_quantity: "", specifications: "", status: "Active" });
  
  const [associatesLoading, setAssociatesLoading] = useState(false);
  const [associatesError, setAssociatesError] = useState("");
  const [associateRankSaving, setAssociateRankSaving] = useState({});
  const [associateToEdit, setAssociateToEdit] = useState(null);
  const [associateModalMode, setAssociateModalMode] = useState("view");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [formModal, setFormModal] = useState(null); // null | { mode: "add" | "edit", emp? }
  const [viewing, setViewing] = useState(null);
  const [expandedCompany, setExpandedCompany] = useState(null);
  const [view, setView] = useState("overview"); // current dashboard section
  const [rankMenuOpen, setRankMenuOpen] = useState(false);
  const [catalogMenuOpen, setCatalogMenuOpen] = useState(false);
  const [businessMenuOpen, setBusinessMenuOpen] = useState(false);
  const [businessDateFrom, setBusinessDateFrom] = useState("");
  const [businessDateTo, setBusinessDateTo] = useState("");
  const [associateReportDateFrom, setAssociateReportDateFrom] = useState("");
  const [associateReportDateTo, setAssociateReportDateTo] = useState("");
  const [showBusinessForm, setShowBusinessForm] = useState(false);
  const [showBusinessImport, setShowBusinessImport] = useState(false);
  const [businessImportFile, setBusinessImportFile] = useState(null);
  const [businessImportCategory, setBusinessImportCategory] = useState("");
  const [businessImporting, setBusinessImporting] = useState(false);
  const [businessEditing, setBusinessEditing] = useState(null);
  const [businessAssociateQuery, setBusinessAssociateQuery] = useState("");
  const [businessAssociateId, setBusinessAssociateId] = useState("");
  const [businessViewing, setBusinessViewing] = useState(null);
  const [associateHistoryViewing, setAssociateHistoryViewing] = useState(null);
  const [businessRecords, setBusinessRecords] = useState([]);
  const [businessRecordsLoading, setBusinessRecordsLoading] = useState(false);
  const [businessRecordsError, setBusinessRecordsError] = useState("");
  const [selectedBusinessCompany, setSelectedBusinessCompany] = useState("");
  const [members, setMembers] = useState([]);
// const [associatePage,setAssociatePage]=useState("1"); 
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



 









  useEffect(() => {
    if (view !== "rank-master" && view !== "update-rank" && view !== "associates" && view !== "our-team") return undefined;
    let cancelled = false;
    setRanksLoading(true);
    setRanksError("");
    axios.get(RANKS_API, authHeader())
      .then(({ data }) => { if (!cancelled) setRanks(data.data || []); })
      .catch((error) => {
        if (!cancelled) setRanksError(error.response?.data?.message || "Unable to load ranks.");
      })
      .finally(() => { if (!cancelled) setRanksLoading(false); });
    return () => { cancelled = true; };
  }, [view]);

  useEffect(() => {
    if (view !== "brand-master" && view !== "product-catalog") return undefined;
    let cancelled = false;
    setBrandsLoading(true);
    setBrandsError("");
    axios.get(BRANDS_API, authHeader())
      .then(({ data }) => { if (!cancelled) setBrands(data.data || []); })
      .catch((error) => { if (!cancelled) setBrandsError(error.response?.data?.message || "Unable to load brands."); })
      .finally(() => { if (!cancelled) setBrandsLoading(false); });
    return () => { cancelled = true; };
  }, [view]);

  useEffect(() => {
    if (view !== "category-master" && view !== "subcategory-master" && view !== "product-catalog") return undefined;
    let cancelled = false;
    setCategoriesLoading(true);
    setCategoriesError("");
    axios.get(CATEGORIES_API, authHeader())
      .then(({ data }) => { if (!cancelled) setCategories(data.data || []); })
      .catch((error) => {
        if (!cancelled) setCategoriesError(error.response?.data?.message || "Unable to load categories.");
      })
      .finally(() => { if (!cancelled) setCategoriesLoading(false); });
    return () => { cancelled = true; };
  }, [view]);

  useEffect(() => {
    if (view !== "subcategory-master" && view !== "product-catalog") return undefined;
    let cancelled = false;
    setSubCategoriesLoading(true);
    setSubCategoriesError("");
    axios.get(SUBCATEGORIES_API, authHeader())
      .then(({ data }) => { if (!cancelled) setSubCategories(data.data || []); })
      .catch((error) => {
        if (!cancelled) setSubCategoriesError(error.response?.data?.message || "Unable to load subcategories.");
      })
      .finally(() => { if (!cancelled) setSubCategoriesLoading(false); });
    return () => { cancelled = true; };
  }, [view]);

  useEffect(() => {
    if (view !== "product-catalog") return undefined;
    let cancelled = false;
    setProductsLoading(true);
    setProductsError("");
    axios.get(PRODUCTS_API, authHeader())
      .then(({ data }) => { if (!cancelled) setProducts(data.data || []); })
      .catch((error) => {
        if (!cancelled) setProductsError(error.response?.data?.message || "Unable to load products.");
      })
      .finally(() => { if (!cancelled) setProductsLoading(false); });
    return () => { cancelled = true; };
  }, [view]);

  useEffect(() => {
    if (view !== "overview" && view !== "business" && view !== "business-history") return undefined;
    let cancelled = false;
    setBusinessRecordsLoading(true);
    setBusinessRecordsError("");
    axios.get(BUSINESS_HISTORY_API, authHeader())
      .then(({ data }) => { if (!cancelled) setBusinessRecords(data.data || []); })
      .catch((error) => {
        if (cancelled) return;
        if (error.response?.status === 401) showAuthError();
        setBusinessRecordsError(error.response?.data?.message || "Unable to load business history.");
      })
      .finally(() => { if (!cancelled) setBusinessRecordsLoading(false); });
    return () => { cancelled = true; };
  }, [view]);
  const goLogin = () => {
    clearSession();
    navigate(LOGIN_PATH, { replace: true });
  };

  const showAuthError = () => {
    Swal.fire({
      title: "Session expired",
      text: "Your admin session is no longer valid. Sign in again when you are ready.",
      icon: "warning",
    });
  };

  // load saved employees
  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get(API, authHeader());
        setEmployees(res.data?.data || res.data?.employees || []);
      } catch (err) {
        if (err.response?.status === 401) showAuthError();
        else console.log(err.response?.data?.message || err.message);
      }
    };
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let cancelled = false;
    setAssociatesLoading(true);
    setAssociatesError("");
    axios.get(ASSOCIATES_API, authHeader())
      .then(({ data }) => {
        if (!cancelled) setAssociates(data.data || []);
      })
      .catch((error) => {
        if (cancelled) return;
        if (error.response?.status === 401) showAuthError();
        setAssociatesError(error.response?.data?.message || "Unable to load associates.");
      })
      .finally(() => {
        if (!cancelled) setAssociatesLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  const handleSaved = (saved, wasEdit) => {
    setEmployees((list) => (wasEdit ? list.map((e) => (getId(e) === getId(saved) ? saved : e)) : [saved, ...list]));
    if (!wasEdit) setView("employees");
    setFormModal(null);
  };

  const viewAssociateDetails = (associate) => {
    const aadhaar = associate.aadhaar_no ? `XXXX XXXX ${String(associate.aadhaar_no).slice(-4)}` : " ";
    const details = [
      ["Associate ID", associate.referralID], ["Sponsor by", associate.referredBy], ["Name", associate.name],
      ["Relation", `${associate.relationType || ""} ${associate.relationName || ""}`.trim()], ["Gender", genderLabel[associate.gender] || associate.gender],
      ["Email", associate.email], ["Contact", associate.contact_no], ["Aadhaar", aadhaar], ["PAN", associate.pan],
      ["Date of birth", formatDate(associate.dob)], ["Address", associate.fullAddress], ["State", associate.state],
      ["District", associate.district], ["City", associate.city], ["Pincode", associate.pincode],
      ["Bank", [associate.bankName, associate.branchName].filter(Boolean).join(" / ")], ["Account type", associate.accountType],
      ["Account number", associate.bankAccountNumber], ["IFSC", associate.ifscCode], ["Nominee", associate.nomineeName],
      ["Nominee mobile", associate.nomineeMobile], ["Nominee relation", associate.nomineeRelation],
["Date of joining", formatDate(associate.dateOfOperation)],
      ["Registered", formatDate(associate.createdAt)],
    ];
    const html = `<div style="max-height:60vh;overflow:auto;text-align:left">${details.map(([label, value]) => `<p style="padding:8px 4px;border-bottom:1px solid #e2e8f0"><b>${escapeHtml(label)}:</b> ${escapeHtml(value || " ")}</p>`).join("")}</div>`;
    Swal.fire({ title: associate.name || "Associate details", html, width: 760, confirmButtonText: "Close" });
  };

  const handleAssociateSaved = (updated) => {
    setAssociates((list) => list.map((item) => (getId(item) === getId(updated) ? updated : item)));
    setAssociateToEdit(updated);
  };

  const handleAssociateRankChange = async (associate, value) => {
    const selectedRank = ranks.find((rank) => String(rank.rank_id) === String(value));
    const confirmation = await Swal.fire({
      title: "Are you want to update Rank?",
      text: `Update ${associate.name || "this associate"} to ${selectedRank?.rankName || "Unassigned"}?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, update rank",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#ea580c",
    });
    if (!confirmation.isConfirmed) return;
    const associateId = getId(associate);
    setAssociateRankSaving((current) => ({ ...current, [associateId]: true }));
    try {
      const { data } = await axios.put(
        `${ASSOCIATES_API}/${associateId}`,
        { rank_id: value ? Number(value) : null },
        authHeader()
      );
      setAssociates((current) => current.map((item) => (
        getId(item) === associateId ? { ...item, ...data.data } : item
      )));
    } catch (error) {
      await Swal.fire({
        title: "Unable to update rank",
        text: error.response?.data?.message || "Please try again.",
        icon: "error",
      });
    } finally {
      setAssociateRankSaving((current) => ({ ...current, [associateId]: false }));
    }
  };

  // Select the existing 4% option by default for associates without a saved rank.
  const defaultRank = ranks.find((rank) => Number(rank.rankPercentage) === 4)
    || [...ranks].sort((a, b) => Number(a.rank_id) - Number(b.rank_id))[0];
  const getAssociateRankValue = (associate) => associate.rank_id ?? defaultRank?.rank_id ?? "";


  const handleRankSave = async (event) => {
    event.preventDefault();
    setRankSaving(true);
    setRanksError("");
    try {
      const payload = {
        rankName: rankForm.rankName.trim(),
        rankPercentage: Number(rankForm.rankPercent),
        ...(rankForm.promotion_target.trim() ? { promotion_target: rankForm.promotion_target.trim() } : {}),
      };
      const { data } = rankEditing
        ? await axios.put(`${RANKS_API}/${rankEditing.rank_id}`, payload, authHeader())
        : await axios.post(RANKS_API, payload, authHeader());
      setRanks((current) => (
        rankEditing
          ? current.map((rank) => rank.rank_id === data.data.rank_id ? data.data : rank)
          : [...current, data.data]
      ).sort((a, b) => a.rank_id - b.rank_id));
      setRankForm({ rankName: "", rankPercent: "", promotion_target: "" });
      setShowRankForm(false);
      setRankEditing(null);
      await Swal.fire({ title: rankEditing ? "Rank updated" : "Rank added", text: data.message || (rankEditing ? "Rank updated successfully." : "Rank created successfully."), icon: "success", timer: 1400, showConfirmButton: false });
    } catch (error) {
      setRanksError(error.response?.data?.message || "Unable to create rank.");
    } finally {
      setRankSaving(false);
    }
  };

  const handleCategorySave = async (event) => {
    event.preventDefault();
    setCategorySaving(true);
    setCategoriesError("");
    try {
      const payload = {
        title: categoryForm.title.trim(),
        description: categoryForm.description.trim(),
        image: categoryForm.image.trim(),
        ...(categoryEditing ? { status: categoryForm.status } : {}),
      };
      const { data } = categoryEditing
        ? await axios.put(`${CATEGORIES_API}/${categoryEditing._id}`, payload, authHeader())
        : await axios.post(CATEGORIES_API, payload, authHeader());
      setCategories((current) => categoryEditing
        ? current.map((category) => category._id === data.data._id ? data.data : category)
        : [data.data, ...current]);
      setCategoryForm({ title: "", description: "", image: "" });
      setCategoryEditing(null);
      setCategoryPage(1);
      setShowCategoryForm(false);
      await Swal.fire({ title: categoryEditing ? "Category updated" : "Category added", text: data.message || (categoryEditing ? "Category updated successfully." : "Category created successfully."), icon: "success", timer: 1400, showConfirmButton: false });
    } catch (error) {
      setCategoriesError(error.response?.data?.message || (categoryEditing ? "Unable to update category." : "Unable to create category."));
    } finally {
      setCategorySaving(false);
    }
  };

  const handleBrandSave = async (event) => {
    event.preventDefault();
    setBrandSaving(true);
    setBrandsError("");
    try {
      const payload = { brandName: brandForm.brandName.trim(), description: brandForm.description.trim(), image: brandForm.image, ...(brandEditing ? { status: brandForm.status } : {}) };
      const { data } = brandEditing
        ? await axios.put(`${BRANDS_API}/${brandEditing._id}`, payload, authHeader())
        : await axios.post(BRANDS_API, payload, authHeader());
      setBrands((current) => brandEditing ? current.map((brand) => brand._id === data.data._id ? data.data : brand) : [data.data, ...current]);
      setBrandForm({ brandName: "", description: "", image: "", status: "Active" });
      setBrandEditing(null);
      setBrandPage(1);
      setShowBrandForm(false);
      await Swal.fire({ title: brandEditing ? "Brand updated" : "Brand added", text: data.message || "Brand saved successfully.", icon: "success", timer: 1400, showConfirmButton: false });
    } catch (error) {
      setBrandsError(error.response?.data?.message || (brandEditing ? "Unable to update brand." : "Unable to create brand."));
    } finally { setBrandSaving(false); }
  };

  const handleSubCategorySave = async (event) => {
    event.preventDefault();
    setSubCategorySaving(true);
    setSubCategoriesError("");
    try {
      const payload = {
        category: subCategoryForm.category,
        title: subCategoryForm.title.trim(),
        description: subCategoryForm.description.trim(),
        image: subCategoryForm.image.trim(),
        ...(subCategoryEditing ? { status: subCategoryForm.status } : {}),
      };
      const { data } = subCategoryEditing
        ? await axios.put(`${SUBCATEGORIES_API}/${subCategoryEditing._id}`, payload, authHeader())
        : await axios.post(SUBCATEGORIES_API, payload, authHeader());
      setSubCategories((current) => subCategoryEditing
        ? current.map((item) => item._id === data.data._id ? data.data : item)
        : [data.data, ...current]);
      setSubCategoryForm({ category: "", title: "", description: "", image: "", status: "Active" });
      setSubCategoryEditing(null);
      setSubCategoryPage(1);
      setShowSubCategoryForm(false);
      await Swal.fire({ title: subCategoryEditing ? "Subcategory updated" : "Subcategory added", text: data.message || "Subcategory saved successfully.", icon: "success", timer: 1400, showConfirmButton: false });
    } catch (error) {
      setSubCategoriesError(error.response?.data?.message || (subCategoryEditing ? "Unable to update subcategory." : "Unable to create subcategory."));
    } finally {
      setSubCategorySaving(false);
    }
  };

  const handleProductSave = async (event) => {
    event.preventDefault();
    setProductsError("");
    const selectedProductFiles = productFiles.filter(Boolean);
    if (!productEditing && selectedProductFiles.length !== 3) {
      setProductsError("Select exactly 3 product images.");
      return;
    }
    if (selectedProductFiles.length > 0 && selectedProductFiles.length !== 3) {
      setProductsError("Select exactly 3 images when replacing product images.");
      return;
    }

    setProductSaving(true);
    try {
      const payload = new FormData();
      ["category", "subCategory", "brand", "pro_Name", "pro_description", "pro_mrp", "pro_selling_price", "pro_quantity", "status"].forEach((key) => {
        payload.append(key, String(productForm[key] ?? "").trim());
      });
      payload.append("specifications", productForm.specifications.trim());
      selectedProductFiles.forEach((file) => payload.append("images", file));

      const { data } = productEditing
        ? await axios.put(`${PRODUCTS_API}/${productEditing._id}`, payload, authHeader())
        : await axios.post(PRODUCTS_API, payload, authHeader());
      setProducts((current) => productEditing
        ? current.map((product) => product._id === data.data._id ? data.data : product)
        : [data.data, ...current]);
      setProductForm({ category: "", subCategory: "", brand: "", pro_Name: "", pro_description: "", pro_mrp: "", pro_selling_price: "", pro_quantity: "", specifications: "", status: "Active" });
      setProductFiles([null, null, null]);
      setProductEditing(null);
      setShowProductForm(false);
      await Swal.fire({ title: productEditing ? "Product updated" : "Product added", text: data.message || "Product saved successfully.", icon: "success", timer: 1400, showConfirmButton: false });
    } catch (error) {
      setProductsError(error.response?.data?.message || (productEditing ? "Unable to update product." : "Unable to create product."));
    } finally {
      setProductSaving(false);
    }
  };

  const filteredEmployees = employees.filter((employee) => {
    const query = employeeSearch.trim().toLowerCase();
    if (!query) return true;
    return [employee.empCode, employee.empName, employee.memberType, employee.empMobile, employee.empEmail, employee.status]
      .some((value) => String(value ?? "").toLowerCase().includes(query));
  });
  const employeeExportData = filteredEmployees.map((employee) => ({
    "VIE Code": employee.empCode?.replace(/^EMP/i, "VIE") || "",
    Name: employee.empName || "",
    Role: employee.memberType || "",
    Contact: employee.empMobile || "",
    Email: employee.empEmail || "",
    "Joining date": formatDate(employee.dateOfOperation || employee.createdAt),
    Status: employee.status || "Active",
  }));  const employeesPerPage = 20;
  const totalEmployeePages = Math.max(1, Math.ceil(filteredEmployees.length / employeesPerPage));
  const currentEmployeePage = Math.min(employeePage, totalEmployeePages);
const currentAssociate=Math.min()
  const visibleEmployees = filteredEmployees.slice(
    (currentEmployeePage - 1) * employeesPerPage,
    currentEmployeePage * employeesPerPage
  );
  const filteredCategories = categories.filter((category) => {
    const query = categorySearch.trim().toLowerCase();
    return !query || [category.categoryID, category.title, category.description, category.createdBy, category.status]
      .some((value) => String(value ?? "").toLowerCase().includes(query));
  });
  const filteredBrands = brands.filter((brand) => {
    const query = brandSearch.trim().toLowerCase();
    return !query || [brand.brandId, brand.brandName, brand.description, brand.status].some((value) => String(value ?? "").toLowerCase().includes(query));
  });
  const brandsPerPage = 10;
  const totalBrandPages = Math.max(1, Math.ceil(filteredBrands.length / brandsPerPage));
  const currentBrandPage = Math.min(brandPage, totalBrandPages);
  const visibleBrands = filteredBrands.slice((currentBrandPage - 1) * brandsPerPage, currentBrandPage * brandsPerPage);
  const employeeNameByCode = new Map(employees.map((employee) => [String(employee.empCode || "").trim().toUpperCase(), employee.empName || ""]));
  const categoriesPerPage = 10;
  const totalCategoryPages = Math.max(1, Math.ceil(filteredCategories.length / categoriesPerPage));
  const currentCategoryPage = Math.min(categoryPage, totalCategoryPages);
  const visibleCategories = filteredCategories.slice(
    (currentCategoryPage - 1) * categoriesPerPage,
    currentCategoryPage * categoriesPerPage
  );
  const filteredSubCategories = subCategories.filter((item) => {
    const query = subCategorySearch.trim().toLowerCase();
    const categoryTitle = typeof item.category === "object" ? item.category?.title : "";
    const categoryID = typeof item.category === "object" ? item.category?.categoryID : "";
    return !query || [item.subCategoryID, item.title, item.description, categoryTitle, categoryID, item.createdBy, item.status]
      .some((value) => String(value ?? "").toLowerCase().includes(query));
  });
  const subCategoriesPerPage = 10;
  const totalSubCategoryPages = Math.max(1, Math.ceil(filteredSubCategories.length / subCategoriesPerPage));
  const currentSubCategoryPage = Math.min(subCategoryPage, totalSubCategoryPages);
  const visibleSubCategories = filteredSubCategories.slice(
    (currentSubCategoryPage - 1) * subCategoriesPerPage,
    currentSubCategoryPage * subCategoriesPerPage
  );
  const activeSubCategoriesForProduct = subCategories.filter((item) => {
    const parentId = typeof item.category === "object" ? (item.category?._id || item.category?.id) : item.category;
    return String(parentId || "") === String(productForm.category || "") && String(item.status || "Active").toLowerCase() !== "inactive";
  });
  const filteredProducts = products.filter((product) => {
    const query = productSearch.trim().toLowerCase();
    return !query || [product.productID, product.pro_Name, product.pro_description, product.category?.title, product.subCategory?.title, product.status]
      .some((value) => String(value ?? "").toLowerCase().includes(query));
  });
  const productsPerPage = 10;
  const totalProductPages = Math.max(1, Math.ceil(filteredProducts.length / productsPerPage));
  const currentProductPage = Math.min(productPage, totalProductPages);
  const visibleProducts = filteredProducts.slice(
    (currentProductPage - 1) * productsPerPage,
    currentProductPage * productsPerPage
  );
  const filteredAssociates = associates.filter((associate) => {
    const query = associateSearch.trim().toLowerCase();
    if (!query) return true;
    return [associate.referralID, associate.name, associate.email, associate.contact_no, associate.status]
      .some((value) => String(value ?? "").toLowerCase().includes(query));
  });
  const associatesPerPage = 20;
  const totalAssociatePages = Math.max(1, Math.ceil(filteredAssociates.length / associatesPerPage));
  const currentAssociatePage = Math.min(associatePage, totalAssociatePages);
  const visibleAssociates = filteredAssociates.slice(
    (currentAssociatePage - 1) * associatesPerPage,
    currentAssociatePage * associatesPerPage
  ); 
const associatesByReferralId = new Map(
  associates.map((associate) => [
    String(associate.referralID || "").trim().toUpperCase(),
    associate
  ])
);
  const businessAssociateSearch = businessAssociateQuery.trim().toLowerCase();
  const businessAssociateSuggestions = businessAssociateSearch
    ? associates.filter((associate) => {
        const name = String(associate.name || "").toLowerCase();
        const referralID = String(associate.referralID || "").toLowerCase();
        return name.includes(businessAssociateSearch) || referralID.includes(businessAssociateSearch);
      })
    : [];
  const associateReportRecords = businessRecords.filter((record) => {
    const date = toDateInput(record.businessDate);
    return (!associateReportDateFrom || date >= associateReportDateFrom)
      && (!associateReportDateTo || date <= associateReportDateTo);
  });
  const businessHistorySummaries = [...associateReportRecords.reduce((summaryMap, record) => {
    const associate = record.associateID || {};
    const key = String(associate._id || associate.id || "");
    if (!key) return summaryMap;
    const summary = summaryMap.get(key) || { associate, records: [], businessAmount: 0, businessValue: 0 };  
    summary.records.push(record);
    summary.businessAmount += Number(record.businessAmount || 0);
    summary.businessValue += Number(record.businessValue || 0);
    summaryMap.set(key, summary);
    return summaryMap;
  }, new Map()).values()].sort((a, b) => String(a.associate.name || "").localeCompare(String(b.associate.name || "")));
  const getBusinessHistorySponsor = (associate = {}) => {
    const referredBy = String(associate.referredBy || "").trim();
    const sponsor = associatesByReferralId.get(referredBy.toUpperCase());
    const adminID = admin?.empCode?.replace(/^EMP/i, "VIE") || "ADMIN";
    return {
      id: referredBy || adminID,
      name: sponsor?.name || (referredBy ? "Name not found" : admin?.empName || admin?.name || "Admin"),
    };
  };
  const associateReportExportData = associateReportRecords.map((record, index) => {
    const associate = record.associateID || {};
    const sponsor = getBusinessHistorySponsor(associate);
    return {
      "SN": index + 1,
      "Entity ID": record.id || "",
      "Sponsor ID": sponsor.id,
      "Sponsor Name": sponsor.name,
      "Associate Name (Associate ID)": `${associate.name || ""}${associate.referralID ? ` (${associate.referralID})` : ""}`,
      "Business Date": formatDate(record.businessDate),
      "Business Amount": Number(record.businessAmount || 0),
      "Business Value": Number(record.businessValue || 0),
      "Business Status": record.businessStatus || "Pending",
      "Business Source": getBusinessSourceValue(record),
      "Business Category": getBusinessCategoryValue(record),
      "Created By": record.createdBy?.empName || record.createdBy?.empCode || "",
      "Credit Date": record.creditDate ? formatDate(record.creditDate) : "Not entered",
      "Last Updated": formatDate(record.updateDate || record.updatedAt),
      "Record Created": formatDateTime(record.createdAt),
    };
  });
  const businessTotalsByCompany = businessRecords.reduce((totals, record) => {
    const category = getBusinessCategoryValue(record);
    const company = category === "Bandhan" ? "Bandhan Real Estate" : category;
    const date = toDateInput(record.businessDate);
    if (!company || (businessDateFrom && date < businessDateFrom) || (businessDateTo && date > businessDateTo)) return totals;
    const summary = totals[company] || { businessAmount: 0, businessValue: 0 };
    summary.businessAmount += Number(record.businessAmount || 0);
    summary.businessValue += Number(record.businessValue || 0);
    totals[company] = summary;
    return totals;
  }, {});
  const selectedCompanySource = selectedBusinessCompany === "Bandhan Real Estate" ? "Bandhan" : selectedBusinessCompany;
  const selectedBusinessRecordSummaries = [...businessRecords
    .filter((record) => {
      const date = toDateInput(record.businessDate);
      return getBusinessCategoryValue(record) === selectedCompanySource && (!businessDateFrom || date >= businessDateFrom) && (!businessDateTo || date <= businessDateTo);
    })
    .reduce((summaryMap, record) => {
      const associate = record.associateID || {};
      const key = String(associate._id || associate.id || record.associateID || "");
      if (!key) return summaryMap;
      const summary = summaryMap.get(key) || { associate, records: [], businessAmount: 0, businessValue: 0 };
      summary.records.push(record);
      summary.businessAmount += Number(record.businessAmount || 0);
      summary.businessValue += Number(record.businessValue || 0);
      summaryMap.set(key, summary);
      return summaryMap;
    }, new Map()).values()].sort((a, b) => String(a.associate.name || "").localeCompare(String(b.associate.name || "")));


  const associateExportData = filteredAssociates.map((associate) => ({
    "Sponsor ID": associate.referredBy || admin?.empCode?.replace(/^EMP/i, "VIE") || "ADMIN",
    Sponsor: associatesByReferralId.get(String(associate.referredBy || "").trim().toUpperCase())?.name || associates.find((person) => String(getId(person) || "").trim() === String(associate.referredBy || "").trim())?.name || (associate.referredBy ? "Name not found" : admin?.empName || admin?.name || "Admin"),
    "Associate ID": associate.referralID || "",
    Associate: associate.name || "", 
    Mobile: associate.contact_no || "",
    Email: associate.email || "",
    "Date of Joining": formatDate(associate.dateOfOperation || associate.createdAt),
    Status: associate.status || "Active",
    Aadhaar: associate.aadhaar_no || "",
    Rank: `${ranks.find((rank) => String(rank.rank_id) === String(getAssociateRankValue(associate)))?.rankPercentage ?? "Unassigned"}${ranks.some((rank) => String(rank.rank_id) === String(getAssociateRankValue(associate))) ? "%" : ""}`,
  }));
  const currentTeamOwner = ourTeamStack[ourTeamStack.length - 1] || null;
  const allTeamRoots = associates.filter((associate) =>
    !associatesByReferralId.has(String(associate.referredBy || "").trim().toUpperCase())
  );
  const currentTeamNetwork = (() => {
    if (!currentTeamOwner) return associates;
    const descendants = [];
    const queue = [String(currentTeamOwner.referralID || "").trim().toUpperCase()];
    const visited = new Set(queue);
    while (queue.length) {
      const parentReferralID = queue.shift();
      associates.forEach((associate) => {
        const referralID = String(associate.referralID || "").trim().toUpperCase();
        const referredBy = String(associate.referredBy || "").trim().toUpperCase();
        if (referredBy === parentReferralID && referralID && !visited.has(referralID)) {
          visited.add(referralID);
          descendants.push(associate);
          queue.push(referralID);
        }
      });
    }
    return descendants;
  })();
  const currentTeamMembers = currentTeamOwner
    ? associates.filter((associate) => String(associate.referredBy || "").trim().toUpperCase() === String(currentTeamOwner.referralID || "").trim().toUpperCase())
    : allTeamRoots;
  const teamCountsBySponsor = associates.reduce((counts, associate) => {
    const sponsorID = String(associate.referredBy || "").trim().toUpperCase();
    counts[sponsorID] = (counts[sponsorID] || 0) + 1;
    return counts;
  }, {});
  const filteredTeamMembers = currentTeamMembers.filter((associate) => {
    const query = ourTeamSearch.trim().toLowerCase();
    return !query || [associate.referralID, associate.name, associate.email, associate.contact_no, associate.status]
      .some((value) => String(value ?? "").toLowerCase().includes(query));
  });
  const teamMembersPerPage = 20;
  const totalTeamPages = Math.max(1, Math.ceil(filteredTeamMembers.length / teamMembersPerPage));
  const currentTeamPage = Math.min(ourTeamPage, totalTeamPages);
  const visibleTeamMembers = filteredTeamMembers.slice((currentTeamPage - 1) * teamMembersPerPage, currentTeamPage * teamMembersPerPage);

  const teamExportQueue = currentTeamOwner
    ? currentTeamNetwork.filter((associate) => String(associate.referredBy || "").trim().toUpperCase() === String(currentTeamOwner.referralID || "").trim().toUpperCase()).map((associate) => ({ associate, level: 1 })).reverse()
    : allTeamRoots.map((associate) => ({ associate, level: 1 })).reverse();
  const teamExportVisited = new Set();
  const orderedTeamExportMembers = [];
  while (teamExportQueue.length) {
    const { associate, level } = teamExportQueue.pop();
    const referralID = String(associate.referralID || "").trim().toUpperCase();
    if (!referralID || teamExportVisited.has(referralID)) continue;
    teamExportVisited.add(referralID);
    orderedTeamExportMembers.push({ associate, level });
    const children = currentTeamNetwork
      .filter((child) => String(child.referredBy || "").trim().toUpperCase() === referralID)
      .map((child) => ({ associate: child, level: level + 1 }));
    teamExportQueue.push(...children.reverse());
  }
  currentTeamNetwork.forEach((associate) => {
    const referralID = String(associate.referralID || "").trim().toUpperCase();
    if (referralID && !teamExportVisited.has(referralID)) {
      teamExportVisited.add(referralID);
      orderedTeamExportMembers.push({ associate, level: 1 });
    }
  });
  const teamExportData = orderedTeamExportMembers.map(({ associate, level }) => ({
    "Network Level": `Level ${level}`,
    "__networkLevel": level,
    "Sponsor ID": associate.referredBy || admin?.empCode?.replace(/^EMP/i, "VIE") || "ADMIN",
    Sponsor: associatesByReferralId.get(String(associate.referredBy || "").trim().toUpperCase())?.name || admin?.empName || admin?.name || "Admin",
    "Associate ID": associate.referralID || "",
    Associate: associate.name || "",
    Contact: associate.contact_no || "",

    Status: associate.status || "Active",
    "Joining date": formatDate(associate.dateOfOperation || associate.createdAt),
    Rank: `${ranks.find((rank) => String(rank.rank_id) === String(getAssociateRankValue(associate)))?.rankPercentage ?? "Unassigned"}${ranks.some((rank) => String(rank.rank_id) === String(getAssociateRankValue(associate))) ? `% (${ranks.find((rank) => String(rank.rank_id) === String(getAssociateRankValue(associate))).rankName})` : ""}`,
  }));
  const totalAssociates = associates.length;
  const currentMonthDate = new Date();
  const currentMonthLabel = currentMonthDate.toLocaleString("en-IN", { month: "long", year: "numeric" });
  const currentMonthKey = `${currentMonthDate.getFullYear()}-${String(currentMonthDate.getMonth() + 1).padStart(2, "0")}`;
  const currentMonthBusinessTotalsByCompany = businessRecords.reduce((totals, record) => {
    const category = getBusinessCategoryValue(record);
    const company = category === "Bandhan" ? "Bandhan Real Estate" : category;
    if (!company || !toDateInput(record.businessDate).startsWith(currentMonthKey)) return totals;
    const summary = totals[company] || { businessAmount: 0, businessValue: 0 };
    summary.businessAmount += Number(record.businessAmount || 0);
    summary.businessValue += Number(record.businessValue || 0);
    totals[company] = summary;
    return totals;
  }, {});
  const allAssociatesCurrentMonthBV = Object.values(currentMonthBusinessTotalsByCompany)
    .reduce((sum, company) => sum + company.businessValue, 0);
  const allAssociatesCurrentMonthBusinessAmount = Object.values(currentMonthBusinessTotalsByCompany)
    .reduce((sum, company) => sum + company.businessAmount, 0);
  const activeAssociateCount = associates.filter((associate) => String(associate.status ?? "active").toLowerCase() === "active").length;
  const disabledAssociateCount = totalAssociates - activeAssociateCount;
  const activeAssociatePercent = totalAssociates ? Math.round((activeAssociateCount / totalAssociates) * 100) : 0;

  const totalEmployees = employees.length;
  const activeCount = employees.filter(isActiveEmp).length;
  const disabledCount = totalEmployees - activeCount;
  const activePercent = totalEmployees ? Math.round((activeCount / totalEmployees) * 100) : 0;

  const menu = [
    { id: "overview", label: "Dashboard", Icon: LuLayoutDashboard },
     { id: "associates", label: "Manage Associates", Icon: LuUserCheck },
              {id:"our-team",label:"All Team",Icon:LuUsers},
        { id: "manage-rank", label: "Manage Rank", Icon: LuTrendingUp },
        { id: "manage-business", label: "Manage Business", Icon: LuBriefcase },

         { id: "employees", label: "Manage Employees", Icon: LuUserCog },
        { id: "manage-catalog", label: "Manage Catalog", Icon: LuPackage },
        //  <LuUserCog size={20} className="text-blue-600" />

  ];

//   const fetchAdminTeam = async () => {
//   try {
//     const token = localStorage.getItem("token");

//     const response = await axios.get(
//       `${API_BASE}/admin/my-team`,
//       {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       }
//     );

//     if (response.data.status) {
//       setMembers(response.data.data);
//       console.log("Admin Team:", response.data.data);
//     }

//   } catch (error) {
//     console.error(
//       "Admin Team Error:",
//       error.response?.data?.message || error.message
//     );
//   }
// };
// useEffect(() => {
//   fetchAdminTeam();
// }, []);


// business import function


const handleBusinessImport = async (event) => {
  event.preventDefault();

  if (!businessImportCategory || !businessImportFile) {
    Swal.fire("Warning", "Please fill all fields and select an Excel file.", "warning");
    return;
  }

  try {
    setBusinessImporting(true);
    const formData = new FormData();

    formData.append("businessCategory", businessImportCategory);
    formData.append("file", businessImportFile);

    const response = await axios.post(
      `${API_BASE}/admin/business-history/import`,
      formData,
      authHeader()
    );

    let refreshMessage = "";
    try {
      const { data } = await axios.get(BUSINESS_HISTORY_API, authHeader());
      setBusinessRecords(data.data || []);
      setBusinessRecordsError("");
    } catch (refreshError) {
      refreshMessage = ` The import succeeded, but records could not be refreshed: ${
        refreshError.response?.data?.message || "Unable to load business history."
      }`;
      setBusinessRecordsError(refreshMessage.trim());
    }

    Swal.fire({
      icon: "success",
      title: "Import Successful",
      text: `${response.data.totalRecords} business records imported successfully.${refreshMessage}`,
    });

    setShowBusinessImport(false);
    setBusinessImportFile(null);

  } catch (error) {
    const errors = error.response?.data?.errors || [];

    Swal.fire({
      icon: "error",
      title: "Import Failed",
      html: errors.length
        ? errors.map((item) => `<div>${item}</div>`).join("")
        : error.response?.data?.message || "Something went wrong.",
    });
  } finally {
    setBusinessImporting(false);
  }
};


























// old business logic


  // const handleBusinessImport = async (event) => {
  //   event.preventDefault();
  //   if (!businessImportFile || !businessImportCategory) return;
  //   setBusinessImporting(true);
  //   try {
  //     const workbook = XLSX.read(await businessImportFile.arrayBuffer(), { type: "array", cellDates: true });
  //     const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
  //     const sheetRows = firstSheet ? XLSX.utils.sheet_to_json(firstSheet, { header: 1, defval: "" }) : [];
  //     const headers = sheetRows[0] || [];
  //     const normalizeHeader = (header) => String(header || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  //     const associateAliases = ["associateid", "associatecode", "referralid", "associatename", "associate"];
  //     const amountAliases = ["businessamount", "businessamt", "bisamt", "amount", "amt"];
  //     const dateAliases = ["businessdate", "transactiondate", "date"];
  //     const hasHeaders = headers.some((header) => [...associateAliases, ...amountAliases, ...dateAliases].includes(normalizeHeader(header)));
  //     const rows = hasHeaders ? sheetRows.slice(1) : sheetRows;
  //     const readValue = (row, aliases, fallbackIndex) => {
  //       const columnIndex = hasHeaders ? headers.findIndex((header) => aliases.includes(normalizeHeader(header))) : -1;
  //       return columnIndex >= 0 ? row[columnIndex] : row[fallbackIndex] ?? "";
  //     };
  //     const formatDateParts = (year, month, day) => [year, String(month).padStart(2, "0"), String(day).padStart(2, "0")].join("-");
  //     const parseExcelDate = (value) => {
  //       if (value instanceof Date && !Number.isNaN(value.getTime())) {
  //         return formatDateParts(value.getFullYear(), value.getMonth() + 1, value.getDate());
  //       }
  //       if (typeof value === "number") {
  //         const date = XLSX.SSF.parse_date_code(value);
  //         return date ? formatDateParts(date.y, date.m, date.d) : "";
  //       }
  //       const input = String(value || "").trim();
  //       if (/^\d{4}-\d{2}-\d{2}/.test(input)) return input.slice(0, 10);
  //       const parsed = input ? new Date(input) : null;
  //       return parsed && !Number.isNaN(parsed.getTime())
  //         ? formatDateParts(parsed.getFullYear(), parsed.getMonth() + 1, parsed.getDate())
  //         : "";
  //     };
  //     const today = new Date();
  //     const creditDate = formatDateParts(today.getFullYear(), today.getMonth() + 1, today.getDate());
  //     const validRows = [];
  //     const invalidRows = [];
  //     rows.forEach((row, index) => {
  //       const associateKey = String(readValue(row, associateAliases, 0) || "").trim();
  //       const associate = associates.find((item) => [item.referralID, item.name, getId(item)].some((value) => String(value || "").trim().toLowerCase() === associateKey.toLowerCase()));
  //       const amountRaw = String(readValue(row, amountAliases, 1) || "").replace(/[\s,]/g, "").replace(/\u20B9/g, "");
  //       const businessAmount = amountRaw ? Number(amountRaw) : Number.NaN;
  //       const businessDate = parseExcelDate(readValue(row, dateAliases, 2));
  //       if (!associate || !Number.isFinite(businessAmount) || !businessDate) {
  //         invalidRows.push(index + (hasHeaders ? 2 : 1));
  //         return;
  //       }
  //       validRows.push({
  //         associateID: getId(associate),
  //         businessAmount: businessAmount,
  //         businessValue: businessAmount,
  //         businessDate: businessDate,
  //         businessStatus: "Approved",
  //         businessSource: businessImportSource,
  //         businessCategory: businessImportCategory,
  //         creditDate: creditDate,
  //       });
  //     });
  //     if (!rows.length || !validRows.length) {
  //       await Swal.fire({ title: "No business rows imported", text: "The uploaded spreadsheet has no importable business records.", icon: "warning" });
  //       return;
  //     }
  //     let importedCount = 0;
  //     for (const payload of validRows) {
  //       try {
  //         await axios.post(BUSINESS_HISTORY_API, payload, authHeader());
  //         importedCount += 1;
  //       } catch (error) {
  //         if (error.response?.status === 401) {
  //           showAuthError();
  //           return;
  //         }
  //       }
  //     }
  //     const { data } = await axios.get(BUSINESS_HISTORY_API, authHeader());
  //     setBusinessRecords(data.data || []);
  //     setShowBusinessImport(false);
  //     setBusinessImportFile(null);
  //     await Swal.fire({
  //       title: importedCount === validRows.length && invalidRows.length === 0 ? "Congratulations!" : "Import completed",
  //       text: "Imported " + importedCount + " of " + rows.length + " rows" + (invalidRows.length ? ". Skipped " + invalidRows.length + " invalid row(s)" : "") + (importedCount < validRows.length ? ". " + (validRows.length - importedCount) + " row(s) could not be saved" : "") + ".",
  //       icon: importedCount === rows.length && importedCount > 0 ? "success" : "warning",
  //     });
  //   } catch (error) {
  //     Swal.fire({ title: "Import failed", text: error.response?.data?.message || error.message || "Could not read this spreadsheet.", icon: "error" });
  //   } finally {
  //     setBusinessImporting(false);
  //   }
  // };

  const refreshManageBusiness = async () => {
    setView("business");
    setBusinessDateFrom("");
    setBusinessDateTo("");
    setSelectedBusinessCompany("");
    setBusinessRecordsLoading(true);
    setBusinessRecordsError("");
    try {
      const { data } = await axios.get(BUSINESS_HISTORY_API, authHeader());
      setBusinessRecords(data.data || []);
    } catch (error) {
      if (error.response?.status === 401) showAuthError();
      setBusinessRecordsError(error.response?.data?.message || "Unable to refresh business records.");
    } finally {
      setBusinessRecordsLoading(false);
    }
  };

  const associateHistorySponsor = associateHistoryViewing
    ? getBusinessHistorySponsor(associateHistoryViewing.associate)
    : null;

  return (
    <>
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

        <nav className="relative mt-5 min-h-0 flex-1 overflow-y-auto scrollbar-hide px-4 pb-5" aria-label="Main menu">
          <p className="mb-3 px-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-blue-200/70">Menu</p>
          <ul className="space-y-2">
            {menu.map(({ id, label, Icon }) => {
              const active = view === id || (id === "manage-rank" && (view === "update-rank" || view === "rank-master"));
              if (id === "manage-business") {
                const businessViews = ["business", "business-history"];
                const businessActive = businessViews.includes(view);
                return (
                  <li key={id}>
                    <button type="button" onClick={() => setBusinessMenuOpen((open) => !open)} aria-expanded={businessMenuOpen} className={`group flex w-full items-center gap-3 rounded-2xl px-3.5 py-3 text-left text-sm font-bold transition ${businessActive ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white" : "text-blue-100 hover:bg-white/10 hover:text-white"}`}><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10"><Icon size={18} /></span>{label}<LuChevronDown size={16} className={`ml-auto transition ${businessMenuOpen ? "rotate-180" : ""}`} /></button>
                    {businessMenuOpen && <ul className="ml-12 mt-1 space-y-1 border-l border-white/20 pl-3">{[{ id: "business", label: "Business History" }, { id: "business-history", label: "Ass.wise Report" }].map((item) => <li key={item.id}><button type="button" onClick={() => { setView(item.id); setSidebarOpen(false); }} aria-current={view === item.id ? "page" : undefined} className={`w-full rounded-lg px-3 py-2 text-left text-sm font-semibold ${view === item.id ? "bg-white/20 text-white" : "text-blue-100 hover:bg-white/10"}`}>{item.label}</button></li>)}</ul>}
                  </li>
                );
              }
              if (id === "manage-catalog") {
                const catalogViews = ["brand-master", "category-master", "subcategory-master", "product-catalog"];
                const catalogActive = catalogViews.includes(view);
                return (
                  <li key={id}>
                    <button type="button" onClick={() => setCatalogMenuOpen((open) => !open)} aria-expanded={catalogMenuOpen} className={`group flex w-full items-center gap-3 rounded-2xl px-3.5 py-3 text-left text-sm font-bold transition ${catalogActive ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white" : "text-blue-100 hover:bg-white/10 hover:text-white"}`}>
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10"><Icon size={18} /></span>{label}
                      <LuChevronDown size={16} className={`ml-auto transition ${catalogMenuOpen ? "rotate-180" : ""}`} />
                    </button>
                    {catalogMenuOpen && <ul className="ml-12 mt-1 space-y-1 border-l border-white/20 pl-3">{[
                      { id: "brand-master", label: "Brand Master" },
                      { id: "category-master", label: "Category Master" },
                      { id: "subcategory-master", label: "Subcategory Master" },
                      { id: "product-catalog", label: "Product Catalog" },
                    ].map((item) => <li key={item.id}><button type="button" onClick={() => { setView(item.id);
                     setSidebarOpen(false); }} aria-current={view === item.id ? "page" : undefined} className={`w-full rounded-lg px-3 py-2 text-left text-sm font-semibold ${view === item.id ? "bg-white/20 text-white" : "text-blue-100 hover:bg-white/10"}`}>{item.label}</button></li>)}</ul>}
                  </li>
                );
              }
              if (id === "manage-rank") return (
                <li key={id}>
                  <button type="button" onClick={() => setRankMenuOpen((open) => !open)} aria-expanded={rankMenuOpen} className={`group flex w-full items-center gap-3 rounded-2xl px-3.5 py-3 text-left text-sm font-bold transition ${active ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white" : "text-blue-100 hover:bg-white/10 hover:text-white"}`}><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10"><Icon size={18} /></span>{label}<LuChevronDown size={16} className={`ml-auto transition ${rankMenuOpen ? "rotate-180" : ""}`} /></button>
                  {rankMenuOpen && <ul className="ml-12 mt-1 space-y-1 border-l border-white/20 pl-3">{[{ id: "update-rank", label: "Update Rank" }, { id: "rank-master", label: "Rank Master" }].map((item) => <li key={item.id}><button type="button" onClick={() => { setView(item.id); setSidebarOpen(false); }} aria-current={view === item.id ? "page" : undefined} className={`w-full rounded-lg px-3 py-2 text-left text-sm font-semibold ${view === item.id ? "bg-white/20 text-white" : "text-blue-100 hover:bg-white/10"}`}>{item.label}</button></li>)}</ul>}
                  </li>
              );
              return (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => {
                      setView(id);
                      if (id === "our-team") {
                        setOurTeamStack([]);
                        setOurTeamPage(1);
                        setOurTeamSearch("");
                      }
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
              <h1 className="text-lg font-black tracking-tight text-blue-950 sm:text-xl">Dashboard</h1>
            </div>

            <div className="relative" ref={profileRef}>
              <button type="button" onClick={() => setProfileOpen((open) => !open)} aria-haspopup="menu" aria-expanded={profileOpen} className="group flex cursor-pointer items-center gap-2.5 rounded-full border border-slate-200 bg-white py-1 pl-1 pr-3 shadow-sm transition hover:border-orange-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200/50">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/30"><LuUser size={18} /></span>
                <span className="hidden text-sm font-bold text-blue-950 sm:block">Admin</span>
                <LuChevronDown size={16} className={`text-slate-400 transition ${profileOpen ? "rotate-180 text-orange-500" : ""}`} />
              </button>
              {profileOpen && (
                <div role="menu" className="absolute right-0 z-50 mt-2 w-60 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-2xl shadow-black/20">
                  <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-sm font-black text-white">{(admin?.empName || admin?.name)?.trim()?.[0]?.toUpperCase() || "A"}</span>
                    <div className="min-w-0 leading-tight">
                      <p className="truncate text-sm font-extrabold text-blue-950">{admin?.empName || admin?.name || "Admin"}</p>
                      <p className="truncate text-xs text-slate-500">{admin?.empEmail || admin?.email || ""}</p>
                    </div>
                  </div>
                  <button type="button" role="menuitem" onClick={goLogin} className="flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left text-sm font-bold text-rose-500 transition hover:bg-rose-500/10">
                    <LuLogOut size={17} /> Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {/* =====================================================
              OVERVIEW
          ===================================================== */}
          {view === "business-history" && (
            <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm" aria-label="Associate business history">
              <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
                <h2 className="text-xl font-black text-blue-950">Associate Wise Report</h2>
                <p className="mt-1 text-sm text-slate-500">Business totals by associate. Open View History to inspect every transaction.</p>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-700">Datewise Search</h3>
                    <div className="grid grid-cols-2 gap-3">
                    <label className="min-w-0 space-y-1.5">
                      <span className="text-xs font-bold text-slate-700">From</span>
                      <input type="date" value={associateReportDateFrom} onChange={(event) => setAssociateReportDateFrom(event.target.value)} className={inputClass} />
                    </label>
                    <label className="min-w-0 space-y-1.5">
                      <span className="text-xs font-bold text-slate-700">To</span>
                      <input type="date" value={associateReportDateTo} min={associateReportDateFrom || undefined} onChange={(event) => setAssociateReportDateTo(event.target.value)} className={inputClass} />
                    </label>
                    </div>
                  </div>
                  <div className="flex w-full items-center gap-2 sm:w-auto">
                    <button
                      type="button"
                      onClick={refreshManageBusiness}
                      disabled={businessRecordsLoading}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl
                     border border-red-300 bg-white px-3 py-2 text-xs font-extrabold text-red-500 transition-all 

                      hover:bg-red-200 disabled:cursor-wait disabled:opacity-60 cursor-pointer duration-100 active:scale-85"
                    >
                      <LuRefreshCw size={16} className={businessRecordsLoading ? "animate-spin" : ""} />
                      Refresh
                    </button>
                    <ExportButtons title="Associate_Wise_Business_Report" data={associateReportExportData} />
                  </div>
                </div>
              </div>
              {businessRecordsLoading ? <p className="px-6 py-12 text-center text-sm font-medium text-slate-500">Loading business history...</p> : businessRecordsError ? <p role="alert" className="px-6 py-12 text-center text-sm font-semibold text-rose-600">{businessRecordsError}</p> : (
                <div className="overflow-x-auto"><table className="w-full min-w-[1050px] text-center text-sm">
                  <thead className="bg-slate-50 text-[11px] font-extrabold uppercase tracking-wider text-slate-500"><tr><th className="px-4 py-3"># </th><th className="px-4 py-3">Sponsor ID / Name</th><th className="px-4 py-3">Associate ID / Name</th><th className="px-4 py-3">Bis Amt</th>
                  <th className="px-4 py-3">Bis Value</th>
                  {/* <th className="px-4 py-3">Business Status </th> */}
                <th className="px-4 py-3">Action</th></tr></thead>
                  <tbody className="divide-y divide-slate-100">{businessHistorySummaries.length === 0 ? <tr><td colSpan={7} className="px-6 py-14 text-center text-sm text-slate-500">No associate business history found.</td></tr> : businessHistorySummaries.map((summary, index) => {
                    const associate = summary.associate;
                    const sponsor = getBusinessHistorySponsor(associate);
                    const statuses = [...new Set(summary.records.map((record) => record.businessStatus || "Pending"))];
                    return <tr key={String(associate._id || associate.id)} className="transition hover:bg-orange-50/40"><td className="px-4 py-3.5 font-bold text-slate-600">{index + 1}</td>
                    <td className="px-4 py-3.5"><p className="font-bold text-orange-600">{sponsor.id}</p>
                    <p className="mt-1 font-extrabold text-blue-950">{sponsor.name}</p></td>
                    <td className="px-4 py-3.5"><p className="font-bold text-orange-600">{associate.referralID || "?"}</p>
                    <p className="mt-1 font-extrabold text-blue-950">{associate.name || "?"}</p></td>
                    <td className="px-4 py-3.5 font-semibold text-slate-700">{"\u20B9"}{summary.businessAmount.toLocaleString("en-IN")}</td>
                    <td className="px-4 py-3.5 font-bold text-emerald-700">{summary.businessValue.toLocaleString("en-IN")}</td>
                    {/* <td className="px-4 py-3.5"><div className="flex flex-wrap justify-center gap-1.5">{statuses.map((status) => <span key={status} className={`rounded-full px-2.5 py-1 text-xs font-extrabold ${status === "Approved" ? "bg-emerald-50 text-emerald-700" : status === "Rejected" ? "bg-rose-50 text-rose-700" : status === "Cancelled" ? "bg-slate-100 text-slate-600" : "bg-amber-50 text-amber-700"}`}>{status}</span>)}</div></td> */}
                    <td className="px-4 py-3.5"><button type="button" onClick={() => setAssociateHistoryViewing(summary)} className="inline-flex items-center gap-1.5 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-bold
                     text-blue-700 transition hover:bg-blue-100
                    cursor-pointer"><LuEye size={14} /> View History  </button></td></tr>;
                  })}</tbody>
                </table></div>
              )}
            </section>
          )}
          {view === "business" && (
            <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
             <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">

  <div className="w-full lg:max-w-xl">
    
    <div className="flex items-center justify-between gap-3">
      <h2 className="text-xl font-black tracking-tight text-blue-950">
        Business History
      </h2>
      <button
        type="button"
        onClick={refreshManageBusiness}
        disabled={businessRecordsLoading}
        className="inline-flex shrink-0 items-center justify-center gap-2 cursor-pointer rounded-xl border
         border-red-300 bg-white px-3 py-2 text-xs font-extrabold text-red-500
          hover:bg-red-100 disabled:cursor-wait disabled:opacity-60 transition-all duration-100 active:scale-90"
      >
        <LuRefreshCw
          size={16}
          className={businessRecordsLoading ? "animate-spin" : ""}
        />
        Refresh
      </button>
    </div>

    <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
      <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-700">
        Datewise Search
      </h3>

      <div className="grid grid-cols-2 gap-3">
        <label className="min-w-0 space-y-1.5">
          <span className="text-xs font-bold text-slate-700">From</span>
          <input
            type="date"
            value={businessDateFrom}
            onChange={(event) => setBusinessDateFrom(event.target.value)}
            className={inputClass}
          />
        </label>

        <label className="min-w-0 space-y-1.5">
          <span className="text-xs font-bold text-slate-700">To</span>
          <input
            type="date"
            value={businessDateTo}
            min={businessDateFrom || undefined}
            onChange={(event) => setBusinessDateTo(event.target.value)}
            className={inputClass}
          />
        </label>
      </div>
    </div>
  </div>

  {/* Buttons on the right side */}
  {/* Buttons on the right side */}
<div className="grid w-full grid-cols-2 items-center gap-2 lg:w-auto lg:ml-auto">

  <button
    type="button"
    onClick={() => {
      setBusinessEditing(null);
      setBusinessAssociateQuery("");
      setBusinessAssociateId("");
      setShowBusinessForm(true);
    }}
    className="inline-flex w-full min-w-0 items-center justify-center gap-1 cursor-pointer whitespace-nowrap rounded-xl 
    bg-gradient-to-r from-orange-500 to-amber-500 px-1 py-2.5 text-[11px] font-extrabold sm:px-2 sm:text-xs
     text-white shadow-lg shadow-orange-500/20 transition-all hover:-translate-y-0.5 duration-200 active:scale-90"   
  >
    <LuPlus size={17} />
    Add Business  
  </button>

    <button
      type="button"
      onClick={() => {
        setBusinessImportFile(null);
        setBusinessImportCategory("");
        setShowBusinessImport(true);
      }}
      className="inline-flex w-full min-w-0 items-center justify-center gap-1 cursor-pointer 
      whitespace-nowrap rounded-xl border border-blue-200 bg-blue-50 px-1 py-2.5 text-[11px]
       font-extrabold text-blue-700 transition-all hover:bg-blue-100 sm:px-2 sm:text-xs duration-200  active:scale-90"
    >
      Import Business
    </button>

</div>
</div>
 <section className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5" aria-label="Sub companies">
                {bvSubCompanies.map(({ name, tag, Icon, bar, iconBox, glow, chip, value }) => (
                  <article key={name} onClick={() => setSelectedBusinessCompany(name)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") setSelectedBusinessCompany(name); }} role="button" tabIndex={0} aria-label={`View business records for ${name}`} className="group relative cursor-pointer overflow-hidden rounded-3xl bg-white p-4 shadow-lg shadow-slate-200/80 ring-1 ring-slate-100 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-slate-300/70">
                    <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${bar}`} />
                    <div className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-15 blur-2xl transition duration-300 group-hover:opacity-30 ${glow}`} />
                    <div className="relative flex items-start justify-between gap-3">
                      <span className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg transition duration-300 
                        group-hover:scale-110 group-hover:-rotate-6 ${iconBox}`}><Icon size={20} /></span>
                      <span className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider ${chip}`}>Sub company</span>
                    </div>
                    <h3 className="relative mt-3 text-base font-black tracking-tight text-blue-950">{name}</h3>
                    <p className="relative text-xs font-medium text-slate-500">{tag}</p>
                    <div className="relative mt-3 space-y-2 rounded-2xl bg-white px-4 py-3 border border-orange-200 
                     ">
                      
                      <div className="flex items-center justify-between gap-2 ">
                        <p className="inline-flex items-center justify-center rounded-full border border-amber-200 bg-amber-50 px-3 py-1 
                        text-3xl font-medium
                         text-amber-600 shadow-sm">  Bv  </p>
                      <p className={`whitespace-nowrap text-2xl font-bold  ${value}`}>{(businessTotalsByCompany[name]?.businessValue || 0).toLocaleString("en-IN")}</p></div>
                    </div>

                    <button type="button" onClick={(event) => { event.stopPropagation(); setSelectedBusinessCompany((current) => current === name ? "" : name); }} aria-expanded={selectedBusinessCompany === name} className="relative mt-3 inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-sky-600  
                     hover:text-orange-600">
                      {selectedBusinessCompany === name ? "Hide History" : "View History"}
                      <LuChevronDown size={15} className={`transition-transform ${selectedBusinessCompany === name ? "rotate-180" : ""}`} />
                    </button>
                  </article> 
                ))}
              </section>
                          {selectedBusinessCompany && <section className="mt-6 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm" aria-label="Business history records">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4"><div><h3 className="text-lg font-black text-blue-950">{selectedBusinessCompany ? `${selectedBusinessCompany} Business Records` : "Business Records"}</h3><p className="mt-1 text-xs font-medium text-slate-500">Showing this company within the selected date range.</p></div><button type="button" onClick={() => setSelectedBusinessCompany("")} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer">
                  Hide History </button></div>
                {businessRecordsLoading ? <p className="px-6 py-12 text-center text-sm font-medium text-slate-500">Loading business records...</p> : businessRecordsError ? <p role="alert" className="px-6 py-12 text-center text-sm font-semibold text-rose-600">{businessRecordsError}</p> : (
                  <div className="overflow-x-auto"><table className="w-full min-w-[1140px] text-center text-sm">
                    <thead className="bg-slate-50 text-[11px] font-extrabold uppercase tracking-wider text-slate-500"><tr><th className="px-4 py-3">SN</th><th className="px-4 py-3">Sponsor</th><th className="px-4 py-3">Associate</th><th className="px-4 py-3">Bis Amt</th><th className="px-4 py-3">
                      Bis Value</th>
                      {/* <th className="px-4 py-3">Bis Status</th> */}
                      {/* <th className="px-4 py-3">Bus Category</th> */}
                      {/* <th className="px-4 py-3">Bus Source</th> */}
                      {/* <th className="px-4 py-3">Bis Date</th> */}
                      <th className="px-4 py-3">Action</th></tr></thead>
                    <tbody className="divide-y divide-slate-100">{selectedBusinessRecordSummaries.length === 0 ? <tr><td colSpan={6} className="px-6 py-14 text-center text-sm text-slate-500">No business records found for this date range.</td></tr> : selectedBusinessRecordSummaries.map((summary, index) => {
                      const associate = summary.associate;
                      const sponsor = getBusinessHistorySponsor(associate);
                      return <tr key={String(associate._id || associate.id)} className="transition hover:bg-orange-50/40"><td className="px-4 py-3.5 font-bold text-orange-600">{index + 1}</td><td className="px-4 py-3.5"><p className="font-bold text-orange-600">{sponsor.id}</p><p className="mt-1 font-extrabold text-blue-950">{sponsor.name}</p></td><td className="px-4 py-3.5"><p className="font-bold text-orange-600">{associate.referralID || "?"}</p><p className="mt-1 font-extrabold text-blue-950">{associate.name || "?"}</p></td><td className="px-4 py-3.5 font-semibold text-slate-700">{"\u20B9"}{summary.businessAmount.toLocaleString("en-IN")}</td><td className="px-4 py-3.5 font-bold text-emerald-700">{summary.businessValue.toLocaleString("en-IN")}</td>
                      <td className="px-4 py-3.5"><button type="button" onClick={() => setAssociateHistoryViewing(summary)} className="inline-flex items-center gap-1.5 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700
                       transition hover:bg-blue-100 cursor-pointer"><LuEye size={14} /> View History</button></td></tr>;
                    })}</tbody>
                  </table></div> 
                )}
              </section>}
            </section>
          )}














          
          {view === "overview" && (
            <div className="space-y-8">
              <div className="grid gap-6 md:grid-cols-2">
                {/* <section className="group relative isolate flex flex-col justify-between overflow-hidden rounded-[2rem] border border-slate-200 bg-white px-6 py-5 text-slate-800 shadow-sm transition-shadow duration-300 sm:px-7 sm:py-5">
                  <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r bg-gradient-to-r from-orange-500 via-orange-400 to-red-500" />
                  <div className="pointer-events-none absolute -right-8 -top-8 -z-10 h-36 w-36 rounded-full bg-orange-400/30 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-orange-100 bg-orange-50 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-orange-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-orange-500" /> Dashboard
                    </span>
                    <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">Total <span className="text-orange-500">Team</span></h2>
                    
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5">
                    <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-slate-500">Associates</p>
                    <p className="text-2xl font-black text-blue-950">{totalAssociates}</p>
                  </div>
                </section> */}
                {/* <section className="group relative isolate flex flex-row items-center justify-between overflow-hidden rounded-[2rem] border border-slate-200 bg-white px-6 py-5 text-slate-800 shadow-sm transition-shadow duration-300 sm:px-7 sm:py-5">
  <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-orange-500 via-orange-400 to-red-500" />
  <div className="pointer-events-none absolute -right-8 -top-8 -z-10 h-36 w-36 rounded-full bg-orange-400/30 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />

  <div>
    <span className="inline-flex items-center gap-2 rounded-full border border-orange-100 bg-orange-50 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-orange-700">
      <span className="h-1.5 w-1.5 rounded-full bg-orange-500" /> Dashboard
    </span>
    <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">
      Total <span className="text-orange-500">Team</span>
    </h2>
  </div>

  <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5">
    <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-slate-500">Associates</p>
    <p className="text-2xl font-black text-blue-950">{totalAssociates}</p>
  </div>
</section> */}

<section className="group relative isolate flex flex-row items-center justify-between overflow-hidden rounded-[2rem] border border-slate-200 bg-white px-6 py-7 text-slate-800 shadow-sm transition-shadow duration-300 sm:px-7 sm:py-7">

  <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-orange-500 via-orange-400 to-red-500" />

  <div className="pointer-events-none absolute -right-8 -top-8 -z-10 h-36 w-36 rounded-full bg-orange-400/30 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />

  <div>
    <span className="inline-flex items-center gap-2 rounded-full border border-orange-100 bg-orange-50 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-orange-700">
      <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
      Dashboard
    </span>

    <h2 className="mt-3 text-xl font-black tracking-tight sm:text-2xl">
      Total <span className="text-orange-500">Team</span>
    </h2>
  </div>

  <div className="mt-0 flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2">

    <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-slate-500">
      Associates
    </p>

    <p className="text-lg font-black text-blue-950">
      {totalAssociates}
    </p>

  </div>

</section>
                {/* <section className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] bg-white p-5 shadow-lg shadow-slate-200/80 ring-1 ring-slate-100 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-300/70 sm:p-6" aria-label="Current month total BV for all associates">
                  <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-blue-500 via-blue-400 to-blue-800" />
                  <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-600 opacity-15 blur-2xl transition duration-300 group-hover:opacity-30" />
                  <div className="relative">
                    <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-orange-600">
                      <span className="h-2 w-2 rounded-full bg-orange-500" /> {currentMonthLabel}
                    </span>
                    <h2 className="mt-2 text-lg font-black tracking-tight text-blue-950 sm:text-xl">Current Month <span className="text-orange-500">Total BV</span></h2>
                    
                  </div>
                  <div className="relative mt-4 flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-2.5 ring-1 ring-slate-100">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-lg transition duration-300 group-hover:scale-110 group-hover:-rotate-6"><LuTrendingUp size={22} /></span>
                    <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
                      <p className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-slate-500">Associates total BV</p>
                      <p className="text-xl font-black tracking-tight text-orange-600 sm:text-2xl">{allAssociatesCurrentMonthBV.toLocaleString("en-IN")}</p>
                    </div>
                  </div>
                </section> */}
                <section
  className="group relative flex flex-row items-center justify-between gap-3 overflow-hidden rounded-[2rem]
   bg-white px-5 py-3 shadow-lg shadow-slate-200/80 ring-1 ring-slate-100 transition duration-300 hover:-translate-y-1 
  hover:shadow-2xl hover:shadow-slate-300/70 sm:px-6 sm:py-3"
  aria-label="Current month total BV for all associates"
>
  <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-blue-500 via-blue-400 to-blue-800" />

  <div className="pointer-events-none absolute -right-10 -top-10 h-32
   w-32 rounded-full bg-blue-600 opacity-15 blur-2xl transition duration-300 group-hover:opacity-30" />

  <div className="relative">
    <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-[11px] font-extrabold 
    uppercase tracking-wider text-orange-600">
      <span className="h-2 w-2 rounded-full bg-orange-500" />
      {currentMonthLabel}
    </span>

    <h2 className="mt-2 text-md font-black tracking-tight text-blue-950 sm:text-lg">
      Current Month <span className="text-orange-500">Total BV</span>
    </h2>
  </div>

  <div className="relative mt-0 flex items-center gap-2 rounded-2xl bg-slate-50 px-3 py-2 ring-1 ring-slate-100">

    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-lg transition duration-300 group-hover:scale-110 group-hover:-rotate-6">
      <LuTrendingUp size={22} />
    </span>

    <div className="flex min-w-0 flex-1 flex-col gap-1">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs   font-extrabold  text-slate-500">ASSOCIATES TOTAL Bv</p>
        <p className="text-md font-black tracking-tight text-orange-600 sm:text-xl">{allAssociatesCurrentMonthBV.toLocaleString("en-IN")}</p>
      </div>
      {/* <div className="flex items-center justify-between gap-2">
        <p className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-slate-500">Total Associates business amount </p>
        <p className="text-sm font-black tracking-tight text-black">{"\u20B9"}{allAssociatesCurrentMonthBusinessAmount.toLocaleString("en-IN")}</p>
      </div> */}
    </div>

  </div>
</section>
              </div>
              <div className="relative mt-6 flex flex-col gap-3 overflow-hidden rounded-3xl bg-white p-5 shadow-lg shadow-slate-200/80 
              ring-1 ring-slate-100 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-orange-500 to-amber-400" />
                <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-orange-300/20 blur-2xl" />
                <div className="pointer-events-none absolute -bottom-16 right-24 h-36 w-36 rounded-full border-[28px] border-orange-100/60" />
                <div className="relative flex items-center gap-4 pl-2">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-lg shadow-orange-500/30"><LuBriefcase size={24} /></span>
                  <div className="leading-tight">
                    <h2 className="text-xl font-black tracking-tight text-blue-950 sm:text-2xl">Current Month <span className="text-orange-500">Business Summary</span></h2>
                    <p className="mt-1 text-sm font-medium text-slate-500">Business volume of every VNEX sub company across all associates.</p>
                  </div>
                </div>
                <span className="relative inline-flex w-fit items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-600 ring-1 ring-orange-100">{currentMonthLabel}</span>
              </div>

              <section className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5" aria-label="Sub companies">
                {bvSubCompanies.map(({ name, tag, Icon, bar, iconBox, glow, chip, value }) => (
                  <article key={name} className="group relative overflow-hidden rounded-3xl bg-white p-5 shadow-lg shadow-slate-200/80 ring-1 ring-slate-100 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-slate-300/70">
                    <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${bar}`} />
                    <div className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-15 blur-2xl transition duration-300 group-hover:opacity-30 ${glow}`} />
                    <div className="relative flex items-start justify-between gap-3">
                      <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition duration-300 group-hover:scale-110 group-hover:-rotate-6 ${iconBox}`}><Icon size={24} /></span>
                      <span className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider ${chip}`}>Sub company</span>
                    </div>
                    <h3 className="relative mt-4 text-lg font-black tracking-tight text-blue-950">{name}</h3>
                    <p className="relative text-xs font-medium text-slate-500">{tag}</p>
                    <div className="relative mt-5 space-y-2 rounded-2xl bg-white  px-4 py-3 border border-orange-200  ">

                      {/* <div className="flex items-center justify-between gap-2"><p className="text-[10px]  font-bold uppercase text-slate-400">Associates business amount</p><p className="whitespace-nowrap text-sm font-black text-slate-700">{"\u20B9"}{(currentMonthBusinessTotalsByCompany[name]?.businessAmount || 0).toLocaleString("en-IN")}</p></div> */}
                    <div className="flex items-center justify-between gap-2 ">
                        <p className="inline-flex items-center justify-center rounded-full border border-amber-200 bg-amber-50 px-3 py-1 
                        text-3xl font-medium
                         text-amber-600 shadow-sm">  Bv  </p>
                      <p className={`whitespace-nowrap text-2xl font-bold  ${value}`}>
                        {(businessTotalsByCompany[name]?.businessValue || 0).toLocaleString("en-IN")}</p></div>
                    </div>





                    <button type="button" onClick={() => setExpandedCompany(expandedCompany === name ? null : name)} aria-expanded={expandedCompany === name} className="relative mt-4 flex cursor-pointer items-center gap-2 text-sm font-bold text-sky-600 hover:text-orange-600">
                      {expandedCompany === name ? "Hide details" : "View details"}
                      <LuChevronDown size={16} className={`transition-transform ${expandedCompany === name ? "rotate-180" : ""}`} />
                    </button>
                    {expandedCompany === name && (
                      <div className="relative mt-3 rounded-xl border border-slate-100 bg-slate-50 p-3 text-sm text-slate-600">
                        <p><span className="font-bold">Business:</span> {name}</p>
                        <p className="mt-1"><span className="font-bold">Category:</span> {tag}</p>
                        <p className="mt-1"><span className="font-bold">Current month business amount, all associates:</span> {"\u20B9"}{(currentMonthBusinessTotalsByCompany[name]?.businessAmount || 0).toLocaleString("en-IN")}</p>
                        <p className="mt-1"><span className="font-bold">Current month business value, all associates:</span> {(currentMonthBusinessTotalsByCompany[name]?.businessValue || 0).toLocaleString("en-IN")}</p>
                      </div>
                    )}
                  </article>
                ))}
              </section>

            </div>
          )}

          {/* =====================================================
              EMPLOYEES
          ===================================================== */}
          {view === "associates" && (
            <section aria-label="Associates">
              {/* <div className="flex items-center gap-3">
                <span className="h-9 w-1.5 rounded-full bg-gradient-to-b from-orange-500 to-amber-400" />
                <div className="leading-tight">
                  <h2 className="text-2xl font-black tracking-tight text-blue-950 sm:text-3xl">Manage <span className="text-orange-500">Associates</span></h2>
                  <p className="text-sm font-medium text-slate-500">Registered Associates list</p>
                </div>
              </div> */}
              <section aria-labelledby="associate-overview-title">
                <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-orange-500">Your network</p>
                    <h3 id="associate-overview-title" className="mt-1 text-xl font-black tracking-tight text-blue-950 sm:text-2xl">Associate overview</h3>
                  </div>
                  {/* <button type="button" onClick={() => setView("associates")} className="flex cursor-pointer items-center gap-2 rounded-xl border border-blue-100 bg-white px-4 py-2.5 text-sm font-extrabold text-blue-800 shadow-sm transition hover:border-orange-200 hover:text-orange-600">
                    Manage associates <span aria-hidden="true">?</span>
                  </button> */}
                </div>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {[
                    { label: "Total associates", value: totalAssociates, Icon: LuUsers, tone: "text-blue-700", icon: "bg-blue-50 text-blue-700", topBorder: "border-t-blue-500" },
                    { label: "Active associates", value: activeAssociateCount, Icon: LuUserCheck, tone: "text-emerald-700", icon: "bg-emerald-50 text-emerald-700", topBorder: "border-t-emerald-500" },
                    { label: "Disabled associates", value: disabledAssociateCount, Icon: LuUserX, tone: "text-rose-700", icon: "bg-rose-50 text-rose-700", topBorder: "border-t-rose-500" },
                  ].map(({ label, value, Icon, tone, icon, topBorder }) => (
                    <article key={label} className={`group rounded-2xl border border-slate-200/80 border-t-4 ${topBorder} bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-200/60`}>
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-xs font-bold text-slate-500">{label}</p>
                          <p className={`mt-2 text-3xl font-black tracking-tight ${tone}`}>{value}</p>
                        </div>
                        <span className={`flex h-11 w-11 items-center justify-center rounded-xl transition group-hover:scale-105 ${icon}`}><Icon size={21} /></span>
                      </div>
                    </article>
                  ))}
                  <article className="rounded-2xl border border-emerald-100 border-t-4 border-t-orange-500 bg-gradient-to-br from-emerald-50 to-white p-5 shadow-sm">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-bold text-slate-500">Network active</p>
                        <p className=" mt-2 text-3xl font-black tracking-tight text-emerald-700"> {activeAssociatePercent}%</p>
                      </div>
                      <span className="text-xs font-extrabold text-emerald-700">{activeAssociateCount} / {totalAssociates}</span>
                    </div>
                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-emerald-100" role="progressbar" aria-valuenow={activeAssociatePercent} aria-valuemin={0} aria-valuemax={100} aria-label="Active associates">
                      <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-700" style={{ width: `${activeAssociatePercent}%` }} />
                    </div>
                    <p className="mt-2 text-[11px] font-semibold text-slate-500">
                      {totalAssociates === 0 ? "No associates registered yet." : `${disabledAssociateCount} ${disabledAssociateCount === 1 ? "associate" : "associates"} currently disabled`}
                    </p>
                  </article>
                </div>
              </section>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                <span className="hidden h-9 w-1.5 rounded-full bg-gradient-to-b from-orange-500 to-amber-400 sm:block" />
                <div className="leading-tight">
                  <h2 className="text-2xl font-black tracking-tight text-blue-950 sm:text-3xl">Manage <span className="text-orange-500">Associates</span></h2>
                  <p className="text-sm font-medium text-slate-500">Registered Associates list</p>
                </div>

              </div>
             
              <section className="mt-6 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm" aria-label="Associate users">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
                  <h3 className="text-base font-black text-blue-950">Associates list</h3>
                  <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-extrabold text-orange-600 ring-1 ring-orange-100">{associates.length}</span>
                  <div className="w-full sm:ml-auto sm:w-auto">
                    <ExportButtons data={associateExportData} />
                  </div>
                </div>
                <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
                  <label className="relative block max-w-md">
                    <span className="sr-only">Search associates</span>
                    <LuSearch size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input type="search" value={associateSearch} onChange={(event) => { setAssociateSearch(event.target.value); setAssociatePage(1); }} placeholder="Search by associate ID, name, email, contact, or status" className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-100" />
                  </label>
                </div>
                {associatesLoading ? (
                  <p className="px-6 py-12 text-center text-sm font-medium text-slate-500">Loading associates...</p>
                ) : associatesError ? (
                  <p role="alert" className="px-6 py-12 text-center text-sm font-semibold text-rose-600">{associatesError}</p>
                ) : (
                  <>
                  {ranksError && <p role="alert" className="border-b border-rose-100 bg-rose-50 px-5 py-3 text-sm font-semibold text-rose-700 sm:px-6">
                    Unable to load rank options: {ranksError}</p>}
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[1200px] text-left text-sm">
                      <thead className="bg-slate-50 text-center text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                        <tr>
                          <th className="px-5 py-3 sm:px-5">#</th>
                          <th className="px-4 py-3">Sponser</th>
                          <th className="px-5 py-3 sm:px-6">Associate</th>
                          <th className="px-4 py-3">Mobile</th>
                          <th className="px-4 py-3">Email</th>
                          <th className="px-4 py-3">Date of Joining</th>
                          <th className="px-4 py-3">Status</th>
                          <th className="px-4 py-3">Aadhaar</th>
                          <th className="px-4 py-3">Rank</th>
                          <th className="px-5 py-3 text-center sm:px-6">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredAssociates.length === 0 ? (
                          <tr><td colSpan={10} className="px-6 py-12 text-center text-sm text-slate-500">{associates.length === 0 ? "No associates found." : "No matching associates found."}</td></tr>
                        ) : visibleAssociates.map((associate, index) => (
                          <tr key={associate.id || associate._id || index} className="transition hover:bg-orange-50/40">
                            <td className="px-5 py-3.5 font-semibold text-slate-500 sm:px-6">{(currentAssociatePage - 1) * associatesPerPage + index + 1}</td>
                            <td className="px-4 py-3.5"><p className="font-bold text-orange-600">{associate.referredBy || admin?.empCode?.replace(/^EMP/i, "VIE") || "ADMIN"}</p><p className="mt-1 font-extrabold text-blue-950">{associatesByReferralId.get(String(associate.referredBy || "").trim().toUpperCase())?.name || associates.find((person) => String(person.id || person._id || "").trim() === String(associate.referredBy || "").trim())?.name || (associate.referredBy ? "Name not found" : admin?.empName || admin?.name || "Admin")}</p></td>
                            <td className="px-5 py-3.5 sm:px-6"><p className="font-bold text-orange-600">{associate.referralID || "-"}</p><p className="mt-1 font-extrabold text-blue-950">{associate.name || "-"}</p></td>
                            <td className="px-4 py-3.5 font-medium text-slate-600">{associate.contact_no || " "}</td>
                            <td className="px-4 py-3.5 font-medium text-slate-600">{associate.email || " "}</td>
                            
                            <td className="whitespace-nowrap px-4 py-3.5 font-medium text-slate-600">{formatDate(associate.dateOfOperation || associate.createdAt)}</td>
                                                        <td className="px-4 py-3.5"><StatusBadge status={associate.status || "Active"} /></td>
                            <td className="px-4 py-3.5 font-medium text-slate-600">{associate.aadhaar_no || "-"}</td>
                                                        <td className="px-4 py-3.5"><span className="inline-flex min-w-16 justify-center rounded-full
                                                         bg-orange-50 px-3 py-1.5 text-xs font-extrabold text-red-700">{ranks.find((rank) => String(rank.rank_id) === String(getAssociateRankValue(associate)))?.rankPercentage != null ? `${ranks.find((rank) => String(rank.rank_id) === String(getAssociateRankValue(associate))).rankPercentage}%` : "Unassigned"}</span></td>
                                                        <td className="px-5 py-3.5 sm:px-6"><div className="flex items-center justify-end gap-2">
                              <button type="button" onClick={() => { setAssociateModalMode("view"); setAssociateToEdit(associate); }}
                            
                                  className="flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-blue-100
                                   bg-blue-50 px-2 py-1.5 text-xs font-bold text-blue-700 transition
                                   hover:bg-blue-100"
                                > <LuEye size={14} />View details</button>
                              <button type="button" onClick={() => { setAssociateModalMode("edit"); setAssociateToEdit(associate); }} className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-orange-100 bg-orange-50 px-3 py-1.5 text-xs font-bold text-orange-600 transition hover:bg-orange-100">
                                <LuPencil size={14} /> Edit
                              </button>
                            </div></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {filteredAssociates.length > 0 && (
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:px-6">
                      <p className="text-sm text-slate-500">Showing {(currentAssociatePage - 1) * associatesPerPage + 1} of {filteredAssociates.length} associates</p>
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => setAssociatePage((page) => Math.max(1, page - 1))} disabled={currentAssociatePage === 1} className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"><LuChevronLeft size={16} /> Previous</button>
                        <span className="px-2 text-sm font-semibold text-slate-600">Page {currentAssociatePage} of {totalAssociatePages}</span>
                        <button type="button" onClick={() => setAssociatePage((page) => Math.min(totalAssociatePages, page + 1))} disabled={currentAssociatePage === totalAssociatePages} className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40">Next <LuChevronRight size={16} /></button>
                      </div>
                    </div>
                  )}
                  </>
                )}
              </section>
            </section>
          )}

          {view === "rank-master" && (
            <section className="space-y-6" aria-label="Rank Master">
              <div className="flex flex-wrap items-center bg-white p-4 rounded-xl justify-between gap-4">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-orange-500">Configuration</p>
                  <h2 className="mt-1 text-2xl font-black tracking-tight text-blue-950 sm:text-3xl">Rank Master</h2>
                  <p className="mt-1 text-sm font-medium text-slate-500">Manage rank levels, percentages, and promotion targets.</p>
                </div>
                <button type="button" onClick={() => { setRankEditing(null); setRankForm({ rankName: "", rankPercent: "", promotion_target: "" }); setShowRankForm(true); setRanksError(""); }} className="flex items-center gap-2 rounded-xl
                cursor-pointer bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5">
                  <LuPlus size={17} /> Add Rank
                </button>
              </div>

              {showRankForm && (
                <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
                  <form onSubmit={handleRankSave} role="dialog" aria-modal="true" aria-labelledby="add-rank-title" className="my-auto w-full max-w-2xl rounded-2xl border border-slate-100 bg-white p-5 shadow-2xl sm:p-6">
                    <div className="mb-5 flex items-center justify-between gap-4">
                      <h3 id="add-rank-title" className="text-lg font-black text-blue-950">{rankEditing ? "Edit Rank" : "Add Rank"}</h3>
                      <button type="button" aria-label="Close rank form" onClick={() => { setShowRankForm(false); setRankEditing(null); setRanksError(""); }} className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"><LuX size={18} /></button>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block space-y-1.5"><span className={labelClass}>Rank Name</span>
                      
                      <input type="text" required value={rankForm.rankName} onChange={(event) => setRankForm((current) => ({ ...current, rankName: event.target.value }))} className={inputClass} placeholder="Enter rank name" />
                      </label>
                      <label className="block space-y-1.5"><span className={labelClass}>Rank Percentage</span>
                        <input type="number" min="0" step="any" required value={rankForm.rankPercent} onChange={(event) => setRankForm((current) => ({ ...current, rankPercent: event.target.value }))} className={inputClass} placeholder="Enter percentage" />
                      </label>
                      <label className="block space-y-1.5 sm:col-span-2">
                        <span className={labelClass}>Promotion Target</span><input type="text" min="0" step="1" 
                        value={rankForm.promotion_target}
                         onChange={(event) => setRankForm((current) => ({ ...current, promotion_target: event.target.value }))} 
                         className={inputClass} placeholder="Enter promotion target" /></label>
                    </div>
                    {ranksError && <p role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{ranksError}</p>}
                    <div className="mt-6 flex justify-end gap-3">
                      <button type="button" onClick={() => { setShowRankForm(false); setRankEditing(null); setRanksError(""); }} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-600 cursor-pointer">Cancel</button>
                      <button type="submit" disabled={rankSaving} className="rounded-xl bg-blue-900 px-5 py-2.5 text-sm font-extrabold text-white disabled:cursor-wait disabled:opacity-60 cursor-pointer">{rankSaving ? "Saving..." : rankEditing ? "Update Rank" : "Save Rank"}</button>
                    </div>
                  </form>
                </div>
              )}

              <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm" aria-label="Rank records">
                {ranksLoading ? <p className="px-6 py-12 text-center text-sm font-medium text-slate-500">Loading ranks...</p> : ranksError && !showRankForm ? <p role="alert" className="px-6 py-12 text-center text-sm font-semibold text-rose-600">{ranksError}</p> : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[900px] text-left text-sm">
                      <thead className="bg-slate-50 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                        <tr><th className="px-5 py-3">Rank No.</th><th className="px-4 py-3">Rank Name</th>
                      {/* <th className="px-4 py-3">Percentage ID</th> */}
                      <th className="px-4 py-3">Rank Percentage</th><th className="px-4 py-3">Promotion Target</th>
                      <th className="px-4 py-3">Created</th>
                      {/* <th className="px-4 py-3">Updated</th> */}
                      <th className="px-4 py-3">Actions</th></tr></thead>
                      <tbody className="divide-y divide-slate-100">
                        {ranks.length === 0 ? <tr><td colSpan={7} className="px-6 py-14 text-center text-sm text-slate-500">No ranks have been added yet.</td>
                        </tr> : ranks.map((rank) => <tr key={rank._id || rank.rank_id} className="hover:bg-orange-50/40"><td className="px-5 py-3.5 font-bold text-blue-950">{rank.rank_id}</td>
                        <td className="px-4 py-3.5 font-extrabold text-blue-950">{rank.rankName}</td>
                        {/* <td className="px-4 py-3.5 font-medium text-slate-600">{rank.percentage_id}</td> */}
                        <td className="px-4 py-3.5 font-bold text-emerald-700">{rank.rankPercentage}%</td>
                        <td className="px-4 py-3.5 font-medium text-slate-600">{rank.promotion_target}</td>
                        <td className="whitespace-nowrap px-4 py-3.5 
                        font-medium text-slate-600">{formatDate(rank.createdAt)}</td>
                        {/* <td className="whitespace-nowrap px-4 py-3.5 font-medium
                         text-slate-600">{formatDate(rank.updatedAt)}</td> */}
                         <td className="px-4 py-3.5"><button type="button" onClick={() => { setRankEditing(rank); setRankForm({ rankName: rank.rankName || "", rankPercent: String(rank.rankPercentage ?? 4), promotion_target: String(rank.promotion_target ?? "") }); setRanksError(""); setShowRankForm(true); }} className="flex items-center gap-1.5 rounded-lg border border-orange-100 bg-orange-50 px-3 py-1.5 text-xs font-bold text-orange-600 transition hover:bg-orange-100"><LuPencil size={14} /> Edit</button></td></tr>)}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </section>
          )}

          {view === "update-rank" && (
            <section aria-label="Update Rank">
              <div className="flex items-center mt-5 gap-3">
                <span className="h-9 w-1.5 rounded-full bg-gradient-to-b from-orange-500 to-amber-400" />
                <div className="leading-tight">
                  <h2 className="text-2xl font-black tracking-tight text-blue-950 sm:text-3xl">Update <span className="text-orange-500">Rank</span></h2>
                  <p className="text-sm font-medium text-slate-500">Manage associate rank assignments.</p>
                </div>
              </div>

              <section className="mt-6 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm" aria-label="Associates for rank update">
                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
                  <h3 className="text-base font-black text-blue-950">Associates list</h3>
                  <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-extrabold text-orange-600 ring-1 ring-orange-100">{associates.length}</span>
                </div>
                {associatesLoading ? (
                  <p className="px-6 py-12 text-center text-sm font-medium text-slate-500">Loading associates...</p>
                ) : associatesError ? (
                  <p role="alert" className="px-6 py-12 text-center text-sm font-semibold text-rose-600">{associatesError}</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[1100px] text-left text-sm">
                      <thead className="bg-slate-50 text-center text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                        <tr>
                          <th className="px-5 py-3 sm:px-6">#</th><th className="px-4 py-3">Sponser</th>
                          <th className="px-5 py-3 sm:px-6">Associate</th>
                          <th className="px-4 py-3">Mobile</th>
                          <th className="px-4 py-3">Date of Joining</th>
                          <th className="px-4 py-3">Status</th>
                          <th className="px-4 py-3">Rank</th><th className="px-5 py-3 text-center sm:px-6">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredAssociates.length === 0 ? (
                          <tr><td colSpan={8} className="px-6 py-12 text-center text-sm text-slate-500">{associates.length === 0 ? "No associates found." : "No matching associates found."}</td></tr>
                        ) : visibleAssociates.map((associate, index) => (
                          <tr key={getId(associate) || index} className="transition hover:bg-orange-50/40">
                            <td className="px-5 py-3.5 font-semibold text-slate-500 sm:px-6">{(currentAssociatePage - 1) * associatesPerPage + index + 1}</td>
                            <td className="px-4 py-3.5"><p className="font-bold text-orange-600">{associate.referredBy || admin?.empCode?.replace(/^EMP/i, "VIE") || "ADMIN"}</p><p className="mt-1 font-extrabold text-blue-950">{associatesByReferralId.get(String(associate.referredBy || "").trim().toUpperCase())?.name || associates.find((person) => String(getId(person) || "").trim() === String(associate.referredBy || "").trim())?.name || (associate.referredBy ? "Name not found" : admin?.empName || admin?.name || "Admin")}</p></td>
                            <td className="px-5 py-3.5 sm:px-6"><p className="font-bold text-orange-600">{associate.referralID || "?"}</p><p className="mt-1 font-extrabold text-blue-950">{associate.name || "?"}</p></td>
                            <td className="px-4 py-3.5 font-medium text-slate-600">{associate.contact_no || "?"}</td>
                            <td className="whitespace-nowrap px-4 py-3.5 font-medium text-slate-600">{formatDate(associate.dateOfOperation || associate.createdAt)}</td>
                            <td className="px-4 py-3.5"><StatusBadge status={associate.status || "Active"} /></td>
                            <td className="px-4 py-3.5"><select aria-label={`Rank for ${associate.name || associate.referralID}`} value={getAssociateRankValue(associate)} onChange={(event) => handleAssociateRankChange(associate, event.target.value)}
                             disabled={ranksLoading || Boolean(ranksError) || Boolean(associateRankSaving[getId(associate)])}
                              className="w-fit rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 disabled:cursor-wait disabled:bg-slate-50"><option value="">{ranksLoading ? "Loading ranks..." : ranksError ? "Ranks unavailable" : "Unassigned"}</option>{ranks.map((rank) => <option key={rank.rank_id} value={rank.rank_id}>{rank.rankPercentage}% ({rank.rankName})</option>)}</select></td>
                            <td className="px-5 py-3.5 sm:px-6"><div className="flex items-center justify-center"><button type="button" onClick={() => viewAssociateDetails(associate)} className="flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs
                             font-bold text-blue-700 transition hover:bg-blue-100"><LuEye size={14} /> View details</button></div></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </section>
          )}
          {view === "our-team" && (
            <section className="space-y-6" aria-label="All team">
              <div className="flex flex-wrap rounded-3xl items-end bg-white p-6 justify-between gap-4">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-orange-500">Sponser network</p>
                  <h2 className="mt-1 text-2xl font-black tracking-tight text-blue-950 sm:text-3xl">All Team</h2>
                  <p className="mt-1 text-sm font-medium text-slate-500">Browse each associate's team by selecting their row.</p>
                </div>
                <div className="rounded-xl bg-blue-50 px-5 py-3 text-center ring-1 ring-slate-100">
                  <p className="text-xs font-bold text-slate-500">Uplying Name</p>
                  <p className="mt-1 font-extrabold text-blue-950 ">{currentTeamOwner?.name || admin?.empName || admin?.name || "All Associates"}</p>
                  {currentTeamOwner?.referralID && <p className="text-xs font-bold text-orange-600">{currentTeamOwner.referralID}</p>}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { label: "Total team members", value: currentTeamNetwork.length, Icon: LuUsers, color: "bg-blue-50 text-blue-700" },
                  { label: "Active members", value: currentTeamNetwork.filter((associate) => String(associate.status ?? "active").toLowerCase() === "active").length, Icon: LuUserCheck, color: "bg-emerald-50 text-emerald-700" },
                  { label: "Disabled members", value: currentTeamNetwork.filter((associate) => String(associate.status ?? "active").toLowerCase() !== "active").length, Icon: LuUserX, color: "bg-rose-50 text-rose-700" },
                ].map(({ label, value, Icon, color }) => (
                  <article key={label} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div><p className="text-sm font-bold text-slate-500">{label}</p><p className="mt-2 text-3xl font-black text-blue-950">{value}</p></div>
                    <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}><Icon size={21} /></span>
                  </article>
                ))}
              </div>

              <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm" aria-label="Team members">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5 sm:p-6">
                  <div>
                    <h3 className="text-lg font-black text-blue-950">{currentTeamOwner ? `People Sponsor by ${currentTeamOwner.name || currentTeamOwner.referralID}` : "Top level team members"}</h3>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
                      <button type="button" onClick={() => { setOurTeamStack([]); setOurTeamPage(1); setOurTeamSearch(""); }} className="font-bold text-orange-600 hover:underline">All Team </button>
                      {ourTeamStack.map((associate, index) => (
                        <span key={getId(associate) || associate.referralID} className="flex items-center gap-2 text-slate-400 "> / 
                           <button type="button" onClick={() => { setOurTeamStack(ourTeamStack.slice(0, index + 1)); setOurTeamPage(1); setOurTeamSearch(""); }} className="font-bold text-orange-600 hover:underline cursor-pointer">{associate.name || associate.referralID}</button>
                        </span>
                      ))}
                    </div>
                  </div>
                  <label className="relative block w-full sm:max-w-xs">
                    <span className="sr-only">Search team members</span>
                    <LuSearch size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input type="search" value={ourTeamSearch} onChange={(event) => { setOurTeamSearch(event.target.value); setOurTeamPage(1); }} placeholder="Search this team..." className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100" />
                  </label>
                  <div className="w-full sm:w-auto">
                    <ExportButtons data={teamExportData} title={`Team Network - ${currentTeamOwner?.name || admin?.empName || admin?.name || "Admin"}`} />
                  </div>
                </div>

                {associatesLoading ? (
                  <p className="px-6 py-12 text-center text-sm font-medium text-slate-500">Loading team members...</p>
                ) : associatesError ? (
                  <p role="alert" className="px-6 py-12 text-center text-sm font-semibold text-rose-600">{associatesError}</p>
                ) : (
                  <>
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[1100px] text-left text-sm">
                        <thead className="bg-slate-50 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                          <tr><th className="px-5 py-3">Sponsor</th><th className="px-4 py-3">Associate</th>
                          <th className="px-4 py-3">Contact</th>
                          {/* <th className="px-4 py-3">Email</th> */}
                          <th className="px-4 py-3">Status</th><th className="px-4 py-3">Joining date</th>
                          <th className="px-4 py-3">Rank</th></tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {visibleTeamMembers.length === 0 ? (
                            <tr><td colSpan={7} className="px-6 py-14 text-center text-sm text-slate-500">{associates.length ? "No team members at this level." : "No associates registered yet."}</td></tr>
                          ) : visibleTeamMembers.map((associate) => {
                            const childCount = teamCountsBySponsor[String(associate.referralID || "").trim().toUpperCase()] || 0;
                            const sponsorName = associatesByReferralId.get(String(associate.referredBy || "").trim().toUpperCase())?.name || admin?.empName || admin?.name || "Not available";
                            return (
                              <tr key={getId(associate) || associate.referralID} role="button" tabIndex={0} onClick={() => { setOurTeamStack((stack) => [...stack, associate]); setOurTeamPage(1); setOurTeamSearch(""); }} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setOurTeamStack((stack) => [...stack, associate]); setOurTeamPage(1); setOurTeamSearch(""); } }} className="cursor-pointer transition hover:bg-orange-50/50 focus:bg-orange-50 focus:outline-none">
                                <td className="px-5 py-3.5"><p className="font-bold text-orange-600">{associate.referredBy || admin?.empCode?.replace(/^EMP/i, "VIE") || "ADMIN"}</p><p className="mt-1 font-bold text-blue-950">{sponsorName}</p></td>
                                <td className="px-4 py-3.5"><p className="font-bold text-orange-600">{associate.referralID || "-"}</p><p className="mt-1 font-extrabold text-blue-950">{associate.name || "-"}</p><p className="mt-1 text-xs font-medium text-slate-500">{childCount} registered under this member</p></td>
                                <td className="px-4 py-3.5 font-medium text-slate-600">{associate.contact_no || "-"}</td>
                                {/* <td className="px-4 py-3.5 font-medium text-slate-600">{associate.email || "-"}</td> */}
                                <td className="px-4 py-3.5"><StatusBadge status={associate.status || "Active"} /></td>
                                <td className="whitespace-nowrap px-4 py-3.5 font-medium text-slate-600">{formatDate(associate.dateOfOperation || associate.createdAt)}</td>
                                <td className="px-4 py-3.5"><span className="inline-flex min-w-16 justify-center rounded-full bg-orange-50 px-3 py-1.5 text-xs font-extrabold text-red-700">{ranks.find((rank) => String(rank.rank_id) === String(getAssociateRankValue(associate)))?.rankPercentage != null ? `${ranks.find((rank) => String(rank.rank_id) === String(getAssociateRankValue(associate))).rankPercentage}%` : "Unassigned"}</span></td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                    {filteredTeamMembers.length > 0 && (
                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-4">
                        <p className="text-sm text-slate-500">Showing {(currentTeamPage - 1) * teamMembersPerPage + 1} of {filteredTeamMembers.length} associates</p>
                        <div className="flex items-center gap-2">
                          <button type="button" onClick={() => setOurTeamPage((page) => Math.max(1, page - 1))} disabled={currentTeamPage === 1} className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"><LuChevronLeft size={16} /> Previous</button>
                          <span className="px-2 text-sm font-semibold text-slate-600">Page {currentTeamPage} of {totalTeamPages}</span>
                          <button type="button" onClick={() => setOurTeamPage((page) => Math.min(totalTeamPages, page + 1))} disabled={currentTeamPage === totalTeamPages} className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40">Next <LuChevronRight size={16} /></button>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </section>
            </section>
          )}

          {view === "employees" && (
            <>
              {/* <div className="flex items-center gap-3">
                <span className="h-9 w-1.5 rounded-full bg-gradient-to-b from-orange-500 to-amber-400" />
                <div className="leading-tight">
                  <h2 className="text-2xl font-black tracking-tight text-blue-950 sm:text-3xl">
                    Employee <span className="text-orange-500">Registration</span>
                  </h2>
                  <p className="text-sm font-medium text-slate-500">Register and manage your team.</p>
                </div>
              </div> */}
              <section aria-labelledby="employee-overview-title">
                <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                  
                  
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-orange-500">Your team</p>
                    <h3 id="employee-overview-title" className="mt-1 text-xl font-black tracking-tight text-blue-950 sm:text-2xl">Employee overview</h3>
                  </div>
                  {/* <button type="button" onClick={() => setView("employees")} className="flex cursor-pointer items-center gap-2 rounded-xl border border-blue-100 bg-white px-4 py-2.5 text-sm font-extrabold text-blue-800 shadow-sm transition hover:border-orange-200 hover:text-orange-600">
                    Manage employees <span aria-hidden="true">?</span>
                  </button> */}
                </div>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {[
                    { label: "Total employees", value: totalEmployees, Icon: LuUsers, tone: "text-blue-700", icon: "bg-blue-50 text-blue-700", topBorder: "border-t-blue-500" },
                    { label: "Active employees", value: activeCount, Icon: LuUserCheck, tone: "text-emerald-700", icon: "bg-emerald-50 text-emerald-700", topBorder: "border-t-emerald-500" },
                    { label: "Disabled employees", value: disabledCount, Icon: LuUserX, tone: "text-rose-700", icon: "bg-rose-50 text-rose-700", topBorder: "border-t-rose-500" },
                  ].map(({ label, value, Icon, tone, icon, topBorder }) => (
                    <article key={label} className={`group rounded-2xl border border-slate-200/80 border-t-4 ${topBorder} bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-200/60`}>
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-xs font-bold text-slate-500">{label}</p>
                          <p className={`mt-2 text-3xl font-black tracking-tight ${tone}`}>{value}</p>
                        </div>
                        <span className={`flex h-11 w-11 items-center justify-center rounded-xl transition group-hover:scale-105 ${icon}`}><Icon size={21} /></span>
                      </div>
                    </article>
                  ))}
                  <article className="rounded-2xl border border-emerald-100 border-t-4 border-t-orange-500 bg-gradient-to-br from-emerald-50 to-white p-5 shadow-sm">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-bold text-slate-500">Team active</p>
                        <p className="mt-2 text-3xl font-black tracking-tight text-emerald-700">{activePercent}%</p>
                      </div>
                      <span className="text-xs font-extrabold text-emerald-700">{activeCount} / {totalEmployees}</span>
                    </div>
                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-emerald-100" role="progressbar" aria-valuenow={activePercent} aria-valuemin={0} aria-valuemax={100} aria-label="Active employees">
                      <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-700" style={{ width: `${activePercent}%` }} />
                    </div>
                    <p className="mt-2 text-[11px] font-semibold text-slate-500">
                      {totalEmployees === 0 ? "No employees registered yet." : `${disabledCount} ${disabledCount === 1 ? "employee" : "employees"} currently disabled`}
                    </p>
                  </article>
                </div>
              </section>

<div className="flex items-center mt-5 gap-3">
                <span className="h-9 w-1.5 rounded-full bg-gradient-to-b from-orange-500 to-amber-400" />
                <div className="leading-tight">
                  <h2 className="text-2xl font-black tracking-tight text-blue-950 sm:text-3xl">
                    Employee <span className="text-orange-500">Registration</span>
                  </h2>
                  <p className="text-sm font-medium text-slate-500">Register and manage your team.</p>
                </div>
                
              </div>
              <section className="mt-6 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm" aria-label="Employees">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-base font-black text-blue-950">Employees list</h3>
                    <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-extrabold text-orange-600 ring-1 ring-orange-100">{employees.length}</span>
                  </div>

                  <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
                    <ExportButtons data={employeeExportData} />
                    <button
                    type="button"
                    onClick={() => setFormModal({ mode: "add" })}
                    className="flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-4
                     py-2.5 text-sm font-extrabold text-white shadow-lg shadow-orange-500/25 transition-all duration-200 active:scale-90
                      hover:-translate-y-0.5 
                     hover:shadow-xl hover:shadow-orange-500/30 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200"
                  > 
                    <LuPlus size={18} /> Add New Employee
                  </button>
                  </div>
                </div>

                <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
                  <label className="relative block max-w-md">
                    <span className="sr-only">Search employees</span>
                    <LuSearch size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="search"
                      value={employeeSearch}
                      onChange={(event) => { setEmployeeSearch(event.target.value); setEmployeePage(1); }}
                      placeholder="Search by employee ID, name, role, mobile, email, or status"
                      className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                    />
                  </label>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[900px] text-left text-sm">
                    <thead className="text-center">
                      <tr className="bg-slate-50 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                        <th className="px-5 py-3 sm:px-6">#</th>
                        <th className="px-4 py-3">VIE Code</th>
                        <th className="px-4 py-3">Name</th>
                        <th className="px-4 py-3">Role</th>
                        <th className="px-4 py-3">Contact</th>
                        <th className="px-4 py-3">Email</th>
                        <th className="px-4 py-3">Joining date</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-5 py-3 text-center sm:px-6">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredEmployees.length === 0 ? (
                        <tr>
                          <td colSpan={9} className="px-6 py-14 text-center">
                            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-500">
                              <LuUserPlus size={22} />
                            </span>
                            <p className="mt-3 text-sm font-bold text-blue-950">{employees.length === 0 ? "No employees registered yet" : "No matching employees found"}</p>
                            <p className="mt-1 text-xs text-slate-500">{employees.length === 0 ? "Click Add New Employee to register the first one." : "Try a different search."}</p>
                          </td>
                        </tr>
                      ) : (
                        visibleEmployees.map((emp, i) => (
                          <tr key={getId(emp) ?? i} className="transition hover:bg-orange-50/40">
                            <td className="px-5 py-3.5 font-bold text-slate-400 sm:px-6">{(currentEmployeePage - 1) * employeesPerPage + i + 1}</td>
                            <td className="px-4 py-3.5 font-bold text-orange-600">{emp.empCode?.replace(/^EMP/i, "VIE") || "-"}</td>
                            <td className="px-4 py-3.5"><span className="font-extrabold text-blue-950">{emp.empName}</span></td>
                            <td className="px-4 py-3.5 font-medium text-slate-600">{emp.memberType || "-"}</td>
                            <td className="px-4 py-3.5 font-medium text-slate-600">{emp.empMobile || "-"}</td>
                            <td className="px-4 py-3.5 font-medium text-slate-600">{emp.empEmail || "-"}</td>
                            <td className="whitespace-nowrap px-4 py-3.5 font-medium text-slate-600">{formatDate(emp.dateOfOperation || emp.createdAt)}</td>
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
                                  className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-orange-100
                                   bg-orange-50 px-3 py-1.5 text-xs font-bold text-orange-600 transition hover:bg-orange-100" >
                                  <LuPencil size={14} />  
                                    Edit   
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
                {filteredEmployees.length > 0 && (
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:px-6">
                    <p className="text-sm text-slate-500">
                      Showing {(currentEmployeePage - 1) * employeesPerPage + 1} of {filteredEmployees.length} employees
                    </p>
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={() => setEmployeePage((page) => Math.max(1, page - 1))} disabled={currentEmployeePage === 1} className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40">
                        <LuChevronLeft size={16} /> Previous
                      </button>
                      <span className="px-2 text-sm font-semibold text-slate-600">Page {currentEmployeePage} of {totalEmployeePages}</span>
                      <button type="button" onClick={() => setEmployeePage((page) => Math.min(totalEmployeePages, page + 1))} disabled={currentEmployeePage === totalEmployeePages} className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40">
                        Next <LuChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                )}
              </section>
            </>
          )}
          {["brand-master", "category-master", "subcategory-master", "product-catalog"].includes(view) && (
            <section className="space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-4 rounded-xl bg-white p-4">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-orange-600">Manage Catalog</p>
                  <h2 className="mt-1 text-2xl font-black text-blue-950">{{
                    "brand-master": "Brand Master",
                    "category-master": "Category Master",
                    "subcategory-master": "Subcategory Master",
                    "product-catalog": "Product Catalog",
                  }[view]}</h2>
                  {view === "brand-master" && <p className="mt-1 text-sm font-medium text-slate-500">Create and browse product brands.</p>}
                  {view === "category-master" && <p className="mt-1 text-sm font-medium text-slate-500">Create and browse product categories.</p>}
                  {view === "subcategory-master" && <p className="mt-1 text-sm font-medium text-slate-500">Organize subcategories under their parent categories.</p>}
                  {view === "product-catalog" && <p className="mt-1 text-sm font-medium text-slate-500">
                    Manage products, prices, stock, and product details.</p>}
                </div>
                {view === "brand-master" && <button type="button" onClick={() => { setBrandEditing(null); setBrandForm({ brandName: "", description: "", image: "", status: "Active" }); setBrandsError(""); setShowBrandForm(true); }} className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5"><LuPlus size={17} /> Add Brand</button>}
                {view === "category-master" && <button type="button" onClick={() => { setCategoryEditing(null); setCategoryForm({ title: "", description: "", image: "", status: "Active" }); setCategoriesError(""); setShowCategoryForm(true); }} className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5"><LuPlus size={17} /> Add Category</button>}
                {view === "subcategory-master" && <button type="button" onClick={() => { setSubCategoryEditing(null); setSubCategoryForm({ category: "", title: "", description: "", image: "", status: "Active" }); setSubCategoriesError(""); setShowSubCategoryForm(true); }} className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5"><LuPlus size={17} /> Add Subcategory</button>}
                {view === "product-catalog" && <button type="button" onClick={() => 
                  { setProductEditing(null); setProductFiles([null, null, null]); setProductsError(""); 
                  setProductForm({ category: "", subCategory: "", brand: "", pro_Name: "", pro_description: "", pro_mrp: "", pro_selling_price: "", pro_quantity: "", specifications: "", status: "Active" }); setShowProductForm(true); }} className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5"><LuPlus size={17} /> Add Product</button>}
              </div>

              {view === "brand-master" && <>
                {showBrandForm && <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
                  <form onSubmit={handleBrandSave} role="dialog" aria-modal="true" aria-labelledby="brand-form-title" className="my-auto w-full max-w-2xl rounded-2xl border border-slate-100 bg-white p-5 shadow-2xl sm:p-6">
                    <div className="mb-5 flex items-center justify-between gap-4"><h3 id="brand-form-title" className="text-lg font-black text-blue-950">{brandEditing ? "Edit Brand" : "Add Brand"}</h3><button type="button" aria-label="Close brand form" onClick={() => { setShowBrandForm(false); setBrandEditing(null); setBrandsError(""); }} className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"><LuX size={18} /></button></div>
                    <div className="grid gap-4">
                      <label className="block space-y-1.5"><span className={labelClass}>Brand Name</span><input type="text" required maxLength={100} value={brandForm.brandName} onChange={(event) => setBrandForm((current) => ({ ...current, brandName: event.target.value }))} className={inputClass} placeholder="Enter brand name" /></label>
                      <label className="block space-y-1.5"><span className={labelClass}>Description</span><textarea rows={3} value={brandForm.description} onChange={(event) => setBrandForm((current) => ({ ...current, description: event.target.value }))} className={inputClass} placeholder="Describe this brand" /></label>
                      <label className="block space-y-1.5"><span className={labelClass}>Brand Image</span>{brandForm.image && <img src={brandForm.image} alt="Brand preview" className="mb-2 h-24 w-24 rounded-xl border border-slate-200 object-cover" />}<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" required={!brandForm.image} onChange={(event) => { const file = event.target.files?.[0]; if (!file) return; if (file.size > 2 * 1024 * 1024) { event.target.value = ""; Swal.fire({ title: "Image too large", text: "Choose an image smaller than 2 MB.", icon: "warning" }); return; } const reader = new FileReader(); reader.onload = () => setBrandForm((current) => ({ ...current, image: String(reader.result || "") })); reader.onerror = () => Swal.fire({ title: "Unable to read image", text: "Choose another image.", icon: "error" }); reader.readAsDataURL(file); }} className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:text-xs file:font-bold file:text-blue-700 hover:file:bg-blue-100" /></label>
                      {brandEditing && <label className="block space-y-1.5"><span className={labelClass}>Status</span><select value={brandForm.status} onChange={(event) => setBrandForm((current) => ({ ...current, status: event.target.value }))} className={inputClass}><option value="Active">Active</option><option value="Inactive">Inactive</option></select></label>}
                    </div>
                    {brandsError && <p role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{brandsError}</p>}
                    <div className="mt-6 flex justify-end gap-3"><button type="button" onClick={() => { setShowBrandForm(false); setBrandEditing(null); setBrandsError(""); }} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-600">Cancel</button><button type="submit" disabled={brandSaving} className="rounded-xl bg-blue-900 px-5 py-2.5 text-sm font-extrabold text-white disabled:cursor-wait disabled:opacity-60">{brandSaving ? "Saving..." : brandEditing ? "Update Brand" : "Save Brand"}</button></div>
                  </form>
                </div>}
                <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm" aria-label="Brand records">
                  <div className="border-b border-slate-100 p-4 sm:px-5"><label className="relative block w-full sm:max-w-md"><span className="sr-only">Search brands</span><LuSearch size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input type="search" value={brandSearch} onChange={(event) => { setBrandSearch(event.target.value); setBrandPage(1); }} placeholder="Search by ID, name, description, or status" className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-100" /></label></div>
                  {brandsLoading ? <p className="px-6 py-12 text-center text-sm font-medium text-slate-500">Loading brands...</p> : brandsError && !showBrandForm ? <p role="alert" className="px-6 py-12 text-center text-sm font-semibold text-rose-600">{brandsError}</p> : <>
                    <div className="overflow-x-auto"><table className="w-full min-w-[900px] text-left text-sm"><thead className="bg-slate-50 text-[11px] font-extrabold uppercase tracking-wider text-slate-500"><tr><th className="px-5 py-3">BID</th><th className="px-4 py-3">Image</th><th className="px-4 py-3">Name</th><th className="px-4 py-3">Description</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Action</th></tr></thead>
                      <tbody className="divide-y divide-slate-100">{visibleBrands.length === 0 ? <tr><td colSpan={6} className="px-6 py-14 text-center text-sm text-slate-500">{brands.length ? "No brands match your search." : "No brands have been added yet."}</td></tr> : visibleBrands.map((brand) => <tr key={brand._id || brand.brandId} className="transition hover:bg-orange-50/40"><td className="px-5 py-3.5 font-bold text-orange-500">{brand.brandId || "?"}</td><td className="px-4 py-3.5">{brand.image ? <img src={brand.image} alt={brand.brandName || "Brand"} className="h-12 w-12 rounded-lg border border-slate-200 object-cover" /> : "?"}</td><td className="px-4 py-3.5 font-extrabold text-blue-950">{brand.brandName || "?"}</td><td className="max-w-sm px-4 py-3.5 font-medium text-slate-600">{brand.description || "?"}</td><td className="px-4 py-3.5"><span className={`rounded-full px-2.5 py-1 text-xs font-extrabold ${String(brand.status).toLowerCase() === "active" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{brand.status || "Active"}</span></td><td className="px-4 py-3.5"><button type="button" onClick={() => { setBrandEditing(brand); setBrandForm({ brandName: brand.brandName || "", description: brand.description || "", image: brand.image || "", status: brand.status || "Active" }); setBrandsError(""); setShowBrandForm(true); }} className="flex items-center gap-1.5 rounded-lg border border-orange-100 bg-orange-50 px-3 py-1.5 text-xs font-bold text-orange-600 transition hover:bg-orange-100"><LuPencil size={14} /> Edit</button></td></tr>)}</tbody>
                    </table></div>
                    {filteredBrands.length > 0 && <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:px-6"><p className="text-sm text-slate-500">Showing {(currentBrandPage - 1) * brandsPerPage + 1}?{Math.min(currentBrandPage * brandsPerPage, filteredBrands.length)} of {filteredBrands.length} brands</p><div className="flex items-center gap-2"><button type="button" onClick={() => setBrandPage((page) => Math.max(1, page - 1))} disabled={currentBrandPage === 1} className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"><LuChevronLeft size={16} /> Previous</button><span className="px-2 text-sm font-semibold text-slate-600">Page {currentBrandPage} of {totalBrandPages}</span><button type="button" onClick={() => setBrandPage((page) => Math.min(totalBrandPages, page + 1))} disabled={currentBrandPage === totalBrandPages} className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40">Next <LuChevronRight size={16} /></button></div></div>}
                  </>}
                </section>
              </>}

              {view === "category-master" && <>
                {showCategoryForm && <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
                  <form onSubmit={handleCategorySave} role="dialog" aria-modal="true" aria-labelledby="add-category-title" className="my-auto w-full max-w-2xl rounded-2xl border border-slate-100 bg-white p-5 shadow-2xl sm:p-6">
                    <div className="mb-5 flex items-center justify-between gap-4">
                      <h3 id="add-category-title" className="text-lg font-black text-blue-950">{categoryEditing ? "Edit Category" : "Add Category"}</h3>
                      <button type="button" aria-label="Close category form" onClick={() => { setShowCategoryForm(false); setCategoryEditing(null); setCategoriesError(""); }} className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"><LuX size={18} /></button>
                    </div>
                    <div className="grid gap-4">
                      <label className="block space-y-1.5"><span className={labelClass}>Category Title</span>
                      <input type="text" required maxLength={100} value={categoryForm.title} onChange={(event) => setCategoryForm((current) => ({ ...current, title: event.target.value }))} className={inputClass} placeholder="Enter category title" /></label>
                      <label className="block space-y-1.5"><span className={labelClass}>Description</span><textarea required rows={3} value={categoryForm.description} onChange={(event) => setCategoryForm((current) => ({ ...current, description: event.target.value }))} className={inputClass} placeholder="Describe this category" /></label>
                      <label className="block space-y-1.5"><span className={labelClass}>Category Image</span>
                        {categoryForm.image && <img src={categoryForm.image} alt="Category preview" className="mb-2 h-24 w-24 rounded-xl border border-slate-200 object-cover" />}
                        <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" required={!categoryForm.image} onChange={(event) => {
                          const file = event.target.files?.[0];
                          if (!file) return;
                          if (file.size > 2 * 1024 * 1024) {
                            event.target.value = "";
                            Swal.fire({ title: "Image too large", text: "Choose an image smaller than 2 MB.", icon: "warning" });
                            return;
                          }
                          const reader = new FileReader();
                          reader.onload = () => setCategoryForm((current) => ({ ...current, image: String(reader.result || "") }));
                          reader.onerror = () => Swal.fire({ title: "Unable to read image", text: "Choose another image.", icon: "error" });
                          reader.readAsDataURL(file);
                        }} className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:text-xs file:font-bold file:text-blue-700 hover:file:bg-blue-100" />
                      </label>
                      {categoryEditing && <label className="block space-y-1.5"><span className={labelClass}>Status</span><select value={categoryForm.status} onChange={(event) => setCategoryForm((current) => ({ ...current, status: event.target.value }))} className={inputClass}><option value="Active">Active</option><option value="Inactive">Inactive</option></select></label>}
                    </div>
                    {categoriesError && <p role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{categoriesError}</p>}
                    <div className="mt-6 flex justify-end gap-3">
                      <button type="button" onClick={() => { setShowCategoryForm(false); setCategoryEditing(null); setCategoriesError(""); }} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-600">Cancel</button>
                      <button type="submit" disabled={categorySaving} className="rounded-xl bg-blue-900 px-5 py-2.5 text-sm font-extrabold text-white disabled:cursor-wait disabled:opacity-60">{categorySaving ? "Saving..." : categoryEditing ? "Update Category" : "Save Category"}</button>
                    </div>
                  </form>
                </div>}

                <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm" aria-label="Category records">
                  <div className="border-b border-slate-100 p-4 sm:px-5">
                    <label className="relative block w-full sm:max-w-md">
                      <span className="sr-only">Search categories</span>
                      <LuSearch size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input type="search" value={categorySearch} onChange={(event) => { setCategorySearch(event.target.value); setCategoryPage(1); }} placeholder="Search by ID, name, description, or status" className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-100" />
                    </label>
                  </div>
                  {categoriesLoading ? <p className="px-6 py-12 text-center text-sm font-medium text-slate-500">Loading categories...</p> : categoriesError && !showCategoryForm ? <p role="alert" className="px-6 py-12 text-center text-sm font-semibold text-rose-600">{categoriesError}</p> : <>
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[1150px] text-left text-sm">
                        <thead className="bg-slate-50 text-[11px] font-extrabold uppercase tracking-wider text-slate-500"><tr>
                          <th className="px-5 py-3">Category ID</th><th className="px-4 py-3">Image</th><th className="px-4 py-3">Category</th>
                          <th className="px-4 py-3">Description</th>

                          {/* <th className="px-4 py-3">Created</th><th className="px-4 py-3">Created by</th><th className="px-4 py-3">Updated by</th> */}

                          <th className="px-4 py-3">Status</th><th className="px-4 py-3">Action</th></tr></thead>
                        <tbody className="divide-y divide-slate-100">
                          {visibleCategories.length === 0 ? <tr><td colSpan={9} className="px-6 py-14 text-center text-sm text-slate-500">{categories.length ? "No categories match your search." : "No categories have been added yet."}</td></tr> : visibleCategories.map((category) => <tr key={category._id || category.categoryID} className="transition hover:bg-orange-50/40">
                            <td className="px-5 py-3.5 font-bold text-orange-500">{category.categoryID || "?"}</td>
                            <td className="px-4 py-3.5">{category.image ? <img src={category.image} alt={category.title || "Category"} className="h-12 w-12 rounded-lg border border-slate-200 object-cover" /> : "?"}</td>
                            <td className="px-4 py-3.5 font-extrabold text-blue-950">{category.title || "?"}</td>
                            <td className="max-w-sm px-4 py-3.5 font-medium text-slate-600">{category.description || "?"}</td>
                            {/* <td className="whitespace-nowrap px-4 py-3.5 font-medium text-slate-600">{formatDate(category.createdAt)}</td>
                            <td className="px-4 py-3.5 font-medium text-slate-600">{employeeNameByCode.get(String(category.createdBy || "").trim().toUpperCase()) || category.createdBy || "?"}</td>
                            <td className="px-4 py-3.5 font-medium text-slate-600">{employeeNameByCode.get(String(category.updatedBy || "").trim().toUpperCase()) || category.updatedBy || "?"}</td> */}
                            <td className="px-4 py-3.5"><span className={`rounded-full px-2.5 py-1 text-xs font-extrabold ${String(category.status).toLowerCase() === "active" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{category.status || "Active"}</span></td>
                            <td className="px-4 py-3.5"><button type="button" onClick={() => { setCategoryEditing(category); setCategoryForm({ title: category.title || "", description: category.description || "", image: category.image || "", status: category.status || "Active" }); setCategoriesError(""); setShowCategoryForm(true); }} className="flex items-center gap-1.5 rounded-lg border border-orange-100 bg-orange-50 px-3 py-1.5 text-xs font-bold text-orange-600 transition hover:bg-orange-100"><LuPencil size={14} /> Edit</button></td>
                          </tr>)}
                        </tbody>
                      </table>
                    </div>
                    {filteredCategories.length > 0 && <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:px-6">
                      <p className="text-sm text-slate-500">Showing {(currentCategoryPage - 1) * categoriesPerPage + 1}?{Math.min(currentCategoryPage * categoriesPerPage, filteredCategories.length)} of {filteredCategories.length} categories</p>
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => setCategoryPage((page) => Math.max(1, page - 1))} disabled={currentCategoryPage === 1} className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"><LuChevronLeft size={16} /> Previous</button>
                        <span className="px-2 text-sm font-semibold text-slate-600">Page {currentCategoryPage} of {totalCategoryPages}</span>
                        <button type="button" onClick={() => setCategoryPage((page) => Math.min(totalCategoryPages, page + 1))} disabled={currentCategoryPage === totalCategoryPages} className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40">Next <LuChevronRight size={16} /></button>
                      </div>
                    </div>}
                  </>}
                </section>
              </>}

              {view === "subcategory-master" && <>
                {showSubCategoryForm && <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
                  <form onSubmit={handleSubCategorySave} role="dialog" aria-modal="true" aria-labelledby="subcategory-form-title" className="my-auto w-full max-w-2xl rounded-2xl border border-slate-100 bg-white p-5 shadow-2xl sm:p-6">
                    <div className="mb-5 flex items-center justify-between gap-4">
                      <h3 id="subcategory-form-title" className="text-lg font-black text-blue-950">{subCategoryEditing ? "Edit Subcategory" : "Add Subcategory"}</h3>
                      <button type="button" aria-label="Close subcategory form" onClick={() => { setShowSubCategoryForm(false); setSubCategoryEditing(null); setSubCategoriesError(""); }} className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"><LuX size={18} /></button>
                    </div>
                    <div className="grid gap-4">
                      <label className="block space-y-1.5"><span className={labelClass}>Category</span><select required value={subCategoryForm.category} onChange={(event) => setSubCategoryForm((current) => ({ ...current, category: event.target.value }))} className={inputClass}><option value="">Select a category</option>{categories.map((category) => <option key={category._id} value={category._id}>{category.categoryID} ? {category.title}</option>)}</select></label>
                      <label className="block space-y-1.5"><span className={labelClass}>Subcategory Name</span><input type="text" required value={subCategoryForm.title} onChange={(event) => setSubCategoryForm((current) => ({ ...current, title: event.target.value }))} className={inputClass} placeholder="Enter subcategory name" /></label>
                      <label className="block space-y-1.5"><span className={labelClass}>Description</span><textarea required rows={3} value={subCategoryForm.description} onChange={(event) => setSubCategoryForm((current) => ({ ...current, description: event.target.value }))} className={inputClass} placeholder="Describe this subcategory" /></label>
                      <label className="block space-y-1.5"><span className={labelClass}>Subcategory Image</span>
                        {subCategoryForm.image && <img src={subCategoryForm.image} alt="Subcategory preview" className="mb-2 h-24 w-24 rounded-xl border border-slate-200 object-cover" />}
                        <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" required={!subCategoryForm.image} onChange={(event) => {
                          const file = event.target.files?.[0];
                          if (!file) return;
                          if (file.size > 2 * 1024 * 1024) {
                            event.target.value = "";
                            Swal.fire({ title: "Image too large", text: "Choose an image smaller than 2 MB.", icon: "warning" });
                            return;
                          }
                          const reader = new FileReader();
                          reader.onload = () => setSubCategoryForm((current) => ({ ...current, image: String(reader.result || "") }));
                          reader.onerror = () => Swal.fire({ title: "Unable to read image", text: "Choose another image.", icon: "error" });
                          reader.readAsDataURL(file);
                        }} className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:text-xs file:font-bold file:text-blue-700 hover:file:bg-blue-100" />
                      </label>
                      {subCategoryEditing && <label className="block space-y-1.5"><span className={labelClass}>Status</span><select value={subCategoryForm.status} onChange={(event) => setSubCategoryForm((current) => ({ ...current, status: event.target.value }))} className={inputClass}><option value="Active">Active</option><option value="Inactive">Inactive</option></select></label>}
                    </div>
                    {subCategoriesError && <p role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{subCategoriesError}</p>}
                    <div className="mt-6 flex justify-end gap-3">
                      <button type="button" onClick={() => { setShowSubCategoryForm(false); setSubCategoryEditing(null); setSubCategoriesError(""); }} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-600 cursor-pointer">Cancel</button>
                      <button type="submit" disabled={subCategorySaving || categories.length === 0} className="rounded-xl cursor-pointer bg-blue-900 px-5 py-2.5 text-sm font-extrabold text-white disabled:cursor-wait disabled:opacity-60">{subCategorySaving ? "Saving..." : subCategoryEditing ? "Update Subcategory" : "Save Subcategory"}</button>
                    </div>
                  </form>
                </div>}

                <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm" aria-label="Subcategory records">
                  <div className="border-b border-slate-100 p-4 sm:px-5"><label className="relative block w-full sm:max-w-md"><span className="sr-only">Search subcategories</span><LuSearch size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input type="search" value={subCategorySearch} onChange={(event) => { setSubCategorySearch(event.target.value); setSubCategoryPage(1); }} placeholder="Search by ID, subcategory, category, or status" className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-100" /></label></div>
                  {subCategoriesLoading ? <p className="px-6 py-12 text-center text-sm font-medium text-slate-500">Loading subcategories...</p> : subCategoriesError && !showSubCategoryForm ? <p role="alert" className="px-6 py-12 text-center text-sm font-semibold text-rose-600">{subCategoriesError}</p> : <>
                    <div className="overflow-x-auto"><table className="w-full min-w-[1200px] text-center text-sm">
                      <thead className="bg-slate-50 text-[11px]  font-extrabold uppercase tracking-wider text-slate-500">
                        <tr><th className="px-5 py-3">Subcategory ID</th>
                      <th className="px-4 py-3">Category</th><th className="px-4 py-3">Image</th>
                      <th className="px-4 py-3">Subcategory</th><th className="px-4 py-3">Description</th>
                      {/* <th className="px-4 py-3">Created</th><th className="px-4 py-3">Created by</th>
                      <th className="px-4 py-3">Updated by</th> */}
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Action</th></tr></thead>
                      <tbody className="divide-y divide-slate-100">{visibleSubCategories.length === 0 ? <tr><td colSpan={10} className="px-6 py-14 text-center text-sm text-slate-500">{subCategories.length ? "No subcategories match your search." : "No subcategories have been added yet."}</td></tr> : visibleSubCategories.map((item) => <tr key={item._id || item.subCategoryID} className="transition hover:bg-orange-50/40">
                        <td className="px-5 py-3.5 font-bold text-orange-500">{item.subCategoryID || "?"}</td>
                        <td className="px-4 py-3.5"><p className="font-bold text-blue-950">{item.category?.title || "?"}</p>
                        {/* <p className="mt-1 text-xs font-semibold text-slate-500">{item.category?.categoryID || ""}</p> */}
                        </td>
                        <td className="px-4 py-3.5">{item.image ? <img src={item.image} alt={item.title || "Subcategory"} className="h-12 w-12 rounded-lg border border-slate-200 object-cover" /> : "?"}</td>
                        <td className="px-4 py-3.5 font-extrabold text-blue-950">{item.title || "?"}</td>
                        <td className="max-w-sm px-4 py-3.5 font-medium text-slate-600">{item.description || "?"}</td>
                        {/* <td className="whitespace-nowrap px-4 py-3.5 font-medium text-slate-600">{formatDate(item.createdAt)}</td>
                        <td className="px-4 py-3.5 font-medium text-slate-600">{item.createdBy || "?"}</td>
                        <td className="px-4 py-3.5 font-medium text-slate-600">{item.updatedBy || "?"}</td> */}
                        <td className="px-4 py-3.5"><span className={`rounded-full px-2.5 py-1 text-xs 
                          font-extrabold ${String(item.status).toLowerCase() === "active" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>
                          {item.status || "Active"}</span></td>
                        <td className="px-4 py-3.5"><button type="button" onClick={() => { setSubCategoryEditing(item); setSubCategoryForm({ category: item.category?._id || "", title: item.title || "", description: item.description || "", image: item.image || "", status: item.status || "Active" }); setSubCategoriesError(""); setShowSubCategoryForm(true); }} className="flex items-center gap-1.5 rounded-lg border border-orange-100 bg-orange-50 px-3 py-1.5 text-xs font-bold text-orange-600 transition hover:bg-orange-100"><LuPencil size={14} /> Edit</button></td>
                      </tr>)}</tbody>
                    </table></div>
                    {filteredSubCategories.length > 0 && <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:px-6"><p className="text-sm text-slate-500">Showing {(currentSubCategoryPage - 1) * subCategoriesPerPage + 1}?{Math.min(currentSubCategoryPage * subCategoriesPerPage, filteredSubCategories.length)} of {filteredSubCategories.length} subcategories</p><div className="flex items-center gap-2"><button type="button" onClick={() => setSubCategoryPage((page) => Math.max(1, page - 1))} disabled={currentSubCategoryPage === 1} className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"><LuChevronLeft size={16} /> Previous</button><span className="px-2 text-sm font-semibold text-slate-600">Page {currentSubCategoryPage} of {totalSubCategoryPages}</span><button type="button" onClick={() => setSubCategoryPage((page) => Math.min(totalSubCategoryPages, page + 1))} disabled={currentSubCategoryPage === totalSubCategoryPages} className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40">Next <LuChevronRight size={16} /></button></div></div>}
                  </>}
                </section>
              </>}

              {view === "product-catalog" && <>
                {showProductForm && <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
                  <form onSubmit={handleProductSave} role="dialog" aria-modal="true" aria-labelledby="product-form-title" className="my-auto w-full max-w-4xl rounded-2xl border border-slate-100 bg-white p-5 shadow-2xl sm:p-6">
                    <div className="mb-5 flex items-center justify-between gap-4">
                      <h3 id="product-form-title" className="text-lg font-black text-blue-950">{productEditing ? "Edit Product" : "Add Product"}</h3>
                      <button type="button" aria-label="Close product form" onClick={() => { setShowProductForm(false); setProductEditing(null); setProductFiles([null, null, null]); setProductsError(""); }} className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"><LuX size={18} /></button>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block space-y-1.5"><span className={labelClass}>Product Name</span>
                      <input type="text" placeholder="Enter Product Name" required value={productForm.pro_Name} onChange={(event) => setProductForm((current) => ({ ...current, pro_Name: event.target.value }))} className={inputClass} /></label>
                    
                      <label className="block space-y-1.5"><span className={labelClass}>Brand</span>
                      <select required value={productForm.brand} onChange={(event) => setProductForm((current) => 
                        ({ ...current, brand: event.target.value }))} className={inputClass} disabled={brandsLoading || Boolean(brandsError)}>
                          <option value="">{brandsLoading ? "Loading brands..." : brandsError ? "Brands unavailable" : brands.filter((brand) => 
                            String(brand.status || "Active").toLowerCase() !== "inactive").length ? "Select brand" : "No brands found"}</option>
                            {brands.filter((brand) => String(brand.status || "Active").toLowerCase() !== "inactive").map((brand) => <option key={brand._id}
                             value={brand._id}>{brand.brandName}</option>)}</select>{brandsError && <span role="alert" className="block text-xs 
                             font-semibold text-rose-600">{brandsError}</span>}{!brandsLoading && !brandsError && brands.filter((brand) => 
                             String(brand.status || "Active").toLowerCase() !== "inactive").length === 0 && 
                             <span className="block text-xs font-medium text-slate-500">Add an active brand in Brand Master first.</span>}
                             
                             </label>
                    
                    
                    
                      <label className="block space-y-1.5"><span className={labelClass}>Category</span><select required value={productForm.category} onChange={(event) => setProductForm((current) => ({ ...current, category: event.target.value, subCategory: "" }))} className={inputClass} disabled={categoriesLoading || Boolean(categoriesError)}><option value="">{categoriesLoading ? "Loading categories..." : categoriesError ? "Categories unavailable" : categories.length ? "Select category" : "No categories found"}</option>{categories.filter((category) => String(category.status || "Active").toLowerCase() !== "inactive").map((category) => <option key={category._id} value={category._id}>{category.title}</option>)}</select>{categoriesError && <span role="alert" className="block text-xs font-semibold text-rose-600">{categoriesError}</span>}{!categoriesLoading && !categoriesError && categories.length === 0 && <span className="block text-xs font-medium text-slate-500">Add a category in Category Master first.</span>}</label>
                      <label className="block space-y-1.5"><span className={labelClass}>Subcategory</span><select required value={productForm.subCategory} onChange={(event) => setProductForm((current) => ({ ...current, subCategory: event.target.value }))} className={inputClass} disabled={!productForm.category || subCategoriesLoading || Boolean(subCategoriesError)}><option value="">{subCategoriesLoading ? "Loading subcategories..." : subCategoriesError ? "Subcategories unavailable" : !productForm.category ? "Select a category first" : activeSubCategoriesForProduct.length ? "Select subcategory" : "No subcategories for this category"}</option>{activeSubCategoriesForProduct.map((item) => <option key={item._id} value={item._id}>{item.title}</option>)}</select>{subCategoriesError && <span role="alert" className="block text-xs font-semibold text-rose-600">{subCategoriesError}</span>}{productForm.category && !subCategoriesLoading && !subCategoriesError && activeSubCategoriesForProduct.length === 0 && <span className="block text-xs font-medium text-slate-500">Add a subcategory under this category first.</span>}
                      </label>
                       <label className="block space-y-1.5"><span className={labelClass}>Quantity</span><input type="text" required value={productForm.pro_quantity} onChange={(event) => setProductForm((current) => ({ ...current, pro_quantity: event.target.value }))} className={inputClass} placeholder="e.g. 25 pieces" /></label>
                      <label className="block space-y-1.5"><span className={labelClass}>MRP</span><input type="number" 
                      placeholder="Enter Price" min="0" step="0.01" required value={productForm.pro_mrp} onChange={(event) => setProductForm((current) => ({ ...current, pro_mrp: event.target.value }))} className={inputClass} /></label>
                      <label className="block space-y-1.5"><span className={labelClass}>Selling Price</span><input type="number" 
                     placeholder="Enter Selling Price" min="0" step="0.01" required  value={productForm.pro_selling_price} onChange={(event) => setProductForm((current) => ({ ...current, pro_selling_price: event.target.value }))} className={inputClass} /></label>
                      <label className="block space-y-1.5 sm:col-span-2"><span className={labelClass}>Description</span><textarea placeholder="write short description about product" required rows={3} value={productForm.pro_description} onChange={(event) => setProductForm((current) => ({ ...current, pro_description: event.target.value }))} className={inputClass} /></label>
                      <label className="block space-y-1.5 sm:col-span-2"><span className={labelClass}>Specifications</span><textarea rows={3} value={productForm.specifications}
                       onChange={(event) => setProductForm((current) => ({ ...current, specifications: event.target.value }))}
                        className={inputClass} placeholder="e.g. Color: Blue, Size: Large" />
                        {/* <span className="text-xs font-medium text-slate-500">Enter specifications as plain text.</span> */}
                        </label>
                      <label className="block space-y-1.5 sm:col-span-2"><span className={labelClass}>{productEditing ? "Replace Product Images" : "Product Images "}</span>
                        {productEditing && productFiles.every((file) => !file) && <div className="mb-2 flex flex-wrap gap-2">{(productEditing.images?.length ? productEditing.images : productEditing.image ? [productEditing.image] : []).map((src, index) => <img key={`${src}-${index}`} src={src} alt={`${productEditing.pro_Name} ${index + 1}`} className="h-16 w-16 rounded-lg border border-slate-200 object-cover" />)}</div>}
                        <div className="grid gap-3 sm:grid-cols-3">{[0, 1, 2].map((index) => <label key={index} className="block space-y-1.5"><span className="text-xs font-bold text-slate-600">Image {index + 1}</span><input type="file" accept="image/jpeg,image/png,image/webp,image/gif" required={!productEditing} onChange={(event) => {
                          const file = event.target.files?.[0] || null;
                          if (file && file.size > 2 * 1024 * 1024) {
                            event.target.value = "";
                            setProductFiles((current) => current.map((selected, slot) => slot === index ? null : selected));
                            setProductsError("Each product image must be smaller than 2 MB.");
                            return;
                          }
                          setProductsError("");
                          setProductFiles((current) => current.map((selected, slot) => slot === index ? file : selected));
                        }} className="block w-full text-xs text-slate-600 file:mr-2 file:rounded-lg file:border-0 file:bg-blue-50 file:px-2 file:py-2 file:text-[11px] file:font-bold file:text-blue-700 hover:file:bg-blue-100" />{productFiles[index]?.name && <span className="block truncate text-[11px] text-slate-500">{productFiles[index].name}</span>}</label>)}</div>
                      </label>
                      <label className="block space-y-1.5"><span className={labelClass}>Status</span><select
                       value={productForm.status} onChange={(event) => setProductForm((current) => ({ ...current, status: event.target.value }))} 
                       className={inputClass}><option value="Active">Active</option>
                      <option value="Inactive">Inactive</option></select></label>
                    </div>
                    {productsError && <p role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{productsError}</p>}
                    <div className="mt-6 flex justify-end gap-3"><button type="button" onClick={() => { setShowProductForm(false); setProductEditing(null); setProductFiles([null, null, null]); 
                    setProductsError(""); }} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold
                    cursor-pointer text-slate-600">Cancel</button><button type="submit" disabled={productSaving || categoriesLoading || subCategoriesLoading || Boolean(categoriesError) || Boolean(subCategoriesError) || categories.length === 0 || subCategories.length === 0} 
                    className="rounded-xl cursor-pointer bg-blue-900 px-5 py-2.5 text-sm font-extrabold text-white disabled:cursor-wait 
                    disabled:opacity-60">{productSaving ? "Saving..." : productEditing ? "Update Product" : "Save Product"}</button></div>
                  </form>
                </div>}

                {productViewing && <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4" onClick={() => setProductViewing(null)}>
                  <section role="dialog" aria-modal="true" aria-labelledby="product-view-title" onClick={(event) => event.stopPropagation()} className="my-auto max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-100 bg-white p-5 shadow-2xl sm:p-6">
                    <div className="mb-5 flex items-center justify-between gap-4"><div><p className="text-xs font-extrabold uppercase tracking-wider text-orange-600">{productViewing.productID}</p><h3 id="product-view-title" className="mt-1 text-xl font-black text-blue-950">{productViewing.pro_Name}</h3></div><button type="button" aria-label="Close product details" onClick={() => setProductViewing(null)} className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"><LuX size={18} /></button></div>
<div className="mb-5 grid gap-2 sm:grid-cols-3">
  {(productViewing.images?.length
    ? productViewing.images
    : productViewing.image
      ? [productViewing.image]
      : []
  ).map((src, index) => (
    <img
      key={`${src}-${index}`}
      src={src}
      alt={`${productViewing.pro_Name} ${index + 1}`}
      className="h-48 w-full rounded-xl border border-slate-200 object-contain"
    />
  ))}
</div>                  
                  
                  
                  
                  
                  
                  
                  
                    <dl className="grid gap-3 sm:grid-cols-2">
                      {[["Product ID", productViewing.productID], ["SKU", productViewing.sku],
                       ["Name", productViewing.pro_Name], ["Description", productViewing.pro_description],  
                       ["Category", productViewing.category?.title], ["Subcategory", productViewing.subCategory?.title],  
                       ["Brand", productViewing.brand?.brandName], ["MRP", `${"\u20B9"}${Number(productViewing.pro_mrp || 0).toLocaleString("en-IN")}`], 
                       ["Selling price", `${"\u20B9"}${Number(productViewing.pro_selling_price || 0).toLocaleString("en-IN")}`],
                        ["Quantity", productViewing.pro_quantity], ["Status", productViewing.status],
                         ["Created", formatDate(productViewing.createdAt)], ["Created by", productViewing.createdBy],
                          ["Updated by", productViewing.updatedBy], ["Specifications", 
                            formatProductSpecifications(productViewing.specifications)]].map(([label, value]) =>
                               <div key={label} className="min-w-0 rounded-xl bg-slate-50 px-3.5 py-3"><dt className="text-xs font-bold text-slate-500">{label}</dt><dd className="mt-1 whitespace-pre-wrap break-words text-sm font-semibold
                       text-slate-800">{value || "?"}</dd></div>)}
                    </dl>
                    <div className="mt-5 flex justify-end"><button type="button" onClick={() => setProductViewing(null)} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-600">Close</button></div>
                  </section>
                </div>}

                <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm" aria-label="Product records">
                  <div className="border-b border-slate-100 p-4 sm:px-5"><label className="relative block w-full sm:max-w-md"><span className="sr-only">Search products</span><LuSearch size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input type="search" value={productSearch} onChange={(event) => { setProductSearch(event.target.value); setProductPage(1); }} placeholder="Search by ID, name, category, or subcategory" className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-100" /></label></div>
                  {productsLoading ? <p className="px-6 py-12 text-center text-sm font-medium text-slate-500">Loading products...</p> : productsError && !showProductForm ? <p role="alert" className="px-6 py-12 text-center text-sm font-semibold text-rose-600">{productsError}</p> : <>
                    <div className="overflow-x-auto"><table className="w-full min-w-[1200px] text-center text-sm">
                      <thead className="bg-slate-50 text-[11px] font-extrabold uppercase tracking-wider text-slate-500"><tr><th className="px-5 py-3">Product ID</th><th className="px-4 py-3">Name</th>
                      {/* <th className="px-4 py-3">Description</th> */}
                      <th className="px-4 py-3">Category</th>
                      <th className="px-4 py-3">Subcategory</th><th className="px-4 py-3">MRP</th><th className="px-4 py-3">SP</th><th className="px-4 py-3">Quantity</th><th className="px-4 py-3">Status</th>
                      {/* <th className="px-4 py-3">Created</th><th className="px-4 py-3">Created by</th><th className="px-4 py-3">Updated by</th> */}
                      <th className="px-4 py-3">Action</th></tr></thead>
                      <tbody className="divide-y divide-slate-100">{visibleProducts.length === 0 ? <tr><td colSpan={13} className="px-6 py-14 text-center text-sm text-slate-500">{products.length ? "No products match your search." : "No products have been added yet."}</td></tr> : visibleProducts.map((product) => <tr key={product._id || product.productID} className="transition hover:bg-orange-50/40">
                        <td className=" px-5 py-3.5 font-bold text-orange-500">{product.productID || "?"}</td>
                        <td className="px-4 py-3.5 font-extrabold text-blue-950">{product.pro_Name || "?"}</td>
                        {/* <td className="max-w-xs px-4 py-3.5 font-medium text-slate-600">{product.pro_description || "?"}</td> */}
                        <td className="px-4 py-3.5 font-medium text-slate-600">{product.category?.title || "?"}</td>
                        <td className="px-4 py-3.5 font-medium text-slate-600">{product.subCategory?.title || "?"}</td>
                        <td className="whitespace-nowrap px-4 py-3.5 font-semibold text-slate-700">{"\u20B9"}{Number(product.pro_mrp || 0).toLocaleString("en-IN")}</td>
                        <td className="whitespace-nowrap px-4 py-3.5 font-bold text-emerald-700">{"\u20B9"}{Number(product.pro_selling_price || 0).toLocaleString("en-IN")}</td>
                        <td className="px-4 py-3.5 font-medium text-slate-600">{product.pro_quantity || "?"}</td>
                        <td className="px-4 py-3.5"><span className={`rounded-full px-2.5 py-1 text-xs font-extrabold ${String(product.status).toLowerCase() === "active" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{product.status || "Active"}</span></td>
                        {/* <td className="whitespace-nowrap px-4 py-3.5 font-medium text-slate-600">{formatDate(product.createdAt)}</td> */}
                        {/* <td className="px-4 py-3.5 font-medium text-slate-600">{product.createdBy || "?"}</td> */}
                        {/* <td className="px-4 py-3.5 font-medium text-slate-600">{product.updatedBy || "?"}</td> */}
                        <td className="px-4 py-3.5 "><div className="flex items-center gap-2"><button type="button" onClick={() => setProductViewing(product)}
                         className="flex items-center gap-1 rounded-lg border border-blue-100 bg-blue-50 px-2.5 py-1.5 text-xs font-bold text-blue-700
                         hover:bg-blue-100"><LuEye size={14} /> View</button><button type="button" onClick={() => { setProductEditing(product); setProductFiles([null, null, null]); setProductForm({ category: product.category?._id || "", subCategory: product.subCategory?._id || "", brand: product.brand?._id || "", pro_Name: product.pro_Name || "", pro_description: product.pro_description || "", pro_mrp: String(product.pro_mrp ?? ""), pro_selling_price: String(product.pro_selling_price ?? ""), pro_quantity: String(product.pro_quantity ?? ""), specifications: formatProductSpecifications(product.specifications), status: product.status || "Active" }); setProductsError(""); setShowProductForm(true); }} className="flex items-center gap-1 rounded-lg border border-orange-100 bg-orange-50 px-2.5 py-1.5 text-xs font-bold text-orange-600 hover:bg-orange-100"><LuPencil size={14} /> Edit</button></div></td>
                      </tr>)}</tbody>
                    </table></div>
                    {filteredProducts.length > 0 && <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:px-6"><p className="text-sm text-slate-500">Showing {(currentProductPage - 1) * productsPerPage + 1}?{Math.min(currentProductPage * productsPerPage, filteredProducts.length)} of {filteredProducts.length} products</p><div className="flex items-center gap-2"><button type="button" onClick={() => setProductPage((page) => Math.max(1, page - 1))} disabled={currentProductPage === 1} className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"><LuChevronLeft size={16} /> Previous</button><span className="px-2 text-sm font-semibold text-slate-600">Page {currentProductPage} of {totalProductPages}</span><button type="button" onClick={() => setProductPage((page) => Math.min(totalProductPages, page + 1))} disabled={currentProductPage === totalProductPages} className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40">Next <LuChevronRight size={16} /></button></div></div>}
                  </>}
                </section>
              </>}
            </section>
          )}
        </main>
      </div>






      {/* ============ POPUPS ============ */}
      {associateHistoryViewing && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setAssociateHistoryViewing(null); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="associate-history-title" className="my-auto max-h-[calc(100dvh-2rem)] w-full max-w-5xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="mb-6 flex items-start justify-between gap-4"><div><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-orange-500">Associate transaction history</p>
            <h2 id="associate-history-title" className="mt-1 text-xl font-black text-blue-950">
              {associateHistoryViewing.associate.name || "Associate"}
       
              </h2>


              <p className="mt-1 text-sm font-semibold text-slate-500">Associate ID: {associateHistoryViewing.associate.referralID || "?"} <span className="mx-1">|</span>

             Sponsor ID: {associateHistorySponsor.id} <span className="mx-1">|</span> Sponsor Name: {associateHistorySponsor.name}</p><p className="mt-3 text-sm font-bold text-slate-700">{associateHistoryViewing.records.length} transaction{associateHistoryViewing.records.length === 1 ? "" : "s"} <span className="mx-1 text-slate-300">|</span> Total amount: {"\u20B9"}{associateHistoryViewing.businessAmount.toLocaleString("en-IN")} 
             <span className="mx-1 text-slate-300">|</span> Total business value: {associateHistoryViewing.businessValue.toLocaleString("en-IN")}</p></div><div className="flex shrink-0 items-center gap-2"><ExportButtons title={`Business History - ${associateHistoryViewing.associate.name || "Associate"} (${associateHistoryViewing.associate.referralID || "No ID"})`} data={associateHistoryViewing.records.map((record, index) =>
               ({ "SN": index + 1, "Entity ID": record.id || "", "Associate Name": associateHistoryViewing.associate.name || "", "Associate ID": associateHistoryViewing.associate.referralID || "", "Sponsor ID": associateHistorySponsor.id, "Sponsor Name": associateHistorySponsor.name, "Business Date": formatDate(record.businessDate), "Business Amount": Number(record.businessAmount || 0), "Business Value": Number(record.businessValue || 0), "Business Status": record.businessStatus || "Pending", "Business Source": getBusinessSourceValue(record), "Business Category": getBusinessCategoryValue(record), "Created By": record.createdBy?.empName || record.createdBy?.empCode || (typeof record.createdBy === "string" ? record.createdBy : ""), "Credit Date": record.creditDate ? formatDate(record.creditDate) : "Not entered", "Last Updated": formatDate(record.updateDate || record.updatedAt), "Record Created": formatDateTime(record.createdAt) }))} /><button type="button" onClick={() => setAssociateHistoryViewing(null)} aria-label="Close associate history" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"><LuX size={18} /></button></div></div>
            <div className="overflow-x-auto rounded-xl border border-slate-200"><table className="w-full min-w-[1450px] text-center text-sm">
              <thead className="bg-slate-50 text-[11px] font-extrabold uppercase tracking-wider text-slate-500"><tr>
                <th className="px-3 py-3">SN</th><th className="px-3 py-3">Business ID</th>
                <th className="px-3 py-3">Associate ID / Name</th><th className="px-3 py-3">Sponsor ID / Name</th><th className="px-3 py-3">Bis Category</th>
<th className="px-3 py-3">Bis Date</th>
              <th className="px-3 py-3">Bis Amount</th><th className="px-3 py-3">Bis Value</th>
              <th className="px-3 py-3">Bis Status</th><th className="px-3 py-3">Bis Source</th>
              <th className="px-3 py-3">Created By (Admin)</th>
              <th className="px-3 py-3">Cr Date</th><th className="px-3 py-3">Last Updated</th><th className="px-3 py-3">Record Created</th></tr></thead>
              <tbody className="divide-y divide-slate-100">{associateHistoryViewing.records.slice().sort((a, b) => new Date(b.businessDate || b.createdAt) - new Date(a.businessDate || a.createdAt)).map((record, index) => <tr key={record._id || record.id} className="transition hover:bg-orange-50/40">
              <td className="px-3 py-3.5 font-bold text-slate-600">{index + 1}</td>
              
              <td className="px-3 py-3.5 font-bold text-orange-600">{record.id || "?"}</td>
              <td className="px-3 py-3.5"><p className="font-bold text-orange-600">{associateHistoryViewing.associate.referralID || "?"}</p><p className="mt-1 font-extrabold text-blue-950">{associateHistoryViewing.associate.name || "?"}</p></td>
              <td className="px-3 py-3.5"><p className="font-bold text-orange-600">{associateHistorySponsor.id}</p><p className="mt-1 font-extrabold text-blue-950">{associateHistorySponsor.name}</p></td>
                            <td className="px-3 py-3.5">{getBusinessCategoryValue(record) || "?"}</td>

              <td className="whitespace-nowrap px-3 py-3.5">{formatDate(record.businessDate)}</td>
              <td className="whitespace-nowrap px-3 py-3.5 font-semibold">{"\u20B9"}{Number(record.businessAmount || 0).toLocaleString("en-IN")}</td>
              <td className="px-3 py-3.5 font-bold text-emerald-700">{Number(record.businessValue || 0).toLocaleString("en-IN")}</td>
              <td className="px-3 py-3.5"><span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-extrabold text-amber-700
              ">{record.businessStatus || "Pending"}</span></td>
              <td className="px-3 py-3.5">{getBusinessSourceValue(record)}</td>
              <td className="px-3 py-3.5">{record.createdBy?.empName || record.createdBy?.empCode || (typeof record.createdBy === "string" ? record.createdBy : "-")}</td>
              <td className="whitespace-nowrap px-3 py-3.5">{record.creditDate ? formatDate(record.creditDate) : "Not entered"}</td>
              <td className="whitespace-nowrap px-3 py-3.5">{formatDate(record.updateDate || record.updatedAt)}</td>
<td className="whitespace-nowrap px-3 py-3.5">
  {new Date(record.createdAt).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second:"2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  })}
</td></tr>)}</tbody>
            </table></div>
          </section>
        </div>
      )}
      {businessViewing && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setBusinessViewing(null); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="business-view-title" className="my-auto max-h-[calc(100dvh-2rem)] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="mb-5 flex items-start justify-between"><div><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-orange-500">Business record</p><h2 id="business-view-title" className="mt-1 text-2xl font-black text-blue-950">{businessViewing.associateID?.name || "Associate"}</h2><p className="mt-1 text-sm font-semibold text-slate-500">{businessViewing.id || "Business details"}</p></div><button type="button" onClick={() => setBusinessViewing(null)} aria-label="Close details" className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"><LuX size={18} /></button></div>
            <dl className="grid gap-3 sm:grid-cols-2">{[["Associate ID", businessViewing.associateID?.referralID], ["Associate name", businessViewing.associateID?.name], ["Sponsor ID", businessViewing.associateID?.referredBy], ["Business amount", `\u20B9${Number(businessViewing.businessAmount || 0).toLocaleString("en-IN")}`], ["Business value", businessViewing.businessValue], ["Business date", formatDate(businessViewing.businessDate)], ["Status", businessViewing.businessStatus], ["Business source", getBusinessSourceValue(businessViewing)], ["Business category", getBusinessCategoryValue(businessViewing)], ["Created by", businessViewing.createdBy?.empName || businessViewing.createdBy?.empCode || "?"], ["Credit date (admin entered)", businessViewing.creditDate ? formatDate(businessViewing.creditDate) : "Not entered"]].map(([label, value]) => <div key={label} className="rounded-xl bg-slate-50 px-3.5 py-3"><dt className="text-xs font-bold text-slate-500">{label}</dt><dd className="mt-1 text-sm font-semibold text-slate-800">{value || "?"}</dd></div>)}</dl>
          </section>
        </div>
      )}
      {showBusinessForm && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowBusinessForm(false); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="business-form-title" className="my-auto max-h-[calc(100dvh-2rem)] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="mb-6 flex items-start justify-between gap-4"><div><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-orange-500">Business record</p><h2 id="business-form-title" className="mt-1 text-2xl font-black text-blue-950">{businessEditing ? "Update Business" : "Add Business"}</h2><p className="mt-1 text-sm text-slate-500">
              Enter details for the business history record.</p></div><button type="button" onClick={() => { setShowBusinessForm(false); setBusinessEditing(null); setBusinessAssociateQuery(""); setBusinessAssociateId(""); }} aria-label="Close modal" className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500
               hover:bg-slate-100"><LuX size={18} /></button></div>
            <div className="mb-4 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 sm:col-span-2"><p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">Associate Name</p><p className="mt-1 text-sm font-bold text-emerald-800">{associates.find((associate) => getId(associate) === businessAssociateId)?.name || "?"}</p></div><form onSubmit={async (event) => { event.preventDefault(); if (!businessAssociateId) { Swal.fire({ title: "Select an associate", text: "Enter a valid Associate ID.", icon: "warning" }); return; } const values = Object.fromEntries(new FormData(event.currentTarget)); const today = new Date(); const defaultCreditDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`; values.businessStatus = businessEditing?.businessStatus || "Approved"; values.creditDate = toDateInput(businessEditing?.creditDate) || defaultCreditDate; try { if (businessEditing) await axios.put(`${BUSINESS_HISTORY_API}/${businessEditing.id}`, values, authHeader()); else await axios.post(BUSINESS_HISTORY_API, values, authHeader()); const { data } = await axios.get(BUSINESS_HISTORY_API, authHeader()); setBusinessRecords(data.data || []); setShowBusinessForm(false); setBusinessEditing(null); setBusinessAssociateQuery(""); setBusinessAssociateId(""); await Swal.fire({ title: businessEditing ? "Business updated" : "Business added", text: "The business record was saved successfully.", icon: "success" }); } catch (error) { if (error.response?.status === 401) return showAuthError(); Swal.fire({ title: "Could not add business", text: error.response?.data?.message || "Unable to save this business record.", icon: "error" }); } }} className="grid gap-4 sm:grid-cols-2">
               <label className="space-y-1.5"><span className={labelClass}>Business Category</span><select name="businessCategory" required className={inputClass} defaultValue={getBusinessCategoryValue(businessEditing)}><option value="" disabled>Select business category</option>{BUSINESS_CATEGORIES.map((category) => <option key={category} value={category}>{category}</option>)}</select></label>
              <label className="space-y-1.5"><span className={labelClass}>Associate ID</span><div className="relative"><input required type="text" value={businessAssociateQuery} onChange={(event) => { const query = event.target.value; setBusinessAssociateQuery(query); const match = associates.find((associate) => String(associate.referralID || "").toLowerCase() === query.trim().toLowerCase()); setBusinessAssociateId(match ? getId(match) : ""); }} onBlur={() => { if (!businessAssociateId) setBusinessAssociateQuery(""); }} placeholder="Search associate name or ID" autoComplete="off" className={inputClass} /><input type="hidden" name="associateID" value={businessAssociateId} />{businessAssociateQuery && !businessAssociateId && businessAssociateSuggestions.length > 0 && <div role="listbox" aria-label="Associate suggestions" className="absolute left-0 right-0 top-full z-30 mt-1 max-h-60 overflow-y-auto rounded-xl border border-slate-200 bg-white py-1 shadow-xl">{businessAssociateSuggestions.map((associate) => <button key={getId(associate)} type="button" role="option" aria-selected="false" onMouseDown={(event) => event.preventDefault()} onClick={() => { setBusinessAssociateId(getId(associate)); setBusinessAssociateQuery(associate.referralID || associate.name || ""); }} className="flex w-full items-center justify-between gap-3 px-3 py-2 text-left hover:bg-blue-50"><span className="truncate text-sm font-semibold text-slate-800">{associate.name || "Unnamed associate"}</span><span className="shrink-0 text-xs font-bold text-orange-500">{associate.referralID || "No ID"}</span></button>)}</div>}{businessAssociateQuery && businessAssociateId && <span className="text-xs font-semibold text-emerald-600">{associates.find((associate) => getId(associate) === businessAssociateId)?.name || "Associate selected"}</span>}{businessAssociateQuery && !businessAssociateId && businessAssociateSuggestions.length === 0 && <span className="text-xs font-semibold text-rose-600">No matching associate found</span>}</div></label>
              <label className="space-y-1.5"><span className={labelClass}>Business Amount</span><div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 font-semibold text-slate-500">{"\u20B9"}</span><input name="businessAmount" required type="number" min="0" step="0.01" defaultValue={businessEditing?.businessAmount ?? ""} onChange={(event) => { const businessValueInput = event.currentTarget.form.elements.namedItem("businessValue"); if (businessValueInput) businessValueInput.value = event.target.value; }} className={`${inputClass} pl-8`} /></div></label>
              <label className="space-y-1.5"><span className={labelClass}> Business Value (Bv)</span><input name="businessValue" required type="number" min="0" step="0.01" readOnly defaultValue={businessEditing?.businessAmount ?? ""} className={`${inputClass} bg-slate-50`} /></label>
              <label className="space-y-1.5"><span className={labelClass}>Business Date</span><input name="businessDate" required type="date" defaultValue={toDateInput(businessEditing?.businessDate)} className={inputClass} /></label>
              {/* <label className="space-y-1.5"><span className={labelClass}>Business Source</span><select name="businessSource" required className={inputClass} defaultValue={getBusinessSourceValue(businessEditing)}><option value="manual">Manual</option><option value="api">API</option></select></label> */}
              {/* <label className="space-y-1.5"><span className={labelClass}>Business Category</span><select name="businessCategory" required className={inputClass} defaultValue={getBusinessCategoryValue(businessEditing)}><option value="" disabled>Select business category</option>{BUSINESS_CATEGORIES.map((category) => <option key={category} value={category}>{category}</option>)}</select></label>
<label className="space-y-1.5"><span className={labelClass}>Created By</span><input type="text" readOnly value={admin?.empName || admin?.name || "Current user"} className={`${inputClass} bg-slate-50`} />
{/* <span className="text-xs text-slate-500">Automatically set from your signed-in account.</span> */}
{/* </label> */}
              <div className="mt-2 flex justify-end gap-3 sm:col-span-2"><button type="button" onClick={() => { setShowBusinessForm(false); setBusinessEditing(null); setBusinessAssociateQuery(""); setBusinessAssociateId(""); }} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-600 
              cursor-pointer">Cancel</button><button type="submit" className="rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2.5 text-sm font-extrabold text-white cursor-pointer
              ">{businessEditing ? "Update Business" : "Save Business"}</button></div>
            </form>
          </section>
        </div>
      )}
      {showBusinessImport && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget && !businessImporting) setShowBusinessImport(false); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="business-import-title" className="my-auto w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="mb-6 flex items-start justify-between gap-4"><div><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-orange-500">Business records</p><h2 id="business-import-title" className="mt-1 text-2xl font-black text-blue-950">Import Business</h2><p className="mt-1 text-sm text-slate-500">
              Choose an Excel or CSV file to import business rows.</p></div><div className="flex shrink-0 items-center gap-2"><a href={`data:text/csv;charset=utf-8,${encodeURIComponent("Associate ID,Business Category,Business Amount,Business Value,Business Source,Business Date\nVI512124,VNEX Mart,2000,2000,import,21 Nov 2026\n")}`} download="business-import-sample.csv" className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700 hover:bg-blue-100">Sample file</a><button type="button" disabled={businessImporting} onClick={() => setShowBusinessImport(false)} aria-label="Close import modal" className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 disabled:opacity-50"><LuX size={18} /></button></div></div>
            <form onSubmit={handleBusinessImport} className="space-y-4">
              <label className="block space-y-1.5"><span className={labelClass}>Business Category</span><select required value={businessImportCategory} onChange={(event) => setBusinessImportCategory(event.target.value)} className={inputClass}><option value="">Select business category</option>{BUSINESS_CATEGORIES.map((category) => <option key={category} value={category}>{category}</option>)}</select></label>
              <label className="block space-y-1.5"><span className={labelClass}>Excel or CSV file</span>
<input
  required
  type="file"
  accept=".xlsx,.xls,.csv"
  onChange={(event) =>
    setBusinessImportFile(event.target.files?.[0] || null)
  }
  className={`${inputClass} file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:text-xs file:font-bold file:text-blue-700`}
/>              <span className="block text-xs text-slate-500">Business Value will match Business Amount. Status defaults to Approved and Credit Date to today.</span></label>
              <div className="flex justify-end gap-3 pt-2"><button type="button" disabled={businessImporting} onClick={() => setShowBusinessImport(false)} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-600 disabled:opacity-50">Cancel</button>
<button
  type="submit"
  disabled={
    businessImporting ||
    !businessImportFile ||
    !businessImportCategory
  }
  className="rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 cursor-pointer
    px-5 py-2.5 text-sm font-extrabold text-white disabled:cursor-not-allowed disabled:opacity-50"
>
  {businessImporting ? "Importing..." : "Submit"}
</button>



    </div>
            </form>
          </section>
        </div>
      )}



      {formModal && (
        <EmployeeFormModal mode={formModal.mode} initial={formModal.emp} onClose={() => setFormModal(null)} onSaved={handleSaved} onUnauthorized={showAuthError} />
      )}

      {viewing && <FullEmployeeViewModal emp={viewing} onClose={() => setViewing(null)} onUnauthorized={showAuthError} />}
      {associateToEdit && <AssociateProfileModal associate={associateToEdit} initialMode={associateModalMode} onClose={() => setAssociateToEdit(null)} onSaved={handleAssociateSaved} />}
    </div>

</>
  );

}

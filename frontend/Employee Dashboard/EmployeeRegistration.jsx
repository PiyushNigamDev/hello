import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

const API = "https://vnex-backend.onrender.com/api/employees";
const groups = [
  { title: "Employment", fields: [["empCode", "Employee code", "text", true], ["empName", "Employee name", "text", true], ["empEmail", "Email", "email", true], ["empMobile", "Mobile number", "tel", true], ["memberType", "Member type", "text"]] },
  { title: "Identity & personal details", fields: [["empPan", "PAN", "text", true], ["empAadhaar", "Aadhaar number", "text", true], ["dob", "Date of birth", "date"], ["photo", "Photo URL", "url"]] },
  { title: "Address", fields: [["fullAddress", "Full address", "text"], ["state", "State", "text"], ["district", "District", "text"], ["city", "City", "text"], ["pincode", "Pincode", "text"]] },
  { title: "Bank details", fields: [["bankAccountNumber", "Bank account number", "text"], ["bankName", "Bank name", "text"], ["branchName", "Branch name", "text"], ["accountType", "Account type", "text"], ["ifscCode", "IFSC code", "text"]] },
  { title: "Nominee & operation", fields: [["nomineeName", "Nominee name", "text"], ["nomineeMobile", "Nominee mobile", "tel"], ["nomineeRelation", "Nominee relation", "text"], ["nomineeDob", "Nominee date of birth", "date"], ["dateOfOperation", "Date of operation", "date"]] },
];
const initialForm = Object.fromEntries(groups.flatMap((group) => group.fields.map(([key]) => [key, ""])));
const inputClass = "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100";
const auth = () => ({ headers: { Authorization: `Bearer ${localStorage.getItem("adminToken") || ""}` } });

export default function EmployeeRegistration() {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const logout = () => {
    localStorage.removeItem("adminToken");
    navigate("/employee/login");
  };

  const loadEmployees = async () => {
    try {
      const { data } = await axios.get(API, auth());
      setEmployees(data.data || []);
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 403) logout();
      else Swal.fire({ title: "Could not load employees", text: error.response?.data?.message || error.message, icon: "error" });
    }
  };

  useEffect(() => { loadEmployees(); }, []);

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.post(`${API}/register`, form, auth());
      await Swal.fire({ title: "Employee registered", text: data.message, icon: "success", timer: 1500, showConfirmButton: false });
      setForm(initialForm);
      setOpen(false);
      await loadEmployees();
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 403) logout();
      else Swal.fire({ title: "Registration failed", text: error.response?.data?.message || error.message, icon: "error" });
    } finally { setLoading(false); }
  };

  return <main className="min-h-screen bg-slate-100 px-4 py-8 text-slate-800 sm:px-8">
    <div className="mx-auto max-w-7xl">
      <header className="mb-7 flex items-center justify-between rounded-2xl bg-white p-5 shadow-sm">
        <div><p className="text-xs font-bold uppercase tracking-widest text-orange-500">VNEX India</p><h1 className="text-2xl font-black text-blue-950">Employee Dashboard</h1></div>
        <button onClick={logout} className="rounded-xl border px-4 py-2 text-sm font-bold">Logout</button>
      </header>
      <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b p-5"><div><h2 className="font-black text-blue-950">Employees</h2><p className="text-sm text-slate-500">{employees.length} registered</p></div><button onClick={() => setOpen(true)} className="rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-bold text-white">Add employee</button></div>
        <div className="overflow-x-auto"><table className="w-full min-w-[720px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr>{["Employee code", "Name", "Email", "Mobile", "Member type"].map((label) => <th key={label} className="px-5 py-3">{label}</th>)}</tr></thead><tbody className="divide-y">{employees.length ? employees.map((employee) => <tr key={employee._id}><td className="px-5 py-4 font-bold text-orange-600">{employee.empCode}</td><td className="px-5 py-4 font-semibold">{employee.empName}</td><td className="px-5 py-4">{employee.empEmail}</td><td className="px-5 py-4">{employee.empMobile}</td><td className="px-5 py-4">{employee.memberType || "—"}</td></tr>) : <tr><td colSpan={5} className="px-5 py-12 text-center text-slate-500">No employees registered yet.</td></tr>}</tbody></table></div>
      </section>
    </div>
    {open && <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 p-3 sm:p-8"><form onSubmit={submit} className="mx-auto my-4 max-w-4xl rounded-2xl bg-white p-5 shadow-2xl sm:p-8"><div className="mb-6 flex items-center justify-between"><div><h2 className="text-xl font-black text-blue-950">Register employee</h2><p className="text-sm text-slate-500">Enter employee, identity, address, bank and nominee details.</p></div><button type="button" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-slate-500">Close</button></div>
      {groups.map((group) => <fieldset key={group.title} className="mb-6"><legend className="mb-3 text-sm font-extrabold text-orange-600">{group.title}</legend><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{group.fields.map(([key, label, type, required]) => <label key={key} className="space-y-1.5"><span className="text-xs font-bold text-slate-700">{label}{required && " *"}</span><input className={inputClass} type={type} name={key} value={form[key]} required={Boolean(required)} maxLength={key === "empPan" ? 10 : key === "empAadhaar" ? 12 : undefined} pattern={key === "empPan" ? "[A-Za-z]{5}[0-9]{4}[A-Za-z]" : key === "empAadhaar" ? "[0-9]{12}" : undefined} onChange={(event) => setForm((current) => ({ ...current, [key]: key === "empPan" || key === "ifscCode" ? event.target.value.toUpperCase() : event.target.value }))} /></label>)}</div></fieldset>)}
      <div className="flex justify-end gap-3"><button type="button" onClick={() => setOpen(false)} className="rounded-xl border px-5 py-2.5 text-sm font-bold">Cancel</button><button disabled={loading} className="rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-bold text-white disabled:opacity-60">{loading ? "Saving…" : "Register employee"}</button></div></form></div>}
  </main>;
}

import { useEffect, useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { createPortal } from "react-dom";
import axios from "axios";
import { API_BASE } from "../Dashboard/auth.js";
import ExportButtons from "../Components/ExportButtons.jsx";
import { LuLogOut, LuMoon, LuSun ,LuUserCheck,LuUserX,LuBriefcaseBusiness,LuRefreshCw,LuEye} from "react-icons/lu";
import vnexLogo from "../src/assets/VNEX_logo1.jpeg";
import "./Dashboard.css";
import { HiArrowSmRight } from 'react-icons/hi';       // Heroicons
import { FaLongArrowAltRight } from 'react-icons/fa'; // FontAwesome
import { LuHash, LuGift,LuBriefcase  } from "react-icons/lu";
import Swal from "sweetalert2";

// import {changeStatus} from 
import {
  LuUsers,
  LuUser,
  LuMenu,
  LuX,
  LuLeaf,
  LuBuilding2,
  LuShieldCheck,
  LuShoppingCart,
  LuPlane,
  LuTrendingUp,
  LuChevronDown,
  LuLayoutDashboard,
} from "react-icons/lu";

 import { FaUserEdit } from "react-icons/fa";
   
const subCompanies = [
  {
    name: "VNEX Herbal",
    tag: "Natural care & wellness",
    bv: 3000,
    Icon: LuLeaf,
    bar: "from-emerald-500 to-teal-400",
    iconBox: "from-emerald-500 to-teal-500 shadow-emerald-500/30",
    glow: "bg-emerald-400",
    chip: "bg-emerald-50 text-emerald-700",
    value: "text-emerald-700",
  },
  {
    name: "VNEX Bandhan",
    tag: "Real estate",
    bv: 3000,
    Icon: LuBuilding2,
    bar: "from-blue-700 to-sky-400",
    iconBox: "from-blue-700 to-sky-500 shadow-blue-600/30",
    glow: "bg-blue-500",
    chip: "bg-blue-50 text-blue-700",
    value: "text-blue-800",
  },
  {
    name: "Beema Bazaar",
    tag: "Insurance",
    bv: 3000,
    Icon: LuShieldCheck,
    bar: "from-orange-500 to-amber-400",
    iconBox: "from-orange-500 to-amber-500 shadow-orange-500/30",
    glow: "bg-orange-400",
    chip: "bg-orange-50 text-orange-700",
    value: "text-orange-600",
  },
  {
    name: "VNEX Mart",
    tag: "Online shopping",
    bv: 3000,
    Icon: LuShoppingCart,
    bar: "from-violet-600 to-fuchsia-400",
    iconBox: "from-violet-600 to-fuchsia-500 shadow-violet-500/30",
    glow: "bg-violet-400",
    chip: "bg-violet-50 text-violet-700",
    value: "text-violet-700",
  },
  {
    name: "VNEX Travels",
    tag: "Tours & travel",
    bv: 3000,
    Icon: LuPlane,
    bar: "from-rose-500 to-pink-400",
    iconBox: "from-rose-500 to-pink-500 shadow-rose-500/30",
    glow: "bg-rose-400",
    chip: "bg-rose-50 text-rose-700",
    value: "text-rose-600",
  },
];

const menu = [
  { id: "overview", label: "Dashboard", Icon: LuLayoutDashboard },
   { id: "profile", label: "Manage Profile", Icon: FaUserEdit },
     { id: "members", label: "Our Team", Icon: LuUsers },
{ id: "manage-business", label: "Manage Business", Icon: LuBriefcaseBusiness },
];

/* Profile completion counts registration details and optional profile information. */
const profileFields = [
  ["Referral ID", "referralID"],
  ["Full name", "name"],
  ["Relation", "relationType"],
  ["Father / spouse name", "relationName"],
  ["Gender", "gender"],
  ["Contact number", "contact_no"],
  ["Aadhaar number", "aadhaar_no"],
  ["Email address", "email"],
];

const profileSections = [
  {
    title: "Personal & Contact Details",
    fields: [
      { label: "Full name", key: "name", required: true },
      { label: "Relation", key: "relationType", type: "select", required: true, options: [{ value: "Son of", label: "Son of" }, { value: "Daughter of", label: "Daughter of" }, { value: "Wife of", label: "Wife of" }] },
      { label: "Father / spouse name", key: "relationName", required: true },
      { label: "Gender", key: "gender", type: "select", required: true, options: [{ value: "male", label: "Male" }, { value: "female", label: "Female" }, { value: "others", label: "Other" }] },
      { label: "Contact number", key: "contact_no", type: "tel", inputMode: "numeric", pattern: "[0-9]{10}", maxLength: 10, required: true },
       { label: "Email address", key: "email", type: "email", required: true },
            { label: "PAN number", key: "pan", pattern: "[A-Z]{5}[0-9]{4}[A-Z]", maxLength: 10, uppercase: true, required: true },

       { label: "Aadhaar number", key: "aadhaar_no", inputMode: "numeric", pattern: "[0-9]{12}", maxLength: 12, required: true },
      { label: "Aadhaar photo", key: "aadhaarPhoto", type: "file" },
      { label: "PAN photo", key: "panPhoto", type: "file" },


         { label: "Date of birth", key: "dob", type: "date" },
    ],
  },
  {
    title: "Address Details",
    fields: [
      // { label: "Date of birth", key: "dob", type: "date" },
      { label: "Full address", key: "fullAddress", type: "textarea" },
      { label: "State", key: "state" },
      { label: "District", key: "district" },
      { label: "City", key: "city" },
      { label: "Pincode", key: "pincode", inputMode: "numeric", maxLength: 10 },
    ],
  },
  {
    title: "Bank Account Details",
    fields: [
      { label: "Bank account number", key: "bankAccountNumber" },
      { label: "Bank name", key: "bankName" },
      { label: "Branch name", key: "branchName" },
      { label: "Account type", key: "accountType" },
      { label: "IFSC code", key: "ifscCode", uppercase: true },
    ],
  },
  {
    title: "Nominee Details",
    fields: [
      { label: "Nominee name", key: "nomineeName" },
      { label: "Nominee mobile", key: "nomineeMobile", inputMode: "tel" },
      { label: "Relation to nominee", key: "nomineeRelation" },
      { label: "Nominee date of birth", key: "nomineeDob", type: "date" },
    ],
  },
  // {
  //   title: "5. Status",
  //   fields: [{ label: "Date of operation", key: "dateOfOperation", type: "date" }],
  // },
];
const profileCompletionFields = [
  ...profileFields.filter(([, key]) => key === "referralID"),
  ...profileSections.flatMap(({ fields }) => fields.map(({ label, key }) => [label, key])),
];

const toDateInputValue = (value) => {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
};

const makeProfileForm = (user) => ({
  ...Object.fromEntries(
    profileSections.flatMap(({ fields }) => fields.map(({ key, type }) => [
      key,
      type === "date" ? toDateInputValue(user?.[key]) : user?.[key] ?? "",
    ])),
  ),
  photo: user?.photo ?? "",
  aadhaarPhoto: user?.aadhaarPhoto ?? "",
  panPhoto: user?.panPhoto ?? "",
});

const getProfilePercent = (user) => {
  const filled = profileCompletionFields.filter(([, key]) => String(user?.[key] ?? "").trim() !== "").length;
  return Math.round((filled / profileCompletionFields.length) * 100);
};

/* Avatar with a progress ring around it */
function ProfileAvatar({ user, percent, photo = user?.photo }) {
  const size = 48;
  const stroke = 4;
  const r = (size - stroke) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (percent / 100) * circumference;

  const ringColor =
    percent >= 100 ? "text-emerald-500" : percent >= 50 ? "text-orange-500" : "text-rose-500";
  const badgeColor =
    percent >= 100 ? "text-emerald-600" : percent >= 50 ? "text-orange-600" : "text-rose-600";
  const initial = user?.name?.trim()?.[0]?.toUpperCase();

  return (
    <span
      className="relative flex h-12 w-12 shrink-0 items-center justify-center"
      title={`Profile ${percent}% complete`}
    >
      <svg viewBox={`0 0 ${size} ${size}`} className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" strokeWidth={stroke} className="text-slate-200" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={`${ringColor} transition-[stroke-dashoffset] duration-700`}
        />
      </svg>

      <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-sm font-black text-white shadow-md shadow-orange-500/30">
        {photo ? (
          <img src={photo} alt={user?.name || "Profile photo"} className="h-full w-full object-cover" />
        ) : initial ? (
          initial
        ) : (
          <LuUser size={18} />
        )}
      </span>

      <span className={`absolute -bottom-1 -right-1.5 rounded-full bg-white px-1 text-[9px] font-extrabold leading-4 shadow ring-1 ring-slate-200 ${badgeColor}`}>
        {percent}%
      </span>
    </span>
  );
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("vnexUser") || "null");
    } catch {
      return null;
    }
  });
  const [profileForm, setProfileForm] = useState(() => makeProfileForm(user));
  const [isProfileEditing, setIsProfileEditing] = useState(false);
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileMessage, setProfileMessage] = useState("");
  const [profileError, setProfileError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [active, setActive] = useState("overview");
  const [businessMenuOpen, setBusinessMenuOpen] = useState(false);
  const [expandedCard, setExpandedCard] = useState(null);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileControlRef = useRef(null);
  const [members, setMembers] = useState([]);
  const [teamNetwork, setTeamNetwork] = useState([]);
  const [teamStack, setTeamStack] = useState([]);
  const [membersLoading, setMembersLoading] = useState(false);
  const [membersError, setMembersError] = useState("");
  const [theme, setTheme] = useState(() => localStorage.getItem("vnexTheme") || "light");






const [myBusiness, setMyBusiness] = useState([]);
const [businessSponsor, setBusinessSponsor] = useState(null);
const [businessLoading, setBusinessLoading] = useState(false);
const [businessError, setBusinessError] = useState("");
const [businessSectionOpen, setBusinessSectionOpen] = useState(false);
const [businessDateFrom, setBusinessDateFrom] = useState("");
const [businessDateTo, setBusinessDateTo] = useState("");
const [selectedBusinessCompany, setSelectedBusinessCompany] = useState("");
const [selectedBusinessRecord, setSelectedBusinessRecord] = useState(null);

const fetchMyBusiness = async () => {
    try {
        setBusinessLoading(true);
        setBusinessError("");

        // const token = localStorage.getItem("token");

        const response = await axios.get(
            `${API_BASE}/associate/my-business`,
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            }
        );

        if (response.data.status) {
            setMyBusiness(response.data.data || []);
            setBusinessSponsor(response.data.sponsor || null);
        }

    } catch (error) {
        console.error("Unable to fetch my business:", error);
        setBusinessError(error.response?.data?.message || "Unable to load your business history.");
    } finally {
        setBusinessLoading(false);
    }
};

useEffect(() => {
    fetchMyBusiness();
}, []);




  useEffect(() => {
    if (active !== "members") return undefined;
    let cancelled = false;
    const loadMembers = async () => {
      setMembersLoading(true);
      setMembersError("");
      try {
        console.log("Login Token:", localStorage.getItem("token"));
        const { data } = await axios.get("https://vnex-backend.onrender.com/api/my-team", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token") || ""}` },
        });
        if (!cancelled) {
          setMembers(data.data || []);
          setTeamNetwork(data.network || data.data || []);
        }
      } catch (error) {
        if (!cancelled) setMembersError(error.response?.data?.message || "Unable to load members.");
      } finally {
        if (!cancelled) setMembersLoading(false);
      }
    };
    loadMembers();
    return () => { cancelled = true; };
  }, [active]);







  useEffect(() => {
    if (active !== "profile") return undefined;
    let cancelled = false;
    const loadProfile = async () => {
      setProfileLoading(true);
      setProfileError("");
      try {
        
        const { data } = await axios.get("https://vnex-backend.onrender.com/api/profile", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token") || ""}` },
        });
        if (cancelled) return;
        setUser(data.user);
        setProfileForm(makeProfileForm(data.user));
        localStorage.setItem("vnexUser", JSON.stringify(data.user));
      } catch (error) {
        if (!cancelled) setProfileError(error.response?.data?.message || "Unable to load profile details.");
      } finally {
        if (!cancelled) setProfileLoading(false);
      }
    };
    loadProfile();
    return () => { cancelled = true; };
  }, [active]);
  useEffect(() => {
    if (!profileMenuOpen) return undefined;
    const closeOnOutsideClick = (event) => {
      if (!profileControlRef.current?.contains(event.target)) setProfileMenuOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [profileMenuOpen]);
  const handleProfileFieldChange = (key, value) => {
    setProfileForm((current) => ({ ...current, [key]: value }));
    setProfileMessage("");
    setProfileError("");
  };

  const handleProfileSave = async (event) => {
    event.preventDefault();
    setProfileSaving(true);
    setProfileMessage("");
    setProfileError("");
    try {
      const formData = new FormData();
      Object.entries(profileForm).forEach(([key, value]) => {
        if (key !== "photo") formData.append(key, value ?? "");
      });
      if (profileForm.photo.startsWith("data:image/")) {
        const photoBlob = await fetch(profileForm.photo).then((response) => response.blob());
        formData.append("photoFile", photoBlob, "profile-image");
      } else if (!profileForm.photo) {
        formData.append("removePhoto", "true");
      }
      const { data } = await axios.patch("https://vnex-backend.onrender.com/api/profile", formData, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token") || ""}` },
      });
      setUser(data.user);
      setProfileForm(makeProfileForm(data.user));
      localStorage.setItem("vnexUser", JSON.stringify(data.user));
      // setProfileMessage("Profile updated."); 
      Swal.fire({
        title:"Success",
        icon:"success",
        text:"Associate Successfully Updated"
      })
      setIsProfileEditing(false);
    } catch (error) {
      setProfileError(error.response?.data?.message || "Unable to save profile details.");
    } finally {
      setProfileSaving(false);
    }
  };
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("vnexUser");
    navigate("/", { replace: true });
  };
  const toggleTheme = () => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      localStorage.setItem("vnexTheme", next);
      return next;
    });
  };

  if (!user) return <Navigate to="/" replace />;

  const month = new Date().toLocaleString("en-IN", { month: "long", year: "numeric" });
  const now = new Date();
  const currentMonthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const currentMonthBusiness = myBusiness.filter((record) =>
    toDateInputValue(record.businessDate).startsWith(currentMonthKey)
  );
  const currentMonthBusinessTotals = currentMonthBusiness.reduce((totals, record) => {
    const category = record.businessCategory;
    totals[category] = (totals[category] || 0) + Number(record.businessValue || 0);
    return totals;
  }, {});
  const totalBV = Object.values(currentMonthBusinessTotals).reduce((sum, value) => sum + value, 0);
  const profilePercent = getProfilePercent(user);




  const isActive = String(user?.status || "active").toLowerCase() === "active";
const userId = user?.referralID || "—";
const referralCode = user?.referredBy ||"VIE00003";




  const [searchTerm, setSearchTerm] = useState("");
  const [teamPage, setTeamPage] = useState(1);
  const currentTeamOwner = teamStack[teamStack.length - 1] || user;
  const currentTeamReferralID = currentTeamOwner?.referralID;
  const currentTeamName = currentTeamOwner?.name || "Team";
  const currentTeamMembers = teamNetwork.filter((member) =>
    String(member.referredBy || "").toUpperCase() === String(currentTeamReferralID || "").toUpperCase()
  );
  const teamCountsBySponsor = teamNetwork.reduce((counts, person) => {
    const sponsorID = String(person.referredBy || "").toUpperCase();
    counts[sponsorID] = (counts[sponsorID] || 0) + 1;
    return counts;
  }, {});
  const currentTeamRegisteredCount = teamCountsBySponsor[String(currentTeamReferralID || "").toUpperCase()] || 0;
  const currentTeamConnected = currentTeamRegisteredCount > 0;
  const filteredMembers = currentTeamMembers.filter((member) =>
    [member.name, member.email, member.referralID, member.referredBy, member.contact_no]
      .some((value) => String(value || "").toLowerCase().includes(searchTerm.toLowerCase()))
  );
  const teamPageCount = Math.max(1, Math.ceil(filteredMembers.length / 20));
  const pageMembers = filteredMembers.slice((teamPage - 1) * 20, teamPage * 20);
  const filteredMyBusiness = myBusiness.filter((record) => {
    const date = toDateInputValue(record.businessDate);
    return (!businessDateFrom || date >= businessDateFrom)
      && (!businessDateTo || date <= businessDateTo);
  });
  const businessCompanyCards = subCompanies.map((company) => ({
    ...company,
    category: company.name === "VNEX Bandhan" ? "Bandhan" : company.name,
    displayName: company.name === "VNEX Bandhan" ? "Bandhan Real Estate" : company.name,
  }));
  const businessTotalsByCompany = filteredMyBusiness.reduce((totals, record) => {
    const category = record.businessCategory;
    totals[category] = (totals[category] || 0) + Number(record.businessValue || 0); 
    return totals; 
  }, {});
  const selectedBusinessRecords = selectedBusinessCompany 
    ? filteredMyBusiness.filter((record) => record.businessCategory === selectedBusinessCompany)
    : filteredMyBusiness;



  return (
    <>
    <div className={`vnex-dashboard relative flex min-h-screen bg-slate-100 text-slate-800 ${theme === "dark" ? "theme-dark" : ""}`}>
      {/* soft background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-orange-300/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-blue-300/20 blur-3xl" />
      </div>

      {/* ============ MOBILE OVERLAY ============ */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-950/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* ============ VERTICAL NAVBAR (SIDEBAR) ============ */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col overflow-hidden bg-gradient-to-b from-blue-950 via-blue-900 to-blue-700 text-white shadow-2xl shadow-blue-950/30 transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="pointer-events-none absolute -right-24 top-40 h-72 w-72 rounded-full border-[44px] border-white/5" />
        <div className="pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-orange-500/25 blur-3xl" />

        {/* Logo — top left */}
        <div className="relative flex items-center justify-between px-5 pb-4 pt-5">
          <div className="w-44 rounded-2xl bg-white p-2.5 shadow-xl shadow-blue-950/25 ring-4 ring-white/10">
            <img
              src={vnexLogo}
              alt="VNEX India Group of Companies"
              className="h-auto w-full object-contain [clip-path:inset(0_0_2px_2px) border rounded-lg ]"
            />
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 lg:hidden"
          >
            <LuX size={18} />
          </button>
        </div>

        <div className="relative mx-5 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

        {/* Menu */}
        <nav className="relative mt-5 flex-1 px-4" aria-label="Main menu">
          <p className="mb-3 px-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-blue-200/70">
            Menu
          </p>
          <ul className="space-y-2">
            {menu.map(({ id, label, Icon }) => {
              const isActive = active === id;
              if (id === "manage-business") {
                return (
                  <li key={id}>
                    <button type="button" onClick={() => setBusinessMenuOpen((open) => !open)} aria-expanded={businessMenuOpen} className={`group flex w-full items-center gap-3 rounded-2xl px-3.5 py-3 text-left text-sm font-bold transition ${isActive ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/30" : "text-blue-100 hover:bg-white/10 hover:text-white"}`}>
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10"><Icon size={18} /></span>
                      {label}
                      <LuChevronDown size={16} className={`ml-auto transition-transform ${businessMenuOpen ? "rotate-180" : ""}`} />
                    </button>
                    {businessMenuOpen && <ul className="ml-12 mt-1 space-y-1 border-l border-white/20 pl-3"><li><button type="button" onClick={() => { setActive("manage-business"); setBusinessSectionOpen(true); setSidebarOpen(false); }} aria-current={isActive ? "page" : undefined} className={`w-full rounded-lg px-3 py-2 text-left text-sm font-semibold ${isActive ? "bg-white/20 text-white" : "text-blue-100 hover:bg-white/10"}`}>Business Summary</button></li></ul>}
                  </li>
                );
              }
              return (
                <li key={id}>
                  <button
                    type="button" 
                    onClick={() => {
                      if (id === "profile") setIsProfileEditing(false);
                      setActive(id);
                      setSidebarOpen(false);
                    }}
                    aria-current={isActive ? "page" : undefined}
                    className={`group relative flex w-full cursor-pointer items-center gap-3 rounded-2xl px-3.5 py-3 text-left text-sm font-bold transition focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-300/50 ${
                      isActive
                        ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/30"
                        : "text-blue-100 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl transition ${
                        isActive ? "bg-white/20" : "bg-white/10 group-hover:bg-white/15"
                      }`}
                    >
                      <Icon size={18} />
                    </span>
                    {label}
                    {isActive && <span className="ml-auto h-2 w-2 rounded-full bg-white" />}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="relative m-4 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
          <p className="text-xs font-bold text-orange-300">VNEX INDIA</p>
          <p className="mt-1 text-xs leading-5 text-blue-100">One account. More possibilities.</p>
        </div>
      </aside>

      {/* ============ MAIN AREA ============ */}
      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        {/* ---------- HORIZONTAL NAVBAR ---------- */}
        <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
          <div className="relative flex items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open menu"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-blue-900 shadow-sm transition hover:bg-blue-50 lg:hidden"
              >
                <LuMenu size={20} />
              </button>
              <div className="flex items-center gap-2.5">
                <span className="hidden h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-800 to-blue-600 text-white shadow-md shadow-blue-800/30 sm:flex">
                  <LuLayoutDashboard size={19} />
                </span>
                <div className="leading-tight">
                  <h1 className="text-lg font-black tracking-tight text-blue-950 sm:text-xl">Dashboard</h1>
                  <p className="hidden text-xs font-medium text-slate-500 sm:block">Welcome back to VNEX India</p>
                </div>
              </div>
            </div>
            <div ref={profileControlRef} className="relative ml-auto flex items-center gap-2 ">
              <button type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} className="flex h-10 w-10 
              cursor-pointer shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-blue-900 shadow-sm hover:bg-blue-50">
                {theme === "dark" ? <LuSun size={18} /> : <LuMoon size={18} />}
              </button>
              <button
                type="button"
                onClick={() => setProfileMenuOpen((open) => !open)}
                aria-expanded={profileMenuOpen}
                aria-label={`Profile, ${user?.name || "user"}, ${profilePercent}% complete`}
                className="group flex shrink-0 cursor-pointer items-center gap-2.5 rounded-full border border-slate-200 bg-white py-1 pl-1 pr-3 shadow-sm transition hover:border-orange-300 hover:shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200"
              >
                <ProfileAvatar user={user} percent={profilePercent} photo={profileForm.photo} />
                <span className="hidden text-left leading-tight sm:block">
                  <span className="block max-w-[9rem] truncate text-sm font-extrabold text-blue-950">{user?.name || "Profile"}</span>
                  <span className="block text-[11px] font-semibold text-slate-500">Profile · {profilePercent}% filled</span>
                </span>
                <LuChevronDown size={16} className="text-slate-400 transition group-hover:text-orange-500" />
              </button>
              {profileMenuOpen && (
                <div className="absolute right-0 top-full z-50 mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl">
                  <button type="button" onClick={() => { setIsProfileEditing(false); setActive("profile"); setProfileMenuOpen(false); }} className="w-full rounded-xl px-4 py-3 text-left cursor-pointer text-sm font-bold text-slate-700 hover:bg-blue-50">{profilePercent < 100 ? "Complete Profile →" : "View details"}</button>
                  <button type="button" onClick={handleLogout} className="mt-1 flex w-full items-center gap-2 rounded-xl px-4 py-3 text-left cursor-pointer text-sm font-bold text-red-600 hover:bg-red-50"><LuLogOut size={16} /> Logout</button>
                </div>
              )}
            </div>

          </div>
        </header>

        {/* ---------- CONTENT ---------- */}
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {active === "profile" ? (
            <section className="mx-auto max-w-4xl rounded-3xl bg-white p-6 shadow-xl shadow-slate-200/70 ring-1 ring-slate-100 sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <ProfileAvatar user={user} percent={profilePercent} photo={profileForm.photo} />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-orange-500">My profile</p>
                  <h2 className="mt-1 truncate text-2xl font-black text-blue-950">{user.name || "Your profile"}</h2>
                  <p className="mt-1 text-sm text-slate-500">{user.email || "Email not provided"}</p>
                </div>
                <div className="w-full sm:w-52">
                  <div className="flex justify-between text-xs font-bold text-slate-600"><span>Profile completion</span><span>{profilePercent}%</span></div>
                  <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all" style={{ width: `${profilePercent}%` }} /></div>
                  <p className="mt-1 text-[11px] text-slate-500">{profileCompletionFields.filter(([, key]) => String(user?.[key] ?? "").trim() !== "").length} of {profileCompletionFields.length} details filled</p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <button type="button" onClick={() => setActive("overview")} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-50">Back to dashboard</button>
              </div>
              <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/70 px-4 py-3">
                <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600">Sponser ID</p>
                <p className="mt-1 text-sm font-extrabold tracking-wide text-blue-950">{user?.referralID || "Not available"}</p>
              </div>

              {isProfileEditing ? <form className="mt-8 space-y-5" onSubmit={handleProfileSave}>
                {profileLoading && <p role="status" className="rounded-xl bg-blue-50 px-4 py-3 text-sm font-medium text-blue-700">Loading your saved details...</p>}
                <section className="rounded-2xl border border-slate-100 bg-white p-4 sm:p-5">
                  <h3 className="mb-4 text-base font-black text-blue-950">Profile photo</h3>
                  <div className="flex flex-wrap items-center gap-4">
                    {profileForm.photo ? (
                      <img src={profileForm.photo} alt="Profile preview" className="h-20 w-20 rounded-full border-2 border-blue-100 object-cover shadow-sm" />
                    ) : (
                      <img src="https://hancockogundiyapartners.com/wp-content/uploads/2019/07/dummy-profile-pic-300x300.jpg" alt="Profile preview" className="h-20 w-20 rounded-full border-2 border-blue-100 object-cover shadow-sm" />
                    )}
                    <label className="block space-y-1.5">
                      <span className="text-xs font-bold text-slate-600">Choose an image (up to 2 MB)</span>
                      <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={(event) => {
                        const file = event.target.files?.[0];
                        if (!file) return;
                        if (file.size > 2 * 1024 * 1024) {
                          setProfileError("Choose an image smaller than 2 MB.");
                          event.target.value = "";
                          return;
                        }
                        const reader = new FileReader();
                        reader.onload = () => handleProfileFieldChange("photo", String(reader.result || ""));
                        reader.onerror = () => setProfileError("Unable to read this image. Please choose another.");
                        reader.readAsDataURL(file);
                      }} className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:text-xs file:font-bold file:text-blue-700 hover:file:bg-blue-100" />
                    </label>
                    {profileForm.photo && <button type="button" onClick={() => handleProfileFieldChange("photo", "")} className="rounded-lg px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50">Remove photo</button>}
                  </div>
                </section>
                {profileSections.map((section) => (
                  <section key={section.title} className="rounded-2xl border border-slate-100 bg-white p-4 sm:p-5">
                    <h3 className="mb-4 text-base font-black text-blue-950">{section.title}</h3>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {section.fields.map((field) => (
                        <label key={field.key} className={`block space-y-1.5 ${field.type === "textarea" ? "sm:col-span-2" : ""}`}>
                          <span className="text-xs font-bold text-slate-600">{field.label}</span>
                          {field.type === "select" ? (
                            <select required={field.required} value={profileForm[field.key]} onChange={(event) => handleProfileFieldChange(field.key, event.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100">
                              <option value="">Choose {field.label.toLowerCase()}</option>
                              {field.options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                            </select>
                          ) : field.type === "textarea" ? (
                            <textarea required={field.required} rows={3} value={profileForm[field.key]} onChange={(event) => handleProfileFieldChange(field.key, event.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100" />
                          ) : field.type === "file" ? (
                            <div className="space-y-2">
                              {profileForm[field.key] && <img src={profileForm[field.key]} alt={field.label} className="h-28 max-w-full rounded-xl border border-slate-200 object-contain" />}
                              <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={(event) => {
                                const file = event.target.files?.[0];
                                if (!file) return;
                                if (file.size > 700 * 1024) {
                                  setProfileError("Choose an image smaller than 700 KB.");
                                  event.target.value = "";
                                  return;
                                }
                                const reader = new FileReader();
                                reader.onload = () => handleProfileFieldChange(field.key, String(reader.result || ""));
                                reader.onerror = () => setProfileError("Unable to read this image. Please choose another.");
                                reader.readAsDataURL(file);
                              }} className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:text-xs file:font-bold file:text-blue-700 hover:file:bg-blue-100" />
                            </div>
                          ) : (
                            <input required={field.required} type={field.type || "text"} inputMode={field.inputMode} pattern={field.pattern} maxLength={field.maxLength} autoCapitalize={field.uppercase ? "characters" : undefined} value={profileForm[field.key]} onChange={(event) => handleProfileFieldChange(field.key, field.uppercase ? event.target.value.toUpperCase() : event.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100" />
                          )}
                        </label>
                      ))}
                    </div>
                    {section.title === "5. Status" && (
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {[["Date of joining", user.createdAt], 
                        // ["Created timestamp", user.createdAt],
                         ["Any Updated ", user.updatedAt]].map(([label, value]) => (
                          <div key={label} className="rounded-xl bg-slate-50 px-3.5 py-3">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{label}</p>
                            <p className="mt-1 text-sm font-semibold text-slate-800">{value ? new Date(value).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "Not available"}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                ))}
                {profileError && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{profileError}</p>}
                {profileMessage && <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">{profileMessage}</p>}
                <div className="flex justify-end gap-3">
                  <button type="button" onClick={() => { setProfileForm(makeProfileForm(user)); setProfileError(""); setProfileMessage(""); setIsProfileEditing(false); }} className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50">Cancel</button>
                  <button type="submit" disabled={profileSaving} className="rounded-xl bg-gradient-to-r from-blue-800 to-blue-600 px-5 py-3 text-sm font-extrabold text-white shadow-md disabled:cursor-not-allowed disabled:opacity-60">{profileSaving ? "Updating..." : "Update"}</button>
                </div>
              </form> : <section className="mt-8 space-y-5">
                {profileLoading && <p role="status" className="rounded-xl bg-blue-50 px-4 py-3 text-sm font-medium text-blue-700">Loading your saved details...</p>}
                {profileError && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{profileError}</p>}
                {profileMessage && <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">{profileMessage}</p>}
                <div className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-4">
                  <span className="text-sm font-bold text-slate-600">Account status</span>
                  <span className={`rounded-full px-3 py-1 text-xs font-extrabold ${String(user?.status || "active").toLowerCase() === "active" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>{String(user?.status || "active").toLowerCase() === "active" ? "Active" : "Disabled"}</span>
                </div>
                {profileSections.map((section) => (
                  <section key={section.title} className="rounded-2xl border border-slate-100 bg-white p-4 sm:p-5">
                    <h3 className="mb-4 text-base font-black text-blue-950">{section.title}</h3>
                    <dl className="grid gap-4 sm:grid-cols-2">
                      {section.fields.map((field) => <div key={field.key} className="min-w-0 rounded-xl bg-slate-50 px-3.5 py-3">
                        <dt className="text-xs font-bold text-slate-500">{field.label}</dt>
                        <dd className="mt-1 break-words text-sm font-semibold text-slate-800">
                          {field.type === "file" ? (user?.[field.key] ? <a href={user[field.key]} target="_blank" rel="noreferrer"><img src={user[field.key]} alt={field.label} className="h-28 max-w-full rounded-lg border border-slate-200 object-contain" /></a> : "Not Provided") : field.type === "date" ? (user?.[field.key] ? new Date(user[field.key]).toLocaleDateString("en-IN") : "Not provided") : user?.[field.key] || "Not provided"}
                        </dd>
                      </div>)}
                    </dl>
                  </section>
                ))}
                <div className="flex justify-end">
                  <button type="button" onClick={() => { setProfileMessage(""); setProfileError(""); setIsProfileEditing(true); }} className="rounded-xl bg-gradient-to-r from-blue-800 to-blue-600 px-5 py-3 text-sm font-extrabold text-white shadow-md">Edit profile</button>
                </div>
              </section>}
            </section>
          ) : active === "manage-business" ? (
            <section className="mx-auto max-w-[1400px] space-y-5">
              <div className="rounded-3xl bg-white p-5 shadow-lg shadow-slate-200/70 ring-1 ring-slate-100 sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-orange-500">Business records</p>
                    <h2 className="mt-1 text-2xl font-black text-blue-950">Business Summary</h2>
                    <p className="mt-1 text-sm text-slate-500">Your business value by subcompany. Select a card to view its transactions.</p>
                  </div>
                </div>

                {businessSectionOpen && <div className="mt-5 space-y-5">

                   {businessSectionOpen && (
                  <div className="mt-5 overflow-hidden rounded-2xl border border-slate-100">
                    <div className="flex flex-col gap-4 border-b border-slate-100 bg-slate-50 p-4 sm:flex-row sm:items-end sm:justify-between">
                      <div className="w-full sm:max-w-md">
                        <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-700">Datewise Search</h3>
                        <div className="grid grid-cols-2 gap-3">
                          <label className="min-w-0 space-y-1.5">
                            <span className="text-xs font-bold text-slate-700">From</span>
                            <input type="date" value={businessDateFrom} onChange={(event) => setBusinessDateFrom(event.target.value)} 
                            className="w-full rounded-xl border border-slate-200 cursor-pointer bg-white px-3 py-2.5 text-sm text-slate-800 outline-none
                             focus:border-orange-400 focus:ring-4 focus:ring-orange-100" />
                          </label>
                          <label className="min-w-0 space-y-1.5">
                            <span className="text-xs font-bold text-slate-700">To</span>
                            <input type="date" value={businessDateTo} min={businessDateFrom || undefined} onChange={(event) => setBusinessDateTo(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100" />
                          </label>
                        </div>
                      </div>
                      <button type="button" onClick={() => { setBusinessDateFrom(""); setBusinessDateTo(""); fetchMyBusiness(); }} disabled={businessLoading} className="inline-flex 
                      shrink-0 items-center justify-center gap-2 rounded-xl border border-red-300 bg-white px-4 py-2.5
                       text-sm font-bold text-red-500 transition-all hover:bg-red-200 cursor-pointer disabled:cursor-wait disabled:opacity-60
                    duration-100 active:scale-85  ">
                        <LuRefreshCw size={16} className={businessLoading ? "animate-spin" : ""} />
                        Refresh
                      </button>
                    </div>

                  </div>
                )}


                <section className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5" aria-label="Subcompanies">
                  {businessCompanyCards.map(({ category, displayName, tag, Icon, bar, iconBox, glow, chip, value }) => {
                    const totalValue = businessTotalsByCompany[category] || 0;
                    const isSelected = selectedBusinessCompany === category;
                    return <article key={category} onClick={() => setSelectedBusinessCompany((current) => current === category ? "" : category)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setSelectedBusinessCompany((current) => current === category ? "" : category); } }} role="button" tabIndex={0} aria-expanded={isSelected} className={`group relative cursor-pointer overflow-hidden rounded-3xl bg-white p-4 shadow-lg shadow-slate-200/80 ring-1 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${isSelected ? "ring-orange-300" : "ring-slate-100"}`}>
                      <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${bar}`} />
                      <div className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-15 blur-2xl transition duration-300 group-hover:opacity-30 ${glow}`} />
                      <div className="relative flex items-start justify-between gap-3"><span className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg transition duration-300 group-hover:scale-110 group-hover:-rotate-6 ${iconBox}`}><Icon size={20} /></span>
                      <span className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider ${chip}`}>Sub company</span></div>
                      <h3 className="relative mt-3 text-base font-black tracking-tight text-blue-950">{displayName}</h3>
                      <p className="relative text-xs font-medium text-slate-500">{tag}</p>
                      <div className="relative mt-3 rounded-2xl border border-orange-200 bg-white px-4 
                      py-3"><div className="flex items-center justify-between gap-2"><span className="inline-flex 
                      rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-2xl font-medium
                       text-amber-600 shadow-sm">Bv</span><span className={`whitespace-nowrap text-xl font-bold ${value}`}>{totalValue.toLocaleString("en-IN")}</span></div></div>
                      <span className="relative mt-3 inline-flex items-center gap-1 text-xs font-bold
                       text-sky-600">{isSelected ? "Hide History" : "View History"}<LuChevronDown size={15} className={`transition-transform ${isSelected ? "rotate-180" : ""}`} /></span>
                    </article>;
                  })}
                </section>

                   {businessLoading ? (
                      <p className="px-6 py-12 text-center text-sm font-medium text-slate-500">Loading your business history...</p>
                    ) : businessError ? (
                      <p role="alert" className="px-6 py-12 text-center text-sm font-semibold text-rose-600">{businessError}</p>
                    ) : selectedBusinessCompany ? (
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[900px] text-center text-sm">
                          <thead className="bg-slate-50 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                            <tr><th className="px-4 py-3">SN</th><th className="px-4 py-3">Sponsor</th><th className="px-4 py-3">Associate</th>
                            <th className="px-4 py-3">Bis Amt</th><th className="px-4 py-3">Bis Value</th><th className="px-4 py-3">Action</th></tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {selectedBusinessRecords.length ? selectedBusinessRecords.map((record, index) => (
                              <tr key={record._id || record.id || index} className="hover:bg-orange-50/40 [&>td:nth-child(4)]:hidden [&>td:nth-child(5)]:hidden [&>td:nth-child(6)]:hidden [&>td:nth-child(9)]:hidden cursor-pointer">
                                <td className="px-4 py-3 font-bold text-slate-600">{index + 1}</td>
                                <td className="px-4 py-3"><p className="font-bold text-orange-600">{businessSponsor?.referralID || user?.referredBy || "VIE00003"}</p><p className="mt-1 font-semibold text-blue-950">{businessSponsor?.name || "VNEX INDIA"}</p></td>
                                <td className="px-4 py-3"><p className="font-bold text-orange-600">{user?.referralID || "-"}</p><p className="mt-1 font-semibold text-blue-950">{user?.name || "Associate"}</p></td>
                                <td className="px-4 py-3 font-bold text-blue-800">{record.id || "—"}</td>
                                <td className="whitespace-nowrap px-4 py-3">{record.businessDate ? new Date(record.businessDate).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "—"}</td>
                                <td className="px-4 py-3">{record.businessCategory || "—"}</td>
                                <td className="px-4 py-3 font-semibold">₹{Number(record.businessAmount || 0).toLocaleString("en-IN")}</td>
                                <td className="px-4 py-3 font-bold text-emerald-700">{Number(record.businessValue || 0).toLocaleString("en-IN")}</td>
                                <td className="px-4 py-3">{record.businessStatus || "Pending"}</td>
                                <td className="px-4 py-3"><button type="button" onClick={() => setSelectedBusinessRecord(record)} className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-bold
                                 text-blue-700 transition hover:bg-blue-100 cursor-pointer"><LuEye size={14} /> View History</button></td>
                              </tr>
                            )) : (
                              <tr><td colSpan={6} className="px-6 py-12 text-center text-sm text-slate-500">{selectedBusinessCompany ? "No business transactions found for this subcompany in the selected dates." : "No business transactions found for the selected dates."}</td></tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    ): (
  <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
    Please select a business company.
  </div>
)}
                 

                             {selectedBusinessRecord && createPortal((
                  <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedBusinessRecord(null); }}>
                    <section role="dialog" aria-modal="true" aria-labelledby="associate-business-record-title" className="my-auto max-h-[calc(100dvh-2rem)] w-full max-w-[1200px] overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8 text-">
                      <div className="mb-5 flex items-start justify-between gap-4"><div>
                        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-orange-500">Business transaction history

</p><h3 id="associate-business-record-title" className="mt-1 text-xl font-black text-blue-950">Business History - {user?.name || "Associate"}</h3><p className="mt-1 text-sm font-semibold text-slate-500">Associate ID: 
  {user?.referralID || "—"} <span className="mx-1">|</span> Sponsor ID: {user?.referredBy || "VIE00003"} <span className="mx-1">|</span> Sponser Name: {businessSponsor?.name||"VNEX INDIA"}</p></div><div className="flex shrink-0 items-center gap-2"><ExportButtons title={`Business History - ${user?.name || "Associate"} (${user?.referralID || "No ID"})`} data={[{"SN": 1, "Entity ID": selectedBusinessRecord.id || "", "Associate Name": user?.name || "", "Associate ID": user?.referralID || "", "Sponsor ID": user?.referredBy || "VIE00003", "Sponser Name":businessSponsor?.name||"VNEX INDIA", "Business Date": selectedBusinessRecord.businessDate ? new Date(selectedBusinessRecord.businessDate).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "", "Business Amount": Number(selectedBusinessRecord.businessAmount || 0), "Business Value": Number(selectedBusinessRecord.businessValue || 0), "Business Status": selectedBusinessRecord.businessStatus || "Pending", "Business Source": selectedBusinessRecord.businessSource || "", "Business Category": selectedBusinessRecord.businessCategory || "", "Credit Date": selectedBusinessRecord.creditDate ? new Date(selectedBusinessRecord.creditDate).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "Not entered", "Record Created": selectedBusinessRecord.createdAt ? new Date(selectedBusinessRecord.createdAt).toLocaleString("en-IN") : ""}]} />
<button type="button" onClick={() => setSelectedBusinessRecord(null)} aria-label="Close transaction details" className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500
 hover:bg-slate-100"><LuX size={18} /></button></div></div>
                      <div className="mb-4 overflow-x-auto rounded-xl border border-slate-200">
                        <table className="w-full min-w-[1450px] text-center text-xs">
                          <thead className="bg-slate-50 font-extrabold uppercase tracking-wider text-slate-500"><tr><th className="px-3 py-3">SN</th><th className="px-3 py-3">Bis ID</th><th className="px-3 py-3">Bis Date</th><th className="px-3 py-3">Bis Category</th><th className="px-3 py-3">Bis Amount</th><th className="px-3 py-3">Bis Value</th><th className="px-3 py-3">Bis Status</th><th className="px-3 py-3">Bis Source</th><th className="px-3 py-3">Credit Date</th><th className="px-3 py-3">Record Created (Date & Time)</th></tr></thead>
                          <tbody><tr className="divide-x divide-slate-100"><td className="px-3 py-3">1</td><td className="px-3 py-3">{selectedBusinessRecord.id || "-"}</td><td className="whitespace-nowrap px-3 py-3">{selectedBusinessRecord.businessDate ? new Date(selectedBusinessRecord.businessDate).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "-"}</td><td className="px-3 py-3">{selectedBusinessRecord.businessCategory || "-"}</td><td className="px-3 py-3">₹{Number(selectedBusinessRecord.businessAmount || 0).toLocaleString("en-IN")}</td><td className="px-3 py-3">{Number(selectedBusinessRecord.businessValue || 0).toLocaleString("en-IN")}</td><td className="px-3 py-3">{selectedBusinessRecord.businessStatus || "Pending"}</td><td className="px-3 py-3">{selectedBusinessRecord.businessSource || "-"}</td><td className="whitespace-nowrap px-3 py-3">{selectedBusinessRecord.creditDate ? new Date(selectedBusinessRecord.creditDate).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "Not entered"}</td><td className="whitespace-nowrap px-3 py-3">{selectedBusinessRecord.createdAt ? new Date(selectedBusinessRecord.createdAt).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true }) : "-"}</td></tr></tbody>
                        </table>
                      </div>
                      <dl className="hidden">
                        {[["Entity ID", selectedBusinessRecord.id], ["Associate", user?.name], ["Associate ID", user?.referralID], ["Business Date", selectedBusinessRecord.businessDate ? new Date(selectedBusinessRecord.businessDate).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "—"], ["Business Category", selectedBusinessRecord.businessCategory], ["Business Amount", `₹${Number(selectedBusinessRecord.businessAmount || 0).toLocaleString("en-IN")}`], ["Business Value", Number(selectedBusinessRecord.businessValue || 0).toLocaleString("en-IN")], ["Business Status", selectedBusinessRecord.businessStatus || "Pending"], ["Business Source", selectedBusinessRecord.businessSource || "—"], ["Credit Date", selectedBusinessRecord.creditDate ? new Date(selectedBusinessRecord.creditDate).toLocaleDateString("en-IN") : "Not entered"], ["Record Created", selectedBusinessRecord.createdAt ? new Date(selectedBusinessRecord.createdAt).toLocaleString("en-IN") : "—"]].map(([label, value]) => <div key={label} className="rounded-xl bg-slate-50 px-3.5 py-3"><dt className="text-xs font-bold text-slate-500">{label}</dt><dd className="mt-1 break-words text-sm font-semibold text-slate-800">{value || "—"}</dd></div>)}
                      </dl>
                    </section>
                  </div>
                ), document.body)}
                </div>}
              </div>
            </section>
          ) : active === "members" ? (
            <section>
               
              {membersLoading && <p className="rounded-2xl bg-white p-5 text-sm font-medium text-slate-500">Loading members...</p>}
              {membersError && <p role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm font-medium text-red-700">{membersError}</p>}
             {!membersLoading && !membersError && members.length === 0 && (
  <>
    <div className="mb-6 flex flex-col gap-3 rounded-3xl bg-white p-6 shadow-lg shadow-slate-200/70 ring-1 ring-slate-100 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-orange-500">
          Network
        </p>

        <h2 className="mt-1 text-2xl font-black text-blue-950">
          Our Team
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Associates who joined VNEX INDIA using your Sponsor ID.
        </p>
      </div>

      <div className="rounded-2xl bg-blue-50 px-5 py-3 text-center">
        <p className="text-2xl font-black text-blue-900">
          {members.length}
        </p>
        <p className="text-xs font-bold text-blue-700">
          Our Team
        </p>
      </div>
    </div>


<div className="mx-auto max-w-[1400px] space-y-6 p-4 sm:p-1">

  {/* HEADER */}
  {/* <div className="flex flex-wrap items-center  px-5 py-2 justify-between gap-4">
    <div >
      <h1 className="text-2xl font-extrabold text-blue-950 sm:text-3xl">
        Our Team
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Manage and monitor your sponser network
      </p>
    </div>

    <div className="rounded-xl shadow-md bg-white   px-5 py-3 ">
      <p className="text-xs font-bold text-center text-slate-500">Your  Sponser ID</p>
      <p className="mt-1 font-extrabold text-orange-500">
        {user?.referralID || "N/A"}
      </p>
    </div>
  </div> */}

  {/* STATISTICS CARDS */}
  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

    <div className="flex items-start justify-between gap-4 rounded-2xl bg-gradient-to-br from-blue-800 to-blue-500 p-6 text-white shadow-lg">
      <div>
        <p className="text-sm font-medium opacity-90">Total Team Members</p>
        <h2 className="my-3 text-3xl font-extrabold">{teamNetwork.length}</h2>
        <p className="text-xs opacity-80">Your complete network</p>
      </div>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/20 text-white">
        <LuUsers size={21} />
      </span>
    </div>

    <div className="flex items-start justify-between gap-4 rounded-2xl bg-gradient-to-br from-emerald-700 to-emerald-400 p-6 text-white shadow-lg">
      <div>
        <p className="text-sm font-medium opacity-90">Active Members</p>
        <h2 className="my-3 text-3xl font-extrabold">
          {teamNetwork.filter(member => String(member.status || "").toLowerCase() === "active").length}
        </h2>
        <p className="text-xs opacity-80">Currently active</p>
      </div>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/20 text-white">
        <LuUserCheck size={21} />
      </span>
    </div>

    <div className="flex items-start justify-between gap-4 rounded-2xl bg-gradient-to-br from-orange-600 to-orange-400 p-6 text-white shadow-lg">
      <div>
        <p className="text-sm font-medium opacity-90">Disabled Members</p>
        <h2 className="my-3 text-3xl font-extrabold">
          {teamNetwork.filter(member => String(member.status || "").toLowerCase() !== "active").length}
        </h2>
        <p className="text-xs opacity-80">Not currently active</p>
      </div>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/20 text-white">
        <LuUserX size={21} />
      </span>
    </div>

  </div>

  {/* SPONSOR INFORMATION */}
  <div className="rounded-2xl bg-white p-5 shadow-md sm:p-6">
    <h3 className="mb-5 text-lg font-extrabold text-blue-950">
      Sponsor Information
    </h3>

    <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-400">
          Sponser Name
        </p>
        <p className="font-bold text-slate-800">
          {currentTeamOwner?.name || "Not available"}
        </p>
      </div>

      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-400">
          Sponser ID
        </p>
        <p className="font-bold text-orange-600">
          {currentTeamReferralID || "Not available"}
        </p>
      </div>

      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-400">
          Network Status
        </p>
        <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${currentTeamConnected ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>
          {currentTeamConnected ? "Connected" : "Not connected"}
        </span>
      </div>

    </div>
  </div>

  {/* MEMBERS TABLE */}
  <div className="overflow-hidden rounded-2xl bg-white shadow-md">

    {/* TABLE HEADER */}
    <div className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
      <div>
        <h3 className="text-lg font-extrabold text-blue-950">
          Team Members
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          People sponser by {currentTeamName}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
          <button type="button" onClick={() => { setTeamStack([]); setTeamPage(1); setSearchTerm(""); }} className="font-bold text-orange-600 hover:underline">
            {user?.name || "My Team"}
          </button>
          {teamStack.map((member, index) => (
            <span key={member._id || member.referralID} className="flex items-center gap-2 text-slate-400">
              / <button type="button" onClick={() => { setTeamStack(teamStack.slice(0, index + 1)); setTeamPage(1); setSearchTerm(""); }} className="font-bold text-orange-600 hover:underline">{member.name || member.referralID}</button>
            </span>
          ))}
        </div>
      </div>

      <input
        type="text"
        placeholder="Search members..."
        value={searchTerm}
        onChange={(e) => { setSearchTerm(e.target.value); setTeamPage(1); }}
        className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100 sm:w-64"
      />
    </div>

    {/* TABLE */}
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1050px] text-left">

        <thead className="bg-slate-100">
          <tr className="text-xs font-extrabold uppercase tracking-wider text-blue-950">
            <th className="px-5 py-4">Sponsor</th>
            <th className="px-5 py-4">Associate</th>
            <th className="px-5 py-4">Contact</th>
            <th className="px-5 py-4">Email</th>
            <th className="px-5 py-4">Status</th>
            <th className="px-5 py-4">Joining Date</th>
            <th className="px-5 py-4">Rank</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">

          {pageMembers.map((member) => (

              <tr
                key={member._id}
                role="button"
                tabIndex={0}
                onClick={() => { setTeamStack((stack) => [...stack, member]); setTeamPage(1); setSearchTerm(""); }}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setTeamStack((stack) => [...stack, member]);
                    setTeamPage(1);
                    setSearchTerm("");
                  }
                }}
                className="cursor-pointer transition hover:bg-orange-50/50 focus:bg-orange-50 focus:outline-none"
              >

                {/* SPONSOR */}
                <td className="px-5 py-4">
                  <p className="font-bold text-orange-500">
                    {member.referredBy || "N/A"}
                  </p>
                  <p className="mt-1 text-xs text-blue-950 font-bold">
                    {currentTeamOwner?.name}
                  </p>
                </td>

                {/* ASSOCIATE */}
                <td className="px-5 py-4">
                  <p className="font-bold text-orange-500">
                    {member.referralID || "N/A"}
                  </p>
                  <p className="mt-1 text-xs text-blue-950 font-bold">
                    {member.name || "Unnamed member"}
                  </p>
                  <p className={`mt-1 text-xs font-medium ${teamCountsBySponsor[String(member.referralID || "").toUpperCase()] ? "text-slate-500" : "text-rose-600"}`}>
                    {teamCountsBySponsor[String(member.referralID || "").toUpperCase()] || 0} registered under this member
                  </p>
                </td>

                {/* CONTACT */}
                <td className="px-5 py-4 text-sm font-semibold text-slate-700">
                  {member.contact_no || "N/A"}
                </td>

                {/* EMAIL */}
                <td className="px-5 py-4 text-sm text-slate-600">
                  {member.email || "N/A"}
                </td>

                {/* STATUS */}
                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                      member.status?.toLowerCase() === "active"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {member.status || "Inactive"}
                  </span>
                </td>

                {/* JOINING DATE */}
                <td className="whitespace-nowrap px-5 py-4 text-xs font-semibold text-slate-600">
                  {member.createdAt
                    ? new Date(member.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric"
                      })
                    : "N/A"}
                </td>

                {/* RANK */}
                <td className="px-5 py-4">
                  <span className="rounded-lg bg-orange-50 px-3 py-2 text-xs font-extrabold text-orange-700">
                    {member.rankPercentage != null ? `${member.rankPercentage}%` : "—"}
                  </span>
                </td>

              </tr>
            ))}

          {/* EMPTY STATE */}
          {filteredMembers.length === 0 && (
            <tr>
              <td colSpan="7" className="px-5 py-12 text-center">
                <p className="text-3xl">👥</p>
                <p className="mt-3 font-bold text-blue-950">
                  No Members Found
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  No matching team members available.
                </p>
              </td>
            </tr>
          )}

        </tbody>
      </table>
    </div>



    

    {/* FOOTER */}
    <div className="flex flex-wrap justify-between gap-2 border-t border-slate-100 bg-slate-50 px-5 py-4">
      <p className="text-xs font-medium text-slate-500">
        Showing {filteredMembers.length === 0 ? 0 : (teamPage - 1) * 20 + 1} of {filteredMembers.length} records
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setTeamPage((page) => Math.max(1, page - 1))}
          disabled={teamPage === 1}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>
        <span className="text-xs font-semibold text-slate-600">Page {teamPage} of {teamPageCount}</span>
        <button
          type="button"
          onClick={() => setTeamPage((page) => Math.min(teamPageCount, page + 1))}
          disabled={teamPage >= teamPageCount}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>
      </div>
      {/* <p className="text-xs font-bold text-blue-900">
        VNEX INDIA | MLM MANAGEMENT
      </p> */}
    </div>

  </div>

</div>


    <p className="rounded-2xl border border-orange-500 bg-white p-5 text-sm text-orange-600">
      No associates have joined using your Sponsor ID yet.
    </p>
  </>
)}




   {!membersLoading && !membersError && members.length > 0 && (
                // <div className="grid gap-4 xl:grid-cols-2 ">
                //   {members.map((member) => (
                //     // <article key={member._id} className="border-1 border-orange-400 rounded-2xl bg-white p-5 shadow-md shadow-slate-200/60 ring-1 ring-slate-100">
                //     //   <div className="flex items-start justify-between gap-3 ">
                //     //     <div className="min-w-0">
                //     //       <h3 className="truncate text-lg font-black text-blue-950">{member.name || "Unnamed member"}</h3>
                //     //       <p className="mt-1 break-all text-sm text-slate-500">{member.email || "No email"}</p>
                //     //     </div>
                //     //     <span className="shrink-0 rounded-full bg-orange-50 px-3 py-1 text-xs font-extrabold text-orange-700">{member.referralID || "No ID"}</span>
                //     //   </div>
                //     //   <dl className="mt-4 grid gap-x-4 gap-y-3 text-sm sm:grid-cols-2">
                //     //     <div><dt className="text-xs font-bold uppercase text-slate-400">Contact</dt><dd className="mt-1 font-semibold text-slate-700">{member.contact_no || "Not provided"}</dd></div>
                //     //     <div><dt className="text-xs font-bold uppercase text-slate-400">Gender</dt><dd className="mt-1 font-semibold capitalize text-slate-700">{member.gender || "Not provided"}</dd></div>
                        
                //     //     <div><dt className="text-xs font-bold uppercase text-slate-400">Relation</dt><dd className="mt-1 font-semibold text-slate-700">{[member.relationType, member.relationName].filter(Boolean).join(" ") || "Not provided"}</dd></div>
                //     //                             {/* <div><dt className="text-xs font-bold uppercase text-slate-400">Status</dt><dd className="mt-1 font-semibold capitalize text-slate-700">{member.status || "Not provided"}</dd></div> */}

                //     //     <div className="sm:col-span-2"><dt className="text-xs font-bold uppercase text-slate-400">Joined</dt><dd className="mt-1 font-semibold text-slate-700">{member.createdAt ? new Date(member.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "Date unavailable"}</dd></div>
                //     //   </dl>
                //     // </article>

                    
                //   ))}
                // </div>





<div className="mx-auto max-w-[1400px] space-y-6 p-4 sm:p-1">

  {/* HEADER */}
  <div className="mb-6 flex flex-col gap-3 rounded-3xl bg-white p-6 shadow-lg shadow-slate-200/70 ring-1 ring-slate-100 sm:flex-row sm:items-center sm:justify-between">
    <div >
      
       <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-orange-500">
          Network
        </p>

      <h1 className="text-2xl font-extrabold text-blue-950 sm:text-3xl">
        Our Team
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Manage and monitor your sponser network.
      </p>
    </div>

    <div className="rounded-xl  bg-blue-50   px-5 py-3 ">
      <p className="text-xs font-bold text-center text-slate-500">Your  Sponser ID</p>
      <p className="mt-1 font-extrabold text-center text-orange-500">
        {user?.referralID || "N/A"}
      </p>
    </div>
  </div>

  {/* STATISTICS CARDS */}
  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

    <div className="flex items-start justify-between gap-4 rounded-2xl bg-gradient-to-br from-blue-800 to-blue-500 p-6 text-white shadow-lg">
      <div>
        <p className="text-sm font-medium opacity-90">Total Team Members</p>
        <h2 className="my-3 text-3xl font-extrabold">{teamNetwork.length}</h2>
        <p className="text-xs opacity-80">Your complete network</p>
      </div>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/20 text-white">
        <LuUsers size={21} />
      </span>
    </div>

    <div className="flex items-start justify-between gap-4 rounded-2xl bg-gradient-to-br from-emerald-700 to-emerald-400 p-6 text-white shadow-lg">
      <div>
        <p className="text-sm font-medium opacity-90">Active Members</p>
        <h2 className="my-3 text-3xl font-extrabold">
          {teamNetwork.filter(member => String(member.status || "").toLowerCase() === "active").length}
        </h2>
        <p className="text-xs opacity-80">Currently active</p>
      </div>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/20 text-white">
        <LuUserCheck size={21} />
      </span>
    </div>

    <div className="flex items-start justify-between gap-4 rounded-2xl bg-gradient-to-br from-orange-600 to-orange-400 p-6 text-white shadow-lg">
      <div>
        <p className="text-sm font-medium opacity-90">Disabled Members</p>
        <h2 className="my-3 text-3xl font-extrabold">
          {teamNetwork.filter(member => String(member.status || "").toLowerCase() !== "active").length}
        </h2>
        <p className="text-xs opacity-80">Not currently active</p>
      </div>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/20 text-white">
        <LuUserX size={21} />
      </span>
    </div>

  </div>

  {/* SPONSOR INFORMATION */}
  <div className="rounded-2xl bg-white p-5 shadow-md sm:p-6">
    <h3 className="mb-5 text-lg font-extrabold text-blue-950">
      Sponsor Information
    </h3>

    <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-400">
          Sponser Name
        </p>
        <p className="font-bold text-slate-800">
          {currentTeamOwner?.name || "Not available"}
        </p>
      </div>

      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-400">
          Sponser ID
        </p>
        <p className="font-bold text-orange-600">
          {currentTeamReferralID || "Not available"}
        </p>
      </div>

      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-400">
          Network Status
        </p>
        <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${currentTeamConnected ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>
          {currentTeamConnected ? "Connected" : "Not connected"}
        </span>
      </div>

    </div>
  </div>

  {/* MEMBERS TABLE */}
  <div className="overflow-hidden rounded-2xl bg-white shadow-md">

    {/* TABLE HEADER */}
    <div className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
      <div>
        <h3 className="text-lg font-extrabold text-blue-950">
          Team Members
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          People sponser by {currentTeamName}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
          <button type="button" onClick={() => { setTeamStack([]); setTeamPage(1); setSearchTerm(""); }} className="font-bold text-orange-600 hover:underline">
            {user?.name || "My Team"}
          </button>
          {teamStack.map((member, index) => (
            <span key={member._id || member.referralID} className="flex items-center gap-2 text-slate-400">
              / <button type="button" onClick={() => { setTeamStack(teamStack.slice(0, index + 1)); setTeamPage(1); setSearchTerm(""); }} className="font-bold text-orange-600 hover:underline">{member.name || member.referralID}</button>
            </span>
          ))}
        </div>
      </div>

      <input
        type="text"
        placeholder="Search members..."
        value={searchTerm}
        onChange={(e) => { setSearchTerm(e.target.value); setTeamPage(1); }}
        className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100 sm:w-64"
      />
    </div>

    {/* TABLE */}
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1050px] text-left">

        <thead className="bg-slate-100">
          <tr className="text-xs font-extrabold uppercase tracking-wider text-blue-950">
            <th className="px-5 py-4">Sponsor</th>
            <th className="px-5 py-4">Associate</th>
            <th className="px-5 py-4">Contact</th>
            <th className="px-5 py-4">Email</th>
            <th className="px-5 py-4">Status</th>
            <th className="px-5 py-4">Joining Date</th>
            <th className="px-5 py-4">Rank</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">

          {pageMembers.map((member) => (

              <tr
                key={member._id}
                role="button"
                tabIndex={0}
                onClick={() => { setTeamStack((stack) => [...stack, member]); setTeamPage(1); setSearchTerm(""); }}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setTeamStack((stack) => [...stack, member]);
                    setTeamPage(1);
                    setSearchTerm("");
                  }
                }}
                className="cursor-pointer transition hover:bg-orange-50/50 focus:bg-orange-50 focus:outline-none"
              >

                {/* SPONSOR */}
                <td className="px-5 py-4">
                  <p className="font-bold text-orange-500">
                    {member.referredBy || "N/A"}
                  </p>
                  <p className="mt-1 text-xs text-blue-950 font-bold">
                    {currentTeamOwner?.name}
                  </p>
                </td>

                {/* ASSOCIATE */}
                <td className="px-5 py-4">
                  <p className="font-bold text-orange-500">
                    {member.referralID || "N/A"}
                  </p>
                  <p className="mt-1 text-xs text-blue-950 font-bold">
                    {member.name || "Unnamed member"}
                  </p>
                  <p className={`mt-1 text-xs font-medium ${teamCountsBySponsor[String(member.referralID || "").toUpperCase()] ? "text-slate-500" : "text-rose-600"}`}>
                    {teamCountsBySponsor[String(member.referralID || "").toUpperCase()] || 0} registered under this member
                  </p>
                </td>

                {/* CONTACT */}
                <td className="px-5 py-4 text-sm font-semibold text-slate-700">
                  {member.contact_no || "N/A"}
                </td>

                {/* EMAIL */}
                <td className="px-5 py-4 text-sm text-slate-600">
                  {member.email || "N/A"}
                </td>

                {/* STATUS */}
                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                      member.status?.toLowerCase() === "active"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {member.status || "Inactive"}
                  </span>
                </td>

                {/* JOINING DATE */}
                <td className="whitespace-nowrap px-5 py-4 text-xs font-semibold text-slate-600">
                  {member.createdAt
                    ? new Date(member.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric"
                      })
                    : "N/A"}
                </td>

                {/* RANK */}
                <td className="px-5 py-4">
                  <span className="rounded-lg bg-orange-50 px-3 py-2 text-xs font-extrabold text-orange-700">
                    {member.rankPercentage != null ? `${member.rankPercentage}%` : "—"}
                  </span>
                </td>

              </tr>
            ))}

          {/* EMPTY STATE */}
          {filteredMembers.length === 0 && (
            <tr>
              <td colSpan="7" className="px-5 py-12 text-center">
                <p className="text-3xl">👥</p>
                <p className="mt-3 font-bold text-blue-950">
                  No Members Found
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  No matching team members available.
                </p>
              </td>
            </tr>
          )}

        </tbody>
      </table>
    </div>

    {/* FOOTER */}
    <div className="flex flex-wrap justify-between gap-2 border-t border-slate-100 bg-slate-50 px-5 py-4">
      <p className="text-xs font-medium text-slate-500">
        Showing {filteredMembers.length === 0 ? 0 : (teamPage - 1) * 20 + 1} of {filteredMembers.length} records
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setTeamPage((page) => Math.max(1, page - 1))}
          disabled={teamPage === 1}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>
        <span className="text-xs font-semibold text-slate-600">Page {teamPage} of {teamPageCount}</span>
        <button
          type="button"
          onClick={() => setTeamPage((page) => Math.min(teamPageCount, page + 1))}
          disabled={teamPage >= teamPageCount}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>
      </div>
      {/* <p className="text-xs font-bold text-blue-900">
        VNEX INDIA | MLM MANAGEMENT
      </p> */}
    </div>

  </div>

</div>

                
              )}
            </section>
          ) : (
            <>
          {/* Heading */}
        <section className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">

  {/* ============ 1) WELCOME DIV ============ */}
<div className="group relative overflow-hidden rounded-3xl bg-white p-6 shadow-lg shadow-slate-200/80 ring-1 ring-slate-100 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-slate-300/70 sm:p-8">

  {/* Top line */}
  <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-orange-500 via-orange-400 to-red-500" />

  {/* Corner glow */}
  <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-orange-400 opacity-15 blur-2xl transition duration-300 group-hover:opacity-30" />

  {/* Welcome */}
  <div className="relative">
    <p className="text-sm font-medium text-slate-500">Welcome back 👋</p>
    <p className="mt-0.5 text-2xl font-black tracking-tight text-blue-950 sm:text-3xl">
      {user?.name || "Member"}
    </p>
  </div>

  {/* ID | Referral ID | Status */}
  <div className="relative mt-6 grid gap-3 sm:grid-cols-3">

    {/* User ID */}
    <div className="rounded-2xl bg-slate-50 px-4 py-3 ring-1 ring-slate-100">
      <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-slate-400">Associate ID</p>
      <p className="mt-1 truncate text-lg font-black text-blue-950" title={String(userId)}>
        {userId}
      </p>
    </div>

    {/* Referral ID */}
    <div className="rounded-2xl bg-slate-50 px-4 py-3 ring-1 ring-slate-100">
      <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-slate-400">Sponser ID</p>
      <p className="mt-1 truncate text-lg font-black uppercase text-orange-600" title={String(referralCode)}>
        {referralCode}
      </p>
    </div>

    {/* Status */}
    <div className="rounded-2xl bg-slate-50 px-4 py-3 ring-1 ring-slate-100">
      <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-slate-400">Status</p>

      <span className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-extrabold ${isActive ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
        {isActive ? "Active" : "Disabled"}
      </span>
    </div>

  </div>
</div>

  {/* ============ 2) CURRENT MONTH BV DIV ============ */}
  <div className="group relative flex flex-col cursor-pointer justify-between overflow-hidden rounded-3xl bg-white p-6 shadow-lg shadow-slate-200/80 ring-1 ring-slate-100 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-slate-300/70 sm:p-8">

  {/* Top line */}
  <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-blue-500 via-blue-400 to-blue-800" />

  {/* Corner glow */}
  <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-600 opacity-15 blur-2xl transition duration-300 group-hover:opacity-30" />

  {/* Heading */}
  <div className="relative">
    <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-orange-600">
      <span className="h-2 w-2 rounded-full bg-orange-500" /> {month}
    </span>
    <h2 className="mt-3 text-xl font-black tracking-tight text-blue-950 sm:text-2xl">
      Current Month <span className="text-orange-500">Total Bv</span>
    </h2>
    <p className="mt-1 max-w-sm text-sm text-slate-500">
      Business volume from every VNEX sub company this month, all in one place.
    </p>
  </div>

  {/* BV box */}
  <div className="relative mt-5 flex items-center gap-4 rounded-2xl bg-slate-50 px-4 py-3 ring-1 ring-slate-100">
    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-400 text-white 
    shadow-lg transition duration-300 group-hover:scale-110 group-hover:-rotate-6">
      <LuTrendingUp size={22} />
    </span>
    <div className="leading-tight">
      <p className="text-[11px] font-extrabold  tracking-[0.2em] text-slate-400">CURRENT MONTH Bv</p>
      <p className="text-2xl font-black tracking-tight text-orange-600 sm:text-3xl">
        {totalBV.toLocaleString("en-IN")}
      </p>
    </div>
  </div>
</div>
</section>



{/* ============ HEADING: Current Month Business Summary ============ */}
<div className="relative mt-6 flex flex-col gap-3 overflow-hidden rounded-3xl bg-white p-5 shadow-lg shadow-slate-200/80 ring-1 ring-slate-100 sm:flex-row sm:items-center sm:justify-between sm:p-6">
  <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-orange-500 to-amber-400" />
  <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-orange-300/20 blur-2xl" />
  <div className="pointer-events-none absolute -bottom-16 right-24 h-36 w-36 rounded-full border-[28px] border-orange-100/60" />

  <div className="relative flex items-center gap-4 pl-2">
   <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-lg shadow-orange-500/30">
  <LuBriefcase size={24} />
</span>
    <div className="leading-tight">
      <h2 className="text-xl font-black tracking-tight text-blue-950 sm:text-2xl">
        Current Month <span className="text-orange-500">Business Summary</span>
      </h2>
      <p className="mt-1 text-sm font-medium text-slate-500">
        Business volume of every VNEX sub company, all in one place.
      </p>
    </div>
  </div>

  {/* <span className="relative inline-flex w-fit items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-600 ring-1 ring-orange-100">
    <span className="h-2 w-2 animate-pulse rounded-full bg-orange-500" /> {month}
  </span> */}
</div>


          {/* 5 sub company cards */}
          <section className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5" aria-label="Sub companies">
            {subCompanies.map(({ name, tag, Icon, bar, iconBox, glow, chip, value }) => {
              const category = name === "VNEX Bandhan" ? "Bandhan" : name;
              const bv = currentMonthBusinessTotals[category] || 0;
              return (
              <article
                key={name}
                className="group relative overflow-hidden rounded-3xl bg-white p-5 shadow-lg shadow-slate-200/80 ring-1 ring-slate-100 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-slate-300/70"
              >
                <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${bar}`} />
                <div className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-15 blur-2xl transition duration-300 group-hover:opacity-30 ${glow}`} />

                <div className="relative flex items-start justify-between gap-3">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition duration-300 group-hover:scale-110 group-hover:-rotate-6 ${iconBox}`}>
                    <Icon size={24} />
                  </span>
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider ${chip}`}>
                    Sub company
                  </span>
                </div>

                <h3 className="relative mt-4 text-lg font-black tracking-tight text-blue-950">{name}</h3>
                <p className="relative text-xs font-medium text-slate-500">{tag}</p>

                {/* <div className="relative mt-5 flex items-end justify-between rounded-2xl bg-slate-50 px-4 py-3 ring-1 ring-slate-100">
                  <div className="">
                    <p className="inline-flex items-center justify-center rounded-full border border-amber-200 bg-amber-50 px-3 py-1 
                        text-3xl font-medium
                         text-amber-600 shadow-sm">Bv</p>
                    <span className={` text-2xl font-bold ${value}`}>
                      {bv.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <span className={`flex h-8 w-8 items-center justify-center rounded-full ${chip}`}>
                    <LuTrendingUp size={14} />
                  </span>
                </div> */}


                  <div className="relative mt-5 space-y-2 rounded-2xl bg-white  px-4 py-3 border border-orange-200  ">

                      {/* <div className="flex items-center justify-between gap-2"><p className="text-[10px]  font-bold uppercase text-slate-400">Associates business amount</p><p className="whitespace-nowrap text-sm font-black text-slate-700">{"\u20B9"}{(currentMonthBusinessTotalsByCompany[name]?.businessAmount || 0).toLocaleString("en-IN")}</p></div> */}
                    <div className="flex items-center justify-between gap-2 ">
                        <p className="inline-flex items-center justify-center rounded-full border border-amber-200
                         bg-amber-50 px-3 py-1 
                        text-3xl font-medium
                         text-amber-600 shadow-sm">  Bv  </p>
                      <p className={`whitespace-nowrap text-2xl font-bold
                          ${value}`}>                      {bv.toLocaleString("en-IN")}
</p>
                          </div>
                    </div>

               <button
  type="button"
  onClick={() => setExpandedCard(expandedCard === name ? null : name)}
  aria-expanded={expandedCard === name}
  className="relative mt-4 flex cursor-pointer items-center gap-2 text-sm font-medium text-blue-700
   hover:text-orange-600"
>
  {expandedCard === name ? (
    "Hide details"
  ) : (
    <>
      View details
      <FaLongArrowAltRight size={12}  />
    </>
  )}
</button>                {expandedCard === name && (
                  <div className="relative mt-3 rounded-xl border border-slate-100 bg-slate-50 p-3 text-sm text-slate-600">
                    <p><span className="font-bold">Business:</span> {name}</p>
                    <p className="mt-1"><span className="font-bold">Category:</span> {tag}</p>
                    <p className="mt-1"><span className="font-bold">Current month BV:</span> {bv.toLocaleString("en-IN")}</p>
                  </div>
                )}
              </article>
            );})}
          </section>
            </>
          )}
        </main>
      </div>
    </div>
    </> 
  );
}

// import axios from "axios";
// import { useState } from "react";
// import vnexLogo from "../src/assets/VNEX_logo1.jpeg";
//
// const inputClass = "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

// export default function RegisterForm({ onClose }) {

//   const [showPassword, setShowPassword] = useState(false);
// const [name,setName]=useState("");
// const [email,setEmail]=useState("");
// // const [showPassword,setPassword]=useState("");
// const [store,setStore]=useState([]);
// const handleRegister=(e)=>{
// e.preventDefault();
// try{
// }catch(err){
//   console.log(err);
// }

// }

//   return (


//     <>
//     <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/60 px-4 py-6 backdrop-blur-sm" onMouseDown={(event) => event.target === event.currentTarget && onClose?.()}>
//       <section role="dialog" aria-modal="true" aria-labelledby="register-title" className="relative grid w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-blue-950/30 md:grid-cols-[0.9fr_1.1fr]">
//         <button type="button" onClick={onClose} aria-label="Close registration form" className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-500 shadow-sm transition hover:bg-white hover:text-blue-800 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200">
//           <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m18 6-12 12M6 6l12 12" /></svg>
//         </button>

//         <aside className="relative hidden min-h-[640px] flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-950 via-blue-800 to-blue-600 p-10 text-white md:flex">
//           <div className="absolute -right-24 top-20 h-80 w-80 rounded-full border-[50px] border-white/5" />
//           <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl" />
//           <div className="relative rounded-2xl bg-white p-3 shadow-xl shadow-blue-950/20">
//             <img src={vnexLogo} alt="VNEX India Group of Companies" className="h-auto w-full object-contain [clip-path:inset(0_0_2px_2px)]" />
//           </div>
//           <div className="relative mt-12">
//             <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-blue-50 backdrop-blur">
//               <span className="h-2 w-2 rounded-full bg-orange-400" /> Welcome to VNEX INDIA
//             </span>
//             <h2 className="mt-5 text-4xl font-black leading-tight tracking-tight">One account.<br /><span className="text-orange-300">More possibilities.</span></h2>
//             <p className="mt-4 max-w-sm text-sm leading-6 text-blue-100">Join a growing family of services designed to make everyday life easier.</p>
//           </div>
//           <div className="relative mt-12 flex items-center gap-3 text-xs font-medium text-blue-100">
//             <div className="flex -space-x-2" aria-hidden="true">
//               <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-blue-800 bg-orange-400">🛒</span>
//               <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-blue-800 bg-emerald-400">🌿</span>
//               <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-blue-800 bg-amber-300">✈️</span>
//             </div>
//             <span>Shopping, wellness, travel and more</span>
//           </div>
//         </aside>

//         <div className="px-6 py-8 sm:px-10 sm:py-10 md:px-12">
//           <div className="mb-7 flex items-center justify-between gap-4 md:hidden">
//             <img src="/vnex-logo.jpeg" alt="VNEX India Group of Companies" className="h-12 w-auto max-w-[72%] object-contain [clip-path:inset(0_0_2px_2px)]" />
//             <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-orange-500" />
//           </div>
//           <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-orange-500">Create your account</p>
//           <h1 id="register-title" className="mt-2 text-3xl font-black tracking-tight text-blue-950 sm:text-4xl">Join the VNEX family</h1>
//           <p className="mt-2 text-sm leading-6 text-slate-500">Enter your details to get started. It only takes a minute.</p>

//           <form className="mt-7 space-y-4" onSubmit={(event) => event.preventDefault()}>
//             <label className="block space-y-1.5">
//               <span className="text-sm font-semibold text-slate-700">Full name</span>
//               <input className={inputClass} type="text" name="name" autoComplete="name" placeholder="e.g. Priya Sharma" required />
//             </label>
//             <label className="block space-y-1.5">
//               <span className="text-sm font-semibold text-slate-700">Email address</span>
//               <input className={inputClass} type="email" name="email" autoComplete="email" placeholder="you@example.com" required />
//             </label>
//             <label className="block space-y-1.5">
//               <span className="text-sm font-semibold text-slate-700">Password</span>
//               <span className="relative block">
//                 <input className={`${inputClass} pr-16`} type={showPassword ? "text" : "password"} name="password" autoComplete="new-password" minLength={8} placeholder="At least 8 characters" required />
//                 <button type="button" onClick={() => setShowPassword((visible) => !visible)} className="absolute inset-y-0 right-3 my-auto h-8 rounded-lg px-2 text-xs font-bold text-blue-700 hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300">{showPassword ? "Hide" : "Show"}</button>
//               </span>
//             </label>
//             <label className="flex items-start gap-3 pt-1 text-sm leading-5 text-slate-600">
//               <input type="checkbox" name="terms" required className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-orange-500 focus:ring-orange-300" />
//               <span>I agree to the <a href="#terms" className="font-semibold text-blue-700 underline decoration-blue-200 underline-offset-2 hover:text-orange-600">Terms of Service</a> and <a href="#privacy" className="font-semibold text-blue-700 underline decoration-blue-200 underline-offset-2 hover:text-orange-600">Privacy Policy</a>.</span>
//             </label>
//             <button type="submit" className="group flex w-full items-center justify-center gap-2 rounded-xl cursor-pointer bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-orange-500/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-orange-500/30 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200">
//               Create my account <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
//             </button>
//           </form>
//           <p className="mt-6 text-center text-sm text-slate-500">Already have an account? 
//             <Link to="/">
//             <button type="button" className="font-bold text-blue-700 hover:text-orange-600 cursor-pointer">Sign in</button>
//             </Link></p>
//           <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>Your information is kept secure.</div>
//         </div>
//       </section>
//     </div>
//     </>
//   );
// }







import axios from "axios";
import { useState, useRef, useEffect } from "react";
import vnexLogo from "../src/assets/VNEX_logo1.jpeg";

import { LuEye, LuEyeOff } from "react-icons/lu";
import LoginForm from "./LoginForm";
import Swal from "sweetalert2";
const inputClass = "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100";
const labelClass = "text-xs font-bold text-slate-700";

// Generates a random 10-character password
const generatePassword = (length = 10) => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789@#$%";
  const values = new Uint32Array(length);
  crypto.getRandomValues(values);
  return Array.from(values, (v) => chars[v % chars.length]).join("");
};

function AvailabilityCheck({ show }) {
  if (!show) return null;
  return (
    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-emerald-600" aria-label="Available">
      <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m4 10 4 4 8-8" />
      </svg>
    </span>
  );
}

function useRemoteFieldCheck(field, value, enabled) {
  const [result, setResult] = useState(null);

  useEffect(() => {
    setResult(null);
    if (!enabled || !value.trim()) return undefined;

    const controller = new AbortController();
    const timeout = setTimeout(() => {
      axios.get("https://vnex-backend.onrender.com/api/validate", {
        params: { field, value: value.trim() },
        signal: controller.signal,
      }).then(({ data }) => setResult({ ...data, checkedValue: value.trim() }))
        .catch((error) => {
          if (!axios.isCancel(error)) setResult({ error: true, checkedValue: value.trim() });
        });
    }, 350);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [field, value, enabled]);

  return result;
}

export default function RegisterForm({ onClose }) {
  const [showLogin, setShowLogin] = useState(false);
  // ---------- Form states ----------
  const [name, setName] = useState("");
  const [relationType, setRelationType] = useState("Son of");
  const [relationName, setRelationName] = useState("");
  const [gender, setGender] = useState("");
  const [contact_no, setContactNo] = useState("");
  const [aadhaar_no, setAadhaarNo] = useState("");
  const [pan, setPan] = useState("");
  const [email, setEmail] = useState("");

  const [store,setStore]=useState([])
  // ---------- Referral ----------
  const [hasReferral, setHasReferral] = useState("no");
  const [referralId, setReferralId] = useState("");

  // ---------- Password (auto-generated, editable) ----------
  const [autoPassword, setAutoPassword] = useState(() => generatePassword());
  const [showAutoPassword, setShowAutoPassword] = useState(false);
  const [isEditingPassword, setIsEditingPassword] = useState(false);
  const [copied, setCopied] = useState(false);
  const passwordRef = useRef(null);

  // ---------- Submit state ----------
  const [loading, setLoading] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);
  const [termsError, setTermsError] = useState(false);
  const [serverFieldErrors, setServerFieldErrors] = useState({});
  const contactCheck = useRemoteFieldCheck("contact_no", contact_no, contact_no.length === 10);
  const aadhaarCheck = useRemoteFieldCheck("aadhaar_no", aadhaar_no, aadhaar_no.length === 12);
  const panFormatValid = /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan);
  const panCheck = useRemoteFieldCheck("pan", pan, panFormatValid);
  const contactExists = contactCheck?.available === false && contactCheck.checkedValue === contact_no.trim();
  const contactAvailable = contactCheck?.available === true && contactCheck.checkedValue === contact_no.trim();
  const contactCheckFailed = contactCheck?.error && contactCheck.checkedValue === contact_no.trim();
  const aadhaarExists = aadhaarCheck?.available === false && aadhaarCheck.checkedValue === aadhaar_no.trim();
  const aadhaarAvailable = aadhaarCheck?.available === true && aadhaarCheck.checkedValue === aadhaar_no.trim();
  const aadhaarCheckFailed = aadhaarCheck?.error && aadhaarCheck.checkedValue === aadhaar_no.trim();
  const panExists = panCheck?.available === false && panCheck.checkedValue === pan;
  const panAvailable = panCheck?.available === true && panCheck.checkedValue === pan;
  const panCheckFailed = panCheck?.error && panCheck.checkedValue === pan;
const emailFormatValid =
  email.length <= 254 &&
  email.split("@")[0].length <= 64 &&
  /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*\.[a-z]{2,63}$/i.test(email.trim());  const emailFormatError = email.length > 0 && !emailFormatValid;
  const emailCheck = useRemoteFieldCheck("email", email, emailFormatValid);
  const emailExists = emailCheck?.available === false && emailCheck.checkedValue === email.trim();
  const emailAvailable = emailFormatValid && emailCheck?.available === true && emailCheck.checkedValue === email.trim();
  const emailCheckFailed = emailCheck?.error && emailCheck.checkedValue === email.trim();
  const referralCheck = useRemoteFieldCheck("referralID", referralId, hasReferral === "yes");
  const referralExists = hasReferral === "yes" && referralCheck?.valid === true && referralCheck.checkedValue === referralId.trim();
  const referralCheckFailed = referralCheck?.error && referralCheck.checkedValue === referralId.trim();


  const [contactBlurred, setContactBlurred] = useState(false);
  const [aadhaarBlurred, setAadhaarBlurred] = useState(false);
  const [panBlurred, setPanBlurred] = useState(false);
  const [emailBlurred, setEmailBlurred] = useState(false);
  const [contactInvalid, setContactInvalid] = useState(false);
  const [aadhaarInvalid, setAadhaarInvalid] = useState(false);
  const [panInvalid, setPanInvalid] = useState(false);
  const [emailInvalid, setEmailInvalid] = useState(false);
  const [emailInvalidFormat, setEmailInvalidFormat] = useState(false);
  useEffect(() => {
    if (contactBlurred && contactExists && contact_no) {
      setContactNo("");
      setContactInvalid(true);
    }
  }, [contactBlurred, contactExists, contact_no]);

  useEffect(() => {
    if (aadhaarBlurred && aadhaarExists && aadhaar_no) {
      setAadhaarNo("");
      setAadhaarInvalid(true);
    }
  }, [aadhaarBlurred, aadhaarExists, aadhaar_no]);
  useEffect(() => {
    if (panBlurred && panExists && pan) {
      setPan("");
      setPanInvalid(true);
    }
  }, [panBlurred, panExists, pan]);



  useEffect(() => {
    if (emailBlurred && emailExists && email) {
      setEmail("");
      setEmailInvalid(true);
      setEmailInvalidFormat(false);
    } else if (emailBlurred && !emailFormatValid && email.trim()) {
      setEmailInvalid(true);
      setEmailInvalidFormat(true);
    }
  }, [emailBlurred, emailFormatValid, emailExists, email]);
  const [referralInvalid, setReferralInvalid] = useState(false);
  const [referralBlurred, setReferralBlurred] = useState(false);

  useEffect(() => {
    if (
      hasReferral === "yes" &&
      referralCheck?.valid === false &&
      referralCheck.checkedValue === referralId.trim()
    ) {
      setReferralInvalid(true);
      if (referralBlurred) setReferralId("");
    }
  }, [hasReferral, referralCheck, referralId, referralBlurred]);
  const copyPassword = async () => {
    try {
      await navigator.clipboard.writeText(autoPassword);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (err) {
      console.log(err);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!termsAccepted) {
      setTermsError(true);
      setTermsOpen(true);
      return;
    }
    setTermsError(false);
    setLoading(true);
    try {
      const res = await axios.post("https://vnex-backend.onrender.com/api/", {
        name,
        relationType,
        relationName,
        gender,
        contact_no,
        aadhaar_no,
        pan,
        email,
        password: autoPassword,
        referralId: hasReferral === "yes" ? referralId : null,
      });
      setStore(res.data);
       Swal.fire({
                title: "Success",
                text:"You Successfully Registered",
                icon:"success"
            })
      onClose?.();
    } catch (err) {
      const field = err.response?.data?.field;
      if (field) {
        const duplicateMessages = {
          contact_no: "This contact number already exists.",
          aadhaar_no: "This Aadhaar number already exists.",
          pan: "This PAN number already exists.",
          email: "This email ID already exists.",
        };
        if (field === "referralId") {
          setReferralId("");
          setReferralInvalid(true);
        } else if (field === "contact_no") {
          setContactNo("");
          setContactInvalid(true);
        } else if (field === "aadhaar_no") {
          setAadhaarNo("");
          setAadhaarInvalid(true);
        } else if (field === "pan") {
          setPan("");
          setPanInvalid(true);
        } else if (field === "email") {
          setEmail("");
          setEmailInvalid(true);
          setEmailInvalidFormat(false);
        }
        setServerFieldErrors((current) => ({
          ...current,
          [field]: duplicateMessages[field] || err.response?.data?.message || "This value already exists.",
        }));
      } else {
        Swal.fire({
          title: "Error",
          text:err.response?.data?.message || "Something went wrong",
          icon:"error"
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return showLogin ? (
    <LoginForm onClose={onClose} onCreateAccount={() => setShowLogin(false)} />
  ) : (
    <>
      <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-slate-950/60 px-3 py-3 backdrop-blur-sm sm:items-center" onMouseDown={(event) => event.target === event.currentTarget && onClose?.()}>
        <section role="dialog" aria-modal="true" aria-labelledby="register-title" className="relative grid max-h-[calc(100dvh-1.5rem)] w-full max-w-5xl overflow-x-hidden overflow-y-auto rounded-[1.75rem] bg-white shadow-2xl shadow-blue-950/30 md:grid-cols-[0.8fr_1.2fr]">
          <button type="button" onClick={onClose} aria-label="Close registration form" className="absolute cursor-pointer right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-500 shadow-sm transition hover:bg-white hover:text-blue-800 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m18 6-12 12M6 6l12 12" /></svg>
          </button>

          {/* ============ LEFT PANEL (unchanged design) ============ */}
          <aside className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-950 via-blue-800 to-blue-600 p-8 text-white md:flex">
            <div className="absolute -right-24 top-20 h-80 w-80 rounded-full border-[50px] border-white/5" />
            <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl" />
            <div className="relative rounded-2xl bg-white p-3 shadow-xl shadow-blue-950/20">
              <img src={vnexLogo} alt="VNEX India Group of Companies" className="h-auto w-full object-contain [clip-path:inset(0_0_2px_2px)]" />
            </div>
            <div className="relative mt-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-blue-50 backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-orange-400" /> Welcome to VNEX INDIA
              </span>
              <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight lg:text-4xl">One account.<br /><span className="text-orange-300">More possibilities.</span></h2>
              <p className="mt-3 max-w-sm text-sm leading-6 text-blue-100">Join a growing family of services designed to make everyday life easier.</p>
            </div>
            <div className="relative mt-8 flex items-center gap-3 text-xs font-medium text-blue-100">
              <div className="flex -space-x-2" aria-hidden="true">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border-2
                 border-blue-800 bg-orange-400">🛒</span>
                <span className="flex h-8 w-8 items-center justify-center
                 rounded-full border-2 border-blue-800 bg-emerald-400">🌿</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full 
                border-2 border-blue-800 bg-amber-300">✈️</span>
              </div>
              <span>Shopping, wellness, travel and more</span>
            </div>
          </aside>

          {/* ============ RIGHT PANEL ============ */}
          <div className="px-5 py-5 sm:px-8 md:px-9 md:py-6">
            <div className="mb-4 flex items-center justify-between gap-4 md:hidden">
              <img src="/vnex-logo.jpeg" alt="VNEX India Group of Companies" className="h-10 w-auto max-w-[72%] object-contain [clip-path:inset(0_0_2px_2px)]" />
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-orange-500" />
            </div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-orange-500">Create your account</p>
            <h1 id="register-title" className="mt-1 text-2xl font-black tracking-tight text-blue-950 sm:text-3xl">Join the VNEX family</h1>
            <p className="mt-1 text-xs font-bold leading-5 text-slate-500">Enter your details to get started. It only takes a minute.</p>

            <form className="mt-4 space-y-3" onSubmit={handleRegister}>

              {/* ============ REFERRAL TOGGLE (+ Referral ID only when Yes) ============ */}
              <div className="rounded-2xl border border-orange-100 bg-gradient-to-br from-orange-50/80 via-white to-blue-50/60 p-3 shadow-sm shadow-orange-100/60">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/30" aria-hidden="true">
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12v8H4v-8" /><path d="M2 7h20v5H2z" /><path d="M12 22V7" /><path d="M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7Z" /><path d="M12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7Z" /></svg>
                    </span>
                    <div className="leading-tight">
                      <p className="text-sm font-extrabold text-blue-950">Do you have a Referral ID?</p>
                      <p className="text-[11px] text-slate-500">Choose Yes to enter your referral.</p>
                    </div>
                  </div>

                  {/* Segmented No / Yes toggle */}
                  <div role="radiogroup" aria-label="Do you have a Referral ID" className="relative grid w-32 shrink-0 grid-cols-2 rounded-full bg-slate-100 p-1 text-sm font-bold">
                    <span aria-hidden="true" className={`absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-gradient-to-r from-orange-500 to-amber-500 shadow-md shadow-orange-500/30 transition-transform duration-300 ${hasReferral === "yes" ? "translate-x-full" : "translate-x-0"}`} />
                    <button type="button" role="radio" aria-checked={hasReferral === "no"} onClick={() => setHasReferral("no")} className={`relative z-10 cursor-pointer rounded-full py-1 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 ${hasReferral === "no" ? "text-white" : "text-slate-500 hover:text-blue-800"}`}>No</button>
                    <button type="button" role="radio" aria-checked={hasReferral === "yes"} onClick={() => setHasReferral("yes")} className={`relative z-10 cursor-pointer rounded-full py-1 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 ${hasReferral === "yes" ? "text-white" : "text-slate-500 hover:text-blue-800"}`}>Yes</button>
                  </div>
                </div>

                {/* Referral ID — full row, only when Yes */}
                {hasReferral === "yes" && (
                  <label className="mt-3 block space-y-1">
                    <span className={labelClass}>Referral ID</span>
                    <span className="relative block">
                      <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-orange-500" aria-hidden="true">
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18" /></svg>
                      </span>
                      <input
                        className={`${inputClass} pl-9 pr-10 font-semibold uppercase tracking-wider ${serverFieldErrors.referralId || referralInvalid || referralCheckFailed ? "!border-red-500 !bg-red-50 !text-red-900 focus:!border-red-500 focus:!ring-red-100" : referralExists ? "!border-emerald-500 !bg-emerald-50 !text-emerald-900 focus:!border-emerald-500 focus:!ring-emerald-100" : ""}`}
                        type="text"
                        name="referralId"
                        value={referralId}
                        aria-invalid={Boolean(serverFieldErrors.referralId || referralInvalid || referralCheckFailed)}
                        onChange={(e) => {
                          setReferralId(e.target.value);
                          setReferralInvalid(false);
                          setReferralBlurred(false);
                          setServerFieldErrors((current) => ({ ...current, referralId: "" }));
                        }}
                        onBlur={() => setReferralBlurred(true)}
                        placeholder="Enter your Referral ID"
                        autoComplete="off"
                        required
                      />
                      <AvailabilityCheck show={referralExists && !serverFieldErrors.referralId} />
                    </span>
                    {serverFieldErrors.referralId && <span className="block text-xs font-semibold text-red-700">{serverFieldErrors.referralId}</span>}
                    {!serverFieldErrors.referralId && referralInvalid && <span role="alert" className="block text-xs font-semibold text-red-700">Referral ID is not valid.</span>}
                    {!serverFieldErrors.referralId && !referralInvalid && referralCheckFailed && <span role="alert" className="block text-xs font-semibold text-red-700">Could not verify the Referral ID. Check your connection and try again.</span>}
                    {!serverFieldErrors.referralId && referralCheck?.valid && (
                      <span className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                        <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.78-9.72a.75.75 0 0 0-1.06-1.06L9 10.94 7.28 9.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.06 0l4.25-4.25Z" clipRule="evenodd" /></svg>
                        Referral ID · {referralCheck.name}
                      </span>
                    )}
                  </label>
                )}
              </div>

              {/* ============ ALL 8 FIELDS — always visible ============ */}
              <div className="grid gap-x-3 gap-y-2.5 sm:grid-cols-2">

                {/* 1. Name */}
                <label className="block space-y-1">
                  <span className={labelClass}>Name</span>
                  <input
                    className={inputClass}
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Priya Sharma"
                    required
                  />
                </label>

                <div className="block space-y-1">
                  <span className={labelClass}>S.O. / D.O. / W.O.</span>
                  <div className="grid grid-cols-[6.5rem_1fr] gap-2">
                    <select
                      className={`${inputClass} cursor-pointer px-2.5 font-semibold text-blue-900`}
                      name="relationType"
                      value={relationType}
                      onChange={(e) => setRelationType(e.target.value)}
                      aria-label="Relation type"
                    >
                      <option value="Son of">S/O</option>
                      <option value="Daughter of">D/O</option>
                      <option value="Wife of">W/O</option>
                    </select>
                    <input
                      className={inputClass}
                      type="text"
                      name="relationName"
                      value={relationName}
                      onChange={(e) => setRelationName(e.target.value)}
                      placeholder="Name"
                      required
                    />
                  </div>
                </div>

                {/* 3. Gender */}
                <fieldset className="space-y-1">
                  <legend className={labelClass}>Gender</legend>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { label: "Male", value: "male" },
                      { label: "Female", value: "female" },
                      { label: "Other", value: "others" },
                    ].map((g, i) => (
                      <label key={g.value} className="cursor-pointer">
                        <input
                          type="radio"
                          name="gender"
                          value={g.value}
                          checked={gender === g.value}
                          onChange={(e) => setGender(e.target.value)}
                          required={i === 0}
                          className="peer sr-only"
                        />
                        <span className="flex items-center justify-center rounded-xl border border-slate-200 bg-white py-2 text-sm font-semibold text-slate-600 transition hover:border-blue-300 hover:text-blue-800 peer-checked:border-transparent peer-checked:bg-gradient-to-r peer-checked:from-blue-800 peer-checked:to-blue-600 peer-checked:text-white peer-checked:shadow-md peer-checked:shadow-blue-800/25 peer-focus-visible:ring-4 peer-focus-visible:ring-orange-200">
                          {g.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                {/* 4. Contact no — digits only, max 10 */}
                <label className="block space-y-1">
                  <span className={labelClass}>Contact no.</span>
                  <span className="relative block">
                    <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm font-bold text-blue-800">+91</span>
                    <input
                      className={`${inputClass} pl-11 pr-10 ${(serverFieldErrors.contact_no || contactInvalid || contactExists || contactCheckFailed) ? "!border-red-500 !bg-red-50 !text-red-900 focus:!border-red-500 focus:!ring-red-100" : contactAvailable ? "!border-emerald-500 !bg-emerald-50" : ""}`}
                      type="tel"
                      name="contact_no"
                      aria-invalid={Boolean(serverFieldErrors.contact_no || contactInvalid || contactExists || contactCheckFailed)}
                      inputMode="numeric"
                      autoComplete="tel-national"
                      pattern="[0-9]{10}"
                      maxLength={10}
                      value={contact_no}
                      onBlur={() => setContactBlurred(true)}

                      onChange={(e) => {

                        setContactBlurred(false);
                        setContactInvalid(false);
                        setContactNo(e.target.value.replace(/\D/g, "").slice(0, 10));
                        setServerFieldErrors((current) => ({ ...current, contact_no: "" }));
                      }}
                      placeholder="10-digit mobile number"
                      required
                    />
                    <AvailabilityCheck show={contactAvailable && !serverFieldErrors.contact_no} />
                  </span>
                  {serverFieldErrors.contact_no && <span role="alert" className="block text-xs font-semibold text-red-700">{serverFieldErrors.contact_no}</span>}
                  {!serverFieldErrors.contact_no && (contactInvalid || contactExists) && <span role="alert" className="block text-xs font-semibold text-red-700">This contact number already exists.</span>}
                  {!serverFieldErrors.contact_no && !contactExists && contactCheckFailed && <span role="alert" className="block text-xs font-semibold text-red-700">Could not verify this contact number. Check your connection and try again.</span>}
                </label>

                {/* 5. Aadhaar no — digits only, max 12 */}
                <label className="block space-y-1">
                  <span className={labelClass}>Aadhaar no.</span>
                  <span className="relative block">
                    <input
                    className={`${inputClass} pr-10 tracking-widest ${(serverFieldErrors.aadhaar_no || aadhaarInvalid || aadhaarExists || aadhaarCheckFailed) ? "!border-red-500 !bg-red-50 !text-red-900 focus:!border-red-500 focus:!ring-red-100" : aadhaarAvailable ? "!border-emerald-500 !bg-emerald-50" : ""}`}
                    type="text"
                    name="aadhaar_no"
                    aria-invalid={Boolean(serverFieldErrors.aadhaar_no || aadhaarInvalid || aadhaarExists || aadhaarCheckFailed)}
                    inputMode="numeric"
                    pattern="[0-9]{12}"
                    maxLength={12}
                    value={aadhaar_no}
                    onBlur={() => setAadhaarBlurred(true)}

                    onChange={(e) => {

                      setAadhaarBlurred(false);
                      setAadhaarInvalid(false);
                      setAadhaarNo(e.target.value.replace(/\D/g, "").slice(0, 12));
                      setServerFieldErrors((current) => ({ ...current, aadhaar_no: "" }));
                    }}
                    placeholder="12-digit Aadhaar number"
                    required
                    />
                    <AvailabilityCheck show={aadhaarAvailable && !serverFieldErrors.aadhaar_no} />
                  </span>
                  {serverFieldErrors.aadhaar_no && <span role="alert" className="block text-xs font-semibold text-red-700">{serverFieldErrors.aadhaar_no}</span>}
                  {!serverFieldErrors.aadhaar_no && (aadhaarInvalid || aadhaarExists) && <span role="alert" className="block text-xs font-semibold text-red-700">This Aadhaar number already exists.</span>}
                  {!serverFieldErrors.aadhaar_no && !aadhaarExists && aadhaarCheckFailed && <span role="alert" className="block text-xs font-semibold text-red-700">Could not verify this Aadhaar number. Check your connection and try again.</span>}
                </label>

                {/* 6. PAN number */}
                <label className="block space-y-1">
                  <span className={labelClass}>PAN Number</span>
                  <span className="relative block">
                    <input
                      className={`${inputClass} pr-10 tracking-widest uppercase ${(serverFieldErrors.pan || panInvalid || panExists || panCheckFailed) ? "!border-red-500 !bg-red-50 !text-red-900 focus:!border-red-500 focus:!ring-red-100" : panAvailable ? "!border-emerald-500 !bg-emerald-50" : ""}`}
                      type="text"
                      name="pan"
                      aria-invalid={Boolean(serverFieldErrors.pan || panInvalid || panExists || panCheckFailed)}
                      autoCapitalize="characters"
                      autoComplete="off"
                      pattern="[A-Z]{5}[0-9]{4}[A-Z]"
                      maxLength={10}
                      value={pan}
                      onBlur={() => setPanBlurred(true)}
                      onChange={(event) => {
                        setPanBlurred(false);
                        setPanInvalid(false);
                        setPan(event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10));
                        setServerFieldErrors((current) => ({ ...current, pan: "" }));
                      }}
                      placeholder="ABCDE1234F"
                      required
                    />
                    <AvailabilityCheck show={panAvailable && !serverFieldErrors.pan} />
                  </span>
                  {serverFieldErrors.pan && <span role="alert" className="block text-xs font-semibold text-red-700">{serverFieldErrors.pan}</span>}
                  {!serverFieldErrors.pan && (panInvalid || panExists) && <span role="alert" className="block text-xs font-semibold text-red-700">This PAN number already exists.</span>}
                  {!serverFieldErrors.pan && !panExists && panCheckFailed && <span role="alert" className="block text-xs font-semibold text-red-700">Could not verify this PAN number. Check your connection and try again.</span>}
                </label>

                {/* 7. Email */}
                <label className="block space-y-1">
                  <span className={labelClass}>Email ID</span>
                  <span className="relative block">
                    <input
                    className={`${inputClass} pr-10 ${(serverFieldErrors.email || emailInvalid || emailFormatError || emailExists || emailCheckFailed) ? "!border-red-500 !bg-red-50 !text-red-900 focus:!border-red-500 focus:!ring-red-100" : emailAvailable ? "!border-emerald-500 !bg-emerald-50 !text-emerald-900 focus:!border-emerald-500 focus:!ring-emerald-100" : ""}`}
                    type="email"
                    name="email"
                    maxLength={254}
                    aria-invalid={Boolean(serverFieldErrors.email || emailInvalid || emailFormatError || emailExists || emailCheckFailed)}
                    autoComplete="email"
                    value={email}
                    onBlur={() => setEmailBlurred(true)}
                    onChange={(e) => {
                      setEmailBlurred(false);
                      setEmailInvalid(false);
                      setEmailInvalidFormat(false);
                      setEmail(e.target.value.toLowerCase());
                      setServerFieldErrors((current) => ({ ...current, email: "" }));
                    }}
                    placeholder="you@example.com"
                    required
                    />
                    <AvailabilityCheck show={emailAvailable && !serverFieldErrors.email} />
                  </span>
                  {serverFieldErrors.email && <span role="alert" className="block text-xs font-semibold text-red-700">{serverFieldErrors.email}</span>}
                  {!serverFieldErrors.email && (emailInvalidFormat || emailFormatError) && <span className="block text-xs font-semibold text-red-700">Enter a valid email address.</span>}
                  {!serverFieldErrors.email && !emailFormatError && ((emailInvalid && !emailInvalidFormat) || emailExists) && <span role="alert" className="block text-xs font-semibold text-red-700">This email ID already exists.</span>}
                  {!serverFieldErrors.email && !emailExists && emailCheckFailed && <span role="alert" className="block text-xs font-semibold text-red-700">Could not verify this email address. Check your connection and try again.</span>}
                  {!serverFieldErrors.email && emailAvailable && <span className="block text-xs font-medium text-emerald-700">Email is valid and available.</span>}
                </label>

                {/* 8. Password — auto-generated, can be edited */}
                <div className="block space-y-1 sm:col-span-2">
                  <span className={labelClass}>
                    Password{" "}
                    <span className="font-medium text-orange-500">
                      {isEditingPassword ? "(editing)" : "(auto-generated)"}
                    </span>
                  </span>
                  <span className="relative block">
                    <input
                      ref={passwordRef}
                      className={`${inputClass} pr-36 font-mono font-semibold tracking-wider text-blue-900 ${isEditingPassword ? "bg-white" : "bg-slate-50"}`}
                      type={showAutoPassword ? "text" : "password"}
                      name="password"
                      value={autoPassword}
                      onChange={(e) => setAutoPassword(e.target.value)}
                      readOnly={!isEditingPassword}
                      minLength={8}
                      autoComplete="new-password"
                      aria-label="Password"
                      required
                    />
                    <span className="absolute inset-y-0 right-2 my-auto flex h-8 items-center gap-0.5">
                      {/* Show / Hide */}
                      <button type="button" onClick={() => setShowAutoPassword((v) => !v)} aria-label={showAutoPassword ? "Hide password" : "Show password"} className="h-8 rounded-lg px-2 text-xs font-bold text-gray-400 cursor-pointer hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300">
                        {showAutoPassword ? <LuEyeOff size={18} /> : <LuEye size={18} />}
                      </button>

                      {/* Copy */}
                      <button type="button" onClick={copyPassword} aria-label="Copy password" className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-blue-700 text-gray-400  hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300">
                        {copied ? (
                          <svg viewBox="0 0 24 24" className="h-4 w-4 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5L20 7" /></svg>
                        ) : (
                          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h9" /></svg>
                        )}
                      </button>

                      {/* Regenerate (hidden while editing) */}
                      {!isEditingPassword && (
                        <button type="button" onClick={() => setAutoPassword(generatePassword())} aria-label="Generate a new password" className="flex cursor-pointer h-8 w-8 items-center justify-center rounded-lg text-orange-500 hover:bg-orange-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-300">
                          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8" /><path d="M21 3v5h-5" /></svg>
                        </button>
                      )}

                      {/* Edit / Done */}
                      <button
                        type="button"
                        onClick={() => {
                          if (isEditingPassword && autoPassword.length < 8) return; // keep editing until valid
                          setIsEditingPassword((v) => !v);
                          if (!isEditingPassword) setTimeout(() => passwordRef.current?.focus(), 0);
                        }}
                        aria-label={isEditingPassword ? "Save password" : "Edit password"}
                        className={`flex h-8 w-8 items-center justify-center cursor-pointer text-gray-400 rounded-lg focus:outline-none focus-visible:ring-2 ${isEditingPassword ? "bg-emerald-50 text-emerald-600 focus-visible:ring-emerald-300" : "text-blue-700 hover:bg-blue-50 focus-visible:ring-blue-300"}`}
                      >
                        {isEditingPassword ? (
                          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5L20 7" /></svg>
                        ) : (
                          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>
                        )}
                      </button>
                    </span>
                  </span>
                  {isEditingPassword && autoPassword.length < 8 && (
                    <p className="text-[11px] font-medium text-red-500">Password must be at least 8 characters.</p>
                  )}
                </div>
              </div>

              {/* ============ TERMS + SUBMIT ============ */}
              <label className="flex items-start gap-2.5 pt-0.5 text-xs leading-5 text-slate-600">
                <input type="checkbox" name="terms" checked={termsAccepted} onClick={(event) => { event.preventDefault(); setTermsOpen(true); }} readOnly className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-orange-500 focus:ring-orange-300" />
                <span>I agree to the <button type="button" onClick={() => setTermsOpen(true)} className="font-semibold text-blue-700 underline decoration-blue-200 underline-offset-2 hover:text-orange-600">Terms of Service</button> and <a href="#privacy" className="font-semibold text-blue-700 underline decoration-blue-200 underline-offset-2 hover:text-orange-600">Privacy Policy</a>.</span>
              </label>
              {termsError && <p className="text-xs font-semibold text-red-700">Please accept the Terms of Service before registering.</p>}
              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-2 rounded-xl cursor-pointer bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-orange-500/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-orange-500/30 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {loading ? "Creating account..." : "Create my account"}
                {!loading && <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>}
              </button>
            </form>

            {termsOpen && (
              <div className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setTermsOpen(false)}>
                <section role="dialog" aria-modal="true" aria-labelledby="terms-title" className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
                  <h2 id="terms-title" className="text-xl font-black text-blue-950">Terms of Service</h2>
                  <p className="mt-1 text-sm text-slate-500">Please review and accept these terms to create your account.</p>
                  <ol className="mt-5 list-decimal space-y-3 pl-5 text-sm leading-6 text-slate-700">
                    <li><strong>Age requirement:</strong> You must be at least 18 years old to register.</li>
                    <li><strong>Fees:</strong> There are no registration or membership fees.</li>
                    <li><strong>Acceptance:</strong> You agree to these Terms of Service when you accept and register.</li>
                    <li><strong>Compliance with laws:</strong> You agree to comply with all applicable laws and regulations.</li>
                  </ol>
                  <div className="mt-6 flex justify-end gap-3">
                    <button type="button" onClick={() => { setTermsAccepted(false); setTermsOpen(false); }} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold text-slate-600 cursor-pointer hover:bg-slate-50">Cancel</button>
                    <button type="button" onClick={() => { setTermsAccepted(true); setTermsError(false); setTermsOpen(false); }} className="rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 cursor-pointer px-4 py-2 text-sm font-bold text-white shadow-md">Accept terms</button>
                  </div>
                </section>
              </div>
            )}
            <p className="mt-3 text-center text-sm text-slate-500">Already have an account?{" "}
              <button type="button" onClick={() => setShowLogin(true)} className="font-bold text-blue-700 hover:text-orange-600 cursor-pointer">Sign in</button>
            </p>
            <div className="mt-2 flex items-center justify-center gap-2 text-xs text-slate-400"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>Your information is kept secure.</div>
          </div>
        </section>
      </div>
    </>
  );
}


 

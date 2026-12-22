
import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  UserRound,
  ChevronDown,
  LogOut,
  Settings,
  ShieldCheck,
} from "lucide-react";

function AdminNavbar() {
  const [profileOpen, setProfileOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Logout function
  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmLogout) return;

    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");

    navigate("/admin/login");
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-gray-100 shadow-sm">

      <div className="h-[72px] px-4 sm:px-6 lg:px-8 flex items-center justify-between">

        {/* LEFT SIDE - LOGO */}
        <div className="flex items-center gap-3">

          <div className="w-10 h-10 rounded-xl bg-[#102D52] flex items-center justify-center">
            <ShieldCheck className="text-white" size={23} />
          </div>

          <div>
            <h1 className="text-lg sm:text-xl font-extrabold text-[#102D52]">
              VNEX <span className="text-[#F28A32]">HOLIDAYS</span>
            </h1>

            <p className="text-[10px] sm:text-xs text-gray-400 font-semibold tracking-widest uppercase">
              Admin Panel
            </p>
          </div>

        </div>

        {/* RIGHT SIDE - ADMIN PROFILE */}
        <div className="relative" ref={dropdownRef}>

          <button
            type="button"
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-gray-50 transition"
          >

            <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center border border-orange-200">
              <UserRound size={21} className="text-[#F28A32]" />
            </div>

            <div className="hidden sm:block text-left">
              <p className="text-sm font-bold text-[#102D52]">
                Admin
              </p>

              <p className="text-xs text-gray-400">
                 Administrator
              </p>
            </div>

            <ChevronDown
              size={17}
              className={`text-gray-400 transition-transform ${
                profileOpen ? "rotate-180" : ""
              }`}
            />

          </button>

          {/* PROFILE DROPDOWN */}
          {profileOpen && (
            <div className="absolute right-0 top-14 w-72 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden">

              {/* ADMIN INFORMATION */}
              <div className="p-4 bg-gray-50 border-b border-gray-100">

                <div className="flex items-center gap-3">

                  <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                    <UserRound size={24} className="text-[#F28A32]" />
                  </div>

                  <div>
                    <h3 className="font-bold text-[#102D52]">
                      Admin
                    </h3>

                    <p className="text-xs text-gray-500">
                      vnexholiday@gmail.com
                    </p>
                  </div>

                </div>

                {/* <span className="inline-block mt-3 text-xs font-semibold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                  Super Administrator
                </span> */}

              </div>

              {/* DROPDOWN OPTIONS */}
              <div className="p-2">

                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    navigate("/admin/profile");
                  }}
                  className="w-full flex items-center gap-3 p-3 rounded-lg text-sm text-gray-600 hover:bg-orange-50 hover:text-[#F28A32] transition"
                >
                  <UserRound size={18} />
                  My Profile
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    navigate("/admin/settings");
                  }}
                  className="w-full flex items-center gap-3 p-3 rounded-lg text-sm text-gray-600 hover:bg-orange-50 hover:text-[#F28A32] transition"
                >
                  <Settings size={18} />
                  Account Settings
                </button>

                <div className="border-t border-gray-100 my-2"></div>

                {/* LOGOUT BUTTON */}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 p-3 rounded-lg text-sm font-semibold text-red-500 hover:bg-red-50 transition"
                >
                  <LogOut size={18} />
                  Logout
                </button>

              </div>

            </div>
          )}

        </div>

      </div>
    </header>
  );
}

export default AdminNavbar;

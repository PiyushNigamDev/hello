
import React, { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Hotel,
  Plane,
  Palmtree,
  House,
  TrainFront,
  Ticket,
  Users,
  Wallet,
  BadgePercent,
  Star,
  ChartNoAxesCombined,
  UserRoundCog,
  Settings,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  LogOut,
  Bell,
  Globe,
  ShieldCheck,
  FileText,
  Headset,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

const bookingLinks = [
  {
    name: "Hotel Bookings",
    path: "/admin/hotel-bookings",
    icon: Hotel,
  },
  {
    name: "Flight Bookings",
    path: "/admin/flight-bookings",
    icon: Plane,
  },
  {
    name: "Holiday Package Bookings",
    path: "/admin/holiday-package-bookings",
    icon: Palmtree,
  },
  
  {
    name: "Train Bookings",
    path: "/admin/train-bookings",
    icon: TrainFront,
  },
  {
    name: "Activities Bookings",
    path: "/admin/activities-bookings",
    icon: Ticket,
  },
];

const managementLinks = [
  {
    name: "Customer Management",
    path: "/admin/customers",
    icon: Users,
  },
  {
    name: "Payment Management",
    path: "/admin/payments",
    icon: Wallet,
  },
  {
    name: "Offers & Coupons",
    path: "/admin/offers",
    icon: BadgePercent,
  },
  {
    name: "Reviews & Ratings",
    path: "/admin/reviews",
    icon: Star,
  },
  {
    name: "Associate Management",
    path: "/admin/associates",
    icon: UserRoundCog,
  },
  {
    name: "Reports & Analytics",
    path: "/admin/reports",
    icon: ChartNoAxesCombined,
  },
  {
    name: "Website Content",
    path: "/admin/website-content",
    icon: Globe,
  },
];

const systemLinks = [
  {
    name: "Staff Management",
    path: "/admin/staff",
    icon: Users,
  },
  {
    name: "Roles & Permissions",
    path: "/admin/permissions",
    icon: ShieldCheck,
  },
  {
    name: "Notifications",
    path: "/admin/notifications",
    icon: Bell,
  },
  {
    name: "Activity Logs",
    path: "/admin/activity-logs",
    icon: FileText,
  },
  {
    name: "Settings",
    path: "/admin/settings",
    icon: Settings,
  },
];

function AdminSidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const bookingPathActive = bookingLinks.some(
    (item) => location.pathname === item.path
  );

  const [bookingOpen, setBookingOpen] = useState(bookingPathActive);

  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmLogout) return;

    // Add your authentication logout logic here.
    navigate("/admin/login");
  };

  const renderLink = (item) => {
    const Icon = item.icon;

    return (
      <NavLink
        key={item.path}
        to={item.path}
        title={collapsed ? item.name : ""}
        onClick={() => setMobileOpen(false)}
        className={({ isActive }) =>
          `group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-all duration-200 ${
            isActive
              ? "bg-[#F28A32] text-white shadow-lg "
              : "text-slate-300 hover:bg-white/10 hover:text-white"
          } ${collapsed ? "justify-center" : ""}`
        }
      >
        <Icon size={19} className="shrink-0" />
        {!collapsed && (
          <span className="min-w-0 flex-1">{item.name}</span>
        )}
      </NavLink>
    );
  };

  const SidebarContent = () => (
    <>
      {/* LOGO */}
      <div className="flex h-[76px] items-center justify-between border-b border-white/10 px-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F28A32]">
            <Plane size={23} className="text-white" />
          </div>

          {!collapsed && (
            <div>
              <h2 className="text-lg font-black tracking-wide text-white">
                VNEX <span className="text-[#F28A32]">HOLIDAYS</span>
              </h2>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                Administration
              </p>
            </div>
          )}
        </div>

        <button
          onClick={() => setMobileOpen(false)}
          className="rounded-lg p-2 text-slate-300 hover:bg-white/10 lg:hidden"
        >
          <X size={20} />
        </button>
      </div>

      {/* NAVIGATION */}
      <div className="flex-1 overflow-y-auto px-3 py-5">

        {/* DASHBOARD */}
        <p className={`mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500 ${collapsed ? "text-center" : ""}`}>
          {!collapsed && "Main Menu"}
        </p>

        {renderLink({
          name: "Dashboard",
          path: "/admin/dashboard",
          icon: LayoutDashboard,
        })}

        {/* BOOKINGS */}
        <div className="mt-7">
          {!collapsed && (
            <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
              Booking Management
            </p>
          )}

          <button
            onClick={() => setBookingOpen(!bookingOpen)}
            title={collapsed ? "Booking Management" : ""}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${
              bookingPathActive
                ? "bg-white/10 text-white"
                : "text-slate-300 hover:bg-white/10 hover:text-white"
            } ${collapsed ? "justify-center" : ""}`}
          >
            <CalendarIcon />
            {!collapsed && (
              <>
                <span className="flex-1 text-left">
                  Booking Management
                </span>
                {bookingOpen ? (
                  <ChevronDown size={16} />
                ) : (
                  <ChevronRight size={16} />
                )}
              </>
            )}
          </button>

          {bookingOpen && !collapsed && (
            <div className="ml-5 mt-2 space-y-1 border-l border-white/15 pl-3">
              {bookingLinks.map((item) => renderLink(item))}
            </div>
          )}
        </div>

        {/* MANAGEMENT */}
        <div className="mt-7">
          {!collapsed && (
            <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
              Business Management
            </p>
          )}

          <div className="space-y-1">
            {managementLinks.map((item) => renderLink(item))}
          </div>
        </div>

        {/* SYSTEM */}
        {/* <div className="mt-7">
          {!collapsed && (
            <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
              System Management
            </p>
          )}

          <div className="space-y-1">
            {systemLinks.map((item) => renderLink(item))}
          </div>
        </div> */}
      </div>

    
    </>
  );

  return (
    <>
      {/* MOBILE HEADER */}
      <div className="fixed left-0 right-0 top-0 z-40 flex h-16 items-center justify-between bg-[#102D52] px-4 lg:hidden">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-[#F28A32] p-2">
            <Plane size={19} className="text-white" />
          </div>
          <span className="font-black text-white">
            VNEX <span className="text-[#F28A32]">HOLIDAYS</span>
          </span>
        </div>

        <button
          onClick={() => setMobileOpen(true)}
          className="rounded-lg p-2 text-white hover:bg-white/10"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* DESKTOP COLLAPSE BUTTON */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="fixed left-[248px] top-5 z-50 hidden rounded-full border border-gray-200 bg-white p-2 text-[#102D52] shadow-md transition-all hover:text-[#F28A32] lg:block"
        style={{ left: collapsed ? "72px" : "248px" }}
      >
        {collapsed ? (
          <PanelLeftOpen size={18} />
        ) : (
          <PanelLeftClose size={18} />
        )}
      </button>

      {/* DESKTOP SIDEBAR */}
      <aside
        className={`fixed bottom-0 left-0 top-0 z-40 hidden flex-col bg-[#102D52] shadow-xl transition-all duration-300 lg:flex ${
          collapsed ? "w-[80px]" : "w-[260px]"
        }`}
      >
        <SidebarContent />
      </aside>

      {/* MOBILE OVERLAY */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-50 bg-black/50 lg:hidden"
        />
      )}

      {/* MOBILE SIDEBAR */}
      <aside
        className={`fixed bottom-0 left-0 top-0 z-[60] flex w-[280px] flex-col bg-[#102D52] shadow-2xl transition-transform duration-300 lg:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <SidebarContent />
      </aside>
    </>
  );
}

function CalendarIcon() {
  return <Ticket size={19} className="shrink-0" />;
}

export default AdminSidebar;

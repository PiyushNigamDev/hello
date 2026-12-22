import { Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import AdminNavbar from "./AdminNavbar";

function AdminLayout() {
  return (
    <div className="min-h-screen bg-[#F5F7FB]">
      <AdminSidebar />

      <main className="min-h-screen pt-16 lg:pt-0 lg:pl-[260px]">
        <AdminNavbar />

        <div className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default AdminLayout;
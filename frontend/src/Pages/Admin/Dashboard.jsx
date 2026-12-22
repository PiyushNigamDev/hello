
import React from "react";
import { useNavigate } from "react-router-dom";

import {
  Hotel,
  Plane,
  Palmtree,
  House,
  TrainFront,
  Ticket,
  ArrowUpRight,
  CalendarCheck,
  ClipboardList,
  CheckCircle,
  Clock,
  XCircle,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

function Dashboard() {
  const navigate = useNavigate();

  // Sample summary data
  const summaryCards = [
    {
      title: "Total Bookings",
      count: "468",
      icon: ClipboardList,
      color: "blue",
      change: "All booking categories",
    },
    {
      title: "Confirmed Bookings",
      count: "312",
      icon: CheckCircle,
      color: "green",
      change: "Successfully confirmed",
    },
    {
      title: "Pending Bookings",
      count: "108",
      icon: Clock,
      color: "orange",
      change: "Waiting for confirmation",
    },
    {
      title: "Cancelled Bookings",
      count: "48",
      icon: XCircle,
      color: "red",
      change: "Cancelled reservations",
    },
  ];

  // Six booking categories
  const bookingCards = [
    {
      title: "Hotel Bookings",
      description: "Manage hotel reservations and guest details.",
      icon: Hotel,
      path: "/admin/hotel-bookings",
      color: "blue",
      count: "128",
    },
    {
      title: "Flight Bookings",
      description: "Manage flight reservations and passengers.",
      icon: Plane,
      path: "/admin/flight-bookings",
      color: "orange",
      count: "86",
    },
    {
      title: "Holiday Package Bookings",
      description: "Manage holiday packages and trip reservations.",
      icon: Palmtree,
      path: "/admin/holiday-package-bookings",
      color: "purple",
      count: "64",
    },
    {
      title: "Villa Bookings",
      description: "Manage villa reservations and guest stays.",
      icon: House,
      path: "/admin/villa-bookings",
      color: "green",
      count: "42",
    },
    {
      title: "Train Bookings",
      description: "Manage train reservations and journey details.",
      icon: TrainFront,
      path: "/admin/train-bookings",
      color: "pink",
      count: "95",
    },
    {
      title: "Activities Bookings",
      description: "Manage activities, experiences and participants.",
      icon: Ticket,
      path: "/admin/activities-bookings",
      color: "cyan",
      count: "53",
    },
  ];

  const summaryStyles = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    orange: "bg-orange-50 text-orange-600",
    red: "bg-red-50 text-red-600",
  };

  const colorStyles = {
    blue: {
      icon: "bg-blue-50 text-blue-600",
      border: "hover:border-blue-300",
      number: "text-blue-700",
    },
    orange: {
      icon: "bg-orange-50 text-orange-500",
      border: "hover:border-orange-300",
      number: "text-orange-600",
    },
    purple: {
      icon: "bg-purple-50 text-purple-600",
      border: "hover:border-purple-300",
      number: "text-purple-700",
    },
    green: {
      icon: "bg-green-50 text-green-600",
      border: "hover:border-green-300",
      number: "text-green-700",
    },
    pink: {
      icon: "bg-pink-50 text-pink-600",
      border: "hover:border-pink-300",
      number: "text-pink-700",
    },
    cyan: {
      icon: "bg-cyan-50 text-cyan-600",
      border: "hover:border-cyan-300",
      number: "text-cyan-700",
    },
  };

  // 1. Monthly booking chart
  const monthlyBookings = [
    { month: "Jan", bookings: 25 },
    { month: "Feb", bookings: 35 },
    { month: "Mar", bookings: 30 },
    { month: "Apr", bookings: 48 },
    { month: "May", bookings: 42 },
    { month: "Jun", bookings: 60 },
    { month: "Jul", bookings: 55 },
    { month: "Aug", bookings: 70 },
    { month: "Sep", bookings: 45 },
    { month: "Oct", bookings: 65 },
    { month: "Nov", bookings: 80 },
    { month: "Dec", bookings: 90 },
  ];

  // 2. Booking status chart
  const bookingStatus = [
    { name: "Confirmed", value: 312 },
    { name: "Pending", value: 108 },
    { name: "Cancelled", value: 48 },
  ];

  const statusColors = ["#16A34A", "#F28A32", "#DC2626"];

  // 3. Service-wise revenue chart
  // Sample revenue values only
  const serviceRevenue = [
    { service: "Hotels", revenue: 80000 },
    { service: "Flights", revenue: 50000 },
    { service: "Holidays", revenue: 120000 },
    { service: "Villas", revenue: 45000 },
    { service: "Trains", revenue: 30000 },
    { service: "Activities", revenue: 25000 },
  ];

  const totalRevenue = serviceRevenue.reduce(
    (total, item) => total + item.revenue,
    0
  );

  const formatCurrency = (value) =>
    `₹${Number(value).toLocaleString("en-IN")}`;

  return (
    <div className="space-y-3">

      {/* PAGE HEADING */}
     
      {/* BOOKING SUMMARY */}
      <div>
        <h2 className="text-md font-medium text-gray-400 mb-1">
          Booking Summary
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {summaryCards.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-500">
                      {item.title}
                    </p>

                    <h3 className="text-3xl font-extrabold text-[#102D52] mt-3">
                      {item.count}
                    </h3>
                  </div>

                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${summaryStyles[item.color]}`}
                  >
                    <Icon size={24} />
                  </div>
                </div>

                <p className="text-xs text-gray-400 mt-4">
                  {item.change}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* CHARTS SECTION */}
      <div>
        <h2 className="text-md font-bold text-gray-400 mb-4">
          Analytics Overview
        </h2>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

          {/* MONTHLY BOOKING CHART */}
          <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
            <div className="mb-5">
              <h3 className="text-lg font-bold text-[#102D52]">
                Monthly Bookings
              </h3>
              <p className="text-sm text-gray-400 mt-1">
                Booking activity throughout the year
              </p>
            </div>

            <div className="w-full h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={monthlyBookings}
                  margin={{ top: 10, right: 10, left: -15, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#E5E7EB"
                  />

                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                  />

                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                  />

                  <Tooltip
                    cursor={{ fill: "#FFF3E9" }}
                    contentStyle={{
                      borderRadius: "10px",
                      border: "1px solid #E5E7EB",
                    }}
                  />

                  <Bar
                    dataKey="bookings"
                    name="Bookings"
                    fill="#F28A32"
                    radius={[6, 6, 0, 0]}
                    barSize={25}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* BOOKING STATUS CHART */}
          <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
            <div className="mb-5">
              <h3 className="text-lg font-bold text-[#102D52]">
                Booking Status
              </h3>
              <p className="text-sm text-gray-400 mt-1">
                Confirmed, pending and cancelled bookings
              </p>
            </div>

            <div className="w-full h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={bookingStatus}
                    cx="50%"
                    cy="45%"
                    innerRadius={65}
                    outerRadius={100}
                    paddingAngle={4}
                    dataKey="value"
                    nameKey="name"
                  >
                    {bookingStatus.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={statusColors[index]}
                      />
                    ))}
                  </Pie>

                  <Tooltip />

                  <Legend
                    verticalAlign="bottom"
                    iconType="circle"
                    formatter={(value) => (
                      <span className="text-sm text-gray-600">
                        {value}
                      </span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* SERVICE-WISE REVENUE CHART */}
          <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm xl:col-span-2">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
              <div>
                <h3 className="text-lg font-bold text-[#102D52]">
                  Service-wise Income
                </h3>

                <p className="text-sm text-gray-400 mt-1">
                  Revenue generated from all booking categories
                </p>
              </div>

              <div className="bg-orange-50 rounded-xl px-4 py-3">
                <p className="text-xs text-gray-500 font-medium">
                  Total Income
                </p>

                <h3 className="text-xl font-extrabold text-[#F28A32]">
                  {formatCurrency(totalRevenue)}
                </h3>
              </div>
            </div>

            <div className="w-full h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={serviceRevenue}
                  margin={{ top: 10, right: 20, left: 5, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#E5E7EB"
                  />

                  <XAxis
                    dataKey="service"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                  />

                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                    tickFormatter={(value) => `₹${value / 1000}k`}
                  />

                  <Tooltip
                    formatter={(value) => [
                      formatCurrency(value),
                      "Revenue",
                    ]}
                    contentStyle={{
                      borderRadius: "10px",
                      border: "1px solid #E5E7EB",
                    }}
                  />

                  <Bar
                    dataKey="revenue"
                    name="Revenue"
                    fill="#102D52"
                    radius={[6, 6, 0, 0]}
                    barSize={45}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      </div>

      {/* SIX BOOKING CATEGORIES */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-md font-bold text-gray-400">
            Booking Management
          </h2>

          <span className="text-xs font-semibold text-gray-400">
            6 Categories
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {bookingCards.map((item, index) => {
            const Icon = item.icon;
            const styles = colorStyles[item.color];

            return (
              <div
                key={index}
                onClick={() => navigate(item.path)}
                className={`group bg-white border border-gray-100 ${styles.border} rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer`}
              >
                <div className="flex items-start justify-between">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center ${styles.icon}`}
                  >
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <div className="w-9 h-9 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-[#FFF3E9] transition">
                    <ArrowUpRight
                      size={19}
                      className="text-gray-400 group-hover:text-[#F28A32] transition"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="text-lg font-bold text-[#102D52] group-hover:text-[#F28A32] transition">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-400 mt-2 min-h-10">
                    {item.description}
                  </p>
                </div>

                <div className="border-t border-gray-100 mt-5 pt-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-400 font-medium">
                      Total Bookings
                    </p>

                    <p
                      className={`text-2xl font-extrabold mt-1 ${styles.number}`}
                    >
                      {item.count}
                    </p>
                  </div>

                  <span className="text-xs font-bold text-[#F28A32] bg-orange-50 px-3 py-2 rounded-lg group-hover:bg-[#F28A32] group-hover:text-white transition">
                    View Bookings
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}

export default Dashboard;

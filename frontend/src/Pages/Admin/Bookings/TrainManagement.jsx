
import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import {
  Train,
  Plus,
  Search,
  Filter,
  RefreshCw,
  Eye,
  Pencil,
  X,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Clock,
  MapPin,
  ArrowRight,
  CheckCircle2,
  Ban,
  Loader2,
} from "lucide-react";

// ======================================
// API CONFIGURATION
// ======================================

const API_BASE = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

const TRAIN_API = `${API_BASE}/trains`;

const initialForm = {
  trainNumber: "",
  trainName: "",
  fromStation: "",
  toStation: "",
  departureDate: "",
  departureTime: "",
  arrivalDate: "",
  arrivalTime: "",
  travelClass: "3A",
  quota: "General",
  status: "Active",
};

const trainClasses = ["1A", "2A", "3A", "3E", "SL", "CC", "EC", "2S"];

const quotas = [
  "General",
  "Tatkal",
  "Ladies",
  "Senior Citizen",
  "Premium Tatkal",
];

// ======================================
// HELPER FUNCTIONS
// ======================================

const formatDate = (date) => {
  if (!date) return "-";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getInputDate = (date) => {
  if (!date) return "";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "";

  return `${parsedDate.getFullYear()}-${String(
    parsedDate.getMonth() + 1
  ).padStart(2, "0")}-${String(parsedDate.getDate()).padStart(2, "0")}`;
};

// ======================================
// MAIN COMPONENT
// ======================================

const TrainManagement = () => {
  const [trains, setTrains] = useState([]);
  const [summary, setSummary] = useState({
    totalTrains: 0,
    totalActive: 0,
    totalInactive: 0,
  });

  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);

  const [showForm, setShowForm] = useState(false);
  const [showView, setShowView] = useState(false);
  const [editId, setEditId] = useState(null);
  const [selectedTrain, setSelectedTrain] = useState(null);

  const [form, setForm] = useState(initialForm);
  const [saving, setSaving] = useState(false);

  // ======================================
  // FETCH ALL TRAINS
  // ======================================

  const fetchTrains = async () => {
    try {
      setLoading(true);

      const response = await axios.get(TRAIN_API, {
        params: {
          search,
          status: statusFilter,
          page,
          limit: 20,
        },
      });

      if (response.data.status) {
        setTrains(response.data.data || []);

        setSummary(
          response.data.summary || {
            totalTrains: 0,
            totalActive: 0,
            totalInactive: 0,
          }
        );

        setTotalPages(
          Math.max(1, response.data.pagination?.totalPages || 1)
        );

        setTotalRecords(response.data.pagination?.totalTrains || 0);
      }
    } catch (error) {
      console.error("Fetch Trains Error:", error);

      Swal.fire({
        icon: "error",
        title: "Unable to Load Trains",
        text:
          error.response?.data?.message ||
          "Something went wrong while fetching trains.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrains();
  }, [page, search, statusFilter]);

  // ======================================
  // FORM HANDLERS
  // ======================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const openAddModal = () => {
    setEditId(null);
    setForm(initialForm);
    setShowForm(true);
  };

  const openEditModal = (train) => {
    setEditId(train._id);

    setForm({
      trainNumber: train.trainNumber || "",
      trainName: train.trainName || "",
      fromStation: train.fromStation || "",
      toStation: train.toStation || "",
      departureDate: getInputDate(train.departureDate),
      departureTime: train.departureTime || "",
      arrivalDate: getInputDate(train.arrivalDate),
      arrivalTime: train.arrivalTime || "",
      travelClass: train.travelClass || "3A",
      quota: train.quota || "General",
      status: train.status || "Active",
    });

    setShowForm(true);
  };

  const closeFormModal = () => {
    if (saving) return;

    setShowForm(false);
    setEditId(null);
    setForm(initialForm);
  };

  // ======================================
  // ADD / UPDATE TRAIN
  // ======================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.fromStation.trim().toLowerCase() ===
        form.toStation.trim().toLowerCase()) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Route",
        text: "Departure and destination stations cannot be the same.",
      });
      return;
    }

    if (
      new Date(form.arrivalDate) < new Date(form.departureDate)
    ) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Dates",
        text: "Arrival date cannot be before departure date.",
      });
      return;
    }

    const payload = {
      ...form,
      trainNumber: form.trainNumber.trim(),
      trainName: form.trainName.trim(),
      fromStation: form.fromStation.trim(),
      toStation: form.toStation.trim(),
    };

    try {
      setSaving(true);

      let response;

      if (editId) {
        response = await axios.put(`${TRAIN_API}/${editId}`, payload);
      } else {
        response = await axios.post(TRAIN_API, payload);
      }

      if (response.data.status) {
        setShowForm(false);
        setEditId(null);
        setForm(initialForm);

        await fetchTrains();

        Swal.fire({
          icon: "success",
          title: "Success",
          text: response.data.message || (
            editId
              ? "Train updated successfully"
              : "Train added successfully"
          ),
          timer: 1800,
          showConfirmButton: false,
        });
      }
    } catch (error) {
      console.error("Save Train Error:", error);

      Swal.fire({
        icon: "error",
        title: "Operation Failed",
        text:
          error.response?.data?.message ||
          "Unable to save train details.",
      });
    } finally {
      setSaving(false);
    }
  };

  // ======================================
  // VIEW TRAIN
  // ======================================

  const handleView = async (id) => {
    try {
      const response = await axios.get(`${TRAIN_API}/${id}`);

      if (response.data.status) {
        setSelectedTrain(response.data.data);
        setShowView(true);
      }
    } catch (error) {
      console.error("View Train Error:", error);

      Swal.fire({
        icon: "error",
        title: "Unable to View Train",
        text:
          error.response?.data?.message ||
          "Unable to fetch train details.",
      });
    }
  };

  // ======================================
  // REFRESH
  // ======================================

  const handleRefresh = () => {
    fetchTrains();
  };

  // ======================================
  // SUMMARY CARD
  // ======================================

  const summaryCards = [
    {
      title: "Total Trains",
      value: summary.totalTrains,
      icon: Train,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-950",
    },
    {
      title: "Active Trains",
      value: summary.totalActive,
      icon: CheckCircle2,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
    },
    {
      title: "Inactive Trains",
      value: summary.totalInactive,
      icon: Ban,
      iconBg: "bg-red-100",
      iconColor: "text-red-500",
    },
  ];

  // ======================================
  // INPUT COMPONENT
  // ======================================

  const renderInput = (
    label,
    name,
    type = "text",
    placeholder = "",
    required = true
  ) => (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
        {label}
      </label>

      <input
        type={type}
        name={name}
        value={form[name]}
        onChange={handleChange}
        placeholder={placeholder}
        required={required}
        className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
      />
    </div>
  );

  const renderSelect = (label, name, options) => (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
        {label}
      </label>

      <select
        name={name}
        value={form[name]}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );

  // ======================================
  // JSX
  // ======================================

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">

      {/* PAGE HEADER */}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-blue-950 text-white p-3 rounded-xl">
            <Train size={25} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-blue-950">
              Train Management
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Manage and maintain your train details
            </p>
          </div>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg font-semibold text-sm shadow-sm transition"
        >
          <Plus size={18} />
          Add Train
        </button>
      </div>

      {/* SUMMARY CARDS */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {summaryCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex items-center justify-between"
            >
              <div>
                <p className="text-sm text-gray-500 font-medium">
                  {card.title}
                </p>

                <h2 className="text-2xl font-bold text-blue-950 mt-2">
                  {card.value}
                </h2>
              </div>

              <div className={`${card.iconBg} ${card.iconColor} p-3 rounded-xl`}>
                <Icon size={25} />
              </div>
            </div>
          );
        })}
      </div>

      {/* SEARCH AND FILTER */}

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 mb-5">
        <div className="flex flex-col md:flex-row gap-3 md:items-center">

          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search train number, name or station..."
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm outline-none focus:border-orange-500"
            />
          </div>

          <div className="relative md:w-52">
            <Filter
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg text-sm bg-white outline-none focus:border-orange-500"
            >
              <option value="">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <button
            onClick={handleRefresh}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 text-sm font-medium"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>
      </div>

      {/* TRAIN TABLE */}

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">

        <div className="flex items-center justify-between px-5 py-4 border-b">
          <h2 className="font-bold text-blue-950">
            Train List
          </h2>

          <span className="text-xs text-gray-500">
            {totalRecords} Records
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-sm">

            <thead className="bg-blue-950 text-white">
              <tr>
                <th className="px-4 py-4 text-left font-semibold">Train ID</th>
                <th className="px-4 py-4 text-left font-semibold">Train Details</th>
                <th className="px-4 py-4 text-left font-semibold">Route</th>
                <th className="px-4 py-4 text-left font-semibold">Departure</th>
                <th className="px-4 py-4 text-left font-semibold">Arrival</th>
                <th className="px-4 py-4 text-left font-semibold">Class</th>
                <th className="px-4 py-4 text-left font-semibold">Status</th>
                <th className="px-4 py-4 text-center font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">

              {loading ? (
                <tr>
                  <td colSpan="8" className="text-center py-12 text-gray-500">
                    <Loader2 className="animate-spin inline mr-2" size={20} />
                    Loading trains...
                  </td>
                </tr>
              ) : trains.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center py-12 text-gray-500">
                    <Train size={35} className="mx-auto mb-2 text-gray-300" />
                    No trains found.
                  </td>
                </tr>
              ) : (
                trains.map((train) => (
                  <tr
                    key={train._id}
                    className="hover:bg-gray-50 transition"
                  >
                    <td className="px-4 py-4 font-semibold text-blue-950">
                      {train.trainID}
                    </td>

                    <td className="px-4 py-4">
                      <p className="font-semibold text-gray-800">
                        {train.trainName}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        #{train.trainNumber}
                      </p>
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2 text-gray-700">
                        <span>{train.fromStation}</span>
                        <ArrowRight size={14} className="text-orange-500 shrink-0" />
                        <span>{train.toStation}</span>
                      </div>
                    </td>

                    <td className="px-4 py-4">
                      <p className="font-medium text-gray-700">
                        {formatDate(train.departureDate)}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {train.departureTime}
                      </p>
                    </td>

                    <td className="px-4 py-4">
                      <p className="font-medium text-gray-700">
                        {formatDate(train.arrivalDate)}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {train.arrivalTime}
                      </p>
                    </td>

                    <td className="px-4 py-4">
                      <span className="bg-blue-50 text-blue-950 px-3 py-1 rounded-md text-xs font-semibold">
                        {train.travelClass}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          train.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-600"
                        }`}
                      >
                        {train.status}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex items-center justify-center gap-2">

                        <button
                          onClick={() => handleView(train._id)}
                          title="View Train"
                          className="p-2 rounded-lg bg-blue-50 text-blue-950 hover:bg-blue-100 transition"
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          onClick={() => openEditModal(train)}
                          title="Edit Train"
                          className="p-2 rounded-lg bg-orange-50 text-orange-600 hover:bg-orange-100 transition"
                        >
                          <Pencil size={17} />
                        </button>

                      </div>
                    </td>
                  </tr>
                ))
              )}

            </tbody>
          </table>
        </div>

        {/* PAGINATION */}

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-4 border-t">
          <p className="text-sm text-gray-500">
            Showing {trains.length ? (page - 1) * 20 + 1 : 0} to{" "}
            {(page - 1) * 20 + trains.length} of {totalRecords} trains
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((prev) => Math.max(1, prev - 1))}
              disabled={page <= 1 || loading}
              className="p-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={18} />
            </button>

            <span className="text-sm font-semibold text-blue-950 px-2">
              Page {page} of {totalPages}
            </span>

            <button
              onClick={() =>
                setPage((prev) => Math.min(totalPages, prev + 1))
              }
              disabled={page >= totalPages || loading}
              className="p-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* ADD / EDIT MODAL */}

      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-3 sm:p-5">

          <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl max-h-[92vh] overflow-y-auto">

            <div className="sticky top-0 bg-blue-950 text-white px-5 py-4 flex items-center justify-between z-10">
              <div className="flex items-center gap-3">
                <div className="bg-white/10 p-2 rounded-lg">
                  <Train size={21} />
                </div>

                <div>
                  <h2 className="font-bold text-lg">
                    {editId ? "Update Train" : "Add New Train"}
                  </h2>
                  <p className="text-xs text-blue-200">
                    Enter train information below
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeFormModal}
                disabled={saving}
                className="p-2 hover:bg-white/10 rounded-lg"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5">

              {/* BASIC DETAILS */}

              <div className="mb-6">
                <h3 className="text-blue-950 font-bold mb-4 flex items-center gap-2">
                  <Train size={18} className="text-orange-500" />
                  Train Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {renderInput(
                    "Train Number",
                    "trainNumber",
                    "text",
                    "Enter train number"
                  )}

                  {renderInput(
                    "Train Name",
                    "trainName",
                    "text",
                    "Enter train name"
                  )}
                </div>
              </div>

              {/* ROUTE DETAILS */}

              <div className="mb-6">
                <h3 className="text-blue-950 font-bold mb-4 flex items-center gap-2">
                  <MapPin size={18} className="text-orange-500" />
                  Route Details
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {renderInput(
                    "From Station",
                    "fromStation",
                    "text",
                    "Departure station"
                  )}

                  {renderInput(
                    "To Station",
                    "toStation",
                    "text",
                    "Destination station"
                  )}
                </div>
              </div>

              {/* SCHEDULE DETAILS */}

              <div className="mb-6">
                <h3 className="text-blue-950 font-bold mb-4 flex items-center gap-2">
                  <CalendarDays size={18} className="text-orange-500" />
                  Train Schedule
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {renderInput(
                    "Departure Date",
                    "departureDate",
                    "date"
                  )}

                  {renderInput(
                    "Departure Time",
                    "departureTime",
                    "time"
                  )}

                  {renderInput(
                    "Arrival Date",
                    "arrivalDate",
                    "date"
                  )}

                  {renderInput(
                    "Arrival Time",
                    "arrivalTime",
                    "time"
                  )}
                </div>
              </div>

              {/* CLASS AND STATUS */}

              <div className="mb-6">
                <h3 className="text-blue-950 font-bold mb-4 flex items-center gap-2">
                  <Clock size={18} className="text-orange-500" />
                  Class & Other Details
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {renderSelect("Travel Class", "travelClass", trainClasses)}

                  {renderSelect("Quota", "quota", quotas)}

                  {renderSelect("Status", "status", ["Active", "Inactive"])}
                </div>
              </div>

              {/* FORM BUTTONS */}

              <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={closeFormModal}
                  disabled={saving}
                  className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-600 font-semibold text-sm hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {saving ? (
                    <>
                      <Loader2 size={17} className="animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Plus size={17} />
                      {editId ? "Update Train" : "Save Train"}
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* VIEW TRAIN MODAL */}

      {showView && selectedTrain && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-3 sm:p-5">

          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">

            <div className="bg-blue-950 text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-white/10 p-2 rounded-lg">
                  <Train size={21} />
                </div>

                <div>
                  <h2 className="font-bold text-lg">Train Details</h2>
                  <p className="text-xs text-blue-200">
                    {selectedTrain.trainID}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowView(false)}
                className="p-2 hover:bg-white/10 rounded-lg"
              >
                <X size={21} />
              </button>
            </div>

            <div className="p-5">

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
                <div>
                  <h3 className="text-xl font-bold text-blue-950">
                    {selectedTrain.trainName}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Train Number: {selectedTrain.trainNumber}
                  </p>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold w-fit ${
                    selectedTrain.status === "Active"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {selectedTrain.status}
                </span>
              </div>

              {/* ROUTE */}

              <div className="bg-blue-50 rounded-xl p-4 mb-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">From Station</p>
                    <p className="font-bold text-blue-950">
                      {selectedTrain.fromStation}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      {selectedTrain.departureTime}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatDate(selectedTrain.departureDate)}
                    </p>
                  </div>

                  <div className="flex-1 flex justify-center">
                    <div className="border-t-2 border-dashed border-orange-400 w-full relative">
                      <Train
                        size={23}
                        className="text-orange-500 absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-50 px-1"
                      />
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-gray-500 mb-1">To Station</p>
                    <p className="font-bold text-blue-950">
                      {selectedTrain.toStation}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      {selectedTrain.arrivalTime}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatDate(selectedTrain.arrivalDate)}
                    </p>
                  </div>
                </div>
              </div>

              {/* OTHER DETAILS */}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  ["Train ID", selectedTrain.trainID],
                  ["Train Number", selectedTrain.trainNumber],
                  ["Train Name", selectedTrain.trainName],
                  ["Travel Class", selectedTrain.travelClass],
                  ["Quota", selectedTrain.quota],
                  ["Status", selectedTrain.status],
                  ["Departure Date", formatDate(selectedTrain.departureDate)],
                  ["Departure Time", selectedTrain.departureTime],
                  ["Arrival Date", formatDate(selectedTrain.arrivalDate)],
                  ["Arrival Time", selectedTrain.arrivalTime],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="border border-gray-100 rounded-lg p-3"
                  >
                    <p className="text-xs text-gray-500 mb-1">{label}</p>
                    <p className="text-sm font-semibold text-gray-800">
                      {value || "-"}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex justify-end mt-6">
                <button
                  onClick={() => setShowView(false)}
                  className="bg-blue-950 hover:bg-blue-900 text-white px-6 py-2.5 rounded-lg text-sm font-semibold"
                >
                  Close
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default TrainManagement;

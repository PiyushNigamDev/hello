
import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

import {
  Plus,
  Search,
  Plane,
  Eye,
  Pencil,
  X,
  Upload,
  Trash2,
  MapPin,
  CalendarDays,
  Clock,
  Users,
  IndianRupee,
  ArrowRight,
  RefreshCw,
  Filter,
} from "lucide-react";

// ==========================================
// API CONFIGURATION
// ==========================================

const API_BASE = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

const FLIGHT_API = `${API_BASE}/flights`;

// ==========================================
// INITIAL FORM
// ==========================================

const initialForm = {
  airlineName: "",
  airlineCode: "",
  flightNumber: "",

  fromCountry: "",
  fromCity: "",
  fromAirport: "",
  fromAirportCode: "",
  departureDate: "",
  departureTime: "",

  toCountry: "",
  toCity: "",
  toAirport: "",
  toAirportCode: "",
  arrivalDate: "",
  arrivalTime: "",

  duration: "",
  flightType: "Domestic",

  stops: 0,
  stopDetails: [],

  totalSeats: "",
  availableSeats: "",

  cabinClass: "Economy",

  price: "",
  mrp: "",

  cabinBaggage: "7 kg",
  checkInBaggage: "15 kg",

  mealIncluded: false,
  refundable: false,

  cancellationPolicy: "",

  status: "Active",
  isFeatured: false,
};

// ==========================================
// REUSABLE INPUT COMPONENT
// ==========================================

const InputField = ({
  label,
  name,
  value,
  onChange,
  type = "text",
  required = false,
  placeholder = "",
  min,
  max,
}) => {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      <input
        type={type}
        name={name}
        value={value ?? ""}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        min={min}
        max={max}
        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />
    </div>
  );
};

// ==========================================
// SELECT COMPONENT
// ==========================================

const SelectField = ({
  label,
  name,
  value,
  onChange,
  options,
}) => {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-gray-700">
        {label}
      </label>

      <select
        name={name}
        value={value}
        onChange={onChange}
        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const FlightBooking = () => {
  // ========================================
  // STATES
  // ========================================

  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [selectedFlight, setSelectedFlight] = useState(null);

  const [form, setForm] = useState(initialForm);

  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState("");
  const [existingLogo, setExistingLogo] = useState("");

  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // ========================================
  // FETCH ALL FLIGHTS
  // ========================================

  const fetchFlights = async () => {
    try {
      setLoading(true);

      const response = await axios.get(FLIGHT_API);

      setFlights(
        response.data.data ||
        response.data.flights ||
        []
      );

    } catch (error) {
      console.error(
        "Fetch Flights Error:",
        error.response?.data || error
      );

      Swal.fire(
        "Error",
        error.response?.data?.message || "Unable to fetch flights",
        "error"
      );

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFlights();
  }, []);

  // ========================================
  // FORM INPUT CHANGE
  // ========================================

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // ========================================
  // OPEN ADD MODAL
  // ========================================

  const openAddModal = () => {
    setEditingId(null);
    setForm(initialForm);

    setLogoFile(null);
    setLogoPreview("");
    setExistingLogo("");

    setModalOpen(true);
  };

  // ========================================
  // OPEN EDIT MODAL
  // ========================================

  const openEditModal = (flight) => {
    setEditingId(flight._id);

    setForm({
      ...initialForm,
      ...flight,

      departureDate: flight.departureDate
        ? new Date(flight.departureDate).toISOString().slice(0, 10)
        : "",

      arrivalDate: flight.arrivalDate
        ? new Date(flight.arrivalDate).toISOString().slice(0, 10)
        : "",

      stopDetails: flight.stopDetails || [],
    });

    setLogoFile(null);
    setLogoPreview("");

    // Existing Base64 logo
    if (flight.airlineLogo?.data) {
      setExistingLogo(
        `data:${flight.airlineLogo.contentType};base64,${flight.airlineLogo.data}`
      );
    } else {
      setExistingLogo("");
    }

    setModalOpen(true);
  };

  // ========================================
  // HANDLE LOGO UPLOAD
  // ========================================

  const handleLogoChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      Swal.fire(
        "Invalid Image",
        "Only JPG, PNG and WEBP images are allowed",
        "warning"
      );
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      Swal.fire(
        "File Too Large",
        "Maximum image size is 5 MB",
        "warning"
      );
      e.target.value = "";
      return;
    }

    setLogoFile(file);

    const previewURL = URL.createObjectURL(file);
    setLogoPreview((oldPreview) => {
      if (oldPreview) URL.revokeObjectURL(oldPreview);
      return previewURL;
    });
  };

  // ========================================
  // HANDLE NUMBER OF STOPS
  // ========================================

  const handleStopsChange = (e) => {
    const count = Math.max(0, Number(e.target.value) || 0);

    setForm((prev) => {
      const stopDetails = [...prev.stopDetails];

      if (count > stopDetails.length) {
        for (let i = stopDetails.length; i < count; i++) {
          stopDetails.push({
            city: "",
            airport: "",
            airportCode: "",
            layoverDuration: "",
          });
        }
      } else {
        stopDetails.length = count;
      }

      return {
        ...prev,
        stops: count,
        stopDetails,
      };
    });
  };

  // ========================================
  // UPDATE STOP DETAILS
  // ========================================

  const handleStopDetailChange = (index, field, value) => {
    setForm((prev) => {
      const updatedStops = [...prev.stopDetails];

      updatedStops[index] = {
        ...updatedStops[index],
        [field]: value,
      };

      return {
        ...prev,
        stopDetails: updatedStops,
      };
    });
  };

  // ========================================
  // SUBMIT ADD / UPDATE FLIGHT
  // ========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const formData = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        if (value === undefined || value === null) return;

        if (key === "stopDetails") {
          formData.append(key, JSON.stringify(value));
        } else if (typeof value === "boolean") {
          formData.append(key, String(value));
        } else {
          formData.append(key, String(value));
        }
      });

      if (logoFile) {
        formData.append("airlineLogo", logoFile);
      }

      if (editingId) {
        await axios.put(
          `${FLIGHT_API}/${editingId}`,
          formData
        );

        Swal.fire(
          "Updated!",
          "Flight updated successfully",
          "success"
        );

      } else {
        await axios.post(
          FLIGHT_API,
          formData
        );

        Swal.fire(
          "Added!",
          "Flight added successfully",
          "success"
        );
      }

      setModalOpen(false);
      setForm(initialForm);

      setEditingId(null);
      setLogoFile(null);
      setLogoPreview("");
      setExistingLogo("");

      await fetchFlights();

    } catch (error) {
      console.error(
        "Flight Submit Error:",
        error.response?.data || error
      );

      Swal.fire(
        "Error",
        error.response?.data?.message || "Unable to save flight",
        "error"
      );

    } finally {
      setSaving(false);
    }
  };

  // ========================================
  // VIEW FLIGHT
  // ========================================

  const openViewModal = (flight) => {
    setSelectedFlight(flight);
    setViewOpen(true);
  };

  // ========================================
  // FILTER FLIGHTS
  // ========================================

  const filteredFlights = flights.filter((flight) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      flight.airlineName?.toLowerCase().includes(searchValue) ||
      flight.airlineCode?.toLowerCase().includes(searchValue) ||
      flight.flightNumber?.toLowerCase().includes(searchValue) ||
      flight.flightID?.toLowerCase().includes(searchValue) ||
      flight.fromCity?.toLowerCase().includes(searchValue) ||
      flight.toCity?.toLowerCase().includes(searchValue);

    const matchesStatus =
      statusFilter === "All" ||
      flight.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // ========================================
  // LOGO DISPLAY HELPER
  // ========================================

  const getLogo = (flight) => {
    if (flight?.airlineLogo?.data) {
      return `data:${flight.airlineLogo.contentType};base64,${flight.airlineLogo.data}`;
    }

    return "";
  };

  // ========================================
  // STATUS COLOR
  // ========================================

  const getStatusClass = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-700";

      case "Inactive":
        return "bg-gray-100 text-gray-700";

      case "Cancelled":
        return "bg-red-100 text-red-700";

      case "Completed":
        return "bg-blue-100 text-blue-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // ========================================
  // INPUT FIELD HELPER
  // ========================================

  const field = (label, name, type = "text", required = false) => (
    <InputField
      label={label}
      name={name}
      type={type}
      value={form[name]}
      onChange={handleChange}
      required={required}
    />
  );

  // ========================================
  // SELECT FIELD HELPER
  // ========================================

  const select = (label, name, options) => (
    <SelectField
      label={label}
      name={name}
      value={form[name]}
      onChange={handleChange}
      options={options}
    />
  );

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="min-h-screen bg-gray-50 p-2 md:p-1">

      {/* PAGE HEADER */}

      <div className="mb-3 flex flex-col justify-between p-4 bg-white rounded-2xl shadow gap-4 sm:flex-row sm:items-center">

        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold text-blue-950">
            <div className="rounded-xl bg-orange-100 p-3">
              <Plane className="text-orange-500" />
            </div>
            

            Flight Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Add and manage airline flights
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-3 
          cursor-pointer active:scale-90 transition-all duration-200 text-sm font-semibold text-white shadow
           hover:bg-orange-600"
        >
          <Plus size={19} />
          Add Flight
        </button>

      </div>

      {/* SUMMARY CARDS */}

      <div className="mb-3 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-3">

        {[
          {
            title: "Total Flights",
            value: flights.length,
            icon: Plane,
            color: "text-blue-700",
            bg: "bg-blue-50",
          },
          {
            title: "Active Flights",
            value: flights.filter((f) => f.status === "Active").length,
            icon: RefreshCw,
            color: "text-green-700",
            bg: "bg-green-50",
          },
          {
            title: "Inactive Flights",
            value: flights.filter((f) => f.status === "Inactive").length,
            icon: Clock,
            color: "text-orange-600",
            bg: "bg-orange-50",
          },
          // {
          //   title: "Featured Flights",
          //   value: flights.filter((f) => f.isFeatured).length,
          //   icon: Plane,
          //   color: "text-purple-700",
          //   bg: "bg-purple-50",
          // },
        ].map((card, index) => {
          const Icon = card.icon;

          return (
            <div
              key={index}
              className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm text-gray-500">
                    {card.title}
                  </p>

                  <h2 className="mt-2 text-2xl font-bold text-gray-800">
                    {card.value}
                  </h2>
                </div>

                <div className={`${card.bg} ${card.color} rounded-xl p-3`}>
                  <Icon size={23} />
                </div>

              </div>
            </div>
          );
        })}

      </div>

      {/* TABLE CONTAINER */}

      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">

        {/* SEARCH AND FILTER */}

        <div className="flex flex-col gap-3 border-b p-4 md:flex-row md:items-center md:justify-between">

          <div className="relative w-full md:max-w-sm">

            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search flight, airline, city..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500"
            />

          </div>

          <div className="flex flex-wrap items-center gap-2">

            <Filter size={18} className="text-gray-500" />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Cancelled">Cancelled</option>
              <option value="Completed">Completed</option>
            </select>

            <button
              onClick={fetchFlights}
              className="rounded-lg border border-gray-300 p-2.5 text-gray-600 hover:bg-gray-50"
              title="Refresh"
            >
              <RefreshCw size={17} />
            </button>

          </div>

        </div>

        {/* TABLE */}

        <div className="overflow-x-auto">

          <table className="w-full min-w-[950px] text-left">

            <thead className="bg-blue-950 text-xs uppercase text-white">

              <tr>
                <th className="px-4 py-4">Flight ID</th>
                <th className="px-4 py-4">Airline</th>
                <th className="px-4 py-4">Route</th>
                <th className="px-4 py-4">Departure</th>
                <th className="px-4 py-4">Arrival</th>
                <th className="px-4 py-4">Price</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4 text-center">Action</th>
              </tr>

            </thead>

            <tbody className="divide-y divide-gray-100">

              {loading ? (

                <tr>
                  <td colSpan="8" className="py-12 text-center text-gray-500">
                    Loading flights...
                  </td>
                </tr>

              ) : filteredFlights.length === 0 ? (

                <tr>
                  <td colSpan="8" className="py-12 text-center text-gray-500">
                    No flights found
                  </td>
                </tr>

              ) : (

                filteredFlights.map((flight) => (

                  <tr
                    key={flight._id}
                    className="transition hover:bg-gray-50"
                  >

                    <td className="px-4 py-4">
                      <span className="font-semibold text-blue-900">
                        {flight.flightID || "N/A"}
                      </span>
                    </td>

                    <td className="px-4 py-4">

                      <div className="flex items-center gap-3">

                        <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-white">

                          {getLogo(flight) ? (
                            <img
                              src={getLogo(flight)}
                              alt={flight.airlineName}
                              className="h-full w-full object-contain"
                            />
                          ) : (
                            <Plane size={20} className="text-gray-400" />
                          )}

                        </div>

                        <div>
                          <p className="font-semibold text-gray-800">
                            {flight.airlineName}
                          </p>

                          <p className="text-xs text-gray-500">
                            {flight.airlineCode} {flight.flightNumber}
                          </p>
                        </div>

                      </div>

                    </td>

                    <td className="px-4 py-4">

                      <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                        {flight.fromCity}
                        <ArrowRight size={15} className="text-orange-500" />
                        {flight.toCity}
                      </div>

                      <p className="mt-1 text-xs text-gray-400">
                        {flight.stops === 0
                          ? "Non-stop"
                          : `${flight.stops} Stop(s)`}
                      </p>

                    </td>

                    <td className="px-4 py-4">

                      <p className="text-sm font-medium text-gray-700">
                        {flight.departureTime}
                      </p>

                      <p className="text-xs text-gray-500">
                        {flight.departureDate
                          ? new Date(flight.departureDate).toLocaleDateString("en-IN")
                          : "N/A"}
                      </p>

                    </td>

                    <td className="px-4 py-4">

                      <p className="text-sm font-medium text-gray-700">
                        {flight.arrivalTime}
                      </p>

                      <p className="text-xs text-gray-500">
                        {flight.arrivalDate
                          ? new Date(flight.arrivalDate).toLocaleDateString("en-IN")
                          : "N/A"}
                      </p>

                    </td>

                    <td className="px-4 py-4">

                      <p className="font-semibold text-gray-800">
                        ₹{Number(flight.price || 0).toLocaleString("en-IN")}
                      </p>

                    </td>

                    <td className="px-4 py-4">

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusClass(flight.status)}`}
                      >
                        {flight.status}
                      </span>

                    </td>

                    <td className="px-4 py-4">

                      <div className="flex items-center justify-center gap-2">

                        <button
                          onClick={() => openViewModal(flight)}
                          title="View"
                          className="rounded-lg bg-blue-50 p-2 text-blue-700 hover:bg-blue-100"
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          onClick={() => openEditModal(flight)}
                          title="Edit"
                          className="rounded-lg bg-orange-50 p-2 text-orange-600 hover:bg-orange-100"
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

        {/* TABLE FOOTER */}

        <div className="border-t px-4 py-3 text-sm text-gray-500">
          Showing {filteredFlights.length} of {flights.length} flights
        </div>

      </div>

      {/* ====================================
          ADD / EDIT MODAL
      ==================================== */}

      {modalOpen && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3">

          <div className="flex max-h-[95vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl">

            {/* MODAL HEADER */}

            <div className="flex items-center justify-between border-b bg-blue-950 px-5 py-4 text-white">

              <div>
                <h2 className="text-lg font-bold">
                  {editingId ? "Edit Flight" : "Add New Flight"}
                </h2>

                <p className="mt-1 text-xs text-blue-200">
                  Enter complete flight information
                </p>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 hover:bg-white/10"
              >
                <X size={21} />
              </button>

            </div>

            {/* MODAL FORM */}

            <form
              onSubmit={handleSubmit}
              className="overflow-y-auto p-5"
            >

              {/* AIRLINE INFORMATION */}

              <div className="mb-6">

                <h3 className="mb-4 border-b pb-2 font-semibold text-blue-900">
                  1. Airline Information
                </h3>

                <div className="grid gap-4 md:grid-cols-3">

                  {field("Airline Name", "airlineName", "text", true)}

                  {field("Airline Code", "airlineCode", "text", true)}

                  {field("Flight Number", "flightNumber", "text", true)}

                </div>

                {/* AIRLINE LOGO */}

                <div className="mt-4">

                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Airline Logo
                  </label>

                  <div className="flex flex-col gap-4 rounded-lg border border-dashed border-gray-300 p-4 sm:flex-row sm:items-center">

                    <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-gray-50">

                      {(logoPreview || existingLogo) ? (
                        <img
                          src={logoPreview || existingLogo}
                          alt="Airline Logo"
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <Plane size={30} className="text-gray-400" />
                      )}

                    </div>

                    <div className="flex-1">

                      <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-800">

                        <Upload size={17} />
                        Choose Logo

                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={handleLogoChange}
                          className="hidden"
                        />

                      </label>

                      <p className="mt-2 text-xs text-gray-500">
                        JPG, PNG or WEBP. Maximum size 5 MB.
                      </p>

                      {logoFile && (
                        <p className="mt-1 text-xs font-medium text-green-600">
                          {logoFile.name}
                        </p>
                      )}

                    </div>

                  </div>

                </div>

              </div>

              {/* DEPARTURE INFORMATION */}

              <div className="mb-6">

                <h3 className="mb-4 border-b pb-2 font-semibold text-blue-900">
                  2. Departure Information
                </h3>

                <div className="grid gap-4 md:grid-cols-3">

                  {field("From Country", "fromCountry", "text")}

                  {field("From City", "fromCity", "text", true)}

                  {field("Departure Airport", "fromAirport", "text", true)}

                  {field("Airport Code", "fromAirportCode", "text", true)}

                  {field("Departure Date", "departureDate", "date", true)}

                  {field("Departure Time", "departureTime", "time", true)}

                </div>

              </div>

              {/* ARRIVAL INFORMATION */}

              <div className="mb-6">

                <h3 className="mb-4 border-b pb-2 font-semibold text-blue-900">
                  3. Arrival Information
                </h3>

                <div className="grid gap-4 md:grid-cols-3">

                  {field("To Country", "toCountry", "text")}

                  {field("To City", "toCity", "text", true)}

                  {field("Arrival Airport", "toAirport", "text", true)}

                  {field("Airport Code", "toAirportCode", "text", true)}

                  {field("Arrival Date", "arrivalDate", "date", true)}

                  {field("Arrival Time", "arrivalTime", "time", true)}

                </div>

              </div>

              {/* FLIGHT DETAILS */}

              <div className="mb-6">

                <h3 className="mb-4 border-b pb-2 font-semibold text-blue-900">
                  4. Flight Details
                </h3>

                <div className="grid gap-4 md:grid-cols-3">

                  {field("Duration", "duration", "text", true)}

                  {select("Flight Type", "flightType", [
                    { label: "Domestic", value: "Domestic" },
                    { label: "International", value: "International" },
                  ])}

                  {field("Number of Stops", "stops", "number")}

                  {select("Cabin Class", "cabinClass", [
                    { label: "Economy", value: "Economy" },
                    { label: "Premium Economy", value: "Premium Economy" },
                    { label: "Business", value: "Business" },
                    { label: "First Class", value: "First Class" },
                  ])}

                </div>

              </div>

              {/* STOP DETAILS */}

              {Number(form.stops) > 0 && (

                <div className="mb-6">

                  <h3 className="mb-4 border-b pb-2 font-semibold text-blue-900">
                    5. Stop Details
                  </h3>

                  {form.stopDetails.map((stop, index) => (

                    <div
                      key={index}
                      className="mb-4 rounded-lg border bg-gray-50 p-4"
                    >

                      <h4 className="mb-3 font-semibold text-gray-700">
                        Stop {index + 1}
                      </h4>

                      <div className="grid gap-4 md:grid-cols-4">

                        <InputField
                          label="City"
                          value={stop.city}
                          onChange={(e) =>
                            handleStopDetailChange(index, "city", e.target.value)
                          }
                        />

                        <InputField
                          label="Airport"
                          value={stop.airport}
                          onChange={(e) =>
                            handleStopDetailChange(index, "airport", e.target.value)
                          }
                        />

                        <InputField
                          label="Airport Code"
                          value={stop.airportCode}
                          onChange={(e) =>
                            handleStopDetailChange(index, "airportCode", e.target.value)
                          }
                        />

                        <InputField
                          label="Layover Duration"
                          value={stop.layoverDuration}
                          onChange={(e) =>
                            handleStopDetailChange(index, "layoverDuration", e.target.value)
                          }
                        />

                      </div>

                    </div>

                  ))}

                </div>

              )}

              {/* SEAT DETAILS */}

              <div className="mb-6">

                <h3 className="mb-4 border-b pb-2 font-semibold text-blue-900">
                  6. Seat Information
                </h3>

                <div className="grid gap-4 md:grid-cols-2">

                  {field("Total Seats", "totalSeats", "number", true)}

                  {field("Available Seats", "availableSeats", "number", true)}

                </div>

              </div>

              {/* PRICE DETAILS */}

              <div className="mb-6">

                <h3 className="mb-4 border-b pb-2 font-semibold text-blue-900">
                  7. Price Information
                </h3>

                <div className="grid gap-4 md:grid-cols-2">

                  {field("Selling Price (₹)", "price", "number", true)}

                  {field("MRP (₹)", "mrp", "number")}

                </div>

              </div>

              {/* BAGGAGE DETAILS */}

              <div className="mb-6">

                <h3 className="mb-4 border-b pb-2 font-semibold text-blue-900">
                  8. Baggage Information
                </h3>

                <div className="grid gap-4 md:grid-cols-2">

                  {field("Cabin Baggage", "cabinBaggage")}

                  {field("Check-in Baggage", "checkInBaggage")}

                </div>

              </div>

              {/* ADDITIONAL INFORMATION */}

              <div className="mb-6">

                <h3 className="mb-4 border-b pb-2 font-semibold text-blue-900">
                  9. Additional Information
                </h3>

                <div className="grid gap-4 md:grid-cols-2">

                  {select("Flight Status", "status", [
                    { label: "Active", value: "Active" },
                    { label: "Inactive", value: "Inactive" },
                    { label: "Cancelled", value: "Cancelled" },
                    { label: "Completed", value: "Completed" },
                  ])}

                  <div className="flex flex-col justify-center gap-3">

                    <label className="flex items-center gap-2 text-sm text-gray-700">
                      <input
                        type="checkbox"
                        name="mealIncluded"
                        checked={form.mealIncluded}
                        onChange={handleChange}
                        className="h-4 w-4 accent-blue-900"
                      />
                      Meal Included
                    </label>

                    <label className="flex items-center gap-2 text-sm text-gray-700">
                      <input
                        type="checkbox"
                        name="refundable"
                        checked={form.refundable}
                        onChange={handleChange}
                        className="h-4 w-4 accent-blue-900"
                      />
                      Refundable Ticket
                    </label>

                    <label className="flex items-center gap-2 text-sm text-gray-700">
                      <input
                        type="checkbox"
                        name="isFeatured"
                        checked={form.isFeatured}
                        onChange={handleChange}
                        className="h-4 w-4 accent-blue-900"
                      />
                      Featured Flight
                    </label>

                  </div>

                  <div className="md:col-span-2">

                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Cancellation Policy
                    </label>

                    <textarea
                      name="cancellationPolicy"
                      value={form.cancellationPolicy}
                      onChange={handleChange}
                      rows="3"
                      placeholder="Enter cancellation policy..."
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                    />

                  </div>

                </div>

              </div>

              {/* MODAL FOOTER */}

              <div className="flex flex-col-reverse justify-end gap-3 border-t pt-4 sm:flex-row">

                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-blue-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Flight"
                    : "Save Flight"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* ====================================
          VIEW FLIGHT MODAL
      ==================================== */}

      {viewOpen && selectedFlight && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3">

          <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-xl bg-white shadow-2xl">

            {/* VIEW HEADER */}

            <div className="flex items-center justify-between bg-blue-950 px-5 py-4 text-white">

              <div>
                <h2 className="text-lg font-bold">
                  Flight Details
                </h2>

                <p className="text-xs text-blue-200">
                  {selectedFlight.flightID}
                </p>
              </div>

              <button
                onClick={() => setViewOpen(false)}
                className="rounded-lg p-2 hover:bg-white/10"
              >
                <X size={21} />
              </button>

            </div>

            <div className="space-y-6 p-5">

              {/* AIRLINE DETAILS */}

              <div className="flex flex-wrap items-center gap-4 rounded-xl bg-blue-50 p-4">

                <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-lg border bg-white">

                  {getLogo(selectedFlight) ? (
                    <img
                      src={getLogo(selectedFlight)}
                      alt={selectedFlight.airlineName}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <Plane size={30} className="text-gray-400" />
                  )}

                </div>

                <div>
                  <h3 className="text-xl font-bold text-blue-950">
                    {selectedFlight.airlineName}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {selectedFlight.airlineCode} {selectedFlight.flightNumber}
                  </p>

                  <span className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${getStatusClass(selectedFlight.status)}`}>
                    {selectedFlight.status}
                  </span>
                </div>

              </div>

              {/* ROUTE */}

              <div className="rounded-xl border p-5">

                <h3 className="mb-4 font-semibold text-blue-900">
                  Flight Route
                </h3>

                <div className="grid items-center gap-4 sm:grid-cols-[1fr_auto_1fr]">

                  <div>
                    <p className="text-2xl font-bold text-gray-800">
                      {selectedFlight.fromAirportCode}
                    </p>

                    <p className="font-medium text-gray-700">
                      {selectedFlight.fromCity}
                    </p>

                    <p className="text-sm text-gray-500">
                      {selectedFlight.fromAirport}
                    </p>

                    <p className="mt-2 text-sm text-gray-600">
                      {selectedFlight.departureDate
                        ? new Date(selectedFlight.departureDate).toLocaleDateString("en-IN")
                        : "N/A"}{" "}
                      · {selectedFlight.departureTime}
                    </p>
                  </div>

                  <div className="flex flex-col items-center gap-1 text-orange-500">
                    <Plane size={25} />
                    <ArrowRight size={25} />
                    <span className="text-xs text-gray-500">
                      {selectedFlight.duration}
                    </span>
                  </div>

                  <div className="sm:text-right">
                    <p className="text-2xl font-bold text-gray-800">
                      {selectedFlight.toAirportCode}
                    </p>

                    <p className="font-medium text-gray-700">
                      {selectedFlight.toCity}
                    </p>

                    <p className="text-sm text-gray-500">
                      {selectedFlight.toAirport}
                    </p>

                    <p className="mt-2 text-sm text-gray-600">
                      {selectedFlight.arrivalDate
                        ? new Date(selectedFlight.arrivalDate).toLocaleDateString("en-IN")
                        : "N/A"}{" "}
                      · {selectedFlight.arrivalTime}
                    </p>
                  </div>

                </div>

              </div>

              {/* DETAILS GRID */}

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

                {[
                  ["Flight Type", selectedFlight.flightType],
                  ["Cabin Class", selectedFlight.cabinClass],
                  ["Number of Stops", selectedFlight.stops],
                  ["Total Seats", selectedFlight.totalSeats],
                  ["Available Seats", selectedFlight.availableSeats],
                  ["Selling Price", `₹${selectedFlight.price}`],
                  ["MRP", `₹${selectedFlight.mrp}`],
                  ["Cabin Baggage", selectedFlight.cabinBaggage],
                  ["Check-in Baggage", selectedFlight.checkInBaggage],
                  ["Meal Included", selectedFlight.mealIncluded ? "Yes" : "No"],
                  ["Refundable", selectedFlight.refundable ? "Yes" : "No"],
                  ["Featured Flight", selectedFlight.isFeatured ? "Yes" : "No"],
                ].map(([label, value]) => (

                  <div key={label} className="rounded-lg bg-gray-50 p-3">

                    <p className="text-xs text-gray-500">
                      {label}
                    </p>

                    <p className="mt-1 font-semibold text-gray-800">
                      {value ?? "N/A"}
                    </p>

                  </div>

                ))}

              </div>

              {/* STOP DETAILS */}

              {selectedFlight.stopDetails?.length > 0 && (

                <div>

                  <h3 className="mb-3 font-semibold text-blue-900">
                    Stop Details
                  </h3>

                  <div className="space-y-3">

                    {selectedFlight.stopDetails.map((stop, index) => (

                      <div
                        key={index}
                        className="rounded-lg border bg-gray-50 p-4"
                      >
                        <p className="mb-2 font-semibold text-gray-800">
                          Stop {index + 1}
                        </p>

                        <p className="text-sm text-gray-600">
                          {stop.city} · {stop.airport} ({stop.airportCode})
                        </p>

                        <p className="mt-1 text-sm text-gray-500">
                          Layover: {stop.layoverDuration}
                        </p>

                      </div>

                    ))}

                  </div>

                </div>

              )}

              {/* CANCELLATION POLICY */}

              <div className="rounded-lg border p-4">

                <h3 className="mb-2 font-semibold text-blue-900">
                  Cancellation Policy
                </h3>

                <p className="whitespace-pre-wrap text-sm text-gray-600">
                  {selectedFlight.cancellationPolicy || "No cancellation policy provided"}
                </p>

              </div>

              {/* VIEW FOOTER */}

              <div className="flex justify-end gap-3 border-t pt-4">

                <button
                  onClick={() => {
                    setViewOpen(false);
                    openEditModal(selectedFlight);
                  }}
                  className="flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
                >
                  <Pencil size={16} />
                  Edit Flight
                </button>

                <button
                  onClick={() => setViewOpen(false)}
                  className="rounded-lg border px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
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

export default FlightBooking;

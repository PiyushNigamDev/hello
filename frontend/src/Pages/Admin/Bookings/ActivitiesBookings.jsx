
import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import {
  Plus,
  Search,
  RefreshCw,
  Eye,
  Edit,
  Activity,
  CheckCircle,
  XCircle,
  MapPin,
  Clock,
  IndianRupee,
  CalendarDays,
  Users,
  X,
  ChevronLeft,
  ChevronRight,
  Image,
  Tag,
} from "lucide-react";

const API_BASE = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

const ACTIVITY_API = `${API_BASE}/activities`;

const categories = [
  "Adventure",
  "Water Sports",
  "Sightseeing",
  "Theme Park",
  "Wildlife",
  "Cultural",
  "Religious",
  "Nature",
  "Trekking",
  "Other",
];

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const emptyForm = {
  activityName: "",
  category: "Adventure",
  destination: "",
  location: "",
  description: "",
  duration: "",
  price: "",
  originalPrice: "",
  activityDate: "",
  availableDays: [],
  startTime: "",
  endTime: "",
  maxParticipants: 1,
  inclusions: "",
  exclusions: "",
  importantInformation: "",
  cancellationPolicy: "",
  images: "",
  status: "Active",
};

function ActivitiesBookings() {
  const [activities, setActivities] = useState([]);
  const [summary, setSummary] = useState({
    totalActivities: 0,
    totalActive: 0,
    totalInactive: 0,
  });

  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 20;

  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("add");
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  // =====================================
  // FETCH ALL ACTIVITIES
  // =====================================
  const fetchActivities = async () => {
    try {
      setLoading(true);

      const response = await axios.get(ACTIVITY_API, {
        params: {
          search,
          status: statusFilter,
          page,
          limit,
        },
      });

      if (response.data.status) {
        setActivities(response.data.data || []);

        setSummary(
          response.data.summary || {
            totalActivities: 0,
            totalActive: 0,
            totalInactive: 0,
          }
        );

        setTotalPages(response.data.pagination?.totalPages || 1);
      }
    } catch (error) {
      console.error("Fetch Activities Error:", error);

      Swal.fire({
        icon: "error",
        title: "Error",
        text:
          error.response?.data?.message ||
          "Unable to fetch activities",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, [search, statusFilter, page]);

  // =====================================
  // HANDLE FORM INPUT
  // =====================================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =====================================
  // HANDLE AVAILABLE DAYS
  // =====================================
  const handleDayChange = (day) => {
    setForm((prev) => ({
      ...prev,
      availableDays: prev.availableDays.includes(day)
        ? prev.availableDays.filter((item) => item !== day)
        : [...prev.availableDays, day],
    }));
  };

  // =====================================
  // OPEN ADD MODAL
  // =====================================
  const handleAdd = () => {
    setModalType("add");
    setSelectedActivity(null);
    setForm({ ...emptyForm });
    setShowModal(true);
  };

  // =====================================
  // OPEN EDIT MODAL
  // =====================================
  const handleEdit = (activity) => {
    setModalType("edit");
    setSelectedActivity(activity);

    setForm({
      activityName: activity.activityName || "",
      category: activity.category || "Adventure",
      destination: activity.destination || "",
      location: activity.location || "",
      description: activity.description || "",
      duration: activity.duration || "",
      price: activity.price ?? "",
      originalPrice: activity.originalPrice ?? "",
      activityDate: activity.activityDate
        ? new Date(activity.activityDate).toISOString().split("T")[0]
        : "",
      availableDays: activity.availableDays || [],
      startTime: activity.startTime || "",
      endTime: activity.endTime || "",
      maxParticipants: activity.maxParticipants ?? 1,
      inclusions: (activity.inclusions || []).join("\n"),
      exclusions: (activity.exclusions || []).join("\n"),
      importantInformation: (
        activity.importantInformation || []
      ).join("\n"),
      cancellationPolicy: activity.cancellationPolicy || "",
      images: (activity.images || []).join("\n"),
      status: activity.status || "Active",
    });

    setShowModal(true);
  };

  // =====================================
  // OPEN VIEW MODAL
  // =====================================
  const handleView = (activity) => {
    setSelectedActivity(activity);
    setModalType("view");
    setShowModal(true);
  };

  // =====================================
  // CONVERT TEXT INTO ARRAY
  // =====================================
  const convertToArray = (value) => {
    return value
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);
  };

  // =====================================
  // ADD / UPDATE ACTIVITY
  // =====================================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);

      const payload = {
        activityName: form.activityName.trim(),
        category: form.category,
        destination: form.destination.trim(),
        location: form.location.trim(),
        description: form.description.trim(),
        duration: form.duration.trim(),
        price: Number(form.price),
        originalPrice: Number(form.originalPrice || 0),
        activityDate: form.activityDate || undefined,
        availableDays: form.availableDays,
        startTime: form.startTime,
        endTime: form.endTime,
        maxParticipants: Number(form.maxParticipants),
        inclusions: convertToArray(form.inclusions),
        exclusions: convertToArray(form.exclusions),
        importantInformation: convertToArray(
          form.importantInformation
        ),
        cancellationPolicy: form.cancellationPolicy.trim(),
        images: convertToArray(form.images),
        status: form.status,
      };

      if (modalType === "add") {
        await axios.post(ACTIVITY_API, payload);

        await Swal.fire({
          icon: "success",
          title: "Activity Added",
          text: "Activity added successfully!",
          timer: 1500,
          showConfirmButton: false,
        });
      } else {
        await axios.put(
          `${ACTIVITY_API}/${selectedActivity._id}`,
          payload
        );

        await Swal.fire({
          icon: "success",
          title: "Activity Updated",
          text: "Activity updated successfully!",
          timer: 1500,
          showConfirmButton: false,
        });
      }

      setShowModal(false);
      setForm({ ...emptyForm });

      fetchActivities();
    } catch (error) {
      console.error("Save Activity Error:", error);

      Swal.fire({
        icon: "error",
        title: "Failed",
        text:
          error.response?.data?.message ||
          "Something went wrong",
      });
    } finally {
      setSubmitting(false);
    }
  };

  // =====================================
  // STATUS BADGE
  // =====================================
  const StatusBadge = ({ status }) => (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold ${
        status === "Active"
          ? "bg-green-100 text-green-700"
          : "bg-red-100 text-red-700"
      }`}
    >
      {status}
    </span>
  );

  // =====================================
  // FORM INPUT COMPONENT
  // =====================================
  const InputField = ({
    label,
    name,
    type = "text",
    placeholder,
    required = false,
    min,
  }) => (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </label>

      <input
        type={type}
        name={name}
        value={form[name]}
        onChange={handleChange}
        placeholder={placeholder}
        required={required}
        min={min}
        className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
      />
    </div>
  );

  // =====================================
  // TEXTAREA COMPONENT
  // =====================================
  const TextAreaField = ({
    label,
    name,
    placeholder,
    required = false,
  }) => (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </label>

      <textarea
        name={name}
        value={form[name]}
        onChange={handleChange}
        placeholder={placeholder}
        required={required}
        rows={3}
        className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-400 resize-none"
      />
    </div>
  );

  // =====================================
  // SECTION HEADING
  // =====================================
  const SectionHeading = ({ title, icon: Icon }) => (
    <div className="flex items-center gap-2 border-b pb-2 mb-4 mt-5">
      <div className="bg-orange-100 p-2 rounded-lg">
        <Icon size={17} className="text-orange-600" />
      </div>

      <h3 className="font-bold text-[#102D52] text-base">
        {title}
      </h3>
    </div>
  );

  // =====================================
  // MAIN JSX
  // =====================================
  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">

      {/* PAGE HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#102D52]">
            Activities Management
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Add and manage all your travel activities.
          </p>
        </div>

        <button
          onClick={handleAdd}
          className="flex items-center gap-2 bg-[#F28A32] hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg font-semibold shadow-sm transition"
        >
          <Plus size={18} />
          Add Activity
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">

        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 font-medium">
              Total Activities
            </p>

            <h2 className="text-2xl font-bold text-[#102D52] mt-2">
              {summary.totalActivities}
            </h2>
          </div>

          <div className="bg-blue-100 text-blue-700 p-3 rounded-xl">
            <Activity size={25} />
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 font-medium">
              Active Activities
            </p>

            <h2 className="text-2xl font-bold text-green-600 mt-2">
              {summary.totalActive}
            </h2>
          </div>

          <div className="bg-green-100 text-green-700 p-3 rounded-xl">
            <CheckCircle size={25} />
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 font-medium">
              Inactive Activities
            </p>

            <h2 className="text-2xl font-bold text-red-600 mt-2">
              {summary.totalInactive}
            </h2>
          </div>

          <div className="bg-red-100 text-red-700 p-3 rounded-xl">
            <XCircle size={25} />
          </div>
        </div>

      </div>

      {/* SEARCH AND FILTER */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-5">
        <div className="flex flex-col md:flex-row gap-3 justify-between">

          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-3 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search by activity ID, name, category or destination..."
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-orange-300 text-sm"
            />
          </div>

          <div className="flex gap-2">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none"
            >
              <option value="">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            <button
              onClick={fetchActivities}
              className="flex items-center gap-2 bg-[#102D52] hover:bg-[#244F78] text-white px-4 py-2 rounded-lg text-sm"
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

        </div>
      </div>

      {/* ACTIVITIES TABLE */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">

        <div className="p-4 border-b">
          <h2 className="font-bold text-[#102D52]">
            All Activities
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">

            <thead className="bg-[#102D52] text-white">
              <tr>
                <th className="px-4 py-4 whitespace-nowrap">Activity ID</th>
                <th className="px-4 py-4 whitespace-nowrap">Activity</th>
                <th className="px-4 py-4 whitespace-nowrap">Category</th>
                <th className="px-4 py-4 whitespace-nowrap">Destination</th>
                <th className="px-4 py-4 whitespace-nowrap">Price</th>
                <th className="px-4 py-4 whitespace-nowrap">Duration</th>
                <th className="px-4 py-4 whitespace-nowrap">Status</th>
                <th className="px-4 py-4 whitespace-nowrap text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="8" className="text-center py-12 text-gray-500">
                    Loading activities...
                  </td>
                </tr>
              ) : activities.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center py-12 text-gray-500">
                    No activities found.
                  </td>
                </tr>
              ) : (
                activities.map((activity) => (
                  <tr
                    key={activity._id}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    <td className="px-4 py-4 font-semibold text-[#102D52] whitespace-nowrap">
                      {activity.activityID}
                    </td>

                    <td className="px-4 py-4 min-w-[180px]">
                      <p className="font-semibold text-gray-800">
                        {activity.activityName}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {activity.location}
                      </p>
                    </td>

                    <td className="px-4 py-4 whitespace-nowrap">
                      {activity.category}
                    </td>

                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-1">
                        <MapPin size={14} className="text-orange-500" />
                        {activity.destination}
                      </div>
                    </td>

                    <td className="px-4 py-4 whitespace-nowrap font-semibold">
                      ₹{Number(activity.price || 0).toLocaleString("en-IN")}
                    </td>

                    <td className="px-4 py-4 whitespace-nowrap">
                      {activity.duration}
                    </td>

                    <td className="px-4 py-4">
                      <StatusBadge status={activity.status} />
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleView(activity)}
                          title="View"
                          className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100"
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          onClick={() => handleEdit(activity)}
                          title="Edit"
                          className="p-2 rounded-lg bg-orange-50 text-orange-600 hover:bg-orange-100"
                        >
                          <Edit size={17} />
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
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 p-4 border-t">

          <p className="text-sm text-gray-500">
            Showing {activities.length} records per page (maximum {limit}).
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage((prev) => prev - 1)}
              className="p-2 rounded-lg border disabled:opacity-40 hover:bg-gray-100"
            >
              <ChevronLeft size={18} />
            </button>

            <span className="text-sm font-semibold text-[#102D52] px-2">
              Page {page} of {totalPages}
            </span>

            <button
              disabled={page >= totalPages}
              onClick={() => setPage((prev) => prev + 1)}
              className="p-2 rounded-lg border disabled:opacity-40 hover:bg-gray-100"
            >
              <ChevronRight size={18} />
            </button>
          </div>

        </div>
      </div>

      {/* ADD / EDIT / VIEW MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-3 sm:p-5">

          <div className="bg-white w-full max-w-5xl max-h-[95vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden">

            {/* MODAL HEADER */}
            <div className="bg-[#102D52] px-5 py-4 flex justify-between items-center">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-white">
                  {modalType === "add"
                    ? "Add New Activity"
                    : modalType === "edit"
                    ? "Edit Activity"
                    : "Activity Details"}
                </h2>

                {selectedActivity && (
                  <p className="text-xs text-blue-100 mt-1">
                    {selectedActivity.activityID}
                  </p>
                )}
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="text-white hover:bg-white/20 rounded-lg p-2"
              >
                <X size={21} />
              </button>
            </div>

            {/* MODAL BODY */}
            <div className="overflow-y-auto p-5">

              {modalType === "view" ? (
                <div className="space-y-5">

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    {[
                      ["Activity Name", selectedActivity?.activityName],
                      ["Category", selectedActivity?.category],
                      ["Destination", selectedActivity?.destination],
                      ["Location", selectedActivity?.location],
                      ["Duration", selectedActivity?.duration],
                      ["Price", `₹${selectedActivity?.price}`],
                      ["Original Price", `₹${selectedActivity?.originalPrice || 0}`],
                      ["Maximum Participants", selectedActivity?.maxParticipants],
                      ["Start Time", selectedActivity?.startTime || "Not specified"],
                      ["End Time", selectedActivity?.endTime || "Not specified"],
                      [
                        "Activity Date",
                        selectedActivity?.activityDate
                          ? new Date(selectedActivity.activityDate).toLocaleDateString("en-IN")
                          : "Flexible",
                      ],
                      ["Status", selectedActivity?.status],
                    ].map(([label, value]) => (
                      <div
                        key={label}
                        className="bg-gray-50 p-3 rounded-lg"
                      >
                        <p className="text-xs text-gray-500 mb-1">{label}</p>
                        <p className="font-semibold text-gray-800 break-words">
                          {value || "-"}
                        </p>
                      </div>
                    ))}

                  </div>

                  <div>
                    <h3 className="font-bold text-[#102D52] mb-2">Description</h3>
                    <p className="text-sm text-gray-600 bg-gray-50 p-4 rounded-lg whitespace-pre-wrap">
                      {selectedActivity?.description || "-"}
                    </p>
                  </div>

                  {[
                    ["Available Days", selectedActivity?.availableDays],
                    ["Inclusions", selectedActivity?.inclusions],
                    ["Exclusions", selectedActivity?.exclusions],
                    ["Important Information", selectedActivity?.importantInformation],
                    ["Images", selectedActivity?.images],
                  ].map(([title, items]) => (
                    <div key={title}>
                      <h3 className="font-bold text-[#102D52] mb-2">
                        {title}
                      </h3>

                      {items?.length ? (
                        <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
                          {items.map((item, index) => (
                            <li key={index} className="break-all">{item}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-gray-400">Not specified</p>
                      )}
                    </div>
                  ))}

                  <div>
                    <h3 className="font-bold text-[#102D52] mb-2">
                      Cancellation Policy
                    </h3>
                    <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                      {selectedActivity?.cancellationPolicy || "-"}
                    </p>
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={() => handleEdit(selectedActivity)}
                      className="bg-[#F28A32] text-white px-5 py-2 rounded-lg font-semibold"
                    >
                      Edit Activity
                    </button>
                  </div>

                </div>
              ) : (
                <form onSubmit={handleSubmit}>

                  {/* BASIC DETAILS */}
                  <SectionHeading
                    title="Basic Activity Details"
                    icon={Activity}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    <InputField
                      label="Activity Name"
                      name="activityName"
                      placeholder="Enter activity name"
                      required
                    />

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Category <span className="text-red-500">*</span>
                      </label>

                      <select
                        name="category"
                        value={form.category}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-400"
                      >
                        {categories.map((category) => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </select>
                    </div>

                    <InputField
                      label="Destination"
                      name="destination"
                      placeholder="Example: Rishikesh"
                      required
                    />

                    <InputField
                      label="Exact Location"
                      name="location"
                      placeholder="Enter activity location"
                      required
                    />

                    <InputField
                      label="Duration"
                      name="duration"
                      placeholder="Example: 3 Hours / 1 Day"
                      required
                    />

                    <InputField
                      label="Maximum Participants"
                      name="maxParticipants"
                      type="number"
                      min="1"
                      required
                    />

                  </div>

                  <div className="mt-4">
                    <TextAreaField
                      label="Description"
                      name="description"
                      placeholder="Enter activity description"
                      required
                    />
                  </div>

                  {/* PRICING */}
                  <SectionHeading
                    title="Pricing Details"
                    icon={IndianRupee}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    <InputField
                      label="Selling Price (₹)"
                      name="price"
                      type="number"
                      min="0"
                      placeholder="Enter selling price"
                      required
                    />

                    <InputField
                      label="Original Price (₹)"
                      name="originalPrice"
                      type="number"
                      min="0"
                      placeholder="Enter original price"
                    />

                  </div>

                  {/* DATE AND TIME */}
                  <SectionHeading
                    title="Date & Time Details"
                    icon={CalendarDays}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                    <InputField
                      label="Specific Activity Date (Optional)"
                      name="activityDate"
                      type="date"
                    />

                    <InputField
                      label="Start Time"
                      name="startTime"
                      type="time"
                    />

                    <InputField
                      label="End Time"
                      name="endTime"
                      type="time"
                    />

                  </div>

                  <div className="mt-5">
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Available Days
                    </label>

                    <div className="flex flex-wrap gap-2">
                      {days.map((day) => (
                        <label
                          key={day}
                          className={`flex items-center gap-2 border rounded-lg px-3 py-2 text-sm cursor-pointer ${
                            form.availableDays.includes(day)
                              ? "bg-orange-50 border-orange-400 text-orange-700"
                              : "bg-white border-gray-200 text-gray-600"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={form.availableDays.includes(day)}
                            onChange={() => handleDayChange(day)}
                            className="accent-orange-500"
                          />
                          {day}
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* INCLUSIONS / EXCLUSIONS */}
                  <SectionHeading
                    title="Inclusions & Exclusions"
                    icon={CheckCircle}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    <TextAreaField
                      label="Inclusions"
                      name="inclusions"
                      placeholder={"Enter each inclusion on a new line"}
                    />

                    <TextAreaField
                      label="Exclusions"
                      name="exclusions"
                      placeholder={"Enter each exclusion on a new line"}
                    />

                  </div>

                  <div className="mt-4">
                    <TextAreaField
                      label="Important Information"
                      name="importantInformation"
                      placeholder={"Enter important information, one item per line"}
                    />
                  </div>

                  <div className="mt-4">
                    <TextAreaField
                      label="Cancellation Policy"
                      name="cancellationPolicy"
                      placeholder="Enter cancellation policy"
                    />
                  </div>

                  {/* IMAGES */}
                  <SectionHeading
                    title="Activity Images"
                    icon={Image}
                  />

                  <TextAreaField
                    label="Image URLs"
                    name="images"
                    placeholder={"Enter image URLs, one URL per line"}
                  />

                  <p className="text-xs text-gray-400 mt-2">
                    Add image URLs. Each URL should be on a separate line.
                  </p>

                  {/* STATUS */}
                  <SectionHeading
                    title="Activity Status"
                    icon={Tag}
                  />

                  <div className="max-w-xs">
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Status
                    </label>

                    <select
                      name="status"
                      value={form.status}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-orange-400"
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>

                  {/* FORM BUTTONS */}
                  <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 mt-8 pt-5 border-t">

                    <button
                      type="button"
                      onClick={() => setShowModal(false)}
                      className="px-5 py-2.5 border border-gray-300 rounded-lg text-gray-600 font-semibold hover:bg-gray-50"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-6 py-2.5 bg-[#F28A32] hover:bg-orange-600 text-white rounded-lg font-semibold disabled:opacity-60"
                    >
                      {submitting
                        ? "Saving..."
                        : modalType === "add"
                        ? "Add Activity"
                        : "Update Activity"}
                    </button>

                  </div>

                </form>
              )}

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default ActivitiesBookings;

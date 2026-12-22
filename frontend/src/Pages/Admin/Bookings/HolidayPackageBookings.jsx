
import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

import {
  Plus,
  Search,
  Filter,
  Palmtree,
  CheckCircle,
  XCircle,
  Eye,
  Pencil,
  Trash2,
  X,
  MapPin,
  CalendarDays,
  IndianRupee,
  Image as ImageIcon,
  Clock,
  ChevronLeft,
  ChevronRight,
  Star,
  Users,
} from "lucide-react";

// ==========================================
// API URL
// ==========================================

const API_BASE = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

const PACKAGE_API = `${API_BASE}/holidaypackage`;

const ITEMS_PER_PAGE = 20;

// ==========================================
// INITIAL FORM
// ==========================================

const initialForm = {
  packageName: "",
  packageCategory: "Domestic",

  destination: "",
  country: "India",
  state: "",
  city: "",
  startingPoint: "",
  endingPoint: "",

  duration: {
    days: 1,
    nights: 0,
  },

  description: "",
  highlights: [],

  pricePerPerson: "",
  childPrice: "",
  mrp: "",
  discount: "",
  tax: "",
  currency: "INR",

  itinerary: [],
  inclusions: [],
  exclusions: [],

  minGuests: 1,
  maxGuests: 20,

  availableDates: [],

  cancellationPolicy: "",
  termsAndConditions: "",

  isFeatured: false,
  isPopular: false,
  status: "Active",
};

// ==========================================
// IMAGE HELPER
// ==========================================

const getImageUrl = (image) => {
  if (!image) return "";

  // When image is returned as a Base64 string
  if (typeof image === "string") {
    return image.startsWith("data:")
      ? image
      : `data:image/jpeg;base64,${image}`;
  }

  // When MongoDB Buffer is returned as JSON
  if (image.data?.data) {
    const base64 = btoa(
      new Uint8Array(image.data.data).reduce(
        (data, byte) => data + String.fromCharCode(byte),
        ""
      )
    );

    return `data:${image.contentType || "image/jpeg"};base64,${base64}`;
  }

  // When Buffer data is directly returned
  if (Array.isArray(image.data)) {
    const base64 = btoa(
      new Uint8Array(image.data).reduce(
        (data, byte) => data + String.fromCharCode(byte),
        ""
      )
    );

    return `data:${image.contentType || "image/jpeg"};base64,${base64}`;
  }

  return "";
};

// ==========================================
// REUSABLE INPUT
// ==========================================

const InputField = ({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  required = false,
}) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>

      <input
        type={type}
        name={name}
        value={value ?? ""}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full border border-gray-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
      />
    </div>
  );
};

// ==========================================
// REUSABLE SELECT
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
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>

      <select
        name={name}
        value={value ?? ""}
        onChange={onChange}
        className="w-full border border-gray-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-orange-400"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const HolidayPackageBookings = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [currentPage, setCurrentPage] = useState(1);

  const [showModal, setShowModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [selectedPackage, setSelectedPackage] = useState(null);

  const [formData, setFormData] = useState(initialForm);
  const [mainImage, setMainImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");


const [newDay, setNewDay] = useState({
  day: 1,
  title: "",
  description: "",
  activities: "",
  meals: "",
  accommodation: "",
});


const handleDayChange = (e) => {
  const { name, value } = e.target;

  setNewDay((prev) => ({
    ...prev,
    [name]: value,
  }));
};


const addItineraryDay = () => {
  if (!newDay.title.trim() || !newDay.description.trim()) {
    Swal.fire("Warning", "Please enter day title and description", "warning");
    return;
  }

  setFormData((prev) => ({
    ...prev,
    itinerary: [
      ...prev.itinerary,
      {
        day: Number(newDay.day),
        title: newDay.title,
        description: newDay.description,
        activities: newDay.activities
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean),
        meals: newDay.meals
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        accommodation: newDay.accommodation,
      },
    ],
  }));

  setNewDay({
    day: formData.itinerary.length + 2,
    title: "",
    description: "",
    activities: "",
    meals: "",
    accommodation: "",
  });
};

  // ========================================
  // FETCH ALL PACKAGES
  // ========================================

  const fetchPackages = async () => {
    try {
      setLoading(true);

      const response = await axios.get(PACKAGE_API);

      if (response.data.status) {
        setPackages(response.data.data || []);
      }
    } catch (error) {
      console.error("Fetch packages error:", error);

      Swal.fire(
        "Error",
        error.response?.data?.message || "Unable to fetch packages",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  // ========================================
  // SUMMARY COUNTS
  // ========================================

  const totalPackages = packages.length;

  const activePackages = packages.filter(
    (item) => item.status === "Active"
  ).length;

  const inactivePackages = packages.filter(
    (item) => item.status === "Inactive"
  ).length;

  // ========================================
  // SEARCH AND FILTER
  // ========================================

  const filteredPackages = useMemo(() => {
    return packages.filter((item) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        item.packageID?.toLowerCase().includes(searchValue) ||
        item.packageName?.toLowerCase().includes(searchValue) ||
        item.destination?.toLowerCase().includes(searchValue) ||
        item.packageCategory?.toLowerCase().includes(searchValue);

      const matchesCategory =
        categoryFilter === "All" ||
        item.packageCategory === categoryFilter;

      const matchesStatus =
        statusFilter === "All" ||
        item.status === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [packages, search, categoryFilter, statusFilter]);

  // ========================================
  // PAGINATION
  // ========================================

  const totalPages = Math.ceil(
    filteredPackages.length / ITEMS_PER_PAGE
  );

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const currentPackages = filteredPackages.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [search, categoryFilter, statusFilter]);

  // ========================================
  // FORM CHANGE
  // ========================================

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleDurationChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      duration: {
        ...prev.duration,
        [name]: Number(value),
      },
    }));
  };

  // ========================================
  // IMAGE CHANGE
  // ========================================

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      Swal.fire("Invalid File", "Please select an image", "warning");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      Swal.fire("File Too Large", "Maximum image size is 5 MB", "warning");
      return;
    }

    setMainImage(file);
    setImagePreview(URL.createObjectURL(file));
  };

  // ========================================
  // OPEN ADD MODAL
  // ========================================

  const openAddModal = () => {
    setEditingId(null);
    setFormData({ ...initialForm, duration: { days: 1, nights: 0 } });
    setMainImage(null);
    setImagePreview("");
    setShowModal(true);
  };

  // ========================================
  // OPEN EDIT MODAL
  // ========================================

  const openEditModal = (item) => {
    setEditingId(item._id);

    setFormData({
      ...initialForm,
      ...item,

      duration: {
        days: item.duration?.days ?? 1,
        nights: item.duration?.nights ?? 0,
      },

      highlights: item.highlights || [],
      itinerary: item.itinerary || [],
      inclusions: item.inclusions || [],
      exclusions: item.exclusions || [],
      availableDates: item.availableDates || [],
    });

    setMainImage(null);
    setImagePreview(getImageUrl(item.mainImage));
    setShowModal(true);
  };

  // ========================================
  // PREPARE FORM DATA
  // ========================================

  const prepareFormData = () => {
    const data = new FormData();

    const fields = {
      ...formData,

      // Do not send generated fields
      packageID: undefined,
      slug: undefined,

      duration: JSON.stringify(formData.duration),

      highlights: JSON.stringify(formData.highlights),
      itinerary: JSON.stringify(formData.itinerary),
      inclusions: JSON.stringify(formData.inclusions),
      exclusions: JSON.stringify(formData.exclusions),
      availableDates: JSON.stringify(formData.availableDates),
    };

    Object.entries(fields).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        data.append(
          key,
          typeof value === "object" ? JSON.stringify(value) : value
        );
      }
    });

    if (mainImage) {
      data.append("mainImage", mainImage);
    }

    return data;
  };

  // ========================================
  // ADD / UPDATE PACKAGE
  // ========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = prepareFormData();
console.log("Package Name State:", formData.packageName);
console.log("Package Name FormData:", data.get("packageName"));

console.log("All FormData Fields:");

for (const [key, value] of data.entries()) {
  console.log(key, value);
}
      let response;

      if (editingId) {
        response = await axios.put(
          `${PACKAGE_API}/${editingId}`,
          data
        );
      } else {
        response = await axios.post(PACKAGE_API, data);
      }
console.log("Form State:", formData);
console.log("Package Name:", data.get("packageName"));
      if (response.data.status) {
        Swal.fire(
          "Success",
          response.data.message,
          "success"
        );

        setShowModal(false);
        setFormData(initialForm);
        setMainImage(null);
        setImagePreview("");

        fetchPackages();
      }
    } catch (error) {
      console.error("Save package error:", error);

      Swal.fire(
        "Error",
        error.response?.data?.message || "Something went wrong",
        "error"
      );
    }
  };

  // ========================================
  // DELETE PACKAGE
  // ========================================

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this holiday package?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ea580c",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, Delete",
    });

    if (!result.isConfirmed) return;

    try {
      const response = await axios.delete(`${PACKAGE_API}/${id}`);

      if (response.data.status) {
        Swal.fire("Deleted!", response.data.message, "success");
        fetchPackages();
      }
    } catch (error) {
      Swal.fire(
        "Error",
        error.response?.data?.message || "Unable to delete package",
        "error"
      );
    }
  };

  // ========================================
  // VIEW PACKAGE
  // ========================================

  const openViewModal = (item) => {
    setSelectedPackage(item);
    setShowViewModal(true);
  };

  // ========================================
  // CLOSE MODAL
  // ========================================

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
    setMainImage(null);
    setImagePreview("");
  };

  // ========================================
  // SMALL SECTION HEADING
  // ========================================

  const SectionHeading = ({ icon: Icon, title }) => (
    <div className="flex items-center gap-2 border-b pb-3 mb-4">
      <div className="bg-orange-100 p-2 rounded-lg">
        <Icon size={19} className="text-orange-500" />
      </div>

      <h3 className="font-semibold text-blue-950">{title}</h3>
    </div>
  );

  // ========================================
  // MAIN JSX
  // ========================================

  return (
    <div className="min-h-screen bg-gray-50 ">

      {/* ================================== */}
      {/* HEADER */}
      {/* ================================== */}

      <div className="flex flex-col sm:flex-row justify-between rounded-2xl shadow   bg-white p-4 gap-4 mb-4">

        <div className="flex items-center  gap-3">
          <div className="bg-orange-100 p-3 rounded-xl">
            <Palmtree size={28} className="text-orange-500" />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-blue-950">
              Holiday Package Management
            </h1>

            <p className="text-sm text-gray-500">
              Add and manage holiday packages for VNEX Holidays.
            </p>
          </div>
        </div>

        <button
          onClick={openAddModal}
          className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-lg flex items-center justify-center gap-2 font-medium shadow-sm"
        >
          <Plus size={19} />
          Add Holiday Package
        </button>

      </div>

      {/* ================================== */}
      {/* SUMMARY CARDS */}
      {/* ================================== */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-4">

        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex justify-between items-center">
            <p className="text-sm font-medium text-gray-500">
              Total Packages
            </p>

            <Palmtree className="text-blue-600" size={25} />
          </div>

          <h2 className="text-3xl font-bold text-blue-950 mt-3">
            {totalPackages}
          </h2>

          {/* <p className="text-xs text-gray-500 mt-1">
            All holiday packages
          </p> */}
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex justify-between items-center">
            <p className="text-sm font-medium text-gray-500">
              Active Packages
            </p>

            <CheckCircle className="text-green-600" size={25} />
          </div>

          <h2 className="text-3xl font-bold text-green-600 mt-3">
            {activePackages}
          </h2>

          {/* <p className="text-xs text-gray-500 mt-1">
            Currently active
          </p> */}
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex justify-between items-center">
            <p className="text-sm font-medium text-gray-500">
              Inactive Packages
            </p>

            <XCircle className="text-orange-500" size={25} />
          </div>

          <h2 className="text-3xl font-bold text-orange-500 mt-3">
            {inactivePackages}
          </h2>

          {/* <p className="text-xs text-gray-500 mt-1">
            Currently inactive
          </p> */}
        </div>

      </div>

      {/* ================================== */}
      {/* SEARCH AND FILTERS */}
      {/* ================================== */}

      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-3 shadow-sm">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          <div className="relative">
            <Search
              size={19}
              className="absolute left-3 top-3 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search package ID, name, destination..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2.5 outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          <div className="relative">
            <Filter
              size={18}
              className="absolute left-3 top-3 text-gray-400"
            />

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2.5 outline-none focus:ring-2 focus:ring-orange-400"
            >
              <option value="All">All Categories</option>
              <option value="Domestic">Domestic</option>
              <option value="International">International</option>
              <option value="Honeymoon">Honeymoon</option>
              <option value="Family">Family</option>
              <option value="Adventure">Adventure</option>
              <option value="Religious">Religious</option>
              <option value="Wildlife">Wildlife</option>
              <option value="Beach">Beach</option>
            </select>
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-orange-400"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

        </div>
      </div>

      {/* ================================== */}
      {/* PACKAGE TABLE */}
      {/* ================================== */}

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">

        <div className="p-4 border-b flex flex-col sm:flex-row justify-between gap-2">
          <h2 className="font-semibold text-blue-950">
            Holiday Packages
          </h2>

          {/* <p className="text-sm text-gray-500">
            Showing {filteredPackages.length === 0 ? 0 : startIndex + 1}
            {" - "}
            {Math.min(startIndex + ITEMS_PER_PAGE, filteredPackages.length)}
            {" of "}
            {filteredPackages.length} packages
          </p> */}
        </div>

        <div className="overflow-x-auto">

          <table className="w-full min-w-[1100px]">

            <thead className="bg-blue-950 text-white">
              <tr>
                <th className="px-4 py-4 text-left text-sm">Package ID</th>
                <th className="px-4 py-4 text-left text-sm">Image</th>
                <th className="px-4 py-4 text-left text-sm">Package Name</th>
                <th className="px-4 py-4 text-left text-sm">Destination</th>
                <th className="px-4 py-4 text-left text-sm">Category</th>
                <th className="px-4 py-4 text-left text-sm">Duration</th>
                <th className="px-4 py-4 text-left text-sm">Price</th>
                <th className="px-4 py-4 text-left text-sm">Status</th>
                <th className="px-4 py-4 text-center text-sm">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">

              {loading ? (
                <tr>
                  <td colSpan="9" className="text-center py-10 text-gray-500">
                    Loading packages...
                  </td>
                </tr>
              ) : currentPackages.length === 0 ? (
                <tr>
                  <td colSpan="9" className="text-center py-10 text-gray-500">
                    No holiday packages found.
                  </td>
                </tr>
              ) : (
                currentPackages.map((item) => (
                  <tr key={item._id} className="hover:bg-gray-50">

                    <td className="px-4 py-4 text-sm font-semibold text-blue-950">
                      {item.packageID || "N/A"}
                    </td>

                    <td className="px-4 py-4">
                      {getImageUrl(item.mainImage) ? (
                        <img
                          src={getImageUrl(item.mainImage)}
                          alt={item.packageName}
                          className="w-16 h-12 object-cover rounded-lg"
                        />
                      ) : (
                        <div className="w-16 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                          <ImageIcon className="text-gray-400" />
                        </div>
                      )}
                    </td>

                    <td className="px-4 py-4">
                      <p className="font-semibold text-gray-800">
                        {item.packageName}
                      </p>

                      <p className="text-xs text-gray-400 mt-1">
                        {item.slug}
                      </p>
                    </td>

                    <td className="px-4 py-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <MapPin size={15} className="text-orange-500" />
                        {item.destination}
                      </div>

                      <p className="text-xs text-gray-400 mt-1">
                        {item.country}
                      </p>
                    </td>

                    <td className="px-4 py-4 text-sm text-gray-600">
                      {item.packageCategory}
                    </td>

                    <td className="px-4 py-4 text-sm text-gray-600">
                      {item.duration?.days || 0} Days /
                      {" "}
                      {item.duration?.nights || 0} Nights
                    </td>

                    <td className="px-4 py-4 text-sm font-semibold text-gray-800">
                      ₹{Number(item.pricePerPerson || 0).toLocaleString("en-IN")}
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          item.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-600"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex justify-center items-center gap-3">

                        <button
                          onClick={() => openViewModal(item)}
                          title="View"
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <Eye size={19} />
                        </button>

                        <button
                          onClick={() => openEditModal(item)}
                          title="Edit"
                          className="text-orange-500 hover:text-orange-700"
                        >
                          <Pencil size={19} />
                        </button>

                        <button
                          onClick={() => handleDelete(item._id)}
                          title="Delete"
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 size={19} />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))
              )}

            </tbody>

          </table>
        </div>

        {/* ================================== */}
        {/* PAGINATION */}
        {/* ================================== */}

        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 p-4 border-t">

           <p className="text-sm text-gray-500">
            Showing {filteredPackages.length === 0 ? 0 : startIndex + 1}
            {" - "}
            {Math.min(startIndex + ITEMS_PER_PAGE, filteredPackages.length)}
            {" of "}
            {filteredPackages.length} packages
          </p>

          <div className="flex items-center gap-2">

            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
              className="p-2 border rounded-lg disabled:opacity-40 hover:bg-gray-100"
            >
              <ChevronLeft size={19} />
            </button>

            <span className="text-sm font-medium text-gray-700">
              Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
            </span>

            <button
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((prev) => prev + 1)}
              className="p-2 border rounded-lg disabled:opacity-40 hover:bg-gray-100"
            >
              <ChevronRight size={19} />
            </button>

          </div>
        </div>

      </div>

      {/* ================================== */}
      {/* ADD / EDIT MODAL */}
      {/* ================================== */}

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-3">

          <div className="bg-white rounded-xl w-full max-w-5xl max-h-[95vh] overflow-y-auto">

            <div className="sticky top-0 z-10 bg-blue-950 text-white p-5 flex justify-between items-center">

              <div>
                <h2 className="text-xl font-bold">
                  {editingId ? "Edit Holiday Package" : "Add Holiday Package"}
                </h2>

                <p className="text-sm text-blue-200 mt-1">
                  Enter holiday package details below.
                </p>
              </div>

              <button onClick={closeModal}>
                <X size={24} />
              </button>

            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-7">

              {/* BASIC INFORMATION */}

              <section>
                <SectionHeading icon={Palmtree} title="Basic Information" />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">

                  <InputField
                    label="Package Name"
                    name="packageName"
                    value={formData.packageName}
                    onChange={handleChange}
                    placeholder="Enter package name"
                    required
                  />

                  <SelectField
                    label="Package Category"
                    name="packageCategory"
                    value={formData.packageCategory}
                    onChange={handleChange}
                    options={[
                      "Domestic",
                      "International",
                      "Honeymoon",
                      "Family",
                      "Adventure",
                      "Religious",
                      "Wildlife",
                      "Beach",
                    ]}
                  />

                  {/* <InputField
                    label="Package ID"
                    value={editingId ? packages.find((p) => p._id === editingId)?.packageID : "Auto Generated"}
                    onChange={() => {}}
                  /> */}

                </div>
              </section>

              {/* DESTINATION */}

              <section>
                <SectionHeading icon={MapPin} title="Destination Details" />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

                  <InputField
                    label="Destination"
                    name="destination"
                    value={formData.destination}
                    onChange={handleChange}
                    placeholder="e.g. Manali"
                    required
                  />

                  <InputField
                    label="Country"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    required
                  />

                  <InputField
                    label="State"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                  />

                  <InputField
                    label="City"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                  />

                  <InputField
                    label="Starting Point"
                    name="startingPoint"
                    value={formData.startingPoint}
                    onChange={handleChange}
                  />

                  <InputField
                    label="Ending Point"
                    name="endingPoint"
                    value={formData.endingPoint}
                    onChange={handleChange}
                  />

                </div>
              </section>

              {/* DURATION */}

              <section>
                <SectionHeading icon={CalendarDays} title="Package Duration" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                  <InputField
                    label="Days"
                    name="days"
                    type="number"
                    value={formData.duration.days}
                    onChange={handleDurationChange}
                    required
                  />

                  <InputField
                    label="Nights"
                    name="nights"
                    type="number"
                    value={formData.duration.nights}
                    onChange={handleDurationChange}
                    required
                  />

                </div>
              </section>

              {/* DESCRIPTION */}

              <section>
                <SectionHeading icon={ImageIcon} title="Package Description" />

                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  required
                  placeholder="Write package description..."
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-orange-400"
                />

                <label className="block text-sm font-medium text-gray-700 mt-4 mb-1">
                  Highlights (one per line)
                </label>

                <textarea
                  value={formData.highlights.join("\n")}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      highlights: e.target.value
                        .split("\n")
                        .filter((item) => item.trim()),
                    }))
                  }
                  rows="3"
                  placeholder={"Mountain views\nSightseeing\nLocal food"}
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-orange-400"
                />

              </section>

              {/* PRICING */}

              <section>
                <SectionHeading icon={IndianRupee} title="Package Pricing" />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

                  <InputField
                    label="Price Per Person"
                    name="pricePerPerson"
                    type="number"
                    value={formData.pricePerPerson}
                    onChange={handleChange}
                    required
                  />

                  <InputField
                    label="Child Price"
                    name="childPrice"
                    type="number"
                    value={formData.childPrice}
                    onChange={handleChange}
                  />

                  <InputField
                    label="MRP"
                    name="mrp"
                    type="number"
                    value={formData.mrp}
                    onChange={handleChange}
                  />

                  <InputField
                    label="Discount"
                    name="discount"
                    type="number"
                    value={formData.discount}
                    onChange={handleChange}
                  />

                  <InputField
                    label="Tax"
                    name="tax"
                    type="number"
                    value={formData.tax}
                    onChange={handleChange}
                  />

                  <SelectField
                    label="Currency"
                    name="currency"
                    value={formData.currency}
                    onChange={handleChange}
                    options={["INR", "USD", "EUR", "GBP"]}
                  />

                </div>
              </section>

              {/* MAIN IMAGE */}

              <section>
                <SectionHeading icon={ImageIcon} title="Package Main Image" />

                <input
                  type="file"
                  accept="image/png,image/jpeg,image/jpg,image/webp"
                  onChange={handleImageChange}
                  className="w-full border border-gray-300 rounded-lg p-3"
                  required={!editingId && !mainImage}
                />

                {imagePreview && (
                  <div className="mt-4">
                    <img
                      src={imagePreview}
                      alt="Package preview"
                      className="w-48 h-32 object-cover rounded-lg border"
                    />
                  </div>
                )}

                <p className="text-xs text-gray-500 mt-2">
                  JPG, PNG or WEBP. Maximum size 5 MB.
                </p>
              </section>

              {/* ITINERARY */}

              <section>
  <SectionHeading icon={CalendarDays} title="Day-wise Itinerary" />

  <div className="space-y-4">

    {formData.itinerary.map((item, index) => (
      <div
        key={index}
        className="border border-gray-200 rounded-xl p-4 space-y-3"
      >
        <div className="flex justify-between items-center">
          <h4 className="font-semibold text-blue-900">
            Day {item.day}
          </h4>

          <button
            type="button"
            onClick={() => removeItineraryDay(index)}
            className="text-red-500 hover:text-red-700"
          >
            Remove
          </button>
        </div>

        <input
          type="text"
          value={item.title}
          readOnly
          placeholder="Day Title"
          className="w-full border rounded-lg p-3"
        />

        <textarea
          value={item.description}
          readOnly
          rows="2"
          placeholder="Description"
          className="w-full border rounded-lg p-3"
        />

        <div>
          <p className="text-sm font-medium mb-1">Activities</p>
          <ul className="list-disc pl-5 text-sm text-gray-600">
            {(item.activities || []).map((activity, i) => (
              <li key={i}>{activity}</li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium mb-1">Meals</p>
          <p className="text-sm text-gray-600">
            {(item.meals || []).join(", ")}
          </p>
        </div>

        <input
          type="text"
          value={item.accommodation || ""}
          readOnly
          placeholder="Accommodation"
          className="w-full border rounded-lg p-3"
        />
      </div>
    ))}

    <div className="border border-dashed border-orange-300 rounded-xl p-4 space-y-3">
      <h4 className="font-semibold text-blue-900">Add New Day</h4>

      <input
        type="number"
        name="day"
        value={newDay.day}
        onChange={handleDayChange}
        placeholder="Day Number"
        className="w-full border rounded-lg p-3"
      />

      <input
        type="text"
        name="title"
        value={newDay.title}
        onChange={handleDayChange}
        placeholder="Day Title"
        className="w-full border rounded-lg p-3"
      />

      <textarea
        name="description"
        value={newDay.description}
        onChange={handleDayChange}
        placeholder="Enter day description"
        rows="3"
        className="w-full border rounded-lg p-3"
      />

      <textarea
        name="activities"
        value={newDay.activities}
        onChange={handleDayChange}
        placeholder="Enter activities (one activity per line)"
        rows="3"
        className="w-full border rounded-lg p-3"
      />

      <input
        type="text"
        name="meals"
        value={newDay.meals}
        onChange={handleDayChange}
        placeholder="Meals (Breakfast, Lunch, Dinner)"
        className="w-full border rounded-lg p-3"
      />

      <input
        type="text"
        name="accommodation"
        value={newDay.accommodation}
        onChange={handleDayChange}
        placeholder="Accommodation"
        className="w-full border rounded-lg p-3"
      />

      <button
        type="button"
        onClick={addItineraryDay}
        className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-lg"
      >
        + Add Itinerary Day
      </button>
    </div>
  </div>
</section>
              {/* INCLUSIONS / EXCLUSIONS */}

              <section>
                <SectionHeading icon={CheckCircle} title="Inclusions & Exclusions" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Inclusions (one per line)
                    </label>

                    <textarea
                      value={formData.inclusions.join("\n")}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          inclusions: e.target.value
                            .split("\n")
                            .filter((item) => item.trim()),
                        }))
                      }
                      rows="4"
                      placeholder={"Hotel stay\nBreakfast\nSightseeing"}
                      className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-orange-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Exclusions (one per line)
                    </label>

                    <textarea
                      value={formData.exclusions.join("\n")}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          exclusions: e.target.value
                            .split("\n")
                            .filter((item) => item.trim()),
                        }))
                      }
                      rows="4"
                      placeholder={"Airfare\nPersonal expenses"}
                      className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-orange-400"
                    />
                  </div>

                </div>
              </section>

              {/* GUEST INFORMATION */}

              <section>
                <SectionHeading icon={Users} title="Guest Information" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                  <InputField
                    label="Minimum Guests"
                    name="minGuests"
                    type="number"
                    value={formData.minGuests}
                    onChange={handleChange}
                  />

                  <InputField
                    label="Maximum Guests"
                    name="maxGuests"
                    type="number"
                    value={formData.maxGuests}
                    onChange={handleChange}
                  />

                </div>
              </section>

              {/* AVAILABLE DATES */}

              <section>
                <SectionHeading icon={CalendarDays} title="Available Travel Dates" />

                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Select Available Dates
                </label>

                <input
                  type="date"
                  onChange={(e) => {
                    if (!e.target.value) return;

                    setFormData((prev) => ({
                      ...prev,
                      availableDates: [
                        ...prev.availableDates,
                        e.target.value,
                      ],
                    }));
                  }}
                  className="w-full md:w-1/2 border border-gray-300 rounded-lg p-3"
                />

                <div className="flex flex-wrap gap-2 mt-3">
                  {formData.availableDates.map((date, index) => (
                    <span
                      key={`${date}-${index}`}
                      className="bg-orange-50 text-orange-700 px-3 py-1 rounded-lg text-sm flex items-center gap-2"
                    >
                      {new Date(date).toLocaleDateString("en-IN")}

                      <button
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            availableDates: prev.availableDates.filter(
                              (_, i) => i !== index
                            ),
                          }))
                        }
                      >
                        <X size={14} />
                      </button>
                    </span>
                  ))}
                </div>
              </section>

              {/* POLICIES */}

              <section>
                <SectionHeading icon={Clock} title="Policies" />

                <div className="space-y-4">

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Cancellation Policy
                    </label>

                    <textarea
                      name="cancellationPolicy"
                      value={formData.cancellationPolicy}
                      onChange={handleChange}
                      rows="3"
                      className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-orange-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Terms and Conditions
                    </label>

                    <textarea
                      name="termsAndConditions"
                      value={formData.termsAndConditions}
                      onChange={handleChange}
                      rows="3"
                      className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-orange-400"
                    />
                  </div>

                </div>
              </section>

              {/* WEBSITE SETTINGS */}

              <section>
                <SectionHeading icon={Star} title="Website Display Settings" />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                  <SelectField
                    label="Status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    options={["Active", "Inactive"]}
                  />

                  <label className="flex items-center gap-2 mt-7 text-sm text-gray-700">
                    <input
                      type="checkbox"
                      name="isFeatured"
                      checked={formData.isFeatured}
                      onChange={handleChange}
                      className="w-4 h-4 accent-orange-500"
                    />
                    Featured Package
                  </label>

                  <label className="flex items-center gap-2 mt-7 text-sm text-gray-700">
                    <input
                      type="checkbox"
                      name="isPopular"
                      checked={formData.isPopular}
                      onChange={handleChange}
                      className="w-4 h-4 accent-orange-500"
                    />
                    Popular Package
                  </label>

                </div>
              </section>

              {/* FORM BUTTONS */}

              <div className="sticky bottom-0 bg-white border-t pt-4 flex justify-end gap-3">

                <button
                  type="button"
                  onClick={closeModal}
                  className="px-5 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-6 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-medium"
                >
                  {editingId ? "Update Package" : "Save Package"}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

      {/* ================================== */}
      {/* VIEW PACKAGE MODAL */}
      {/* ================================== */}

      {showViewModal && selectedPackage && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-3">

          <div className="bg-white rounded-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">

            <div className="sticky top-0 z-10 bg-blue-950 text-white p-5 flex justify-between items-center">

              <div>
                <h2 className="text-xl font-bold">
                  Package Details
                </h2>

                <p className="text-sm text-blue-200">
                  {selectedPackage.packageID}
                </p>
              </div>

              <button onClick={() => setShowViewModal(false)}>
                <X size={24} />
              </button>

            </div>

            <div className="p-5 space-y-6">

              {getImageUrl(selectedPackage.mainImage) && (
                <img
                  src={getImageUrl(selectedPackage.mainImage)}
                  alt={selectedPackage.packageName}
                  className="w-full h-64 object-cover rounded-xl"
                />
              )}

              <div>
                <h3 className="text-2xl font-bold text-blue-950">
                  {selectedPackage.packageName}
                </h3>

                <p className="text-gray-500 mt-1">
                  {selectedPackage.slug}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-500">Destination</p>
                  <p className="font-semibold mt-1">
                    {selectedPackage.destination}, {selectedPackage.country}
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-500">Category</p>
                  <p className="font-semibold mt-1">
                    {selectedPackage.packageCategory}
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-500">Duration</p>
                  <p className="font-semibold mt-1">
                    {selectedPackage.duration?.days} Days / {selectedPackage.duration?.nights} Nights
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-500">Price Per Person</p>
                  <p className="font-semibold mt-1">
                    ₹{Number(selectedPackage.pricePerPerson || 0).toLocaleString("en-IN")}
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-500">Status</p>
                  <p className="font-semibold mt-1">
                    {selectedPackage.status}
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-500">Guest Limit</p>
                  <p className="font-semibold mt-1">
                    {selectedPackage.minGuests} - {selectedPackage.maxGuests}
                  </p>
                </div>

              </div>

              <div>
                <h3 className="font-semibold text-blue-950 mb-2">
                  Description
                </h3>

                <p className="text-sm text-gray-600 whitespace-pre-line">
                  {selectedPackage.description}
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-blue-950 mb-2">
                  Highlights
                </h3>

                <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
                  {(selectedPackage.highlights || []).map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-blue-950 mb-2">
                  Itinerary
                </h3>

                <div className="space-y-3">
                  {(selectedPackage.itinerary || []).map((day, index) => (
                    <div key={index} className="bg-gray-50 p-4 rounded-lg">
                      <p className="font-semibold text-blue-950">
                        Day {day.day}: {day.title}
                      </p>

                      <p className="text-sm text-gray-600 mt-1">
                        {day.description}
                      </p>

                      {day.accommodation && (
                        <p className="text-sm text-gray-500 mt-2">
                          Accommodation: {day.accommodation}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div>
                  <h3 className="font-semibold text-green-700 mb-2">
                    Inclusions
                  </h3>

                  <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
                    {(selectedPackage.inclusions || []).map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-red-600 mb-2">
                    Exclusions
                  </h3>

                  <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
                    {(selectedPackage.exclusions || []).map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>

              </div>

              <div>
                <h3 className="font-semibold text-blue-950 mb-2">
                  Cancellation Policy
                </h3>

                <p className="text-sm text-gray-600 whitespace-pre-line">
                  {selectedPackage.cancellationPolicy || "N/A"}
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-blue-950 mb-2">
                  Terms and Conditions
                </h3>

                <p className="text-sm text-gray-600 whitespace-pre-line">
                  {selectedPackage.termsAndConditions || "N/A"}
                </p>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => {
                    setShowViewModal(false);
                    openEditModal(selectedPackage);
                  }}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg flex items-center gap-2"
                >
                  <Pencil size={17} />
                  Edit Package
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default HolidayPackageBookings;

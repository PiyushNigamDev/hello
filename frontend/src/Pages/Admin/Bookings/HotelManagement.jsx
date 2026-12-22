
import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import {
  Plus,
  Eye,
  Pencil,
  X,
  Image as ImageIcon,
  Hotel,
  MapPin,
  BedDouble,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Search,
   CheckCircle,
   XCircle
} from "lucide-react";

// ==========================================
// API CONFIGURATION
// ==========================================

const API_BASE = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

const HOTEL_API = `${API_BASE}/hotel`;

const ITEMS_PER_PAGE = 20;

// ==========================================
// INITIAL FORM
// ==========================================

const initialForm = {
  name: "",
  hotelClass: "Standard",
  description: "",
  location: "",
  address: "",
  city: "",
  state: "",
  country: "India",
  pincode: "",
  latitude: "",
  longitude: "",
  category: "",
  type: "Hotel",
  stars: 3,
  price: "",
  mrp: "",
  galleryImages: [],
  amenities: [],
  facilities: [],
  rooms: [],
  checkInTime: "12:00 PM",
  checkOutTime: "11:00 AM",
  cancellationPolicy: "",
  contactNumber: "",
  email: "",
  isFeatured: false,
  isPopular: false,
  status: "Active",
};

const emptyRoom = {
  roomName: "",
  roomType: "",
  roomCategory: "Standard",
  bedType: "Double",
  maxGuests: 2,
  totalRooms: 1,
  pricePerNight: "",
  discountPrice: 0,
  roomDescription: "",
  roomImages: [],
  amenities: [],
};

// ==========================================
// COMMON STYLES
// ==========================================

const inputClass =
  "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-blue-800 focus:ring-1 focus:ring-blue-800";

const labelClass = "mb-1.5 block text-sm font-medium text-gray-700";

// ==========================================
// REUSABLE INPUT COMPONENTS
// ==========================================

function Section({ title, children }) {
  return (
    <section className="mb-5 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <h3 className="mb-4 border-b border-gray-100 pb-3 text-base font-semibold text-blue-950">
        {title}
      </h3>
      {children}
    </section>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      {children}
    </div>
  );
}

function TextInput({
  label,
  value,
  onChange,
  type = "text",
  required = false,
  ...props
}) {
  return (
    <Field label={label}>
      <input
        className={inputClass}
        type={type}
        value={value ?? ""}
        onChange={onChange}
        required={required}
        {...props}
      />
    </Field>
  );
}

function TextArea({
  label,
  value,
  onChange,
  rows = 3,
  required = false,
}) {
  return (
    <Field label={label}>
      <textarea
        className={inputClass}
        rows={rows}
        value={value ?? ""}
        onChange={onChange}
        required={required}
      />
    </Field>
  );
}

function SelectInput({ label, value, onChange, options }) {
  return (
    <Field label={label}>
      <select
        className={inputClass}
        value={value ?? ""}
        onChange={onChange}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </Field>
  );
}

function ArrayInput({
  label,
  value = [],
  onChange,
  placeholder,
}) {
  return (
    <Field label={label}>
      <textarea
        className={inputClass}
        rows={2}
        placeholder={
          placeholder || "Enter values separated by commas"
        }
        value={Array.isArray(value) ? value.join(", ") : ""}
        onChange={(e) =>
          onChange(
            e.target.value
              .split(",")
              .map((item) => item.trim())
              .filter(Boolean)
          )
        }
      />

      <p className="mt-1 text-xs text-gray-400">
        Separate multiple values with commas.
      </p>
    </Field>
  );
}

// ==========================================
// HOTEL MANAGEMENT COMPONENT
// ==========================================

function HotelManagement() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [viewOpen, setViewOpen] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [selectedHotel, setSelectedHotel] = useState(null);

  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState(initialForm);

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [currentPage, setCurrentPage] = useState(1);

  // ========================================
  // FETCH HOTELS
  // ========================================

  const fetchHotels = async () => {
    try {
      setLoading(true);

      const response = await axios.get(HOTEL_API);

      const data =
        response.data.data ||
        response.data.hotels ||
        [];

      setHotels(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(
        "Fetch hotels error:",
        error.response?.data || error
      );

      Swal.fire(
        "Error",
        error.response?.data?.message ||
          "Unable to load hotels. Check your backend API.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  // ========================================
  // IMAGE PREVIEW
  // ========================================

  useEffect(() => {
    if (!imageFile) {
      setImagePreview("");
      return;
    }

    const previewUrl = URL.createObjectURL(imageFile);

    setImagePreview(previewUrl);

    return () => {
      URL.revokeObjectURL(previewUrl);
    };
  }, [imageFile]);

  // ========================================
  // FORM HANDLERS
  // ========================================

  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const openAddModal = () => {
    setEditingId(null);
    setForm({ ...initialForm });
    setImageFile(null);
    setModalOpen(true);
  };

  const openEditModal = (hotel) => {
    setEditingId(hotel._id);

    setForm({
      ...initialForm,
      ...hotel,

      galleryImages: hotel.galleryImages || [],
      amenities: hotel.amenities || [],
      facilities: hotel.facilities || [],

      rooms: (hotel.rooms || []).map((room) => ({
        ...emptyRoom,
        ...room,
        roomImages: room.roomImages || [],
        amenities: room.amenities || [],
      })),
    });

    setImageFile(null);
    setModalOpen(true);
  };

  // ========================================
  // ROOM HANDLERS
  // ========================================

  const addRoom = () => {
    updateField("rooms", [
      ...form.rooms,
      { ...emptyRoom },
    ]);
  };

  const updateRoom = (index, field, value) => {
    const updatedRooms = [...form.rooms];

    updatedRooms[index] = {
      ...updatedRooms[index],
      [field]: value,
    };

    updateField("rooms", updatedRooms);
  };

  const removeRoom = (index) => {
    updateField(
      "rooms",
      form.rooms.filter(
        (_, roomIndex) => roomIndex !== index
      )
    );
  };

  // ========================================
  // PREPARE FORM DATA
  // ========================================

  const preparePayload = () => {
    const numberFields = [
      "stars",
      "price",
      "mrp",
      "latitude",
      "longitude",
    ];

    const payload = { ...form };

    numberFields.forEach((field) => {
      if (
        payload[field] === "" ||
        payload[field] === null
      ) {
        payload[field] =
          field === "mrp" ? 0 : undefined;
      } else {
        payload[field] = Number(payload[field]);
      }
    });

    payload.rooms = payload.rooms.map((room) => ({
      ...room,
      maxGuests: Number(room.maxGuests || 2),
      totalRooms: Number(room.totalRooms || 1),
      pricePerNight: Number(room.pricePerNight || 0),
      discountPrice: Number(room.discountPrice || 0),
    }));

    return payload;
  };

  // ========================================
  // ADD / UPDATE HOTEL
  // ========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const payload = preparePayload();

      const formData = new FormData();

      Object.entries(payload).forEach(([key, value]) => {
        if (
          key === "image" ||
          value === undefined ||
          value === null
        ) {
          return;
        }

        if (typeof value === "object") {
          formData.append(key, JSON.stringify(value));
        } else {
          formData.append(key, String(value));
        }
      });

      // Attach the selected image file.
      if (imageFile) {
        formData.append("image", imageFile);
      }

      if (editingId) {
        await axios.put(
          `${HOTEL_API}/${editingId}`,
          formData
        );

        await Swal.fire(
          "Updated!",
          "Hotel details updated successfully.",
          "success"
        );
      } else {
        await axios.post(HOTEL_API, formData);

        await Swal.fire(
          "Added!",
          "Hotel added successfully.",
          "success"
        );
      }

      setModalOpen(false);
      setEditingId(null);
      setImageFile(null);
      setForm({ ...initialForm });

      await fetchHotels();
    } catch (error) {
      console.error(
        "Save hotel error:",
        error.response?.data || error
      );

      Swal.fire(
        "Error",
        error.response?.data?.message ||
          "Unable to save hotel details.",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  // ========================================
  // VIEW HOTEL
  // ========================================

  const openViewModal = (hotel) => {
    setSelectedHotel(hotel);
    setViewOpen(true);
  };

  // ========================================
  // CLOSE MODALS
  // ========================================

  const closeAllModals = () => {
    setModalOpen(false);
    setViewOpen(false);
    setEditingId(null);
    setSelectedHotel(null);
    setImageFile(null);
  };

  // ========================================
  // SEARCH AND FILTER
  // ========================================

  const filteredHotels = hotels.filter((hotel) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      hotel.name?.toLowerCase().includes(searchText) ||
      hotel.hotelID?.toLowerCase().includes(searchText) ||
      hotel.city?.toLowerCase().includes(searchText) ||
      hotel.type?.toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "All" ||
      hotel.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // ========================================
  // PAGINATION - MAX 20 RECORDS
  // ========================================

  const totalPages = Math.ceil(
    filteredHotels.length / ITEMS_PER_PAGE
  );

  const startIndex =
    (currentPage - 1) * ITEMS_PER_PAGE;

  const paginatedHotels = filteredHotels.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [search, statusFilter]);

  // ========================================
  // DETAIL IMAGE URL
  // ========================================

  const getHotelImage = (hotel) => {
    if (!hotel?._id) return "";

    return `${HOTEL_API}/${hotel._id}/image`;
  };
const totalHotels = hotels.length;

const activeHotels = hotels.filter(
  (hotel) => hotel.status === "Active"
).length;

const inactiveHotels = hotels.filter(
  (hotel) => hotel.status === "Inactive"
).length;
  


return (
    <div className="min-h-screen bg-[#F5F7FB]">

      {/* PAGE HEADER */}

      <div className="mb-3 flex flex-col justify-between gap-4 rounded-xl bg-white p-4 shadow-sm sm:flex-row sm:items-center">

      <div className="flex items-center gap-3">
  <div className="rounded-xl bg-orange-100 p-3">
    <Hotel size={26} className="text-orange-500" />
  </div>

  <div>
    <h1 className="text-2xl font-bold text-blue-950">
      Hotel Management
    </h1>
    <p className="text-sm text-gray-500">
      Add and manage hotels displayed on VNEX Holidays.
    </p>
  </div>
</div>
        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 active:scale-95"
        >
          <Plus size={18} />
          Add Hotel
        </button>

      </div>


      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-3">

  {/* Total Hotels */}
  <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
    <div className="flex justify-between items-center">
      <p className="text-sm  text-gray-500">Total Hotels</p>
      <Hotel className="text-blue-600" size={25} />
    </div>
    <h2 className="text-2xl font-bold text-blue-950 mt-1">
      {totalHotels}
    </h2>
      </div>

  {/* Active Hotels */}
  <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
    <div className="flex justify-between items-center">
      <p className="text-sm  text-gray-500">Active Hotels</p>
      <CheckCircle className="text-green-600" size={25} />
    </div>
    <h2 className="text-2xl font-bold text-green-600 mt-1">
      {activeHotels}
    </h2>
   
  </div>

  {/* Inactive Hotels */}
  <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
    <div className="flex justify-between items-center">
      <p className="text-sm text-gray-500">Inactive Hotels</p>
      <XCircle className="text-orange-500" size={25} />
    </div>
    <h2 className="text-2xl font-bold text-orange-500 mt-1">
      {inactiveHotels}
    </h2>
    
  </div>

</div>

      {/* SEARCH AND FILTER */}

      <div className="mb-3 flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">

        <div className="relative w-full md:max-w-md">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search hotel name, ID or city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-800"
          />
        </div>

        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-600">
            Status:
          </label>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-800"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

      </div>

      {/* HOTEL TABLE */}

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

        <div className="overflow-x-auto">

          <table className="w-full min-w-[1000px] text-left">

            <thead className="bg-blue-950 text-center text-white">

              <tr>
                {[
                  "Hotel ID",
                  "Image",
                  "Name",
                  "Type",
                  "Price",
                  "Status",
                  "Room Category",
                  "Action",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-4 py-4 text-xs font-semibold uppercase"
                  >
                    {heading}
                  </th>
                ))}
              </tr>

            </thead>

            <tbody className="divide-y divide-gray-100 text-center">

              {loading ? (

                <tr>
                  <td
                    colSpan="8"
                    className="py-12 text-center text-gray-500"
                  >
                    Loading hotels...
                  </td>
                </tr>

              ) : filteredHotels.length === 0 ? (

                <tr>
                  <td colSpan="8" className="py-14 text-center">

                    <Hotel
                      className="mx-auto mb-3 text-gray-300"
                      size={40}
                    />

                    <p className="font-medium text-gray-600">
                      No hotels found
                    </p>

                    <p className="mt-1 text-sm text-gray-400">
                      Add a hotel or change your search.
                    </p>

                  </td>
                </tr>

              ) : (

                paginatedHotels.map((hotel) => (

                  <tr
                    key={hotel._id}
                    className="transition hover:bg-gray-50"
                  >

                    <td className="px-4 py-3 text-sm font-semibold text-blue-950">
                      {hotel.hotelID || "—"}
                    </td>

                    <td className="px-4 py-3">

                      <div className="relative mx-auto flex h-14 w-20 items-center justify-center overflow-hidden rounded-lg bg-gray-100">

                        <ImageIcon
                          className="absolute text-gray-400"
                          size={20}
                        />

                        <img
                          src={getHotelImage(hotel)}
                          alt={hotel.name}
                          className="relative z-10 h-full w-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />

                      </div>

                    </td>

                    <td className="px-4 py-3 text-sm font-semibold text-gray-800">
                      {hotel.name || "—"}
                    </td>

                    <td className="px-4 py-3 text-sm text-gray-600">
                      {hotel.type || "—"}
                    </td>

                    <td className="px-4 py-3 text-sm font-semibold text-gray-800">
                      ₹{Number(hotel.price || 0).toLocaleString("en-IN")}
                    </td>

                    <td className="px-4 py-3">

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          hotel.status === "Active"
                            ? "bg-green-50 text-green-700"
                            : "bg-red-50 text-red-600"
                        }`}
                      >
                        {hotel.status || "—"}
                      </span>

                    </td>

                    <td className="px-4 py-3 text-sm text-gray-600">

                      {hotel.rooms?.length
                        ? [
                            ...new Set(
                              hotel.rooms
                                .map((room) => room.roomCategory)
                                .filter(Boolean)
                            ),
                          ].join(", ")
                        : "—"}

                    </td>

                    <td className="px-4 py-3">

                      <div className="inline-flex items-center gap-2">

                        <button
                          onClick={() => openViewModal(hotel)}
                          className="inline-flex items-center gap-1 rounded-lg border border-blue-100 px-3 py-2 text-blue-800 transition hover:bg-blue-50"
                        >
                          <Eye size={17} />
                          <span>View</span>
                        </button>

                        <button
                          onClick={() => openEditModal(hotel)}
                          className="inline-flex items-center gap-1 rounded-lg border border-orange-100 px-3 py-2 text-orange-600 transition hover:bg-orange-50"
                        >
                          <Pencil size={17} />
                          <span>Edit</span>
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              )}

            </tbody>




          </table>


      {/* PAGINATION */}


      {!loading && filteredHotels.length > 0 && (

        <div className="mt-4 flex flex-col items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white px-5 py-1 shadow-sm sm:flex-row">

          <p className="text-sm text-gray-600">

            Showing{" "}

            <span className="font-semibold text-blue-950">
              {startIndex + 1}
            </span>

            {" "}to{" "}

            <span className="font-semibold text-blue-950">
              {Math.min(
                startIndex + ITEMS_PER_PAGE,
                filteredHotels.length
              )}
            </span>

            {" "}of{" "}

            <span className="font-semibold text-blue-950">
              {filteredHotels.length}
            </span>

            {" "}hotels

          </p>

          <div className="flex items-center gap-2">

            <button
              disabled={currentPage === 1}
              onClick={() =>
                setCurrentPage((prev) => prev - 1)
              }
              className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-2 
              py-1 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={17} />
              Previous
            </button>

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((page) => (

              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`h-7 min-w-7 rounded-lg px-3 text-sm font-semibold transition ${
                  currentPage === page
                    ? "bg-blue-950 text-white"
                    : "border border-gray-300 text-gray-700 hover:bg-orange-50 hover:text-orange-600"
                }`}
              >
                {page}
              </button>

            ))}

            <button
              disabled={currentPage === totalPages}
              onClick={() =>
                setCurrentPage((prev) => prev + 1)
              }
              className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-2 py-1
               text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ChevronRight size={17} />
            </button>

          </div>

        </div>

      )}


        </div>

      </div>


      {/* ================================== */}
      {/* ADD / EDIT HOTEL MODAL */}
      {/* ================================== */}

      {modalOpen && (

        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-3 md:p-6">

          <div className="my-auto w-full max-w-6xl rounded-2xl bg-[#F5F7FB] shadow-2xl">

            {/* MODAL HEADER */}

            <div className="sticky top-0 z-10 flex items-center justify-between rounded-t-2xl bg-blue-950 px-5 py-4 text-white">

              <div>
                <h2 className="text-lg font-bold">
                  {editingId ? "Edit Hotel" : "Add New Hotel"}
                </h2>

                <p className="text-xs text-blue-100">
                  Enter complete hotel information.
                </p>
              </div>

              <button
                type="button"
                onClick={closeAllModals}
                className="rounded-lg p-2 transition hover:bg-white/10"
              >
                <X size={22} />
              </button>

            </div>

            {/* HOTEL FORM */}

            <form
              onSubmit={handleSubmit}
              className="p-4 md:p-6"
            >

              {/* 1. BASIC INFORMATION */}

              <Section title="1. Basic Information">

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">

                  <TextInput
                    label="Hotel Name *"
                    value={form.name}
                    onChange={(e) =>
                      updateField("name", e.target.value)
                    }
                    required
                  />

                  <SelectInput
                    label="Hotel Class *"
                    value={form.hotelClass}
                    onChange={(e) =>
                      updateField("hotelClass", e.target.value)
                    }
                    options={[
                      "Budget",
                      "Standard",
                      "Deluxe",
                      "Luxury",
                      "Super Luxury",
                    ]}
                  />

                  <TextInput
                    label="Category"
                    value={form.category}
                    onChange={(e) =>
                      updateField("category", e.target.value)
                    }
                  />

                  <SelectInput
                    label="Property Type"
                    value={form.type}
                    onChange={(e) =>
                      updateField("type", e.target.value)
                    }
                    options={[
                      "Hotel",
                      "Resort",
                      "Villa",
                      "Apartment",
                      "Guest House",
                      "Homestay",
                    ]}
                  />

                  <SelectInput
                    label="Stars"
                    value={form.stars}
                    onChange={(e) =>
                      updateField("stars", e.target.value)
                    }
                    options={["1", "2", "3", "4", "5"]}
                  />

                </div>

                <div className="mt-4">

                  <TextArea
                    label="Description *"
                    value={form.description}
                    onChange={(e) =>
                      updateField("description", e.target.value)
                    }
                    rows={4}
                    required
                  />

                </div>

              </Section>

              {/* 2. LOCATION */}

              <Section title="2. Location Details">

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">

                  <TextInput
                    label="Location *"
                    value={form.location}
                    onChange={(e) =>
                      updateField("location", e.target.value)
                    }
                    required
                  />

                  <TextInput
                    label="City *"
                    value={form.city}
                    onChange={(e) =>
                      updateField("city", e.target.value)
                    }
                    required
                  />

                  <TextInput
                    label="State"
                    value={form.state}
                    onChange={(e) =>
                      updateField("state", e.target.value)
                    }
                  />

                  <TextInput
                    label="Country"
                    value={form.country}
                    onChange={(e) =>
                      updateField("country", e.target.value)
                    }
                  />

                  <TextInput
                    label="Pincode"
                    value={form.pincode}
                    onChange={(e) =>
                      updateField("pincode", e.target.value)
                    }
                  />

                  <TextInput
                    label="Latitude"
                    type="number"
                    value={form.latitude}
                    onChange={(e) =>
                      updateField("latitude", e.target.value)
                    }
                  />

                  <TextInput
                    label="Longitude"
                    type="number"
                    value={form.longitude}
                    onChange={(e) =>
                      updateField("longitude", e.target.value)
                    }
                  />

                </div>

                <div className="mt-4">

                  <TextArea
                    label="Full Address"
                    value={form.address}
                    onChange={(e) =>
                      updateField("address", e.target.value)
                    }
                  />

                </div>

              </Section>

              {/* 3. PRICING */}

              <Section title="3. Pricing">

                <div className="grid gap-4 md:grid-cols-2">

                  <TextInput
                    label="Starting Price (₹) *"
                    type="number"
                    min="0"
                    value={form.price}
                    onChange={(e) =>
                      updateField("price", e.target.value)
                    }
                    required
                  />

                  <TextInput
                    label="MRP (₹)"
                    type="number"
                    min="0"
                    value={form.mrp}
                    onChange={(e) =>
                      updateField("mrp", e.target.value)
                    }
                  />

                </div>

              </Section>

              {/* 4. HOTEL IMAGES */}

              <Section title="4. Hotel Images">

                <div className="grid gap-4 md:grid-cols-2">

                  <Field label="Main Hotel Image *">

                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      required={!editingId && !imageFile}
                      className={inputClass}
                      onChange={(e) => {
                        const file = e.target.files?.[0];

                        if (!file) return;

                        if (file.size > 5 * 1024 * 1024) {
                          Swal.fire(
                            "Image too large",
                            "Please select an image smaller than 5 MB.",
                            "warning"
                          );

                          e.target.value = "";
                          return;
                        }

                        setImageFile(file);
                      }}
                    />

                    <p className="mt-1 text-xs text-gray-400">
                      JPG, PNG or WEBP. Maximum size 5 MB.
                    </p>

                  </Field>

                  <ArrayInput
                    label="Gallery Image URLs"
                    value={form.galleryImages}
                    onChange={(value) =>
                      updateField("galleryImages", value)
                    }
                    placeholder="Paste image URLs separated by commas"
                  />

                </div>

                {(imagePreview || editingId) && (

                  <div className="mt-4">

                    <p className={labelClass}>
                      {imageFile
                        ? "New Image Preview"
                        : "Current Hotel Image"}
                    </p>

                    <img
                      src={
                        imagePreview ||
                        getHotelImage({ _id: editingId })
                      }
                      alt="Hotel Preview"
                      className="h-40 w-64 rounded-xl border object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />

                    {editingId && !imageFile && (
                      <p className="mt-1 text-xs text-gray-500">
                        Choose a new file above to replace the existing image.
                      </p>
                    )}

                  </div>

                )}

              </Section>

              {/* 5. AMENITIES */}

              <Section title="5. Facilities & Amenities">

                <div className="grid gap-4 md:grid-cols-2">

                  <ArrayInput
                    label="Hotel Amenities"
                    value={form.amenities}
                    onChange={(value) =>
                      updateField("amenities", value)
                    }
                    placeholder="WiFi, Swimming Pool, Parking, Restaurant"
                  />

                  <ArrayInput
                    label="Facilities"
                    value={form.facilities}
                    onChange={(value) =>
                      updateField("facilities", value)
                    }
                    placeholder="Spa, Gym, Conference Hall, Garden"
                  />

                </div>

              </Section>

              {/* 6. ROOM DETAILS */}

              <Section title="6. Room Details">

                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

                  <p className="text-sm text-gray-500">
                    Add one or more room categories for this hotel.
                  </p>

                  <button
                    type="button"
                    onClick={addRoom}
                    className="flex items-center gap-2 rounded-lg bg-blue-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-900"
                  >
                    <Plus size={16} />
                    Add Room
                  </button>

                </div>

                {form.rooms.length === 0 && (

                  <div className="rounded-lg border border-dashed border-gray-300 p-8 text-center text-sm text-gray-500">
                    No rooms added yet. Click Add Room to add room details.
                  </div>

                )}

                {form.rooms.map((room, index) => (

                  <div
                    key={index}
                    className="mb-4 rounded-xl border border-gray-200 bg-gray-50 p-4"
                  >

                    <div className="mb-4 flex items-center justify-between">

                      <h4 className="flex items-center gap-2 font-semibold text-blue-950">
                        <BedDouble size={18} />
                        Room {index + 1}
                      </h4>

                      <button
                        type="button"
                        onClick={() => removeRoom(index)}
                        className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                        title="Remove this room"
                      >
                        <Trash2 size={17} />
                      </button>

                    </div>

                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">

                      <TextInput
                        label="Room Name *"
                        value={room.roomName}
                        onChange={(e) =>
                          updateRoom(index, "roomName", e.target.value)
                        }
                        required
                      />

                      <TextInput
                        label="Room Type *"
                        value={room.roomType}
                        onChange={(e) =>
                          updateRoom(index, "roomType", e.target.value)
                        }
                        required
                      />

                      <SelectInput
                        label="Room Category"
                        value={room.roomCategory}
                        onChange={(e) =>
                          updateRoom(index, "roomCategory", e.target.value)
                        }
                        options={[
                          "Standard",
                          "Deluxe",
                          "Superior",
                          "Premium",
                          "Executive",
                          "Suite",
                          "Presidential Suite",
                        ]}
                      />

                      <SelectInput
                        label="Bed Type *"
                        value={room.bedType}
                        onChange={(e) =>
                          updateRoom(index, "bedType", e.target.value)
                        }
                        options={[
                          "Single",
                          "Twin",
                          "Double",
                          "Queen",
                          "King",
                          "Twin Sharing",
                        ]}
                      />

                      <TextInput
                        label="Maximum Guests"
                        type="number"
                        min="1"
                        value={room.maxGuests}
                        onChange={(e) =>
                          updateRoom(index, "maxGuests", e.target.value)
                        }
                      />

                      <TextInput
                        label="Total Rooms"
                        type="number"
                        min="1"
                        value={room.totalRooms}
                        onChange={(e) =>
                          updateRoom(index, "totalRooms", e.target.value)
                        }
                      />

                      <TextInput
                        label="Price Per Night (₹) *"
                        type="number"
                        min="0"
                        value={room.pricePerNight}
                        onChange={(e) =>
                          updateRoom(index, "pricePerNight", e.target.value)
                        }
                        required
                      />

                      <TextInput
                        label="Discount Price (₹)"
                        type="number"
                        min="0"
                        value={room.discountPrice}
                        onChange={(e) =>
                          updateRoom(index, "discountPrice", e.target.value)
                        }
                      />

                    </div>

                    <div className="mt-4 grid gap-4 md:grid-cols-2">

                      <TextArea
                        label="Room Description"
                        value={room.roomDescription}
                        onChange={(e) =>
                          updateRoom(index, "roomDescription", e.target.value)
                        }
                      />

                      <ArrayInput
                        label="Room Image URLs"
                        value={room.roomImages}
                        onChange={(value) =>
                          updateRoom(index, "roomImages", value)
                        }
                      />

                      <ArrayInput
                        label="Room Amenities"
                        value={room.amenities}
                        onChange={(value) =>
                          updateRoom(index, "amenities", value)
                        }
                        placeholder="AC, TV, Mini Bar, Balcony"
                      />

                    </div>

                  </div>

                ))}

              </Section>

              {/* 7. HOTEL POLICIES */}

              <Section title="7. Hotel Policies">

                <div className="grid gap-4 md:grid-cols-2">

                  <TextInput
                    label="Check-in Time"
                    value={form.checkInTime}
                    onChange={(e) =>
                      updateField("checkInTime", e.target.value)
                    }
                  />

                  <TextInput
                    label="Check-out Time"
                    value={form.checkOutTime}
                    onChange={(e) =>
                      updateField("checkOutTime", e.target.value)
                    }
                  />

                </div>

                <div className="mt-4">

                  <TextArea
                    label="Cancellation Policy"
                    value={form.cancellationPolicy}
                    onChange={(e) =>
                      updateField("cancellationPolicy", e.target.value)
                    }
                  />

                </div>

              </Section>

              {/* 8. CONTACT DETAILS */}

              <Section title="8. Contact Details">

                <div className="grid gap-4 md:grid-cols-2">

                  <TextInput
                    label="Contact Number"
                    value={form.contactNumber}
                    onChange={(e) =>
                      updateField("contactNumber", e.target.value)
                    }
                  />

                  <TextInput
                    label="Email"
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      updateField("email", e.target.value)
                    }
                  />

                </div>

              </Section>

              {/* 9. WEBSITE SETTINGS */}

              <Section title="9. Website Display Settings">

                <div className="grid gap-4 md:grid-cols-3">

                  <SelectInput
                    label="Featured Hotel"
                    value={String(form.isFeatured)}
                    onChange={(e) =>
                      updateField(
                        "isFeatured",
                        e.target.value === "true"
                      )
                    }
                    options={["false", "true"]}
                  />

                  <SelectInput
                    label="Popular Hotel"
                    value={String(form.isPopular)}
                    onChange={(e) =>
                      updateField(
                        "isPopular",
                        e.target.value === "true"
                      )
                    }
                    options={["false", "true"]}
                  />

                  <SelectInput
                    label="Status"
                    value={form.status}
                    onChange={(e) =>
                      updateField("status", e.target.value)
                    }
                    options={["Active", "Inactive"]}
                  />

                </div>

              </Section>

              {/* FORM BUTTONS */}

              <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">

                <button
                  type="button"
                  onClick={closeAllModals}
                  className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-orange-500 px-7 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Hotel"
                    : "Save Hotel"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* ================================== */}
      {/* VIEW HOTEL MODAL */}
      {/* ================================== */}

      {viewOpen && selectedHotel && (

        <div className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-black/70 p-3 md:p-6">

          <div className="my-auto w-full max-w-5xl rounded-2xl bg-white shadow-2xl">

            {/* VIEW HEADER */}

            <div className="sticky top-0 z-10 flex items-center justify-between rounded-t-2xl bg-blue-950 px-5 py-4 text-white">

              <div>
                <h2 className="text-lg font-bold">
                  Hotel Details
                </h2>

                <p className="text-xs text-blue-100">
                  {selectedHotel.hotelID}
                </p>
              </div>

              <button
                onClick={closeAllModals}
                className="rounded-lg p-2 transition hover:bg-white/10"
              >
                <X size={22} />
              </button>

            </div>

            <div className="space-y-6 p-5 md:p-7">

              {/* HOTEL MAIN INFORMATION */}

              <div className="grid gap-5 md:grid-cols-[240px_1fr]">

                <img
                  src={getHotelImage(selectedHotel)}
                  alt={selectedHotel.name}
                  className="h-48 w-full rounded-xl bg-gray-100 object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <div>

                  <h3 className="text-2xl font-bold text-blue-950">
                    {selectedHotel.name}
                  </h3>

                  <p className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                    <MapPin size={16} />
                    {selectedHotel.location}, {selectedHotel.city}
                  </p>

                  <p className="mt-3 text-lg font-bold text-orange-600">
                    ₹{Number(selectedHotel.price || 0).toLocaleString("en-IN")}
                  </p>

                  <span
                    className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                      selectedHotel.status === "Active"
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-600"
                    }`}
                  >
                    {selectedHotel.status}
                  </span>

                </div>

              </div>

              {/* BASIC INFORMATION */}

              <DetailSection
                title="Basic Information"
                data={[
                  ["Hotel ID", selectedHotel.hotelID],
                  ["Name", selectedHotel.name],
                  ["Slug", selectedHotel.slug],
                  ["Hotel Class", selectedHotel.hotelClass],
                  ["Category", selectedHotel.category],
                  ["Type", selectedHotel.type],
                  ["Stars", selectedHotel.stars],
                  ["Rating", selectedHotel.rating],
                  ["Reviews", selectedHotel.reviews],
                  ["Rating Text", selectedHotel.ratingText],
                  ["Description", selectedHotel.description],
                ]}
              />

              {/* LOCATION */}

              <DetailSection
                title="Location Details"
                data={[
                  ["Location", selectedHotel.location],
                  ["Address", selectedHotel.address],
                  ["City", selectedHotel.city],
                  ["State", selectedHotel.state],
                  ["Country", selectedHotel.country],
                  ["Pincode", selectedHotel.pincode],
                  ["Latitude", selectedHotel.latitude],
                  ["Longitude", selectedHotel.longitude],
                ]}
              />

              {/* PRICING */}

              <DetailSection
                title="Pricing"
                data={[
                  ["Price", selectedHotel.price],
                  ["MRP", selectedHotel.mrp],
                ]}
              />

              {/* IMAGES */}

              <DetailSection
                title="Images"
                data={[
                  ["Main Image", "Stored in MongoDB"],
                  ["Gallery Images", selectedHotel.galleryImages],
                ]}
              />

              {/* AMENITIES */}

              <DetailSection
                title="Facilities & Amenities"
                data={[
                  ["Amenities", selectedHotel.amenities],
                  ["Facilities", selectedHotel.facilities],
                ]}
              />

              {/* ROOM DETAILS */}

              <div>

                <h3 className="mb-3 font-semibold text-blue-950">
                  Room Details
                </h3>

                {!selectedHotel.rooms?.length ? (

                  <p className="text-sm text-gray-500">
                    No rooms added.
                  </p>

                ) : (

                  selectedHotel.rooms.map((room, index) => (

                    <div
                      key={room._id || index}
                      className="mb-3 rounded-xl border border-gray-200 p-4"
                    >

                      <h4 className="mb-3 font-semibold text-orange-600">
                        Room {index + 1}: {room.roomName}
                      </h4>

                      <DetailSection
                        title="Room Information"
                        data={[
                          ["Room Name", room.roomName],
                          ["Room Type", room.roomType],
                          ["Room Category", room.roomCategory],
                          ["Bed Type", room.bedType],
                          ["Maximum Guests", room.maxGuests],
                          ["Total Rooms", room.totalRooms],
                          ["Price Per Night", room.pricePerNight],
                          ["Discount Price", room.discountPrice],
                          ["Description", room.roomDescription],
                          ["Room Images", room.roomImages],
                          ["Room Amenities", room.amenities],
                        ]}
                      />

                    </div>

                  ))

                )}

              </div>

              {/* POLICIES */}

              <DetailSection
                title="Hotel Policies"
                data={[
                  ["Check-in Time", selectedHotel.checkInTime],
                  ["Check-out Time", selectedHotel.checkOutTime],
                  ["Cancellation Policy", selectedHotel.cancellationPolicy],
                ]}
              />

              {/* CONTACT */}

              <DetailSection
                title="Contact Details"
                data={[
                  ["Contact Number", selectedHotel.contactNumber],
                  ["Email", selectedHotel.email],
                ]}
              />

              {/* WEBSITE SETTINGS */}

              <DetailSection
                title="Website Settings & Dates"
                data={[
                  ["Featured", selectedHotel.isFeatured ? "Yes" : "No"],
                  ["Popular", selectedHotel.isPopular ? "Yes" : "No"],
                  ["Status", selectedHotel.status],
                  [
                    "Posted on",
                    selectedHotel.createdAt
                      ? new Date(selectedHotel.createdAt).toLocaleString("en-IN")
                      : "N/A",
                  ],
                  [
                    "Updated At",
                    selectedHotel.updatedAt
                      ? new Date(selectedHotel.updatedAt).toLocaleString("en-IN")
                      : "N/A",
                  ],
                ]}
              />

              {/* EDIT BUTTON */}

              <div className="flex justify-end">

                <button
                  onClick={() => {
                    setViewOpen(false);
                    openEditModal(selectedHotel);
                  }}
                  className="flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                >
                  <Pencil size={16} />
                  Edit Hotel
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

// ==========================================
// REUSABLE DETAIL SECTION
// ==========================================

function DetailSection({ title, data }) {
  return (
    <section className="rounded-xl border border-gray-200 p-4">

      <h3 className="mb-3 font-semibold text-blue-950">
        {title}
      </h3>

      <div className="grid gap-3 sm:grid-cols-2">

        {data.map(([label, value]) => (

          <div key={label} className="min-w-0">

            <p className="text-xs font-medium text-gray-400">
              {label}
            </p>

            <p className="mt-1 break-words text-sm text-gray-800">

              {Array.isArray(value)
                ? value.join(", ") || "—"
                : value === null ||
                  value === undefined ||
                  value === ""
                ? "—"
                : String(value)}

            </p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default HotelManagement;

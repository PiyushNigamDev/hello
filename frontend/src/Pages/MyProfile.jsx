
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

import {
  LayoutDashboard,
  UserRound,
  CalendarCheck,
  Users,
  MapPin,
  CreditCard,
  Heart,
  Bell,
  Lock,
  Headset,
  LogOut,
  Menu,
  X,
  Plane,
  Hotel,
  House,
  TrainFront,
  Compass,
  ChevronRight,
  Pencil,
  CalendarDays,
  ShieldCheck,
  Trash2,
} from "lucide-react";

const MyProfile = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  // PROFILE
  const [isEditing, setIsEditing] = useState(false);

  const [profileData, setProfileData] = useState({
    fullName: user?.fullName || "",
    email: user?.email || "",
    contact: user?.contact || "",
    dateOfBirth: user?.dateOfBirth || "",
  });

  const handleProfileChange = (e) => {
    const { name, value } = e.target;

    setProfileData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ADDRESS MANAGEMENT
  const API_URL = "http://localhost:5000/api/users/addresses";

  const [addresses, setAddresses] = useState([]);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null);
  const [viewingAddress, setViewingAddress] = useState(null);

  const [addressData, setAddressData] = useState({
    fullName: "",
    contact: "",
    address: "",
    landmark: "",
    city: "",
    state: "",
    pincode: "",
    addressType: "Home",
  });

  // FETCH ADDRESSES
 
 // FETCH SAVED ADDRESSES FROM DATABASE
const fetchAddresses = async () => {
  try {
    const token = localStorage.getItem("token");

    console.log("Token:", token);

    if (!token) {
      console.log("Token not found");
      return;
    }

    const response = await axios.get(API_URL, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log("GET API RESPONSE:", response.data);
    console.log("ADDRESS DATA:", response.data.data);

    if (response.data.status === true) {
      setAddresses(response.data.data || []);
    } else {
      setAddresses([]);
    }

  } catch (error) {
    console.log("API ERROR:", error.response?.status);
    console.log("ERROR DETAILS:", error.response?.data || error.message);
  }
};
  const [activeTab, setActiveTab] = useState("Dashboard");

  useEffect(() => {
    fetchAddresses();
  }, []);
useEffect(() => {
  if (activeTab === "Saved Addresses") {
    fetchAddresses();
  }
}, [activeTab]);

  // ADDRESS INPUT CHANGE
  const handleAddressChange = (e) => {
    const { name, value } = e.target;

    setAddressData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // RESET ADDRESS FORM
  const resetAddressForm = () => {
    setAddressData({
  fullName: user?.fullName || "",
  contact: user?.contact || "",
  address: "",
  landmark: "",
  city: "",
  state: "",
  pincode: "",
  addressType: "Home",
});

    setEditingAddressId(null);
    setShowAddressForm(false);
  };

  // SAVE / UPDATE ADDRESS
  const handleSaveAddress = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        Swal.fire("Login Required", "Please login first.", "warning");
        return;
      }

      if (!/^[0-9]{10}$/.test(addressData.contact)) {
        Swal.fire("Invalid Mobile", "Enter a valid 10-digit mobile number.", "warning");
        return;
      }

      if (!/^[0-9]{6}$/.test(addressData.pincode)) {
        Swal.fire("Invalid PIN Code", "Enter a valid 6-digit PIN code.", "warning");
        return;
      }

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      let response;

      if (editingAddressId) {
        response = await axios.put(
          `${API_URL}/${editingAddressId}`,
          addressData,
          config
        );
      } else {
        response = await axios.post(API_URL, addressData, config);
      }

      if (response.data.status) {
        await fetchAddresses();

        resetAddressForm();

        Swal.fire({
          icon: "success",
          title: "Success!",
          text: response.data.message,
          confirmButtonColor: "#102D52",
        });
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text:
          error.response?.data?.message || "Unable to save address",
        confirmButtonColor: "#102D52",
      });
    }
  };

  // EDIT ADDRESS
  const handleEditAddress = async (addressId) => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(`${API_URL}/${addressId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.status) {
        const item = response.data.data;

        setAddressData({
          fullName: item.fullName || "",
          contact: item.contact || "",
          address: item.address || "",
          landmark: item.landmark || "",
          city: item.city || "",
          state: item.state || "",
          pincode: item.pincode || "",
          addressType: item.addressType || "Home",
        });

        setEditingAddressId(addressId);
        setShowAddressForm(true);
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text:
          error.response?.data?.message || "Unable to fetch address",
        confirmButtonColor: "#102D52",
      });
    }
  };

  // DELETE ADDRESS
  const handleDeleteAddress = async (addressId) => {
    const result = await Swal.fire({
      title: "Delete Address?",
      text: "Are you sure you want to delete this address?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#102D52",
      confirmButtonText: "Yes, Delete",
    });

    if (!result.isConfirmed) return;

    try {
      const token = localStorage.getItem("token");

      const response = await axios.delete(`${API_URL}/${addressId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.status) {
        setAddresses((prev) =>
          prev.filter((item) => item._id !== addressId)
        );

        Swal.fire({
          icon: "success",
          title: "Deleted!",
          text: response.data.message,
          confirmButtonColor: "#102D52",
        });
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text:
          error.response?.data?.message || "Unable to delete address",
        confirmButtonColor: "#102D52",
      });
    }
  };









// My Traveller


// TRAVELLER MANAGEMENT
const TRAVELLER_API_URL = "http://localhost:5000/api/users/travellers";

const [travellers, setTravellers] = useState([]);
const [showTravellerForm, setShowTravellerForm] = useState(false);
const [editingTravellerId, setEditingTravellerId] = useState(null);
const [viewingTraveller, setViewingTraveller] = useState(null);

const initialTravellerData = {
  fullName: "",
  gender: "Male",
  dateOfBirth: "",
  travellerType: "Adult",
  nationality: "Indian",
  passportNumber: "",
  passportExpiryDate: "",
};

const [travellerData, setTravellerData] = useState(initialTravellerData);



// FETCH TRAVELLERS
const fetchTravellers = async () => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      setTravellers([]);
      return;
    }

    const response = await axios.get(TRAVELLER_API_URL, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.data.status) {
      setTravellers(response.data.data || []);
    }
  } catch (error) {
    console.error(
      "Fetch traveller error:",
      error.response?.data || error.message
    );
  }
};

// TRAVELLER INPUT CHANGE
const handleTravellerChange = (e) => {
  const { name, value } = e.target;

  setTravellerData((prev) => ({
    ...prev,
    [name]: value,
  }));
};

// RESET TRAVELLER FORM
const resetTravellerForm = () => {
  setTravellerData(initialTravellerData);
  setEditingTravellerId(null);
  setShowTravellerForm(false);
};

// ADD / UPDATE TRAVELLER
const handleSaveTraveller = async (e) => {
  e.preventDefault();

  try {
    const token = localStorage.getItem("token");

    if (!token) {
      Swal.fire("Login Required", "Please login first.", "warning");
      return;
    }

    if (
      travellerData.passportNumber.trim() &&
      !travellerData.passportExpiryDate
    ) {
      Swal.fire(
        "Passport Expiry Required",
        "Please enter passport expiry date.",
        "warning"
      );
      return;
    }

    const payload = {
      ...travellerData,
      passportNumber: travellerData.passportNumber.trim(),
      passportExpiryDate: travellerData.passportExpiryDate || null,
    };

    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    let response;

    if (editingTravellerId) {
      response = await axios.put(
        `${TRAVELLER_API_URL}/${editingTravellerId}`,
        payload,
        config
      );
    } else {
      response = await axios.post(
        TRAVELLER_API_URL,
        payload,
        config
      );
    }

    if (response.data.status) {
      await fetchTravellers();
      resetTravellerForm();

      Swal.fire({
        icon: "success",
        title: "Success!",
        text: response.data.message,
        confirmButtonColor: "#102D52",
      });
    }
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Error",
      text:
        error.response?.data?.message || "Unable to save traveller.",
      confirmButtonColor: "#102D52",
    });
  }
};

// EDIT TRAVELLER
const handleEditTraveller = async (travellerId) => {
  try {
    const token = localStorage.getItem("token");

    const response = await axios.get(
      `${TRAVELLER_API_URL}/${travellerId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.data.status) {
      const item = response.data.data;

      setTravellerData({
        fullName: item.fullName || "",
        gender: item.gender || "Male",
        dateOfBirth: item.dateOfBirth
          ? new Date(item.dateOfBirth).toISOString().slice(0, 10)
          : "",
        travellerType: item.travellerType || "Adult",
        nationality: item.nationality || "Indian",
        passportNumber: item.passportNumber || "",
        passportExpiryDate: item.passportExpiryDate
          ? new Date(item.passportExpiryDate).toISOString().slice(0, 10)
          : "",
      });

      setEditingTravellerId(travellerId);
      setShowTravellerForm(true);
    }
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Error",
      text:
        error.response?.data?.message || "Unable to fetch traveller.",
      confirmButtonColor: "#102D52",
    });
  }
};

// DELETE TRAVELLER
const handleDeleteTraveller = async (travellerId) => {
  const result = await Swal.fire({
    title: "Delete Traveller?",
    text: "Are you sure you want to delete this traveller?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#102D52",
    confirmButtonText: "Yes, Delete",
  });

  if (!result.isConfirmed) return;

  try {
    const token = localStorage.getItem("token");

    const response = await axios.delete(
      `${TRAVELLER_API_URL}/${travellerId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.data.status) {
      setTravellers((prev) =>
        prev.filter((item) => item._id !== travellerId)
      );

      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: response.data.message,
        confirmButtonColor: "#102D52",
      });
    }
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Error",
      text:
        error.response?.data?.message || "Unable to delete traveller.",
      confirmButtonColor: "#102D52",
    });
  }
};


useEffect(() => {
  if (activeTab === "Saved Addresses") {
    fetchAddresses();
  }

  if (activeTab === "My Travellers") {
    fetchTravellers();
  }
}, [activeTab]);





  // SIDEBAR

  // Reload the signed-in user's database addresses whenever this section opens.
  useEffect(() => {
    if (activeTab === "Saved Addresses") fetchAddresses();
  }, [activeTab]);

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "My Profile", icon: UserRound },
    { name: "My Bookings", icon: CalendarCheck },
    { name: "My Travellers", icon: Users },
    { name: "Saved Addresses", icon: MapPin },
    { name: "Payments & Refunds", icon: CreditCard },
    { name: "My Wishlist", icon: Heart },
    { name: "Notifications", icon: Bell },
    { name: "Change Password", icon: Lock },
    { name: "Help & Support", icon: Headset },
  ];

  const bookingCategories = [
    { name: "Hotels", icon: Hotel },
    { name: "Flights", icon: Plane },
    { name: "Holiday Packages", icon: CalendarDays },
    { name: "Villas", icon: House },
    { name: "Trains", icon: TrainFront },
    { name: "Activities", icon: Compass },
  ];

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.dispatchEvent(new Event("authChange"));

    navigate("/login");
  };

  // DASHBOARD
  const renderDashboard = () => (
    <div className="space-y-6">

      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#102D52] via-[#244F78] to-[#102D52] p-6 sm:p-8 text-white">

        <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />

        <div className="relative z-10">
          <p className="text-sm text-blue-100">
            Welcome to VNEX Holidays
          </p>

          <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
            Hello, {user?.fullName || "Traveller"}!
          </h1>

          <p className="mt-3 max-w-lg text-sm leading-6 text-blue-100">
            Manage your profile, explore your bookings and get ready
            for your next unforgettable journey.
          </p>

          <button
            onClick={() => setActiveTab("My Profile")}
            className="mt-5 rounded-lg bg-[#F28A32] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            View My Profile
          </button>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {[
          {
            title: "Total Bookings",
            value: 0,
            icon: CalendarCheck,
            color: "bg-blue-50 text-blue-600",
          },
          {
            title: "Confirmed",
            value: 0,
            icon: ShieldCheck,
            color: "bg-green-50 text-green-600",
          },
          {
            title: "Pending",
            value: 0,
            icon: Bell,
            color: "bg-orange-50 text-orange-600",
          },
          {
            title: "Cancelled",
            value: 0,
            icon: X,
            color: "bg-red-50 text-red-600",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{item.title}</p>
                  <h2 className="mt-2 text-2xl font-bold text-[#102D52]">
                    {item.value}
                  </h2>
                </div>

                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}>
                  <Icon size={23} />
                </div>
              </div>
            </div>
          );
        })}

      </div>

      {/* BOOKING CATEGORIES */}
      <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">

        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#102D52]">
              My Bookings
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Manage all your travel bookings.
            </p>
          </div>

          <button
            onClick={() => setActiveTab("My Bookings")}
            className="flex items-center gap-1 text-sm font-semibold text-[#F28A32]"
          >
            View All <ChevronRight size={17} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {bookingCategories.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                onClick={() => setActiveTab("My Bookings")}
                className="flex flex-col items-center gap-3 rounded-xl border border-gray-100 p-4 text-center transition hover:border-orange-300 hover:bg-orange-50"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#102D52]">
                  <Icon size={23} />
                </div>

                <span className="text-xs font-semibold text-gray-700">
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* RECENT BOOKINGS */}
      <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">

        <div className="mb-5">
          <h2 className="text-lg font-bold text-[#102D52]">
            Recent Bookings
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Your latest travel booking activities.
          </p>
        </div>

        <div className="flex flex-col items-center justify-center py-10 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-50 text-[#F28A32]">
            <CalendarCheck size={30} />
          </div>

          <h3 className="mt-4 font-bold text-[#102D52]">
            No Bookings Yet
          </h3>

          <p className="mt-2 max-w-sm text-sm text-gray-500">
            You haven't made any bookings yet. Start exploring
            destinations and plan your next trip with us.
          </p>

          <button
            onClick={() => navigate("/")}
            className="mt-5 rounded-lg bg-[#F28A32] px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
          >
            Explore Destinations
          </button>
        </div>
      </div>

    </div>
  );

  // MY PROFILE
  const renderProfile = () => (
    <div className="space-y-6">

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">

        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-[#102D52]">
              Personal Information
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Manage your personal details
            </p>
          </div>

          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="bg-[#102D52] text-white px-5 py-2 rounded-lg hover:bg-[#244F78]"
            >
              Edit Profile
            </button>
          )}
        </div>

        {/* VNEX ID - READ ONLY */}
        <div className="mb-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
          <p className="text-sm text-gray-500">VNEX Holidays ID</p>
          <p className="font-bold text-[#102D52]">
            {user?.userID || "Not Available"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {[
            { label: "Full Name", name: "fullName", type: "text" },
            { label: "Email Address", name: "email", type: "email" },
            { label: "Mobile Number", name: "contact", type: "tel" },
            { label: "Date of Birth", name: "dateOfBirth", type: "date" },
          ].map((field) => (
            <div key={field.name}>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                {field.label}
              </label>

              {isEditing ? (
                <input
                  type={field.type}
                  name={field.name}
                  value={profileData[field.name]}
                  onChange={handleProfileChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-200 focus:border-[#102D52]"
                />
              ) : (
                <div className="bg-gray-50 rounded-lg px-4 py-3 text-gray-700">
                  {profileData[field.name] || "Not Provided"}
                </div>
              )}
            </div>
          ))}

        </div>

        {isEditing && (
          <div className="flex justify-end gap-3 mt-6">

            <button
              onClick={() => {
                setProfileData({
                  fullName: user?.fullName || "",
                  email: user?.email || "",
                  contact: user?.contact || "",
                  dateOfBirth: user?.dateOfBirth || "",
                });
                setIsEditing(false);
              }}
              className="px-5 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              onClick={() => {
                // Profile update API can be connected here.
                setIsEditing(false);
              }}
              className="px-5 py-2 rounded-lg bg-[#F28A32] text-white hover:bg-orange-600"
            >
              Save Changes
            </button>

          </div>
        )}

      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-[#102D52]">Saved Addresses</h2>
            <p className="mt-1 text-sm text-gray-500">Your saved delivery and contact addresses.</p>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab("Saved Addresses")}
            className="rounded-lg bg-[#102D52] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#244F78]"
          >
            Manage Addresses
          </button>
        </div>

        {addresses.length ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {addresses.map((item) => (
              <div key={item._id} className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#102D52]">{item.addressType || "Address"}</span>
                  <button type="button" onClick={() => { setActiveTab("Saved Addresses"); setViewingAddress(item); }} className="text-sm font-semibold text-[#F28A32] hover:underline">View</button>
                </div>
                <p className="font-semibold text-gray-800">{item.fullName}</p>
                <p className="mt-1 text-sm text-gray-600">{item.contact}</p>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {item.address}{item.landmark ? `, ${item.landmark}` : ""}<br />
                  {item.city}, {item.state} - {item.pincode}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-dashed border-gray-300 py-8 text-center text-sm text-gray-500">
            No saved addresses yet. Add one from Manage Addresses.
          </p>
        )}
      </div>
    </div>
  );

  // SAVED ADDRESSES
 
const renderSavedAddresses = () => (
  <div className="space-y-6">

    {/* HEADER */}
    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
      <div>
        <h2 className="text-xl font-bold text-[#102D52]">
          Saved Addresses
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Manage your saved home and office addresses.
        </p>
      </div>

      <button
        type="button"
        onClick={() => {
          if (showAddressForm) {
            resetAddressForm();
          } else {
            setAddressData({
              fullName: user?.fullName || "",
              contact: user?.contact || "",
              address: "",
              landmark: "",
              city: "",
              state: "",
              pincode: "",
              addressType: "Home",
            });

            setEditingAddressId(null);
            setShowAddressForm(true);
          }
        }}
        className="bg-[#102D52] text-white px-5 py-2.5 rounded-lg hover:bg-[#244F78] transition"
      >
        {showAddressForm ? "Close Form" : "+ Add New Address"}
      </button>
    </div>

    {/* SAVED ADDRESS LIST - JUST BELOW BUTTON */}
    {addresses.length > 0 ? (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {addresses.map((item) => (
          <div
            key={item._id}
            className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition"
          >
            <div className="flex justify-between items-center mb-4">
              <span className="bg-blue-50 text-[#102D52] px-3 py-1 rounded-full text-sm font-semibold">
                {item.addressType}
              </span>

              {item.isDefault && (
                <span className="text-green-600 text-xs font-semibold">
                  Default Address
                </span>
              )}
            </div>

            <h3 className="font-bold text-gray-800">
              {item.fullName}
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              {item.contact}
            </p>

            <p className="text-sm text-gray-600 mt-3 leading-6">
              {item.address}
              {item.landmark && `, ${item.landmark}`}
              <br />
              {item.city}, {item.state} - {item.pincode}
            </p>

            <div className="flex justify-end gap-4 mt-5 pt-4 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setViewingAddress(item)}
                className="text-[#102D52] text-sm font-medium hover:text-blue-700"
              >
                View
              </button>
             <button
  type="button"
  onClick={() => handleEditAddress(item._id)}
  className="flex items-center gap-1 text-[#102D52] text-sm font-medium hover:text-blue-700"
>
  <Pencil size={15} />
  Edit
</button>

              <button
                type="button"
                onClick={() => handleDeleteAddress(item._id)}
                className="flex items-center gap-1 text-red-500 text-sm font-medium hover:text-red-700"
              >
                <Trash2 size={15} />
                Delete
              </button>
            </div>
          </div>
        ))}

      </div>
    ) : (
      !showAddressForm && (
        <div className="bg-white border border-dashed border-gray-300 rounded-2xl py-10 text-center">
          <MapPin size={40} className="mx-auto text-gray-300 mb-3" />

          <h3 className="font-semibold text-gray-700">
            No Saved Addresses
          </h3>

          <p className="text-sm text-gray-500 mt-1">
            Add your first address to get started.
          </p>
        </div>
      )
    )}

    {/* ADDRESS FORM - BELOW SAVED ADDRESSES */}
   {showAddressForm && (
  <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">

    <form
      onSubmit={handleSaveAddress}
      className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
    >

      {/* MODAL HEADER */}
      <div className="flex justify-between items-center px-6 py-5 border-b border-gray-100 sticky top-0 bg-white z-10">

        <h3 className="text-lg font-bold text-[#102D52]">
          {editingAddressId ? "Edit Address" : "Add New Address"}
        </h3>

        <button
          type="button"
          onClick={resetAddressForm}
          className="text-gray-400 hover:text-red-500 text-2xl leading-none"
        >
          &times;
        </button>

      </div>

      {/* MODAL BODY */}
      <div className="p-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {[
            { label: "Full Name", name: "fullName" },
            { label: "Mobile Number", name: "contact", maxLength: 10 },
            { label: "Address", name: "address" },
            { label: "Landmark", name: "landmark" },
            { label: "City", name: "city" },
            { label: "State", name: "state" },
            { label: "PIN Code", name: "pincode", maxLength: 6 },
          ].map((field) => (
            <div key={field.name}>

              <label className="block text-sm font-medium text-gray-600 mb-2">
                {field.label}
              </label>

              <input
                type="text"
                name={field.name}
                value={addressData[field.name]}
                onChange={handleAddressChange}
                placeholder={`Enter ${field.label}`}
                maxLength={field.maxLength}
                required={field.name !== "landmark"}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#102D52] focus:ring-2 focus:ring-blue-100"
              />

            </div>
          ))}

          {/* ADDRESS TYPE */}
          <div>

            <label className="block text-sm font-medium text-gray-600 mb-2">
              Address Type
            </label>

            <select
              name="addressType"
              value={addressData.addressType}
              onChange={handleAddressChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#102D52]"
            >
              <option value="Home">Home</option>
              <option value="Office">Office</option>
              <option value="Other">Other</option>
            </select>

          </div>

        </div>

      </div>

      {/* MODAL FOOTER */}
      <div className="flex justify-end gap-3 px-6 py-5 border-t border-gray-100 bg-gray-50 rounded-b-2xl">

        <button
          type="button"
          onClick={resetAddressForm}
          className="px-5 py-2.5 border border-gray-300 rounded-lg text-gray-600 hover:bg-white transition"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="px-6 py-2.5 bg-[#F28A32] text-white rounded-lg hover:bg-orange-600 transition font-medium"
        >
          {editingAddressId ? "Update Address" : "Save Address"}
        </button>

      </div>

    </form>

  </div>
)}
    {viewingAddress && (
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
        onClick={() => setViewingAddress(null)}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="saved-address-title"
          className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="mb-5 flex items-center justify-between">
            <h3 id="saved-address-title" className="text-lg font-bold text-[#102D52]">
              {viewingAddress.addressType} Address
            </h3>
            <button type="button" onClick={() => setViewingAddress(null)} aria-label="Close address details" className="rounded-lg p-2 text-gray-500 hover:bg-gray-100">
              <X size={18} />
            </button>
          </div>
          <div className="space-y-3 text-sm text-gray-700">
            <p><span className="font-semibold">Name:</span> {viewingAddress.fullName}</p>
            <p><span className="font-semibold">Mobile:</span> {viewingAddress.contact}</p>
            <p><span className="font-semibold">Address:</span> {viewingAddress.address}</p>
            {viewingAddress.landmark && <p><span className="font-semibold">Landmark:</span> {viewingAddress.landmark}</p>}
            <p><span className="font-semibold">City:</span> {viewingAddress.city}</p>
            <p><span className="font-semibold">State:</span> {viewingAddress.state}</p>
            <p><span className="font-semibold">PIN Code:</span> {viewingAddress.pincode}</p>
          </div>
        </div>
      </div>
    )}

  </div>
);
















// my traveller section



 
// ADD THIS FUNCTION HERE
// MY TRAVELLERS SECTION
const renderTravellers = () => {
  const adults = travellers.filter(
    (item) => item.travellerType === "Adult"
  ).length;

  const children = travellers.filter(
    (item) =>
      item.travellerType === "Child" ||
      item.travellerType === "Infant"
  ).length;

  const formatDate = (date) => {
    if (!date) return "Not provided";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#102D52]">
            My Travellers
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Manage the details of people travelling with you.
          </p>
        </div>

        <button
          onClick={() => {
            resetTravellerForm();
            setShowTravellerForm(true);
          }}
          className="bg-[#102D52] hover:bg-[#244F78] text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition"
        >
          + Add New Traveller
        </button>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        <div className="bg-white border rounded-xl p-5 shadow-sm">
          <p className="text-gray-500 text-sm">Total Travellers</p>
          <h3 className="text-3xl font-bold text-[#102D52] mt-2">
            {travellers.length}
          </h3>
        </div>

        <div className="bg-white border rounded-xl p-5 shadow-sm">
          <p className="text-gray-500 text-sm">Adults</p>
          <h3 className="text-3xl font-bold text-blue-600 mt-2">
            {adults}
          </h3>
        </div>

        <div className="bg-white border rounded-xl p-5 shadow-sm">
          <p className="text-gray-500 text-sm">Children / Infants</p>
          <h3 className="text-3xl font-bold text-orange-500 mt-2">
            {children}
          </h3>
        </div>

      </div>

      {/* TRAVELLER LIST */}
      <div className="bg-white border rounded-xl shadow-sm overflow-hidden">

        <div className="p-5 border-b">
          <h3 className="font-bold text-lg text-[#102D52]">
            Saved Travellers
          </h3>
        </div>

        {travellers.length === 0 ? (

          <div className="text-center py-14 px-4">
            <Users size={45} className="mx-auto text-gray-300 mb-3" />

            <h3 className="text-lg font-semibold text-gray-700">
              No Travellers Added
            </h3>

            <p className="text-gray-500 text-sm mt-1">
              Add your family members or friends to manage their travel details.
            </p>

            <button
              onClick={() => setShowTravellerForm(true)}
              className="mt-5 bg-[#102D52] text-white px-5 py-2 rounded-lg text-sm"
            >
              Add Your First Traveller
            </button>
          </div>

        ) : (

          <div className="divide-y">

            {travellers.map((traveller) => (

              <div
                key={traveller._id}
                className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-gray-50 transition"
              >

                {/* TRAVELLER INFORMATION */}
                <div className="flex items-center gap-4">

                  <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-[#102D52]">
                    <Users size={22} />
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-800">
                      {traveller.fullName}
                    </h4>

                    <div className="flex flex-wrap gap-2 mt-1">

                      <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">
                        {traveller.travellerType}
                      </span>

                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {traveller.gender}
                      </span>

                    </div>

                    <p className="text-xs text-gray-500 mt-2">
                      DOB: {formatDate(traveller.dateOfBirth)}
                    </p>
                  </div>

                </div>

                {/* PASSPORT STATUS */}
                <div>
                  <p className="text-xs text-gray-400">
                    Passport Details
                  </p>

                  <p className={`text-sm font-medium mt-1 ${
                    traveller.passportNumber
                      ? "text-green-600"
                      : "text-gray-500"
                  }`}>
                    {traveller.passportNumber
                      ? "Passport Added"
                      : "Not Added"}
                  </p>
                </div>

                {/* ACTION BUTTONS */}
                <div className="flex items-center gap-2">

                  <button
                    onClick={() => setViewingTraveller(traveller)}
                    className="px-3 py-2 text-sm border border-blue-200 text-blue-700 rounded-lg hover:bg-blue-50"
                  >
                    View
                  </button>

                  <button
                    onClick={() => handleEditTraveller(traveller._id)}
                    className="px-3 py-2 text-sm border border-orange-200 text-orange-600 rounded-lg hover:bg-orange-50"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDeleteTraveller(traveller._id)}
                    className="px-3 py-2 text-sm border border-red-200 text-red-600 rounded-lg hover:bg-red-50"
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

      {/* ADD / EDIT TRAVELLER MODAL */}
      {showTravellerForm && (

        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto">

            <div className="flex items-center justify-between p-5 border-b">

              <div>
                <h3 className="text-xl font-bold text-[#102D52]">
                  {editingTravellerId
                    ? "Edit Traveller"
                    : "Add New Traveller"}
                </h3>

                <p className="text-gray-500 text-xs mt-1">
                  Enter traveller information below.
                </p>
              </div>

              <button
                onClick={resetTravellerForm}
                className="text-gray-500 hover:text-red-500"
              >
                <X size={22} />
              </button>

            </div>

            <form
              onSubmit={handleSaveTraveller}
              className="p-5 space-y-5"
            >

              {/* PERSONAL DETAILS */}
              <div>
                <h4 className="font-semibold text-[#102D52] mb-3">
                  Personal Information
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name *
                    </label>

                    <input
                      type="text"
                      name="fullName"
                      value={travellerData.fullName}
                      onChange={handleTravellerChange}
                      placeholder="Enter full name"
                      required
                      className="w-full border rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-100 focus:border-[#102D52]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Gender *
                    </label>

                    <select
                      name="gender"
                      value={travellerData.gender}
                      onChange={handleTravellerChange}
                      required
                      className="w-full border rounded-lg px-4 py-2.5 outline-none focus:border-[#102D52]"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Date of Birth *
                    </label>

                    <input
                      type="date"
                      name="dateOfBirth"
                      value={travellerData.dateOfBirth}
                      onChange={handleTravellerChange}
                      max={new Date().toISOString().split("T")[0]}
                      required
                      className="w-full border rounded-lg px-4 py-2.5 outline-none focus:border-[#102D52]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Traveller Type *
                    </label>

                    <select
                      name="travellerType"
                      value={travellerData.travellerType}
                      onChange={handleTravellerChange}
                      required
                      className="w-full border rounded-lg px-4 py-2.5 outline-none focus:border-[#102D52]"
                    >
                      <option value="Adult">Adult</option>
                      <option value="Child">Child</option>
                      <option value="Infant">Infant</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nationality *
                    </label>

                    <input
                      type="text"
                      name="nationality"
                      value={travellerData.nationality}
                      onChange={handleTravellerChange}
                      placeholder="Enter nationality"
                      required
                      className="w-full border rounded-lg px-4 py-2.5 outline-none focus:border-[#102D52]"
                    />
                  </div>

                </div>
              </div>

              {/* PASSPORT DETAILS */}
              <div className="border-t pt-5">

                <h4 className="font-semibold text-[#102D52] mb-1">
                  Passport Information
                </h4>

                <p className="text-xs text-gray-500 mb-4">
                  Passport details are optional. You can add them whenever required.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Passport Number
                    </label>

                    <input
                      type="text"
                      name="passportNumber"
                      value={travellerData.passportNumber}
                      onChange={handleTravellerChange}
                      placeholder="Enter passport number"
                      className="w-full border rounded-lg px-4 py-2.5 outline-none focus:border-[#102D52]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Passport Expiry Date
                    </label>

                    <input
                      type="date"
                      name="passportExpiryDate"
                      value={travellerData.passportExpiryDate}
                      onChange={handleTravellerChange}
                      disabled={!travellerData.passportNumber.trim()}
                      className="w-full border rounded-lg px-4 py-2.5 outline-none focus:border-[#102D52] disabled:bg-gray-100"
                    />
                  </div>

                </div>
              </div>

              {/* FORM BUTTONS */}
              <div className="flex justify-end gap-3 border-t pt-5">

                <button
                  type="button"
                  onClick={resetTravellerForm}
                  className="px-5 py-2.5 border rounded-lg text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#102D52] hover:bg-[#244F78] text-white rounded-lg font-semibold"
                >
                  {editingTravellerId
                    ? "Update Traveller"
                    : "Save Traveller"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* VIEW TRAVELLER MODAL */}
      {viewingTraveller && (

        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

          <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl overflow-hidden">

            <div className="bg-[#102D52] text-white p-5 flex items-center justify-between">

              <div>
                <h3 className="text-xl font-bold">
                  Traveller Details
                </h3>
                <p className="text-blue-100 text-sm mt-1">
                  Personal information
                </p>
              </div>

              <button
                onClick={() => setViewingTraveller(null)}
                className="text-white hover:text-orange-300"
              >
                <X size={22} />
              </button>

            </div>

            <div className="p-6 space-y-4">

              {[
                ["Full Name", viewingTraveller.fullName],
                ["Gender", viewingTraveller.gender],
                ["Date of Birth", formatDate(viewingTraveller.dateOfBirth)],
                ["Traveller Type", viewingTraveller.travellerType],
                ["Nationality", viewingTraveller.nationality],
                [
                  "Passport Number",
                  viewingTraveller.passportNumber
                    ? `${"*".repeat(Math.max(0, viewingTraveller.passportNumber.length - 4))}${viewingTraveller.passportNumber.slice(-4)}`
                    : "Not provided",
                ],
                [
                  "Passport Expiry",
                  formatDate(viewingTraveller.passportExpiryDate),
                ],
              ].map(([label, value]) => (

                <div
                  key={label}
                  className="flex justify-between gap-4 border-b pb-3"
                >
                  <span className="text-gray-500 text-sm">
                    {label}
                  </span>

                  <span className="font-medium text-gray-800 text-sm text-right">
                    {value || "Not provided"}
                  </span>
                </div>

              ))}

            </div>

            <div className="p-5 border-t flex justify-end">

              <button
                onClick={() => setViewingTraveller(null)}
                className="bg-[#102D52] text-white px-6 py-2 rounded-lg"
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};


  // MY BOOKINGS
  const renderBookings = () => (
    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">

      <h2 className="text-xl font-bold text-[#102D52]">
        My Bookings
      </h2>

      <p className="mt-1 text-sm text-gray-500">
        View and manage all your travel reservations.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {[
          "All",
          "Hotel",
          "Flight",
          "Holiday Package",
          "Villa",
          "Train",
          "Activities",
        ].map((item) => (
          <button
            key={item}
            className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-600 transition hover:border-[#F28A32] hover:bg-orange-50 hover:text-[#F28A32]"
          >
            {item}
          </button>
        ))}
      </div>

      <div className="py-12 text-center">
        <CalendarCheck size={42} className="mx-auto text-gray-300" />

        <h3 className="mt-4 font-bold text-[#102D52]">
          No bookings found
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          Your bookings will appear here once you make a reservation.
        </p>
      </div>

    </div>
  );

  // PLACEHOLDER SECTIONS
  const renderPlaceholder = (title, description, Icon) => (
    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">

      <h2 className="text-xl font-bold text-[#102D52]">
        {title}
      </h2>

      <p className="mt-1 text-sm text-gray-500">
        {description}
      </p>

      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-50 text-[#F28A32]">
          <Icon size={30} />
        </div>

        <h3 className="mt-4 font-bold text-[#102D52]">
          {title}
        </h3>

        <p className="mt-2 max-w-sm text-sm text-gray-500">
          Your {title.toLowerCase()} information will appear here.
        </p>
      </div>

    </div>
  );

  // ACTIVE TAB CONTENT
  const renderContent = () => {
    switch (activeTab) {
      case "Dashboard":
        return renderDashboard();

      case "My Profile":
        return renderProfile();

      case "My Bookings":
        return renderBookings();

      case "My Travellers":
        return renderTravellers();

      case "Saved Addresses":
        return renderSavedAddresses();

      case "Payments & Refunds":
        return renderPlaceholder(
          "Payments & Refunds",
          "View payment history and refund information.",
          CreditCard
        );

      case "My Wishlist":
        return renderPlaceholder(
          "My Wishlist",
          "View your favourite hotels, villas and holiday packages.",
          Heart
        );

      case "Notifications":
        return renderPlaceholder(
          "Notifications",
          "Stay updated with your travel notifications.",
          Bell
        );

      case "Change Password":
        return renderPlaceholder(
          "Change Password",
          "Manage your account password and security.",
          Lock
        );

      case "Help & Support":
        return renderPlaceholder(
          "Help & Support",
          "Get assistance with your bookings and account.",
          Headset
        );

      default:
        return renderDashboard();
    }
  };

  // MAIN JSX
  return (
    <div className="min-h-screen bg-gray-50">

      {/* MAIN LAYOUT */}
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-4 py-6 sm:px-8 lg:flex-row">

        {/* SIDEBAR */}
        <aside className="w-full min-w-0 rounded-xl border border-gray-100 bg-white p-3 shadow-sm lg:w-[260px] lg:shrink-0 lg:self-start lg:p-4">

          {/* USER INFO */}
          <div className="mb-3 flex items-center gap-3 border-b border-gray-100 pb-3 lg:mb-5 lg:pb-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-50 text-[#F28A32]">
              <UserRound size={25} />
            </div>

            <div className="min-w-0">
              <h3 className="truncate text-sm font-bold text-[#102D52]">
                {user?.fullName || "Customer"}
              </h3>

              <p className="truncate text-xs text-gray-500">
                {user?.email || "Welcome"}
              </p>
            </div>
          </div>

          {/* SIDEBAR MENU */}
          <nav className="flex gap-2 overflow-x-auto pb-1 lg:block lg:space-y-1 lg:overflow-visible lg:pb-0">

            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.name;

              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setActiveTab(item.name);
                  }}
                  className={`flex w-auto shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2.5 text-left text-sm font-medium transition lg:w-full lg:gap-3 lg:py-3 ${
                    isActive
                      ? "bg-[#102D52] text-white shadow-md"
                      : "text-gray-600 hover:bg-orange-50 hover:text-[#F28A32]"
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                </button>
              );
            })}

          </nav>

          {/* LOGOUT */}
          <div className="mt-3 border-t border-gray-100 pt-3 lg:mt-5 lg:pt-4">
            <button
              onClick={handleLogout}
              className="flex w-auto items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 lg:w-full lg:gap-3 lg:py-3"
            >
              <LogOut size={19} />
              Logout
            </button>
          </div>

        </aside>

        {/* RIGHT CONTENT */}
        <main className="min-w-0 flex-1">
          <div className="mb-5 flex items-center gap-2 text-sm text-gray-500">
            <span>My Account</span>
            <ChevronRight size={15} />
            <span className="font-semibold text-[#102D52]">
              {activeTab}
            </span>
          </div>

          {renderContent()}
        </main>

      </div>
    </div>
  );
};

export default MyProfile;


import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import {
  MapPin,
  CalendarDays,
  Users,
  BedDouble,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";

const HotelBooking = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const routeState = location.state || {};
  const hotelId = searchParams.get("hotelId") || routeState.hotel?._id;
  const [hotel, setHotel] = useState(routeState.hotel || null);
  const [hotelLoading, setHotelLoading] = useState(Boolean(hotelId && !routeState.hotel));
  const selectedRooms = useMemo(() => {
    if (routeState.selectedRooms?.length) return routeState.selectedRooms;
    try { return JSON.parse(searchParams.get("selectedRooms") || "[]"); }
    catch { return []; }
  }, [routeState.selectedRooms, searchParams]);
  const bookingDetails = useMemo(() => ({
    checkIn: searchParams.get("checkIn") || routeState.bookingDetails?.checkIn || "",
    checkOut: searchParams.get("checkOut") || routeState.bookingDetails?.checkOut || "",
    adults: searchParams.get("adults") || routeState.bookingDetails?.adults || 1,
    children: searchParams.get("children") || routeState.bookingDetails?.children || 0,
    roomCount: searchParams.get("roomCount") || routeState.bookingDetails?.roomCount || 1,
  }), [routeState.bookingDetails, searchParams]);

  useEffect(() => {
    if (!hotelId) return;
    let active = true;
    setHotelLoading(true);
    axios.get(`http://localhost:5000/api/hotel/${hotelId}`)
      .then((response) => { if (active && response.data.success) setHotel(response.data.data); })
      .catch(() => { if (active && !routeState.hotel) setHotel(null); })
      .finally(() => { if (active) setHotelLoading(false); });
    return () => { active = false; };
  }, [hotelId]);

  const token = localStorage.getItem("token");

  // Get logged-in customer details if available
  const savedUser = (() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
      return {};
    }
  })();

  const [customerDetails, setCustomerDetails] = useState({
    fullName: savedUser.fullName || savedUser.name || "",
    email: savedUser.email || "",
    mobileNumber: savedUser.mobileNumber || savedUser.phone || savedUser.contact || "",
  });

  const [guestName, setGuestName] = useState(
    savedUser.fullName || savedUser.name || ""
  );

  const [specialRequests, setSpecialRequests] = useState("");
  const [loading, setLoading] = useState(false);

  // If page is opened directly without hotel details
  if (hotelLoading) {
    return <div className="flex min-h-[70vh] items-center justify-center text-lg font-semibold text-[#102D52]">Loading hotel booking details…</div>;
  }

  if (!hotel) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-gray-800">
          Booking details not found
        </h2>
        <p className="text-gray-500 mt-2">
          Please select a hotel and room first.
        </p>
        <button
          onClick={() => navigate("/")}
          className="mt-5 bg-[#102D52] text-white px-6 py-3 rounded-lg"
        >
          Go to Home
        </button>
      </div>
    );
  }

  const stayNights = Math.ceil(
    (new Date(bookingDetails.checkOut) - new Date(bookingDetails.checkIn)) /
      (1000 * 60 * 60 * 24)
  );
  const nights = Number.isFinite(stayNights) && stayNights > 0 ? stayNights : 0;

  // Match selected room with the hotel's actual room data
  const bookingRooms = selectedRooms.map((selected) => {
    const room = (hotel.rooms || []).find((item) =>
      String(item._id || item.id || item.roomName || item.name) === String(selected.roomId)
    );

    const fallbackHotelPrice = hotel.rooms?.length ? 0 : hotel.price;
    const price = Number(
      String(room?.pricePerNight ?? room?.price ?? fallbackHotelPrice ?? 0).replace(/[^\d.]/g, "")
    );

    const mrp = Number(
      String(room?.mrpPerNight ?? room?.mrp ?? room?.discountPrice ?? fallbackHotelPrice ?? 0).replace(/[^\d.]/g, "")
    );

    return {
      roomId: String(selected.roomId),
      roomCategory: room?.roomCategory || room?.roomName || room?.name || (hotel.rooms?.length ? "Standard Room" : "Hotel room"),
      quantity: Number(selected.quantity || 1),
      pricePerNight: price,
      mrpPerNight: mrp,
      features: room?.features || room?.amenities || [],
    };
  });

  const roomTotal = bookingRooms.reduce(
    (total, room) =>
      total + room.pricePerNight * room.quantity * nights,
    0
  );

  const taxes = 0;
  const additionalCharges = 0;
  const discount = 0;

  const totalAmount =
    roomTotal + taxes + additionalCharges - discount;

  const hotelImage = typeof hotel.image === "string"
    ? hotel.image
    : hotel.image?.data && hotel._id
      ? `http://localhost:5000/api/hotel/${hotel._id}/image`
      : hotel.galleryImages?.[0] || hotel.images?.[0] || hotel.imageUrl || "https://placehold.co/300x200?text=Hotel";

  const handleCustomerChange = (e) => {
    const { name, value } = e.target;

    setCustomerDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Submit booking
  const handleBooking = async () => {
    if (
      !customerDetails.fullName.trim() ||
      !customerDetails.email.trim() ||
      !customerDetails.mobileNumber.trim()
    ) {
      Swal.fire("Required", "Please enter your contact details.", "warning");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(customerDetails.email)) {
      Swal.fire("Invalid Email", "Please enter a valid email address.", "warning");
      return;
    }

    if (!/^\d{10}$/.test(customerDetails.mobileNumber)) {
      Swal.fire("Invalid Mobile", "Please enter a valid 10-digit mobile number.", "warning");
      return;
    }

    if (!bookingRooms.length || bookingRooms.some((room) => room.pricePerNight <= 0)) {
      Swal.fire("Room Error", "Please check the selected room and its price.", "warning");
      return;
    }

    if (!bookingDetails.checkIn || !bookingDetails.checkOut) {
      Swal.fire("Dates Required", "Please select your check-in and check-out dates.", "warning");
      return;
    }

    const payload = {
      hotelId: hotel._id,
      hotelName: hotel.name,
      hotelAddress: hotel.address || "",
      customerDetails,
      checkIn: bookingDetails.checkIn,
      checkOut: bookingDetails.checkOut,
      adults: Number(bookingDetails.adults || 1),
      children: Number(bookingDetails.children || 0),
      roomCount: Number(bookingDetails.roomCount || 1),
      selectedRooms: bookingRooms,
      guests: guestName.trim()
        ? [
            {
              fullName: guestName.trim(),
              guestType: "Adult",
              gender: "Other",
            },
          ]
        : [],
      specialRequests,
      priceDetails: {
        roomTotal,
        taxes,
        additionalCharges,
        discount,
        totalAmount,
        currency: "INR",
      },
    };

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/hotel-bookings",
        payload,
        {
          headers: token
            ? { Authorization: `Bearer ${token}` }
            : {},
        }
      );

      if (response.data.success) {
        Swal.fire({
          icon: "success",
          title: "Booking Created!",
          text: `Your booking ID is ${response.data.booking.bookingId}`,
          confirmButtonColor: "#102D52",
        }).then(() => {
          navigate("/", { replace: true });
        });
      }
    } catch (error) {
      Swal.fire(
        "Booking Failed",
        error.response?.data?.message || "Unable to create your booking.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-[#102D52] mb-6"
        >
          <ArrowLeft size={18} />
          Back to Hotel
        </button>

        <h1 className="text-2xl md:text-3xl font-bold text-[#102D52]">
          Complete Your Booking
        </h1>
        <p className="text-gray-500 mt-1 mb-7">
          Enter your details to confirm your hotel reservation.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Left Section */}
          <div className="lg:col-span-2 space-y-6">

            {/* Hotel Information */}
            <div className="bg-white rounded-2xl shadow-sm p-5">
              <h2 className="text-lg font-bold mb-4">
                Hotel Information
              </h2>

              <div className="flex flex-col sm:flex-row gap-4">
                <img
                  src={hotelImage}
                  alt={hotel.name}
                  className="w-full sm:w-40 h-32 object-cover rounded-xl"
                />

                <div>
                  <h3 className="text-xl font-bold text-gray-800">
                    {hotel.name}
                  </h3>
                  <p className="text-sm text-gray-500 flex items-center gap-1 mt-2">
                    <MapPin size={15} />
                    {hotel.address || "Hotel location"}
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    Hotel ID: {hotel.hotelID || "—"}
                  </p>
                </div>
              </div>
            </div>

            {/* Booking Details */}
            <div className="bg-white rounded-2xl shadow-sm p-5">
              <h2 className="text-lg font-bold mb-5">
                Your Booking Details
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <CalendarDays className="text-[#F28A32] mb-2" />
                  <p className="text-xs text-gray-500">Check-in</p>
                  <p className="font-semibold">
                    {bookingDetails.checkIn || "Not selected"}
                  </p>
                </div>

                <div>
                  <CalendarDays className="text-[#F28A32] mb-2" />
                  <p className="text-xs text-gray-500">Check-out</p>
                  <p className="font-semibold">
                    {bookingDetails.checkOut || "Not selected"}
                  </p>
                </div>

                <div>
                  <Users className="text-[#F28A32] mb-2" />
                  <p className="text-xs text-gray-500">Guests</p>
                  <p className="font-semibold">
                    {bookingDetails.adults || 1} Adults,{" "}
                    {bookingDetails.children || 0} Children
                  </p>
                </div>

                <div>
                  <BedDouble className="text-[#F28A32] mb-2" />
                  <p className="text-xs text-gray-500">Rooms / Nights</p>
                  <p className="font-semibold">
                    {bookingDetails.roomCount || 1} / {nights}
                  </p>
                </div>
              </div>
            </div>

            {/* Selected Rooms */}
            <div className="bg-white rounded-2xl shadow-sm p-5">
              <h2 className="text-lg font-bold mb-4">
                Selected Rooms
              </h2>

              {bookingRooms.map((room, index) => (
                <div
                  key={room.roomId}
                  className="flex justify-between gap-4 border-b last:border-0 py-4"
                >
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {room.roomCategory}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      {room.quantity} Room(s) × {nights} Night(s)
                    </p>
                  </div>

                  <p className="font-bold text-[#102D52]">
                    ₹{(
                      room.pricePerNight *
                      room.quantity *
                      nights
                    ).toLocaleString("en-IN")}
                  </p>
                </div>
              ))}
            </div>

            {/* Customer Details */}
            <div className="bg-white rounded-2xl shadow-sm p-5">
              <h2 className="text-lg font-bold mb-1">
                Customer Details
              </h2>
              <p className="text-sm text-gray-500 mb-5">
                {token
                  ? "Please verify your contact information."
                  : "You can book without creating an account."}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={customerDetails.fullName}
                    onChange={handleCustomerChange}
                    placeholder="Enter your full name"
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:border-[#244F78]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={customerDetails.email}
                    onChange={handleCustomerChange}
                    placeholder="Enter email address"
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:border-[#244F78]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    name="mobileNumber"
                    value={customerDetails.mobileNumber}
                    onChange={handleCustomerChange}
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:border-[#244F78]"
                  />
                </div>
              </div>
            </div>

            {/* Guest Details */}
            <div className="bg-white rounded-2xl shadow-sm p-5">
              <h2 className="text-lg font-bold mb-4">
                Primary Guest Details
              </h2>

              <label className="block text-sm font-medium mb-2">
                Guest Full Name
              </label>
              <input
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Enter primary guest name"
                className="w-full border rounded-lg px-4 py-3 outline-none focus:border-[#244F78]"
              />

              <label className="block text-sm font-medium mt-5 mb-2">
                Special Requests (Optional)
              </label>
              <textarea
                rows={3}
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                placeholder="Any special requirements?"
                className="w-full border rounded-lg px-4 py-3 outline-none focus:border-[#244F78]"
              />
            </div>
          </div>

          {/* Right Section - Price Summary */}
          <div>
            <div className="bg-white rounded-2xl shadow-sm p-5 sticky top-5">
              <h2 className="text-lg font-bold mb-5">
                Price Summary
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Stay</span>
                  <span>{nights} night(s) · {bookingRooms.reduce((count, room) => count + room.quantity, 0)} room(s)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Room Price ({nights} night(s))</span>
                  <span>₹{roomTotal.toLocaleString("en-IN")}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Taxes</span>
                  <span>₹{taxes.toLocaleString("en-IN")}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Additional Charges</span>
                  <span>₹{additionalCharges.toLocaleString("en-IN")}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Discount</span>
                  <span>-₹{discount.toLocaleString("en-IN")}</span>
                </div>

                <div className="border-t pt-4 flex justify-between font-bold text-lg">
                  <span>Total Amount</span>
                  <span className="text-[#102D52]">
                    ₹{totalAmount.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <button
                onClick={handleBooking}
                disabled={loading}
                className="w-full bg-[#F28A32] hover:bg-orange-600 disabled:opacity-60 text-white font-bold py-3 rounded-xl mt-6 transition"
              >
                {loading ? "Please Wait..." : "Confirm Booking"}
              </button>

              <div className="flex items-center gap-2 justify-center text-xs text-gray-500 mt-4">
                <ShieldCheck size={16} className="text-green-600" />
                Your booking details are securely submitted.
              </div>

              <p className="text-xs text-gray-400 text-center mt-3">
                Payment is not collected on this page. Your booking will
                initially have Pending payment status.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default HotelBooking;

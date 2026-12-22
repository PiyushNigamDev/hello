
import HotelBookingModel from "../model/HotelBooking.model.js";

// CREATE HOTEL BOOKING (Guest + Logged-in Customer)
export const CreateHotelBooking = async (req, res) => {
  try {
    const {
      hotelId,
      hotelName,
      hotelAddress,
      customerDetails,
      checkIn,
      checkOut,
      adults,
      children,
      roomCount,
      selectedRooms,
      guests,
      specialRequests,
      priceDetails,
    } = req.body;

    // Required field validation
    if (
      !hotelId ||
      !hotelName ||
      !customerDetails?.fullName ||
      !customerDetails?.email ||
      !customerDetails?.mobileNumber ||
      !checkIn ||
      !checkOut ||
      !adults ||
      !roomCount ||
      !selectedRooms?.length ||
      !priceDetails
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required booking details.",
      });
    }

    // Validate dates
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);

    if (
      Number.isNaN(checkInDate.getTime()) ||
      Number.isNaN(checkOutDate.getTime()) ||
      checkOutDate <= checkInDate
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid check-in and check-out dates.",
      });
    }

    // Validate room quantity
    const totalSelectedRooms = selectedRooms.reduce(
      (total, room) => total + Number(room.quantity || 0),
      0
    );

    if (totalSelectedRooms !== Number(roomCount)) {
      return res.status(400).json({
        success: false,
        message: "Selected room quantity does not match room count.",
      });
    }

    // Calculate total nights
    const totalNights = Math.ceil(
      (checkOutDate - checkInDate) / (1000 * 60 * 60 * 24)
    );

    // Create booking
    const booking = await HotelBookingModel.create({
      userId: req.user?.id || null,

      hotelId,
      hotelName,
      hotelAddress: hotelAddress || "",

      customerDetails,

      checkIn: checkInDate,
      checkOut: checkOutDate,
      totalNights,

      adults,
      children: children || 0,
      roomCount,

      selectedRooms,
      guests: guests || [],
      specialRequests: specialRequests || "",

      priceDetails,

      paymentStatus: "Pending",
      bookingStatus: "Pending",
    });

    return res.status(201).json({
      success: true,
      message: "Hotel booking created successfully.",
      booking,
    });

  } catch (error) {
    console.error("Create Hotel Booking Error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while creating hotel booking.",
      error: error.message,
    });
  }
};










import mongoose from "mongoose";

// GET ALL HOTEL BOOKINGS
export const GetAllHotelBookings = async (req, res) => {
  try {
    const bookings = await HotelBookingModel.find()
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Hotel bookings fetched successfully.",
      total: bookings.length,
      bookings,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET HOTEL BOOKING BY ID
export const GetHotelBookingById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID.",
      });
    }

    const booking = await HotelBookingModel.findById(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Hotel booking not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Hotel booking fetched successfully.",
      booking,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// UPDATE HOTEL BOOKING
export const UpdateHotelBooking = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID.",
      });
    }

    const allowedFields = [
      "customerDetails",
      "checkIn",
      "checkOut",
      "adults",
      "children",
      "roomCount",
      "selectedRooms",
      "guests",
      "specialRequests",
      "priceDetails",
      "paymentStatus",
      "paymentMethod",
      "transactionId",
      "bookingStatus",
      "cancellationReason",
      "cancelledAt",
    ];

    const updateData = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    // Recalculate nights if dates are updated
    const currentBooking = await HotelBookingModel.findById(id);

    if (!currentBooking) {
      return res.status(404).json({
        success: false,
        message: "Hotel booking not found.",
      });
    }

    const checkIn = new Date(
      updateData.checkIn || currentBooking.checkIn
    );

    const checkOut = new Date(
      updateData.checkOut || currentBooking.checkOut
    );

    if (
      Number.isNaN(checkIn.getTime()) ||
      Number.isNaN(checkOut.getTime()) ||
      checkOut <= checkIn
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid check-in or check-out dates.",
      });
    }

    updateData.totalNights = Math.ceil(
      (checkOut - checkIn) / (1000 * 60 * 60 * 24)
    );

    const updatedBooking = await HotelBookingModel.findByIdAndUpdate(
      id,
      { $set: updateData },
      {
        new: true,
        runValidators: true,
      }
    );

    return res.status(200).json({
      success: true,
      message: "Hotel booking updated successfully.",
      booking: updatedBooking,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

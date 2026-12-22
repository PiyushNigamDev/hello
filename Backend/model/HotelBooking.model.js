
import mongoose from "mongoose";

const GuestSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    age: {
      type: Number,
      min: 0,
    },
    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      default: "Other",
    },
    guestType: {
      type: String,
      enum: ["Adult", "Child", "Infant"],
      required: true,
    },
  },
  { _id: true }
);

const SelectedRoomSchema = new mongoose.Schema(
  {
    roomId: {
      type: String,
      required: true,
    },
    roomCategory: {
      type: String,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    pricePerNight: {
      type: Number,
      required: true,
      min: 0,
    },
    mrpPerNight: {
      type: Number,
      default: 0,
      min: 0,
    },
    features: {
      type: [String],
      default: [],
    },
  },
  { _id: false }
);

const HotelBookingSchema = new mongoose.Schema(
  {
    bookingId: {
      type: String,
      unique: true,
    },

    // Customer account
   userId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
  default: null,
},

    // Hotel information
    hotelId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hotel",
      required: true,
    },
    hotelName: {
      type: String,
      required: true,
    },
    hotelAddress: {
      type: String,
      default: "",
    },

    // Customer contact details
    customerDetails: {
      fullName: {
        type: String,
        required: true,
        trim: true,
      },
      email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true,
      },
      mobileNumber: {
        type: String,
        required: true,
        trim: true,
      },
    },

    // Booking dates and occupancy
    checkIn: {
      type: Date,
      required: true,
    },
    checkOut: {
      type: Date,
      required: true,
    },
    totalNights: {
      type: Number,
      required: true,
      min: 1,
    },
    adults: {
      type: Number,
      required: true,
      min: 1,
    },
    children: {
      type: Number,
      default: 0,
      min: 0,
    },
    roomCount: {
      type: Number,
      required: true,
      min: 1,
    },

    // Selected room information
    selectedRooms: {
      type: [SelectedRoomSchema],
      required: true,
    },

    // Guest information
    guests: {
      type: [GuestSchema],
      default: [],
    },

    specialRequests: {
      type: String,
      default: "",
      trim: true,
    },

    // Price breakdown (INR)
    priceDetails: {
      roomTotal: {
        type: Number,
        required: true,
        min: 0,
      },
      taxes: {
        type: Number,
        default: 0,
        min: 0,
      },
      additionalCharges: {
        type: Number,
        default: 0,
        min: 0,
      },
      discount: {
        type: Number,
        default: 0,
        min: 0,
      },
      totalAmount: {
        type: Number,
        required: true,
        min: 0,
      },
      currency: {
        type: String,
        default: "INR",
      },
    },

    // Payment information
    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid", "Failed", "Refunded"],
      default: "Pending",
    },
    paymentMethod: {
      type: String,
      default: "",
    },
    transactionId: {
      type: String,
      default: "",
    },

    // Booking status
    bookingStatus: {
      type: String,
      enum: [
        "Pending",
        "Confirmed",
        "Cancelled",
        "Completed",
      ],
      default: "Pending",
    },

    cancellationReason: {
      type: String,
      default: "",
    },
    cancelledAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);



HotelBookingSchema.pre("validate", async function () {
  if (this.bookingId) return;

  let bookingId;
  let exists = true;

  while (exists) {
    const randomNumber = Math.floor(1000 + Math.random() * 9000);
    bookingId = `HB${randomNumber}`;

    exists = await mongoose.models.HotelBooking.exists({
      bookingId,
    });
  }

  this.bookingId = bookingId;
});

const HotelBookingModel = mongoose.model(
  "HotelBooking",
  HotelBookingSchema
);

export default HotelBookingModel;

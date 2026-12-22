import mongoose from "mongoose";
import Counter from "./Counter.js";

const flightSchema = new mongoose.Schema(
  {
    // Flight ID
    flightID: {
      type: String,
      unique: true,
    },

    // Airline Details
    airlineName: {
      type: String,
      required: true,
      trim: true,
    },

    airlineCode: {
      type: String,
      required: true,
      uppercase: true,
    },

    flightNumber: {
      type: String,
      required: true,
    },

   
airlineLogo: {
  data: {
    type: Buffer,
  },
  contentType: {
    type: String,
  },
},


    // Departure Details
    fromCity: {
      type: String,
      required: true,
    },

    fromCountry: {
      type: String,
      trim: true,
    },

    fromAirport: {
      type: String,
      required: true,
    },

    fromAirportCode: {
      type: String,
      required: true,
      uppercase: true,
    },

    departureDate: {
      type: Date,
      required: true,
    },

    departureTime: {
      type: String,
      required: true,
    },

    // Arrival Details
    toCity: {
      type: String,
      required: true,
    },

    toCountry: {
      type: String,
      trim: true,
    },

    toAirport: {
      type: String,
      required: true,
    },

    toAirportCode: {
      type: String,
      required: true,
      uppercase: true,
    },

    arrivalDate: {
      type: Date,
      required: true,
    },

    arrivalTime: {
      type: String,
      required: true,
    },

    // Flight Information
    duration: {
      type: String,
      required: true,
    },

    flightType: {
      type: String,
      enum: ["Domestic", "International"],
      required: true,
    },

    stops: {
      type: Number,
      default: 0,
    },

    stopDetails: [
      {
        city: String,
        airport: String,
        airportCode: String,
        layoverDuration: String,
      },
    ],

    // Seat Details
    totalSeats: {
      type: Number,
      required: true,
    },

    availableSeats: {
      type: Number,
      required: true,
    },

    // Price Details
    cabinClass: {
      type: String,
      enum: ["Economy", "Premium Economy", "Business", "First Class"],
      default: "Economy",
    },

    price: {
      type: Number,
      required: true,
    },

    mrp: {
      type: Number,
      default: 0,
    },

    // Baggage
    cabinBaggage: {
      type: String,
      default: "7 kg",
    },

    checkInBaggage: {
      type: String,
      default: "15 kg",
    },

    // Facilities
    mealIncluded: {
      type: Boolean,
      default: false,
    },

    refundable: {
      type: Boolean,
      default: false,
    },

    cancellationPolicy: {
      type: String,
      default: "",
    },

    // Status
    status: {
      type: String,
      enum: ["Active", "Inactive", "Cancelled", "Completed"],
      default: "Active",
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Generate Flight ID
flightSchema.pre("save", async function () {
  if (!this.isNew || this.flightID) return;

  const counter = await Counter.findByIdAndUpdate(
    "flightID",
    { $inc: { sequence: 1 } },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  );

  this.flightID = `FL${String(counter.sequence).padStart(4, "0")}`;
});

const Flight = mongoose.model("Flight", flightSchema);

export default Flight;
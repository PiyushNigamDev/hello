
import mongoose from "mongoose";
import Counter from "./Counter.js";

// ======================================
// TRAIN MANAGEMENT SCHEMA
// ======================================

const trainSchema = new mongoose.Schema(
  {
    trainID: {
      type: String,
      unique: true,
      index: true,
    },

    trainNumber: {
      type: String,
      required: true,
      trim: true,
    },

    trainName: {
      type: String,
      required: true,
      trim: true,
    },

    fromStation: {
      type: String,
      required: true,
      trim: true,
    },

    toStation: {
      type: String,
      required: true,
      trim: true,
    },

    departureDate: {
      type: Date,
      required: true,
    },

    departureTime: {
      type: String,
      required: true,
    },

    arrivalDate: {
      type: Date,
      required: true,
    },

    arrivalTime: {
      type: String,
      required: true,
    },

    travelClass: {
      type: String,
      enum: ["1A", "2A", "3A", "3E", "SL", "CC", "EC", "2S"],
      required: true,
    },

    quota: {
      type: String,
      enum: [
        "General",
        "Tatkal",
        "Ladies",
        "Senior Citizen",
        "Premium Tatkal",
      ],
      default: "General",
    },

    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },
  },
  { timestamps: true }
);

// ======================================
// AUTO GENERATE TRAIN ID
// ======================================

trainSchema.pre("validate", async function () {
  if (this.isNew && !this.trainID) {
    const counter = await Counter.findOneAndUpdate(
      { _id: "trainID" },
      { $inc: { sequence: 1 } },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true,
      }
    );

    this.trainID = `TR${String(counter.sequence).padStart(4, "0")}`;
  }
});

// ======================================
// EXPORT TRAIN MODEL
// ======================================

const TrainModel = mongoose.model("Train", trainSchema);

export default TrainModel;

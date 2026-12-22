
import mongoose from "mongoose";
import Counter from "./Counter.js";

const activitiesSchema = new mongoose.Schema(
  {
    activityID: {
      type: String,
      unique: true,
      index: true,
    },

    activityName: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      enum: [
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
      ],
    },

    destination: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    duration: {
      type: String,
      required: true,
      trim: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    originalPrice: {
      type: Number,
      default: 0,
      min: 0,
    },

    activityDate: {
      type: Date,
    },

    availableDays: {
      type: [String],
      default: [],
    },

    startTime: {
      type: String,
      trim: true,
    },

    endTime: {
      type: String,
      trim: true,
    },

    maxParticipants: {
      type: Number,
      default: 1,
      min: 1,
    },

    inclusions: {
      type: [String],
      default: [],
    },

    exclusions: {
      type: [String],
      default: [],
    },

    importantInformation: {
      type: [String],
      default: [],
    },

    cancellationPolicy: {
      type: String,
      trim: true,
    },

    images: {
      type: [String],
      default: [],
    },

    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },
  },
  {
    timestamps: true,
  }
);

// Automatically generate Activity ID: ACT0001, ACT0002...
activitiesSchema.pre("validate", async function () {
  if (this.isNew && !this.activityID) {
    const counter = await Counter.findOneAndUpdate(
      { _id: "activityID" },
      {
        $inc: { sequence: 1 },
      },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true,
      }
    );

    this.activityID = `ACT${String(counter.sequence).padStart(4, "0")}`;
  }
});

const ActivitiesModel = mongoose.model("Activity", activitiesSchema);

export default ActivitiesModel;

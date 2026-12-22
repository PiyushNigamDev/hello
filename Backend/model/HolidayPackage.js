
import mongoose from "mongoose";
import Counter from "./Counter.js";

// ======================================
// ITINERARY SCHEMA
// ======================================
const itinerarySchema = new mongoose.Schema(
  {
    day: {
      type: Number,
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    activities: {
      type: [String],
      default: [],
    },

    meals: {
      type: [String],
      default: [],
    },

    accommodation: {
      type: String,
      default: "",
    },
  },
  { _id: false }
);

// ======================================
// HOLIDAY PACKAGE SCHEMA
// ======================================
const holidayPackageSchema = new mongoose.Schema(
  {
    // Automatically generated Package ID
    packageID: {
      type: String,
      unique: true,
      index: true,
    },

    // Package Name
    packageName: {
      type: String,
      required: true,
      trim: true,
    },

    // Automatically generated slug
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },

    // Package Category
    packageCategory: {
      type: String,
      enum: [
        "Domestic",
        "International",
        "Honeymoon",
        "Family",
        "Adventure",
        "Religious",
        "Wildlife",
        "Beach",
      ],
      required: true,
    },

    // Destination Details
    destination: {
      type: String,
      required: true,
      trim: true,
    },

    country: {
      type: String,
      required: true,
    },

    state: {
      type: String,
      default: "",
    },

    city: {
      type: String,
      default: "",
    },

    startingPoint: {
      type: String,
      default: "",
    },

    endingPoint: {
      type: String,
      default: "",
    },

    // Package Duration
    duration: {
      days: {
        type: Number,
        required: true,
        min: 1,
      },

      nights: {
        type: Number,
        required: true,
        min: 0,
      },
    },

    // Package Description
    description: {
      type: String,
      required: true,
    },

    highlights: {
      type: [String],
      default: [],
    },

    // Pricing
    pricePerPerson: {
      type: Number,
      required: true,
      min: 0,
    },

    childPrice: {
      type: Number,
      default: 0,
      min: 0,
    },

    mrp: {
      type: Number,
      default: 0,
      min: 0,
    },

    discount: {
      type: Number,
      default: 0,
      min: 0,
    },

    tax: {
      type: Number,
      default: 0,
      min: 0,
    },

    currency: {
      type: String,
      default: "INR",
    },

    // Main Package Image
    mainImage: {
      data: {
        type: Buffer,
      },

      contentType: {
        type: String,
      },
    },

    // Gallery Images
    galleryImages: [
      {
        data: {
          type: Buffer,
        },

        contentType: {
          type: String,
        },
      },
    ],

    // Day-wise Itinerary
    itinerary: {
      type: [itinerarySchema],
      default: [],
    },

    // Inclusions and Exclusions
    inclusions: {
      type: [String],
      default: [],
    },

    exclusions: {
      type: [String],
      default: [],
    },

    // Guest Information
    minGuests: {
      type: Number,
      default: 1,
    },

    maxGuests: {
      type: Number,
      default: 20,
    },

    // Available Travel Dates
    availableDates: {
      type: [Date],
      default: [],
    },

    // Policies
    cancellationPolicy: {
      type: String,
      default: "",
    },

    termsAndConditions: {
      type: String,
      default: "",
    },

    // Website Display Settings
    isFeatured: {
      type: Boolean,
      default: false,
    },

    isPopular: {
      type: Boolean,
      default: false,
    },

    // Active / Inactive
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

// ======================================
// AUTO GENERATE PACKAGE ID
// ======================================
// ======================================
// AUTO GENERATE PACKAGE ID
// ======================================
holidayPackageSchema.pre("validate", async function () {
  if (this.isNew && !this.packageID) {
    const counter = await Counter.findOneAndUpdate(
      { _id: "holidayPackageID" },
      { $inc: { sequence: 1 } },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true,
      }
    );

    this.packageID = `HP${String(counter.sequence).padStart(4, "0")}`;
  }
});
// ======================================
// AUTO GENERATE UNIQUE SLUG
// ======================================
holidayPackageSchema.pre("validate", async function () {
  if (this.packageName) {
    let baseSlug = this.packageName
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    if (!baseSlug) {
      throw new Error("Package name must contain letters or numbers");
    }

    let slug = baseSlug;
    let count = 1;

    while (
      await mongoose.models.HolidayPackage.findOne({
        slug,
        _id: { $ne: this._id },
      })
    ) {
      slug = `${baseSlug}-${count}`;
      count++;
    }

    this.slug = slug;
  }
});

// ======================================
// EXPORT MODEL
// ======================================
const HolidayPackage = mongoose.model(
  "HolidayPackage",
  holidayPackageSchema
);

export default HolidayPackage;

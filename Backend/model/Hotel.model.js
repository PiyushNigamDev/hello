
import mongoose from "mongoose";
import Counter from "./Counter.js";

// ==========================================
// 1. ROOM SCHEMA
// ==========================================

const roomSchema = new mongoose.Schema({
  roomName: {
    type: String,
    required: true,
    trim: true,
  },

  roomType: {
    type: String,
    required: true,
    trim: true,
  },

  roomCategory: {
    type: String,
    enum: [
      "Standard",
      "Deluxe",
      "Superior",
      "Premium",
      "Executive",
      "Suite",
      "Presidential Suite",
    ],
  },

  bedType: {
    type: String,
    enum: [
      "Single",
      "Twin",
      "Double",
      "Queen",
      "King",
      "Twin Sharing",
    ],
    required: true,
  },

  maxGuests: {
    type: Number,
    default: 2,
  },

  totalRooms: {
    type: Number,
    default: 1,
  },

  pricePerNight: {
    type: Number,
    required: true,
    min: 0,
  },

  discountPrice: {
    type: Number,
    default: 0,
    min: 0,
  },

  roomDescription: {
    type: String,
    trim: true,
  },

  roomImages: [
    {
      type: String,
    },
  ],

  amenities: [
    {
      type: String,
    },
  ],
});

// ==========================================
// 2. HOTEL SCHEMA
// ==========================================

const hotelSchema = new mongoose.Schema(
  {
    // Automatic Hotel ID
    hotelID: {
      type: String,
      unique: true,
      immutable: true,
    },

    // Basic Information
    name: {
      type: String,
      required: true,
      trim: true,
    },

    // Automatic URL Slug
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },

    hotelClass: {
      type: String,
      enum: [
        "Budget",
        "Standard",
        "Deluxe",
        "Luxury",
        "Super Luxury",
      ],
      required: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    // Location Details
    location: {
      type: String,
      required: true,
      trim: true,
    },

    address: {
      type: String,
      trim: true,
    },

    city: {
      type: String,
      required: true,
      trim: true,
    },

    state: {
      type: String,
      trim: true,
    },

    country: {
      type: String,
      default: "India",
    },

    pincode: String,

    latitude: Number,

    longitude: Number,

    // Hotel Category
    category: {
      type: String,
      trim: true,
    },

    type: {
      type: String,
      enum: [
        "Hotel",
        "Resort",
        "Villa",
        "Apartment",
        "Guest House",
        "Homestay",
      ],
      default: "Hotel",
    },

    stars: {
      type: Number,
      min: 1,
      max: 5,
      default: 3,
    },

    // Ratings
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },

    reviews: {
      type: Number,
      default: 0,
    },

    ratingText: String,

    // Pricing
    price: {
      type: Number,
      required: true,
      min: 0,
    },

    mrp: {
      type: Number,
      default: 0,
      min: 0,
    },

    // Images
    image: {
  data: Buffer,
  contentType: String,
},
    galleryImages: [
      {
        type: String,
      },
    ],

    // Facilities and Amenities
    amenities: [
      {
        type: String,
      },
    ],

    facilities: [
      {
        type: String,
      },
    ],

    // Room Details
    rooms: [roomSchema],

    // Hotel Policies
    checkInTime: {
      type: String,
      default: "12:00 PM",
    },

    checkOutTime: {
      type: String,
      default: "11:00 AM",
    },

    cancellationPolicy: {
      type: String,
    },

    contactNumber: {
      type: String,
    },

    email: {
      type: String,
      lowercase: true,
      trim: true,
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

// ==========================================
// 3. AUTOMATIC SLUG GENERATION
// ==========================================

hotelSchema.pre("validate", async function () {
  if (!this.name) return;

  if (this.isNew || this.isModified("name") || !this.slug) {
    const baseSlug = this.name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    if (!baseSlug) {
      throw new Error("Hotel name must contain letters or numbers");
    }

    let slug = baseSlug;
    let count = 1;

    while (
      await this.constructor.exists({
        slug: slug,
        _id: { $ne: this._id },
      })
    ) {
      slug = `${baseSlug}-${count}`;
      count++;
    }

    this.slug = slug;
  }
});

// ==========================================
// 4. AUTOMATIC HOTEL ID GENERATION
// ==========================================

hotelSchema.pre("save", async function () {
  if (!this.isNew || this.hotelID) return;

  const counter = await Counter.findByIdAndUpdate(
    "hotelID",
    {
      $inc: { sequence: 1 },
    },
    {
      new: true,
      upsert: true,
      setDefaultsOnInsert: true,
    }
  );

  this.hotelID = `H${String(counter.sequence).padStart(4, "0")}`;
});

// ==========================================
// 5. CREATE AND EXPORT HOTEL MODEL
// ==========================================

const Hotel = mongoose.model("Hotel", hotelSchema);

export default Hotel;

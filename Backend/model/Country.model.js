
import mongoose from "mongoose";

const CountrySchema = new mongoose.Schema(
  {
    countryID: {
      type: String,
      unique: true,
      trim: true,
    },

    countryName: {
      type: String,
      required: [true, "Country name is required"],
      unique: true,
      trim: true,
    },

    countryCode: {
      type: String,
      required: [true, "Country code is required"],
      unique: true,
      uppercase: true,
      trim: true,
      minlength: 2,
      maxlength: 2,
    },

    slug: {
      type: String,
      unique: true,
      trim: true,
      lowercase: true,
    },

    countryFlag: {
      type: String,
      trim: true,
      default: "",
    },

    countryImage: {
      data: {
        type: Buffer,
        default: null,
      },
      contentType: {
        type: String,
        default: "",
      },
    },

    description: {
      type: String,
      trim: true,
      default: "",
    },

    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },

    displayOrder: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Automatically generate country slug
CountrySchema.pre("validate", function () {
  if (this.countryName) {
    this.slug = this.countryName
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }
});

const Country = mongoose.model("Country", CountrySchema);

export default Country;

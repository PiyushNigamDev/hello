
import mongoose, { Schema } from "mongoose";
import Counter from "./counter.js";

const brandSchema = new Schema(
  {
    brandId: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true
    },

    brandName: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    description: {
      type: String,
      default: "",
      trim: true
    },

    image: {
      type: String,
      required: true
    },

    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active"
    },

    createdBy: {
      type: String,
      default: ""
    },

    updatedBy: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

// Automatic Brand ID
brandSchema.pre("validate", async function () {
  if (!this.isNew || this.brandId) return;

  const brandCounter = await Counter.findOneAndUpdate(
    { name: "brandId" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.brandId = `BID${String(brandCounter.seq).padStart(3, "0")}`;
});

export default mongoose.model("brand", brandSchema);

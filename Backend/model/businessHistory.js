
import mongoose from "mongoose";

const businessHistorySchema = new mongoose.Schema(
  {
    id: {
      type: String,
      unique: true,
    },

    associateID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    businessAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    businessValue: {
      type: Number,
      required: true,
      min: 0,
    },

    businessDate: {
      type: Date,
      required: true,
    },

    businessStatus: {
      type: String,
      enum: ["Pending", "Approved", "Rejected", "Cancelled"],
      default: "Pending",
    },

    businessSource: {
      type: String,
      enum: ["api", "manual", "import"],
      default: "manual",
      required: true,
      trim: true,
    },

    businessCategory: {
      type: String,
      enum: ["VNEX Herbal", "VNEX Mart", "VNEX Travels", "Bandhan", "Beema Bazaar"],
      required: true,
      trim: true,
    },
    importBatchID: {
  type: String,
  default: null,
  index: true,
},

// Store original Excel file
excelFileName: {
  type: String,
  default: null,
},

excelFileData: {
  type: Buffer,
  default: null,
},


    excelMimeType: {
      type: String,
      default: null,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
    },

    updateDate: {
      type: Date,
      default: Date.now,
    },

    creditDate: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

businessHistorySchema.pre("validate", async function () {
  if (!this.id) {
    const lastRecord = await mongoose
      .model("BusinessHistory")
      .findOne({ id: /^BH\d{3}$/ })
      .sort({ id: -1 })
      .select("id");

    const lastNumber = lastRecord
      ? parseInt(lastRecord.id.substring(2), 10)
      : 0;

    this.id = `BH${String(lastNumber + 1).padStart(3, "0")}`;
  }
});

const BusinessHistory = mongoose.model(
  "BusinessHistory",
  businessHistorySchema
);

export default BusinessHistory;

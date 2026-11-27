import mongoose from "mongoose";

const importedBusinessHistorySchema = new mongoose.Schema(
  {
    // associateID: {
    //   type: mongoose.Schema.Types.ObjectId,
    //   ref: "User",
    //   required: true,
    //   index: true,
    // },
    associateID: { type: String, required: true, trim: true, uppercase: true, index: true },
    businessAmount: { type: Number, required: true, min: 0 },
    businessValue: { type: Number, required: true, min: 0 },
    businessDate: { type: Date, required: true },
    businessStatus: {
      type: String,
      enum: ["Pending", "Approved", "Rejected", "Cancelled"],
      default: "Approved",
    },
    businessSource: {
      type: String,
      enum: ["api", "manual", "import"],
      default: "import",
      required: true,
      trim: true,
    },
    businessCategory: {
      type: String,
      enum: ["VNEX Herbal", "VNEX Mart", "VNEX Travels", "Bandhan", "Beema Bazaar"],
      required: true,
      trim: true,
    },
    importBatchID: { type: String, required: true, index: true },
    excelFileName: { type: String, default: null },
    excelFileData: { type: Buffer, default: null },
    excelMimeType: { type: String, default: null },
    // createdBy: {
    //   type: mongoose.Schema.Types.ObjectId,
    //   ref: "Employee",
    //   required: true,
    // },
    // createdByCode: { type: String, required: true, trim: true, uppercase: true },
    createdBy: { type: String, default: "", trim: true },
    creditDate: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const ImportedBusinessHistory = mongoose.model(
  "ImportedBusinessHistory",
  importedBusinessHistorySchema
);

export default ImportedBusinessHistory;


import mongoose from "mongoose";

const businessImportBatchSchema = new mongoose.Schema(
  {
    importBatchID: {
      type: String,
      required: true,
      unique: true,
    },

    excelFileName: {
      type: String,
      required: true,
    },

    excelFileData: {
      type: Buffer,
      default: null,
    },

    excelMimeType: {
      type: String,
      default: null,
    },

    businessCategory: {
      type: String,
      required: true,
    },

    totalBusinessAmount: {
      type: Number,
      default: 0,
    },

    totalBusinessValue: {
      type: Number,
      default: 0,
    },

    totalRecords: {
      type: Number,
      default: 0,
    },

    // createdBy: {
    //   type: mongoose.Schema.Types.ObjectId,
    //   ref: "Employee",
    //   required: true,
    // },
    // createdByCode: { type: String, required: true, trim: true, uppercase: true },
    createdBy: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

const BusinessImportBatch = mongoose.model(
  "BusinessImportBatch",
  businessImportBatchSchema
);

export default BusinessImportBatch;

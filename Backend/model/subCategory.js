// import { Schema } from "mongoose";

// const subCategory=new Schema({
//     "title":{
//         type:String,
//         required:true
//     },
//     "description":{
//         type:String,
//         required:true
//     },
//     "image":{
//         type:String,
//         required:true
//     },
     
//     createdAt: {
//         type: Date,
//         default: Date.now
//     },
//     createdBy: {
//         type: String,
//         trim: true,
//         default: ""
//     },
//     updatedBy: {
//         type: String,
//         trim: true,
//         default: ""
//     },
//     status: {
//         type: String,
//         enum: ["Active", "Inactive"],
//         default: "Active",
//         required: true
//     }
// })




import mongoose, { Schema } from "mongoose";
import Counter from "./counter.js";

const subCategorySchema = new Schema(
  {
    subCategoryID: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true
    },

    // Reference to Category
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "category",
      required: true
    },

    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true,
      trim: true
    },

    image: {
      type: String,
      required: true
    },

    createdBy: {
      type: String,
      trim: true,
      default: ""
    },

    updatedBy: {
      type: String,
      trim: true,
      default: ""
    },

    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
      required: true
    }
  },
  {
    timestamps: true
  }
);


// Automatically Generate SubCategory ID
subCategorySchema.pre("validate", async function () {
  if (!this.isNew || this.subCategoryID) return;

  let candidate;

  do {
    const counter = await Counter.findOneAndUpdate(
      { name: "subCategoryID" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );

    candidate = `SCID${String(counter.seq).padStart(3, "0")}`;

  } while (
    await this.constructor.exists({
      subCategoryID: candidate
    })
  );

  this.subCategoryID = candidate;
});


export default mongoose.model("subCategory", subCategorySchema);

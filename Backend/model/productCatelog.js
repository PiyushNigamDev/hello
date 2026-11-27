// import { Schema } from "mongoose";

// const productCatelog=new Schema({
//     productID:{
//         type:String,
//         required:true,
//         trim:true,
//         uppercase:true,
//         unique:true
//     },
//     pro_Name:{
//         type:String,
//         required:true,

//     },
//     pro_description:{
//         type:String,
//         required:true
//     },
//     pro_quantity:{
// type:String,
// required:true
//     },
//     pro_price:{
//         type:Number,
//         required:true
//     },
//     image:{
//         type:String,
//         required:true
//     }
// })









import mongoose, { Schema } from "mongoose";
import Counter from "./counter.js";

const productCatelog = new Schema(
  {
    productID: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true
    },

    pro_Name: {
      type: String,
      required: true,
      trim: true
    },

    pro_description: {
      type: String,
      required: true,
      trim: true
    },

    category: {
      type: Schema.Types.ObjectId,
      ref: "category",
      required: true
    },

    subCategory: {
      type: Schema.Types.ObjectId,
      ref: "subCategory",
      required: true
    },
    pro_mrp: {
      type: Number,
      required: true
    },

    pro_selling_price: {
      type: Number,
      required: true
    },

    pro_quantity: {
  type: String,
  required: true,
  trim: true
},

    image: {
      type: String,
      required: true
    },

    images: {
  type: [String],
  required: true,
  validate: {
    validator: function (value) {
      return value.length === 3;
    },
    message: "Exactly 3 product images are required"
  }
},

    specifications: {
      type: String,
      trim: true,
      default: ""
    },

    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active"
    },
    brand:{
type:Schema.Types.ObjectId,
ref:"brand",
required:true
    },
    sku:{
type:String,
required:true,
unique:true,
trim:true,
uppercase:true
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
  { timestamps: true }
);

productCatelog.pre("validate", async function () {
  if (!this.isNew || this.productID) return;

  const counter = await Counter.findOneAndUpdate(
    { name: "productID" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.productID = `PID${String(counter.seq).padStart(4, "0")}`;
});

export default mongoose.model("product", productCatelog);

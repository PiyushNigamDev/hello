import mongoose, { Schema } from "mongoose";
import Counter from "./counter.js";

const categoryMaster=new Schema({
    categoryID: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        uppercase: true
    },
    "title":{
        type:String,
        required:true
    },
    "description":{
type:String,
required:true
    },
    image:{
        type:String,
        required:true
    },
    createdAt: {
        type: Date,
        default: Date.now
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
})

categoryMaster.pre("validate", async function () {
    if (!this.isNew || this.categoryID) return;

    let candidate;
    do {
        const counter = await Counter.findOneAndUpdate(
            { name: "categoryID" },
            { $inc: { seq: 1 } },
            { new: true, upsert: true }
        );
        candidate = `CID${String(counter.seq).padStart(3, "0")}`;
    } while (await this.constructor.exists({ categoryID: candidate }));

    this.categoryID = candidate;
});

export default mongoose.model("category",categoryMaster);

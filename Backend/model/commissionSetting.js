
import mongoose, { Schema } from "mongoose";
import Counter from "./counter.js";

const commissionSettingSchema = new Schema(
    {
        comm_id: {
            type: String,
            required: true,
            unique: true
        },

        comm_companyname: {
            type: String,
            required: true,
            trim: true
        },

        comm_Percentage: {
            type: Number,
            required: true,
            min: 0,
            max: 100
        }
    },
    {
        timestamps: true
    }
);

// Auto Generate Commission ID
commissionSettingSchema.pre("save", async function () {

    if (!this.isNew || this.comm_id) {
        return;
    }

    const counter = await Counter.findOneAndUpdate(
        { name: "commissionID" },
        { $inc: { seq: 1 } },
        { new: true, upsert: true }
    );

    this.comm_id = `COMM${counter.seq.toString().padStart(4, "0")}`;
});

export default mongoose.model(
    "commissionSetting",
    commissionSettingSchema
);

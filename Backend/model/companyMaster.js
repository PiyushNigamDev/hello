
import mongoose, { Schema } from "mongoose";
import Counter from "./counter.js";

const companyMasterSchema = new Schema(
    {
        com_id: {
            type: String,
            unique: true
        },

        com_name: {
            type: String,
            required: true,
            trim: true
        },

        com_logo: {
            type: String,
            required: true
        },

        com_gstno: {
            type: String,
            required: true,
            unique: true,
            uppercase: true,
            trim: true,
            match: [
                /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/,
                "Please enter a valid GST number"
            ]
        },

        com_address: {
            type: String,
            required: true,
            trim: true
        },

        com_pan: {
            type: String,
            required: true,
            uppercase: true,
            trim: true,
            match: [
                /^[A-Z]{5}[0-9]{4}[A-Z]$/,
                "Please enter a valid PAN number"
            ]
        }
    },
    {
        timestamps: true
    }
);

// Auto Generate Company ID
companyMasterSchema.pre("save", async function () {

    if (!this.isNew || this.com_id) {
        return;
    }

    const counter = await Counter.findOneAndUpdate(
        { name: "companyID" },
        { $inc: { seq: 1 } },
        { new: true, upsert: true }
    );

    this.com_id = `CO${String(counter.seq).padStart(5, "0")}`;
});

const companyMaster = mongoose.model(
    "companyMaster",
    companyMasterSchema
);

export default companyMaster;

// import mongoose, { Schema } from "mongoose";
// import bcrypt from bcrypt;
// const EmpSchema=new Schema({
//     empCode:{
//         type:String,
//         required:true,
//         unique:true
//     },

//     empName:{
//         type:String,
//         required:true
//     },
//     gender: { type: String, required: true, enum: ["male", "female", "others"] },
//     relationType: { type: String, required: true, enum: ["Son of", "Daughter of", "Wife of"] },
//     relationName: { type: String, required: true, trim: true },
// empMobile:{
//     type:String,
//     required:true
// },
// empEmail:{
//     type:String,
//     required:true
// },
// empAadhaar:{
//     type:Number,
//     required:true,
//     maxLength:12,
//     minLength:12
// },
// empPan:{
//         type:String,
//         required:true,
//         unique:true,
//         sparse:true,
//         uppercase:true,
//         match:/^[A-Z]{5}[0-9]{4}[A-Z]$/
//     },
//         photo: { type: String, default: "" },
// dob: { type: Date },
//     fullAddress: { type: String, trim: true },
//     state: { type: String, trim: true },
//     district: { type: String, trim: true },
//     city: { type: String, trim: true },
//     pincode: { type: String, trim: true, maxlength: 10 },
//     bankAccountNumber: { type: String, trim: true },
//     bankName: { type: String, trim: true },
//     branchName: { type: String, trim: true },
//     accountType: { type: String, trim: true },
//     ifscCode: { type: String, trim: true, uppercase: true },
//     nomineeName: { type: String, trim: true },
//     nomineeMobile: { type: String, trim: true, maxlength: 15 },
//     nomineeRelation: { type: String, trim: true },
//     nomineeDob: { type: Date },
//     salary: { type: Number, min: 0 },
//     memberType: { type: String, trim: true, enum: ["Admin","Manager", "Staff"] },
//     dateOfOperation: { type: Date },
//     type: {
//     type: Number,
//     enum: [1, 3, 4],
//     required: true
// },
//     status: { type: String, enum: ["Active", "Inactive", "Resigned", "Terminated"], default: "Active", required: true },
//     password: {
//     type: String,
//     required: true,
//     select: false
// },

// },

// {
//     timestamps:true

// })

// EmpSchema.pre("save", async function () {
//     if (!this.isModified("password")) return;

//     this.password = await bcrypt.hash(this.password, 12);
// });
// EmpSchema.methods.comparePassword = function (plain) {
//   return bcrypt.compare(plain, this.password);
// };
// export default mongoose.model("Employee", EmpSchema);





import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";
import Counter from "../model/counter.js";
// Single source of truth: member type -> numeric role used by login and dashboards
export const typeByMember = { Admin: 1, Manager: 3, Staff: 4 };

const EmpSchema = new Schema(
    {
        empCode: { type: String, required: true, unique: true },
        createdBy: { type: String, trim: true, default: "" },
        empName: { type: String, required: true, trim: true },
        gender: { type: String, required: true, enum: ["male", "female", "others"] },
        relationType: { type: String, required: true, enum: ["Son of", "Daughter of", "Wife of"] },
        relationName: { type: String, required: true, trim: true },

        // NOTE: unique indexes below fail to build if duplicate data already exists.
        // Clean duplicates first, or remove "unique" for that field.
        empMobile: { type: String, required: true, trim: true, unique: true, match: /^[0-9]{10}$/ },
        empEmail: { type: String, required: true, trim: true, lowercase: true, unique: true },

        // Number fields ignore maxLength/minLength, so use min/max for a 12-digit value
        empAadhaar: { type: Number, required: true, unique: true, min: 100000000000, max: 999999999999 },
        empPan: {
            type: String,
            required: true,
            unique: true,
            sparse: true,
            uppercase: true,
            match: /^[A-Z]{5}[0-9]{4}[A-Z]$/,
        },

        photo: { type: String, default: "" },
        dob: { type: Date },
        fullAddress: { type: String, trim: true },
        state: { type: String, trim: true },
        district: { type: String, trim: true },
        city: { type: String, trim: true },
        pincode: { type: String, trim: true, maxlength: 10 },

        bankAccountNumber: { type: String, trim: true },
        bankName: { type: String, trim: true },
        branchName: { type: String, trim: true },
        accountType: { type: String, trim: true },
        ifscCode: { type: String, trim: true, uppercase: true },

        nomineeName: { type: String, trim: true },
        nomineeMobile: { type: String, trim: true, maxlength: 15 },
        nomineeRelation: { type: String, trim: true },
        nomineeDob: { type: Date },

        salary: { type: Number, min: 0 },
        memberType: { type: String, trim: true, enum: Object.keys(typeByMember) },
        dateOfOperation: { type: Date },

        // 1 = Admin, 3 = Manager, 4 = Staff (2 = Associate has its own login and collection)
        type: { type: Number, enum: [1, 3, 4], required: true },

        status: {
            type: String,
            enum: ["Active", "Inactive", "Resigned", "Terminated"],
            default: "Active",
            required: true,
        },

        password: { type: String, required: true, select: false },
    },
    { timestamps: true }
);

// Keep `type` in sync with `memberType` on every save/create
EmpSchema.pre("validate", async function () {
    if (this.memberType && typeByMember[this.memberType]) {
        this.type = typeByMember[this.memberType];
    }
});

// Hash the password only when it was set or changed
EmpSchema.pre("save", async function () {
    if (!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password, 12);
});

EmpSchema.methods.comparePassword = function (plain) {
    return bcrypt.compare(plain, this.password);
};

// Never leak the hash if a document is ever serialised
EmpSchema.set("toJSON", {
    transform: (_doc, ret) => {
        delete ret.password;
        return ret;
    },
});

export default mongoose.model("Employee", EmpSchema);
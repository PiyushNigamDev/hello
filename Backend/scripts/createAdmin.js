import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../config/Database.js";
import Employee from "../model/Employee.js";
import Counter from "../model/counter.js";

dotenv.config();

const required = [
  "INITIAL_ADMIN_NAME",
  "INITIAL_ADMIN_EMAIL",
  "INITIAL_ADMIN_PASSWORD",
  "INITIAL_ADMIN_MOBILE",
  "INITIAL_ADMIN_PAN",
  "INITIAL_ADMIN_AADHAAR",
  "INITIAL_ADMIN_GENDER",
  "INITIAL_ADMIN_RELATION_TYPE",
  "INITIAL_ADMIN_RELATION_NAME",
];

const missing = required.filter((key) => !String(process.env[key] ?? "").trim());
if (missing.length) {
  console.error(`Missing required Backend/.env settings: ${missing.join(", ")}`);
  process.exit(1);
}

const email = process.env.INITIAL_ADMIN_EMAIL.trim().toLowerCase();
const mobile = process.env.INITIAL_ADMIN_MOBILE.trim();
const pan = process.env.INITIAL_ADMIN_PAN.trim().toUpperCase();
const aadhaar = process.env.INITIAL_ADMIN_AADHAAR.trim();
const gender = process.env.INITIAL_ADMIN_GENDER.trim().toLowerCase();
const relationType = process.env.INITIAL_ADMIN_RELATION_TYPE.trim();
const password = process.env.INITIAL_ADMIN_PASSWORD;

if (!/^\S+@\S+\.\S+$/.test(email)) throw new Error("INITIAL_ADMIN_EMAIL must be a valid email address.");
if (password.length < 8) throw new Error("INITIAL_ADMIN_PASSWORD must be at least 8 characters.");
if (!/^\d{10}$/.test(mobile)) throw new Error("INITIAL_ADMIN_MOBILE must contain 10 digits.");
if (!/^[A-Z]{5}\d{4}[A-Z]$/.test(pan)) throw new Error("INITIAL_ADMIN_PAN must use the format ABCDE1234F.");
if (!/^[1-9]\d{11}$/.test(aadhaar)) throw new Error("INITIAL_ADMIN_AADHAAR must contain 12 digits.");
if (!["male", "female", "others"].includes(gender)) throw new Error("INITIAL_ADMIN_GENDER must be male, female, or others.");
if (!["Son of", "Daughter of", "Wife of"].includes(relationType)) throw new Error("INITIAL_ADMIN_RELATION_TYPE must be Son of, Daughter of, or Wife of.");

try {
  await connectDB();


  console.log("Database:", mongoose.connection.name);
console.log("Host:", mongoose.connection.host);
console.log("Collection:", Employee.collection.name);

const admins = await Employee.find({ type: 1 })
  .select("empName empEmail empCode type")
  .lean();

console.log("Existing Admins:", admins);



  if (await Employee.exists({ type: 1 })) {
    throw new Error("An Admin account already exists. No account was created.");
  }

  const duplicate = await Employee.findOne({
    $or: [
      { empEmail: email },
      { empMobile: mobile },
      { empPan: pan },
      { empAadhaar: Number(aadhaar) },
    ],
  }).select("empEmail").lean();
  if (duplicate) throw new Error("One of the supplied email, mobile, PAN, or Aadhaar values is already in use.");

  let empCode;
  do {
    const counter = await Counter.findOneAndUpdate(
      { name: "employeeCode" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );
    empCode = `VIE${String(counter.seq).padStart(5, "0")}`;
  } while (await Employee.exists({ empCode }));

  const admin = await Employee.create({
    empCode,
    empName: process.env.INITIAL_ADMIN_NAME.trim(),
    gender,
    relationType,
    relationName: process.env.INITIAL_ADMIN_RELATION_NAME.trim(),
    empMobile: mobile,
    empEmail: email,
    empAadhaar: Number(aadhaar),
    empPan: pan,
    memberType: "Admin",
    type: 1,
    status: "Active",
    password,
  });

  console.log(`Initial Admin created: ${admin.empEmail} (${admin.empCode}).`);
} finally {
  await mongoose.disconnect();
}
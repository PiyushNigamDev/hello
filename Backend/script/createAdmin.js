
import mongoose from "mongoose";
import Employee, { typeByMember } from "../model/Employee.js";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
    path: path.resolve(__dirname, "../.env")
});

console.log("MongoDB URL available:", Boolean(process.env.MONGO_DB_URL)); 
// import dotenv from "dotenv";

dotenv.config({ path: "../.env" });
const createAdmin = async () => {
    try {
        // Connect to the production MongoDB Atlas database
        await mongoose.connect(process.env.MONGO_DB_URL);

        console.log("Connected to MongoDB Atlas");

        const email = process.env.INITIAL_ADMIN_EMAIL?.toLowerCase();

        // Check whether Admin already exists
        const existingAdmin = await Employee.findOne({
            empEmail: email
        });

        if (existingAdmin) {
            if (existingAdmin.type === 1) {
                console.log("Admin already exists!");
                console.log("Employee Code:", existingAdmin.empCode);
                return;
            }

            throw new Error("This email belongs to another employee.");
        }

        const aadhaar = process.env.INITIAL_ADMIN_AADHAAR;
        const mobile = process.env.INITIAL_ADMIN_MOBILE;

        if (!/^\d{12}$/.test(aadhaar || "")) {
            throw new Error("Invalid Aadhaar number");
        }

        if (!/^\d{10}$/.test(mobile || "")) {
            throw new Error("Invalid mobile number");
        }

        // Generate next VIE employee code
        const employees = await Employee.find({
            empCode: /^VIE\d+$/
        }).select("empCode").lean();

        let maxNumber = 0;

        for (const emp of employees) {
            const match = emp.empCode.match(/^VIE(\d+)$/);

            if (match) {
                maxNumber = Math.max(maxNumber, Number(match[1]));
            }
        }

        const empCode = `VIE${String(maxNumber + 1).padStart(5, "0")}`;

        // Create Admin
        const admin = await Employee.create({
            empCode,
            createdBy: "",
            empName: process.env.INITIAL_ADMIN_NAME,
            gender: process.env.INITIAL_ADMIN_GENDER,
            relationType: process.env.INITIAL_ADMIN_RELATION_TYPE,
            relationName: process.env.INITIAL_ADMIN_RELATION_NAME,
            empMobile: mobile,
            empEmail: email,
            empPan: process.env.INITIAL_ADMIN_PAN,
            empAadhaar: Number(aadhaar),
            memberType: "Admin",
            type: 1,
            status: "Active",
            password: process.env.INITIAL_ADMIN_PASSWORD
        });

        console.log("Admin created successfully!");
        console.log("Employee Code:", admin.empCode);

    } catch (error) {
        console.error("Admin creation failed:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();

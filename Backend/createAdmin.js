// import mongoose from "mongoose";
// import bcrypt from "bcryptjs";
// import dotenv from "dotenv";
// import User from "./models/User.js";

// dotenv.config();

// const createAdmin = async () => {
//   try {
//     await mongoose.connect(process.env.MONGO_DB_URL);

//     console.log("MongoDB Atlas Connected!");

//     const email = "admin@example.com";

//     const existingAdmin = await User.findOne({ email });

//     if (existingAdmin) {
//       console.log("Admin already exists!");
//       return;
//     }

//     const hashedPassword = await bcrypt.hash("Admin@12345", 10);

//     await User.create({
//       name: "Admin",
//       email: email,
//       password: hashedPassword,
//       role: "admin"
//     });

//     console.log("Admin created successfully!");

//   } catch (error) {
//     console.error("Error creating admin:", error.message);

//   } finally {
//     await mongoose.disconnect();
//   }
// };

// createAdmin();

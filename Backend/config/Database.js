import mongoose from "mongoose";

const connectDB = async () => {
  const mongoUri = process.env.MONGO_DB_URL;
  if (!mongoUri) {
    throw new Error("MONGO_DB_URL is not configured.");
  }

  const mongoHost = new URL(mongoUri).hostname.toLowerCase();
  if (process.env.RENDER === "true" && ["localhost", "127.0.0.1", "::1"].includes(mongoHost)) {
    throw new Error("MONGO_DB_URL points to localhost. Configure a hosted MongoDB connection string in Render.");
  }

  try {
    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 10000 });
    console.log("Database connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    throw error;
  }
};

export default connectDB;
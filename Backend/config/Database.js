import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const connect = await mongoose.connect(process.env.MONGO_DB_URL);
        console.log("Database connected successfully");
    } catch (err) {
        console.log("Database connection failed:", err.message);
        process.exit(1);
    }
};

export default connectDB;
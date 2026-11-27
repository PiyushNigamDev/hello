import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/Database.js";
import router from "./Router/route.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: "3mb" }));
app.use(express.urlencoded({ extended: true }));
app.use("/api", router);

app.get("/", (_req, res) => {
  res.send("backend is running");
});

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Backend is listening on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed because MongoDB is unavailable:", error.message);
    process.exit(1);
  }
};

startServer();

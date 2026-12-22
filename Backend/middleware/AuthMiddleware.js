import jwt from "jsonwebtoken";
import mongoose from "mongoose";
// CHECK USER LOGIN
export const AuthMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        status: false,
        message: "Please login first.",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log("DECODED TOKEN:", decoded);
console.log("MONGODB ID:", decoded.id);
console.log(
  "IS VALID OBJECT ID:",
  mongoose.Types.ObjectId.isValid(decoded.id)
);

req.user = decoded;
    console.log("REQ USER:", req.user);

    next();

  } catch (error) {
    console.log("JWT ERROR:", error.message);

    return res.status(401).json({
      status: false,
      message: "Invalid or expired token.",
    });
  }
};
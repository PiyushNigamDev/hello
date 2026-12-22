
import UserModel from "../model/user.model.js";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
// =====================================
// REGISTER NEW USER
// =====================================

export const RegisterUser = async (req, res) => {
  try {
    const {
      fullName,
      email,
      contact,
      password,
      confirmPassword,
    } = req.body;

    // CHECK REQUIRED FIELDS
    if (
      !fullName ||
      !email ||
      !contact ||
      !password ||
      !confirmPassword
    ) {
      return res.status(400).json({
        status: false,
        message: "All fields are required.",
      });
    }

    // CHECK PASSWORD LENGTH
    if (password.length < 8) {
      return res.status(400).json({
        status: false,
        message: "Password must contain at least 8 characters.",
      });
    }

    // CHECK PASSWORD MATCH
    if (password !== confirmPassword) {
      return res.status(400).json({
        status: false,
        message: "Password and Confirm Password do not match.",
      });
    }

    // CHECK CONTACT NUMBER
    if (!/^[0-9]{10}$/.test(contact)) {
      return res.status(400).json({
        status: false,
        message: "Please enter a valid 10-digit contact number.",
      });
    }

    // CHECK EMAIL FORMAT
    const normalizedEmail = email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return res.status(400).json({
        status: false,
        message: "Please enter a valid email address.",
      });
    }

    // CHECK DUPLICATE EMAIL
    const existingUser = await UserModel.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        status: false,
        message: "This email address is already registered.",
      });
    }

    // CREATE NEW USER
    const newUser = new UserModel({
      fullName: fullName.trim(),
      email: normalizedEmail,
      contact,
      password,
    });

    // SAVE USER
    await newUser.save();

    // SUCCESS RESPONSE
    return res.status(201).json({
      status: true,
      message: "Registration successful!",
      data: {
        userID: newUser.userID,
        fullName: newUser.fullName,
        email: newUser.email,
        contact: newUser.contact,
        role: newUser.role,
        status: newUser.status,
      },
    });

  } catch (error) {
    console.error("Registration Error:", error);

    // HANDLE DUPLICATE KEY ERROR
    if (error.code === 11000) {
      return res.status(409).json({
        status: false,
        message: "Email or User ID already exists. Please try again.",
      });
    }

    return res.status(500).json({
      status: false,
      message: "Internal server error during registration.",
      error: error.message,
    });
  }
};


   
 
// =====================================
// USER LOGIN
// =====================================

export const LoginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // CHECK REQUIRED FIELDS
    if (!email || !password) {
      return res.status(400).json({
        status: false,
        message: "Email and password are required.",
      });
    }

    // FIND USER BY EMAIL
    const user = await UserModel.findOne({
      email: email.trim().toLowerCase(),
    }).select("+password");

    if (!user) {
      return res.status(401).json({
        status: false,
        message: "Invalid email or password.",
      });
    }

    // CHECK USER STATUS
    if (user.status !== "Active") {
      return res.status(403).json({
        status: false,
        message: "Your account is inactive. Please contact support.",
      });
    }

    // COMPARE PASSWORD
    const isPasswordMatch = await user.comparePassword(password);

    if (!isPasswordMatch) {
      return res.status(401).json({
        status: false,
        message: "Invalid email or password.",
      });
    }

    // GENERATE JWT TOKEN
    const token = jwt.sign(
      {
        id: user._id,
        userID: user.userID,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || "7d",
      }
    );

    // SUCCESS RESPONSE
    return res.status(200).json({
      status: true,
      message: "Login successful!",
      token,
      data: {
        _id: user._id,
        userID: user.userID,
        fullName: user.fullName,
        email: user.email,
        contact: user.contact,
        role: user.role,
        status: user.status,
      },
    });

  } catch (error) {
    console.error("Login Error:", error);

    return res.status(500).json({
      status: false,
      message: "Internal server error during login.",
    });
  }
};


// =====================================
// GET ALL USERS
// =====================================

export const GetAllUsers = async (req, res) => {
  try {
    const {
      search = "",
      status = "",
      page = 1,
      limit = 20,
    } = req.query;

    const currentPage = Math.max(1, Number(page) || 1);
    const perPage = Math.min(20, Math.max(1, Number(limit) || 20));

    const filter = {};

    // SEARCH USERS
    if (search.trim()) {
      const searchRegex = new RegExp(
        search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        "i"
      );

      filter.$or = [
        { userID: searchRegex },
        { fullName: searchRegex },
        { email: searchRegex },
        { contact: searchRegex },
      ];
    }

    // FILTER BY STATUS
    if (status && ["Active", "Inactive"].includes(status)) {
      filter.status = status;
    }

    const [users, totalUsers, totalActive, totalInactive] =
      await Promise.all([
        UserModel.find(filter)
          .select("-password")
          .sort({ createdAt: -1 })
          .skip((currentPage - 1) * perPage)
          .limit(perPage),

        UserModel.countDocuments(filter),

        UserModel.countDocuments({
          ...filter,
          status: "Active",
        }),

        UserModel.countDocuments({
          ...filter,
          status: "Inactive",
        }),
      ]);

    return res.status(200).json({
      status: true,
      message: "Users fetched successfully.",
      data: users,
      summary: {
        totalUsers,
        totalActive,
        totalInactive,
      },
      pagination: {
        currentPage,
        totalPages: Math.ceil(totalUsers / perPage),
        totalUsers,
        limit: perPage,
      },
    });

  } catch (error) {
    console.error("Get All Users Error:", error);

    return res.status(500).json({
      status: false,
      message: "Unable to fetch users.",
    });
  }
};


// =====================================
// GET USER BY MONGODB ID
// =====================================

export const GetUserById = async (req, res) => {
  try {
    const { id } = req.params;

    // CHECK VALID MONGODB ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: false,
        message: "Invalid user ID.",
      });
    }

    const user = await UserModel.findById(id).select("-password");

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found.",
      });
    }

    return res.status(200).json({
      status: true,
      message: "User fetched successfully.",
      data: user,
    });

  } catch (error) {
    console.error("Get User By ID Error:", error);

    return res.status(500).json({
      status: false,
      message: "Unable to fetch user.",
    });
  }
};

// UPDATE USER
export const UpdateUser = async (req, res) => {
  try {
    const updatedUser = await UserModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({
        status: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      status: true,
      message: "User updated successfully",
      data: updatedUser,
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};
// =====================================
// GET USER BY VH USER ID
// =====================================

export const GetUserByUserID = async (req, res) => {
  try {
    const { userID } = req.params;

    const user = await UserModel.findOne({
      userID: userID.toUpperCase(),
    }).select("-password");

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found.",
      });
    }

    return res.status(200).json({
      status: true,
      message: "User fetched successfully.",
      data: user,
    });

  } catch (error) {
    console.error("Get User By UserID Error:", error);

    return res.status(500).json({
      status: false,
      message: "Unable to fetch user.",
    });
  }
};


import UserModel from "../model/user.model.js";
import mongoose from "mongoose";
// =====================================
// ADD ADDRESS - POST
// =====================================
export const AddAddress = async (req, res) => {
  try {
    const {
      fullName,
      contact,
      address,
      landmark,
      city,
      state,
      pincode,
      addressType,
    } = req.body;

    if (
      !fullName ||
      !contact ||
      !address ||
      !city ||
      !state ||
      !pincode
    ) {
      return res.status(400).json({
        status: false,
        message: "Please fill all required fields",
      });
    }

    const user = await UserModel.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found",
      });
    }

    const newAddress = {
      fullName,
      contact,
      address,
      landmark,
      city,
      state,
      pincode,
      addressType: addressType || "Home",
      isDefault: user.addresses.length === 0,
    };

    user.addresses.push(newAddress);
    await user.save();

    return res.status(201).json({
      status: true,
      message: "Address added successfully",
      data: user.addresses[user.addresses.length - 1],
    });

  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};


// =====================================
// GET ALL ADDRESSES - GET
// =====================================
export const GetAddresses = async (req, res) => {
  try {
    console.log("ADDRESS CONTROLLER USER:", req.user);
    console.log("ADDRESS CONTROLLER ID:", req.user?.id);

    const user = await UserModel.findById(req.user.id)
      .select("addresses");

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Addresses fetched successfully",
      data: user.addresses,
    });

  } catch (error) {
    console.error("GET ADDRESS ERROR:", error);

    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};


// =====================================
// GET ADDRESS BY ID - GET
// =====================================
export const GetAddressById = async (req, res) => {
  try {
    const { addressId } = req.params;

    const user = await UserModel.findById(req.user.id)
      .select("addresses");

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found",
      });
    }

    const address = user.addresses.id(addressId);

    if (!address) {
      return res.status(404).json({
        status: false,
        message: "Address not found",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Address fetched successfully",
      data: address,
    });

  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};


// =====================================
// UPDATE ADDRESS - PUT
// =====================================
export const UpdateAddress = async (req, res) => {
  try {
    const { addressId } = req.params;

    const user = await UserModel.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found",
      });
    }

    const savedAddress = user.addresses.id(addressId);

    if (!savedAddress) {
      return res.status(404).json({
        status: false,
        message: "Address not found",
      });
    }

    const allowedFields = [
      "fullName",
      "contact",
      "address",
      "landmark",
      "city",
      "state",
      "pincode",
      "addressType",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        savedAddress[field] = req.body[field];
      }
    });

    await user.save();

    return res.status(200).json({
      status: true,
      message: "Address updated successfully",
      data: savedAddress,
    });

  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};


// =====================================
// DELETE ADDRESS - DELETE
// =====================================
export const DeleteAddress = async (req, res) => {
  try {
    const { addressId } = req.params;

    const user = await UserModel.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found",
      });
    }

    const savedAddress = user.addresses.id(addressId);

    if (!savedAddress) {
      return res.status(404).json({
        status: false,
        message: "Address not found",
      });
    }

    savedAddress.deleteOne();

    await user.save();

    return res.status(200).json({
      status: true,
      message: "Address deleted successfully",
    });

  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

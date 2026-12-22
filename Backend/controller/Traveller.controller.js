import UserModel from "../model/user.model.js";

// ADD TRAVELLER
export const AddTraveller = async (req, res) => {
  try {
    const {
      fullName,
      gender,
      dateOfBirth,
      travellerType,
      nationality,
      passportNumber,
      passportExpiryDate,
    } = req.body;

    if (!fullName || !gender || !dateOfBirth || !travellerType) {
      return res.status(400).json({
        status: false,
        message: "Please provide all required traveller details.",
      });
    }

    const user = await UserModel.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found.",
      });
    }

    user.travellers.push({
      fullName,
      gender,
      dateOfBirth,
      travellerType,
      nationality: nationality || "Indian",
      passportNumber: passportNumber || "",
      passportExpiryDate: passportExpiryDate || null,
    });

    await user.save();

    return res.status(201).json({
      status: true,
      message: "Traveller added successfully.",
      data: user.travellers[user.travellers.length - 1],
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

// GET ALL TRAVELLERS
export const GetTravellers = async (req, res) => {
  try {
    const user = await UserModel.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found.",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Travellers fetched successfully.",
      data: user.travellers,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

// GET SINGLE TRAVELLER
export const GetTravellerById = async (req, res) => {
  try {
    const user = await UserModel.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found.",
      });
    }

    const traveller = user.travellers.id(req.params.travellerId);

    if (!traveller) {
      return res.status(404).json({
        status: false,
        message: "Traveller not found.",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Traveller fetched successfully.",
      data: traveller,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

// UPDATE TRAVELLER
export const UpdateTraveller = async (req, res) => {
  try {
    const user = await UserModel.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found.",
      });
    }

    const traveller = user.travellers.id(req.params.travellerId);

    if (!traveller) {
      return res.status(404).json({
        status: false,
        message: "Traveller not found.",
      });
    }

    const allowedFields = [
      "fullName",
      "gender",
      "dateOfBirth",
      "travellerType",
      "nationality",
      "passportNumber",
      "passportExpiryDate",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        traveller[field] = req.body[field];
      }
    });

    await user.save();

    return res.status(200).json({
      status: true,
      message: "Traveller updated successfully.",
      data: traveller,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

// DELETE TRAVELLER
export const DeleteTraveller = async (req, res) => {
  try {
    const user = await UserModel.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found.",
      });
    }

    const traveller = user.travellers.id(req.params.travellerId);

    if (!traveller) {
      return res.status(404).json({
        status: false,
        message: "Traveller not found.",
      });
    }

    traveller.deleteOne();
    await user.save();

    return res.status(200).json({
      status: true,
      message: "Traveller deleted successfully.",
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};
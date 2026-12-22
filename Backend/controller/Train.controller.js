
import mongoose from "mongoose";
import TrainModel from "../model/Train.model.js";

// ======================================
// ADD TRAIN (POST)
// ======================================

export const AddTrain = async (req, res) => {
  try {
    const newTrain = await TrainModel.create(req.body);

    return res.status(201).json({
      status: true,
      message: "Train added successfully",
      data: newTrain,
    });
  } catch (error) {
    console.error("Add Train Error:", error);

    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

// ======================================
// GET ALL TRAINS (GET)
// ======================================

export const GetAllTrains = async (req, res) => {
  try {
    const {
      search = "",
      status = "",
      page = 1,
      limit = 20,
    } = req.query;

    const currentPage = Math.max(1, Number(page) || 1);
    const pageLimit = Math.min(20, Math.max(1, Number(limit) || 20));

    const query = {};

    if (status) {
      query.status = status;
    }

    if (search.trim()) {
      const searchRegex = new RegExp(
        search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        "i"
      );

      query.$or = [
        { trainID: searchRegex },
        { trainNumber: searchRegex },
        { trainName: searchRegex },
        { fromStation: searchRegex },
        { toStation: searchRegex },
      ];
    }

    const totalTrains = await TrainModel.countDocuments(query);

    const trains = await TrainModel.find(query)
      .sort({ createdAt: -1 })
      .skip((currentPage - 1) * pageLimit)
      .limit(pageLimit);

    const totalActive = await TrainModel.countDocuments({
      status: "Active",
    });

    const totalInactive = await TrainModel.countDocuments({
      status: "Inactive",
    });

    return res.status(200).json({
      status: true,
      message: "Trains fetched successfully",
      data: trains,
      summary: {
        totalTrains: await TrainModel.countDocuments(),
        totalActive,
        totalInactive,
      },
      pagination: {
        totalTrains,
        currentPage,
        totalPages: Math.ceil(totalTrains / pageLimit),
        limit: pageLimit,
      },
    });
  } catch (error) {
    console.error("Get All Trains Error:", error);

    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

// ======================================
// GET SINGLE TRAIN BY ID (GET)
// ======================================

export const GetTrainById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: false,
        message: "Invalid train ID",
      });
    }

    const train = await TrainModel.findById(id);

    if (!train) {
      return res.status(404).json({
        status: false,
        message: "Train not found",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Train fetched successfully",
      data: train,
    });
  } catch (error) {
    console.error("Get Train Error:", error);

    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

// ======================================
// UPDATE TRAIN (PUT)
// ======================================

export const UpdateTrain = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: false,
        message: "Invalid train ID",
      });
    }

    const train = await TrainModel.findById(id);

    if (!train) {
      return res.status(404).json({
        status: false,
        message: "Train not found",
      });
    }

    // Preserve automatically generated Train ID
    const existingTrainID = train.trainID;

    Object.assign(train, req.body);

    train.trainID = existingTrainID;

    await train.save();

    return res.status(200).json({
      status: true,
      message: "Train updated successfully",
      data: train,
    });
  } catch (error) {
    console.error("Update Train Error:", error);

    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

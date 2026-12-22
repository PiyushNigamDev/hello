
import mongoose from "mongoose";
import ActivitiesModel from "../model/Activities.model.js";

// ========================================
// POST: ADD NEW ACTIVITY
// ========================================
export const AddActivity = async (req, res) => {
  try {
    const activity = await ActivitiesModel.create(req.body);

    return res.status(201).json({
      status: true,
      message: "Activity added successfully",
      data: activity,
    });
  } catch (error) {
    console.error("Add Activity Error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        status: false,
        message: "Activity ID already exists",
      });
    }

    return res.status(400).json({
      status: false,
      message: error.message || "Failed to add activity",
    });
  }
};

// ========================================
// GET: GET ALL ACTIVITIES
// Search + Status Filter + Pagination
// Maximum 20 records per page
// ========================================
export const GetAllActivities = async (req, res) => {
  try {
    const {
      search = "",
      status = "",
      page = 1,
      limit = 20,
    } = req.query;

    const currentPage = Math.max(1, parseInt(page) || 1);
    const pageLimit = Math.min(
      20,
      Math.max(1, parseInt(limit) || 20)
    );

    const skip = (currentPage - 1) * pageLimit;

    // Search filter
    const filter = {};

    if (search.trim()) {
      const searchRegex = new RegExp(
        search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        "i"
      );

      filter.$or = [
        { activityID: searchRegex },
        { activityName: searchRegex },
        { category: searchRegex },
        { destination: searchRegex },
        { location: searchRegex },
      ];
    }

    // Status filter
    if (status && ["Active", "Inactive"].includes(status)) {
      filter.status = status;
    }

    // Get activities and counts
    const [
      activities,
      totalActivities,
      totalActive,
      totalInactive,
    ] = await Promise.all([
      ActivitiesModel.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(pageLimit),

      ActivitiesModel.countDocuments(filter),

      ActivitiesModel.countDocuments({ status: "Active" }),

      ActivitiesModel.countDocuments({ status: "Inactive" }),
    ]);

    return res.status(200).json({
      status: true,
      message: "Activities fetched successfully",

      data: activities,

      summary: {
        totalActivities: await ActivitiesModel.countDocuments(),
        totalActive,
        totalInactive,
      },

      pagination: {
        currentPage,
        totalPages: Math.ceil(totalActivities / pageLimit),
        totalActivities,
        limit: pageLimit,
      },
    });
  } catch (error) {
    console.error("Get All Activities Error:", error);

    return res.status(500).json({
      status: false,
      message: error.message || "Failed to fetch activities",
    });
  }
};

// ========================================
// GET BY ID: GET SINGLE ACTIVITY
// ========================================
export const GetActivityById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: false,
        message: "Invalid activity ID",
      });
    }

    const activity = await ActivitiesModel.findById(id);

    if (!activity) {
      return res.status(404).json({
        status: false,
        message: "Activity not found",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Activity fetched successfully",
      data: activity,
    });
  } catch (error) {
    console.error("Get Activity By ID Error:", error);

    return res.status(500).json({
      status: false,
      message: error.message || "Failed to fetch activity",
    });
  }
};

// ========================================
// UPDATE: UPDATE EXISTING ACTIVITY
// ========================================
export const UpdateActivity = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: false,
        message: "Invalid activity ID",
      });
    }

    // Do not allow changing the generated activity ID
    const updateData = { ...req.body };
    delete updateData.activityID;
    delete updateData._id;
    delete updateData.createdAt;

    const updatedActivity = await ActivitiesModel.findByIdAndUpdate(
      id,
      { $set: updateData },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedActivity) {
      return res.status(404).json({
        status: false,
        message: "Activity not found",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Activity updated successfully",
      data: updatedActivity,
    });
  } catch (error) {
    console.error("Update Activity Error:", error);

    return res.status(400).json({
      status: false,
      message: error.message || "Failed to update activity",
    });
  }
};

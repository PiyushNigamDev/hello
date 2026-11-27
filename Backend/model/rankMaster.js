import mongoose from "mongoose";

const RankMasterSchema = new mongoose.Schema(
  {
    rank_id: {
      type: Number,
      required: true,
      unique: true,
    },

    rankName: {
      type: String,
      required: true,
      trim: true,
    },

    percentage_id: {
      type: Number,
      required: true,
      unique: true,
      min: 1,
    },

    rankPercentage: {
      type: Number,
      required: true,
      default: 4,
      min: 0,
      max: 100,
    },

    promotion_target: {
      type: String,
      required: false,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const RankMaster = mongoose.model("RankMaster", RankMasterSchema);

export default RankMaster;


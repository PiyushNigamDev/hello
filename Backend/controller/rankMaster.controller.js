// import RankMaster from "../model/rankMaster.js";

// const percentageMap = {
//   1: 4,
//   2: 5,
//   3: 6,
//   4: 7,
//   5: 8,
// };

// export const CreateRank = async (req, res) => {
//   try {
//     const {
//       rankName,
//       percentage_id,
//       promotion_target,
//     } = req.body;

//     if (
//       !rankName ||
//       !percentage_id ||
//       promotion_target === undefined
//     ) {
//       return res.status(400).json({
//         status: false,
//         message: "All fields are required",
//       });
//     }

//     const rankPercentage = percentageMap[percentage_id];

//     if (rankPercentage === undefined) {
//       return res.status(400).json({
//         status: false,
//         message: "Invalid percentage ID",
//       });
//     }

//     const latestRank = await RankMaster.findOne({})
//       .sort({ rank_id: -1 })
//       .select("rank_id")
//       .lean();
//     const rank_id = latestRank ? latestRank.rank_id + 1 : 1;

//     const existingRank = await RankMaster.findOne({
//       $or: [
//         { rank_id },
//         { percentage_id },
//       ],
//     });

//     if (existingRank) {
//       return res.status(400).json({
//         status: false,
//         message: "Rank ID or Percentage ID already exists",
//       });
//     }

//     const rank = await RankMaster.create({
//       rank_id,
//       rankName,
//       percentage_id,
//       rankPercentage,
//       promotion_target,
//     });

//     return res.status(201).json({
//       status: true,
//       message: "Rank created successfully",
//       data: rank,
//     });

//   } catch (error) {
//     return res.status(500).json({
//       status: false,
//       message: error.message,
//     });
//   }
// };


// export const GetAllRanks = async (req, res) => {
//   try {
//     const ranks = await RankMaster.find({})
//       .sort({ rank_id: 1 })
//       .lean();

//     return res.status(200).json({
//       status: true,
//       total: ranks.length,
//       data: ranks,
//     });

//   } catch (error) {
//     return res.status(500).json({
//       status: false,
//       message: error.message,
//     });
//   }
// };


// export const GetRankById = async (req, res) => {
//   try {
//     const rank = await RankMaster.findOne({
//       rank_id: Number(req.params.id),
//     });

//     if (!rank) {
//       return res.status(404).json({
//         status: false,
//         message: "Rank not found",
//       });
//     }

//     return res.status(200).json({
//       status: true,
//       data: rank,
//     });

//   } catch (error) {
//     return res.status(500).json({
//       status: false,
//       message: error.message,
//     });
//   }
// };


// export const UpdateRank = async (req, res) => {
//   try {
//     const {
//       rankName,
//       percentage_id,
//       promotion_target,
//     } = req.body;

//     const updateData = {};

//     if (rankName !== undefined) {
//       updateData.rankName = rankName;
//     }

//     if (percentage_id !== undefined) {
//       const rankPercentage = percentageMap[percentage_id];

//       if (rankPercentage === undefined) {
//         return res.status(400).json({
//           status: false,
//           message: "Invalid percentage ID",
//         });
//       }

//       updateData.percentage_id = percentage_id;
//       updateData.rankPercentage = rankPercentage;
//     }

//     if (promotion_target !== undefined) {
//       updateData.promotion_target = promotion_target;
//     }

//     const rank = await RankMaster.findOneAndUpdate(
//       { rank_id: Number(req.params.id) },
//       { $set: updateData },
//       { new: true, runValidators: true }
//     );

//     if (!rank) {
//       return res.status(404).json({
//         status: false,
//         message: "Rank not found",
//       });
//     }

//     return res.status(200).json({
//       status: true,
//       message: "Rank updated successfully",
//       data: rank,
//     });

//   } catch (error) {
//     return res.status(500).json({
//       status: false,
//       message: error.message,
//     });
//   }
// };


// export const DeleteRank = async (req, res) => {
//   try {
//     const rank = await RankMaster.findOneAndDelete({
//       rank_id: Number(req.params.id),
//     });

//     if (!rank) {
//       return res.status(404).json({
//         status: false,
//         message: "Rank not found",
//       });
//     }

//     return res.status(200).json({
//       status: true,
//       message: "Rank deleted successfully",
//     });

//   } catch (error) {
//     return res.status(500).json({
//       status: false,
//       message: error.message,
//     });
//   }
// };


// export const GetPercentageById = async (req, res) => {
//   try {
//     const percentage_id = Number(req.params.id);

//     const rankPercentage = percentageMap[percentage_id];

//     if (rankPercentage === undefined) {
//       return res.status(404).json({
//         status: false,
//         message: "Percentage ID not found",
//       });
//     }

//     return res.status(200).json({
//       status: true,
//       percentage_id,
//       rankPercentage,
//       display: `${rankPercentage}%`,
//     });

//   } catch (error) {
//     return res.status(500).json({
//       status: false,
//       message: error.message,
//     });
//   }
// };



















































import RankMaster from "../model/rankMaster.js";

const percentageMap = {
  1: 4,
  2: 5,
  3: 6,
  4: 7,
  5: 8,
};

export const CreateRank = async (req, res) => {
  try {
    const {
      rankName,
      rankPercentage: requestedRankPercentage,
      percentage_id,
      promotion_target,
    } = req.body;

    if (!rankName) {
      return res.status(400).json({
        status: false,
        message: "All fields are required",
      });
    }

    const rankPercentage = requestedRankPercentage === undefined
      ? percentageMap[percentage_id]
      : Number(requestedRankPercentage);

    if (!Number.isFinite(rankPercentage) || rankPercentage < 0) {
      return res.status(400).json({
        status: false,
        message: "Rank percentage must be a non-negative number",
      });
    }

    const latestRank = await RankMaster.findOne({})
      .sort({ rank_id: -1 })
      .select("rank_id")
      .lean();
    const rank_id = latestRank ? latestRank.rank_id + 1 : 1;
    const latestPercentage = await RankMaster.findOne({
      percentage_id: { $type: "number" },
    })
      .sort({ percentage_id: -1 })
      .select("percentage_id")
      .lean();
    const nextPercentageId = latestPercentage ? latestPercentage.percentage_id + 1 : 1;

    const rank = await RankMaster.create({
      rank_id,
      rankName,
      percentage_id: nextPercentageId,
      rankPercentage,
      promotion_target,
    });

    return res.status(201).json({
      status: true,
      message: "Rank created successfully",
      data: rank,
    });

  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};


export const GetAllRanks = async (req, res) => {
  try {
    const ranks = await RankMaster.find({})
      .sort({ rank_id: 1 })
      .lean();

    return res.status(200).json({
      status: true,
      total: ranks.length,
      data: ranks,
    });

  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};


export const GetRankById = async (req, res) => {
  try {
    const rank = await RankMaster.findOne({
      rank_id: Number(req.params.id),
    });

    if (!rank) {
      return res.status(404).json({
        status: false,
        message: "Rank not found",
      });
    }

    return res.status(200).json({
      status: true,
      data: rank,
    });

  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};


export const UpdateRank = async (req, res) => {
  try {
    const {
      rankName,
      rankPercentage,
      percentage_id,
      promotion_target,
    } = req.body;

    const updateData = {};

    if (rankName !== undefined) {
      updateData.rankName = rankName;
    }

    if (rankPercentage !== undefined) {
      const parsedRankPercentage = Number(rankPercentage);

      if (!Number.isFinite(parsedRankPercentage) || parsedRankPercentage < 0) {
        return res.status(400).json({
          status: false,
          message: "Rank percentage must be a non-negative number",
        });
      }

      updateData.rankPercentage = parsedRankPercentage;
    } else if (percentage_id !== undefined) {
      const legacyRankPercentage = percentageMap[percentage_id];

      if (legacyRankPercentage === undefined) {
        return res.status(400).json({
          status: false,
          message: "Invalid percentage ID",
        });
      }

      updateData.rankPercentage = legacyRankPercentage;
    }

    if (promotion_target !== undefined) {
      updateData.promotion_target = promotion_target;
    }

    const rank = await RankMaster.findOneAndUpdate(
      { rank_id: Number(req.params.id) },
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!rank) {
      return res.status(404).json({
        status: false,
        message: "Rank not found",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Rank updated successfully",
      data: rank,
    });

  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};


export const DeleteRank = async (req, res) => {
  try {
    const rank = await RankMaster.findOneAndDelete({
      rank_id: Number(req.params.id),
    });

    if (!rank) {
      return res.status(404).json({
        status: false,
        message: "Rank not found",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Rank deleted successfully",
    });

  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};


export const GetPercentageById = async (req, res) => {
  try {
    const percentage_id = Number(req.params.id);

    const rankPercentage = percentageMap[percentage_id];

    if (rankPercentage === undefined) {
      return res.status(404).json({
        status: false,
        message: "Percentage ID not found",
      });
    }

    return res.status(200).json({
      status: true,
      percentage_id,
      rankPercentage,
      display: `${rankPercentage}%`,
    });

  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};



import mongoose from "mongoose";
import SubCategory from "../model/subCategory.js";
import CategoryMaster from "../model/categoryMaster.js";

// 1. CREATE SUBCATEGORY
export const Create = async (req, res) => {
  try {
    const { category, title, description, image } = req.body;

    if (!category || !title || !description || !image) {
      return res.status(400).json({
        status: false,
        message: "Category, title, description and image are required"
      });
    }

    // Check whether category exists
    if (!mongoose.Types.ObjectId.isValid(category)) {
      return res.status(400).json({
        status: false,
        message: "Invalid category ID"
      });
    }

    const existingCategory = await CategoryMaster.findById(category);

    if (!existingCategory) {
      return res.status(404).json({
        status: false,
        message: "Category not found"
      });
    }

    // Check duplicate subcategory in same category
    const duplicate = await SubCategory.findOne({
      category,
      title: { $regex: `^${title.trim()}$`, $options: "i" }
    });

    if (duplicate) {
      return res.status(409).json({
        status: false,
        message: "Subcategory already exists in this category"
      });
    }

    const created = await SubCategory.create({
      category,
      title,
      description,
      image,
      createdBy: req.employee?.empName || ""
    });

    const result = await SubCategory.findById(created._id)
      .populate("category", "categoryID title");

    return res.status(201).json({
      status: true,
      message: "Subcategory created successfully",
      data: result
    });

  } catch (err) {
    return res.status(500).json({
      status: false,
      message: err.message
    });
  }
};


// 2. GET ALL SUBCATEGORIES
export const GetAll = async (req, res) => {
  try {
    const subCategories = await SubCategory.find({})
      .populate("category", "categoryID title")
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      status: true,
      total: subCategories.length,
      data: subCategories
    });

  } catch (err) {
    return res.status(500).json({
      status: false,
      message: err.message
    });
  }
};


// 3. GET SINGLE SUBCATEGORY
export const GetSingle = async (req, res) => {
  try {
    const { id } = req.params;

    const conditions = [
      { subCategoryID: id.toUpperCase() }
    ];

    if (mongoose.Types.ObjectId.isValid(id)) {
      conditions.push({ _id: id });
    }

    const subCategory = await SubCategory.findOne({
      $or: conditions
    }).populate("category", "categoryID title");

    if (!subCategory) {
      return res.status(404).json({
        status: false,
        message: "Subcategory not found"
      });
    }

    return res.status(200).json({
      status: true,
      data: subCategory
    });

  } catch (err) {
    return res.status(500).json({
      status: false,
      message: err.message
    });
  }
};


// 4. UPDATE SUBCATEGORY
export const Update = async (req, res) => {
  try {
    const { id } = req.params;
    const { category, title, description, image, status } = req.body;

    const conditions = [
      { subCategoryID: id.toUpperCase() }
    ];

    if (mongoose.Types.ObjectId.isValid(id)) {
      conditions.push({ _id: id });
    }

    const subCategory = await SubCategory.findOne({
      $or: conditions
    });

    if (!subCategory) {
      return res.status(404).json({
        status: false,
        message: "Subcategory not found"
      });
    }

    // Validate new category if provided
    if (category !== undefined) {
      if (!mongoose.Types.ObjectId.isValid(category)) {
        return res.status(400).json({
          status: false,
          message: "Invalid category ID"
        });
      }

      const existingCategory = await CategoryMaster.findById(category);

      if (!existingCategory) {
        return res.status(404).json({
          status: false,
          message: "Category not found"
        });
      }

      subCategory.category = category;
    }

    if (title !== undefined) {
      const duplicate = await SubCategory.findOne({
        category: category || subCategory.category,
        title: { $regex: `^${title.trim()}$`, $options: "i" },
        _id: { $ne: subCategory._id }
      });

      if (duplicate) {
        return res.status(409).json({
          status: false,
          message: "Subcategory already exists in this category"
        });
      }

      subCategory.title = title;
    }

    if (description !== undefined) subCategory.description = description;
    if (image !== undefined) subCategory.image = image;
    if (status !== undefined) subCategory.status = status;

    subCategory.updatedBy = req.employee?.empName || "";

    await subCategory.save();

    const updated = await SubCategory.findById(subCategory._id)
      .populate("category", "categoryID title");

    return res.status(200).json({
      status: true,
      message: "Subcategory updated successfully",
      data: updated
    });

  } catch (err) {
    return res.status(500).json({
      status: false,
      message: err.message
    });
  }
};


// 5. UPDATE SUBCATEGORY STATUS
export const UpdateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!["Active", "Inactive"].includes(status)) {
      return res.status(400).json({
        status: false,
        message: "Status must be Active or Inactive"
      });
    }

    const conditions = [
      { subCategoryID: id.toUpperCase() }
    ];

    if (mongoose.Types.ObjectId.isValid(id)) {
      conditions.push({ _id: id });
    }

    const subCategory = await SubCategory.findOneAndUpdate(
      { $or: conditions },
      {
        $set: {
          status,
          updatedBy: req.employee?.empName || ""
        }
      },
      { new: true, runValidators: true }
    ).populate("category", "categoryID title");

    if (!subCategory) {
      return res.status(404).json({
        status: false,
        message: "Subcategory not found"
      });
    }

    return res.status(200).json({
      status: true,
      message: "Subcategory status updated successfully",
      data: subCategory
    });

  } catch (err) {
    return res.status(500).json({
      status: false,
      message: err.message
    });
  }
};


// // 6. DELETE SUBCATEGORY
// export const Delete = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const conditions = [
//       { subCategoryID: id.toUpperCase() }
//     ];

//     if (mongoose.Types.ObjectId.isValid(id)) {
//       conditions.push({ _id: id });
//     }

//     const deleted = await SubCategory.findOneAndDelete({
//       $or: conditions
//     });

//     if (!deleted) {
//       return res.status(404).json({
//         status: false,
//         message: "Subcategory not found"
//       });
//     }

//     return res.status(200).json({
//       status: true,
//       message: "Subcategory deleted successfully"
//     });

//   } catch (err) {
//     return res.status(500).json({
//       status: false,
//       message: err.message
//     });
//   }
// };

import CategoryMaster from "../model/categoryMaster.js";

export const Create = async (req, res) => {
  try {
    const { title, description, image } = req.body;

    if (!title || !description || !image) {
      return res.status(400).json({
        status: false,
        message: "Title, description and image are required"
      });
    }

    const existingCategory = await CategoryMaster.findOne({
      title: { $regex: `^${title.trim()}$`, $options: "i" }
    });

    if (existingCategory) {
      return res.status(409).json({
        status: false,
        message: "Category already exists"
      });
    }

    const created = await CategoryMaster.create({
      title,
      description,
      image,
      createdBy: req.employee?.empName || ""
    });

    return res.status(201).json({
      status: true,
      message: "Category created successfully",
      data: created
    });

  } catch (err) {
    return res.status(500).json({
      status: false,
      message: err.message
    });
  }
};


export const Update = async (req, res) => {
  try {
    const { title, description, image, status } = req.body;

    const category = await CategoryMaster.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        status: false,
        message: "Category not found"
      });
    }

    // Update only provided fields
    if (title !== undefined) category.title = title;
    if (description !== undefined) category.description = description;
    if (image !== undefined) category.image = image;
    if (status !== undefined) category.status = status;

    // Automatically detect logged-in employee
    category.updatedBy = req.employee?.empName || "";
    await category.save();

    return res.status(200).json({
      status: true,
      message: "Category updated successfully",
      data: category
    });

  } catch (err) {
    return res.status(500).json({
      status: false,
      message: err.message
    });
  }
};


export const GetAll = async (req, res) => {
  try {
    const categories = await CategoryMaster.find({      status: "Active"
})
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      status: true,
      total: categories.length,
      data: categories
    });

  } catch (err) {
    return res.status(500).json({
      status: false,
      message: err.message
    });
  }
};

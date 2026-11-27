
import Brand from "../model/brand.js";

// CREATE BRAND
export const CreateBrand = async (req, res) => {
  try {
    const { brandName, description, status, image } = req.body;

    if (!brandName) {
      return res.status(400).json({
        success: false,
        message: "Brand name is required"
      });
    }

    if (!image) {
      return res.status(400).json({
        success: false,
        message: "Brand image is required"
      });
    }

    // Check duplicate brand
    const existingBrand = await Brand.findOne({
      brandName: { $regex: `^${brandName.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, $options: "i" }
    });

    if (existingBrand) {
      return res.status(409).json({
        success: false,
        message: "Brand already exists"
      });
    }

    const brand = await Brand.create({
      brandName,
      description,
      image,
      status: status || "Active",
      createdBy: req.employee?.empName || ""
    });

    return res.status(201).json({
      success: true,
      message: "Brand created successfully",
      data: brand
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// GET ALL BRANDS
export const GetAllBrands = async (req, res) => {
  try {
    const brands = await Brand.find({})
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      total: brands.length,
      data: brands
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// GET SINGLE BRAND
export const GetSingleBrand = async (req, res) => {
  try {
    const brand = await Brand.findOne({
      $or: [
        { _id: req.params.id },
        { brandId: req.params.id.toUpperCase() }
      ]
    });

    if (!brand) {
      return res.status(404).json({
        success: false,
        message: "Brand not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: brand
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


 export const UpdateBrand = async (req, res) => {
  try {
    const brand = await Brand.findOne({
      $or: [
        { _id: req.params.id },
        { brandId: req.params.id.toUpperCase() }
      ]
    });

    if (!brand) {
      return res.status(404).json({
        success: false,
        message: "Brand not found"
      });
    }

    const { brandName, description, status } = req.body;

    // Check duplicate name
    if (brandName) {
      const existingBrand = await Brand.findOne({
        brandName: { $regex: `^${brandName.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, $options: "i" },
        _id: { $ne: brand._id }
      });

      if (existingBrand) {
        return res.status(409).json({
          success: false,
          message: "Another brand already uses this name"
        });
      }

      brand.brandName = brandName;
    }

    if (description !== undefined) {
      brand.description = description;
    }

    if (status !== undefined) {
      brand.status = status;
    }

    if (req.body.image !== undefined) brand.image = req.body.image;

    brand.updatedBy = req.employee?.empName || "";

    await brand.save();

    return res.status(200).json({
      success: true,
      message: "Brand updated successfully",
      data: brand
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};




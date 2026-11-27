
import mongoose from "mongoose";
import Product from "../model/productCatelog.js";
import CategoryMaster from "../model/categoryMaster.js";
import SubCategory from "../model/subCategory.js";
import Brand from "../model/brand.js";

// Keep product specifications as plain text.
const parseSpecifications = (value) => {
  return String(value ?? "").trim();
};

const getImageDataUrls = (files = []) => files.map((file) =>
  `data:${file.mimetype};base64,${file.buffer.toString("base64")}`
);

// Find product by MongoDB ID or productID
const findProduct = (id) => {
  if (mongoose.isValidObjectId(id)) {
    return Product.findOne({
      $or: [
        { _id: id },
        { productID: id.toUpperCase() }
      ]
    });
  }

  return Product.findOne({
    productID: id.toUpperCase()
  });
};

const generateSKU = async (brandName, productName, quantity) => {
  const brandCode = brandName
    .replace(/[^a-zA-Z0-9]/g, "")
    .substring(0, 3)
    .toUpperCase();

  const productCode = productName
    .replace(/[^a-zA-Z0-9]/g, "")
    .substring(0, 10)
    .toUpperCase();

  const quantityCode = quantity
    .replace(/\s+/g, "")
    .toUpperCase();

  const baseSKU = `${brandCode}-${productCode}-${quantityCode}`;

  let sku = baseSKU;
  let count = 1;

  while (await Product.exists({ sku })) {
    sku = `${baseSKU}-${String(count).padStart(3, "0")}`;
    count++;
  }

  return sku;
};


// 1. CREATE PRODUCT

export const CreateProduct = async (req, res) => {
  try {
    const {
      pro_Name,
      pro_description,
      category,
      subCategory,
      brand,
      pro_mrp,
      pro_selling_price,
      pro_quantity,
      specifications,
      status
    } = req.body;

    // Check required fields
    if (
      !pro_Name ||
      !pro_description ||
      !category ||
      !subCategory ||
      !brand ||
      pro_mrp === undefined ||
      pro_selling_price === undefined ||
      !pro_quantity
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required product details"
      });
    }

    // Check exactly 3 images
    if (!req.files || req.files.length !== 3) {
      return res.status(400).json({
        success: false,
        message: "Please upload exactly 3 product images"
      });
    }

    // Check category
    const categoryExists = await CategoryMaster.findById(category);

    if (!categoryExists) {
      return res.status(404).json({
        success: false,
        message: "Category not found"
      });
    }

    // Check subcategory
    const subCategoryExists = await SubCategory.findOne({
      _id: subCategory,
      category: category
    });

    if (!subCategoryExists) {
      return res.status(404).json({
        success: false,
        message: "SubCategory not found in selected category"
      });
    }

    // Check active brand
    const brandExists = await Brand.findOne({
      _id: brand,
      status: "Active"
    });

    if (!brandExists) {
      return res.status(404).json({
        success: false,
        message: "Active brand not found"
      });
    }

    // Generate automatic SKU
    const sku = await generateSKU(
      brandExists.brandName,
      pro_Name,
      pro_quantity
    );

    // Store uploaded images
    const imagePaths = getImageDataUrls(req.files);

    const product = await Product.create({
      sku,
      pro_Name,
      pro_description,
      category,
      subCategory,
      brand,
      pro_mrp,
      pro_selling_price,
      pro_quantity,

      image: imagePaths[0],
      images: imagePaths,

      specifications: parseSpecifications(specifications),

      status: status || "Active",
      createdBy: req.employee?.empName || ""
    });

    const result = await Product.findById(product._id)
      .populate("category", "categoryID title")
      .populate("subCategory", "subCategoryID title")
      .populate("brand", "brandId brandName");

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: result
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// 2. GET ALL PRODUCTS
// 2. GET ALL PRODUCTS
export const GetAllProducts = async (req, res) => {
  try {
    const products = await Product.find({ status: "Active" })
      .populate("category", "categoryID title")
      .populate("subCategory", "subCategoryID title")
      .populate("brand", "brandId brandName")
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      total: products.length,
      data: products
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 3. GET SINGLE PRODUCT
export const GetSingleProduct = async (req, res) => {
  try {
    const product = await findProduct(req.params.id)
      .populate("category", "categoryID title")
      .populate("subCategory", "subCategoryID title")
      .populate("brand", "brandId brandName");

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: product
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// 4. UPDATE PRODUCT
export const UpdateProduct = async (req, res) => {
  try {
    const product = await findProduct(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    const {
      pro_Name,
      pro_description,
      category,
      subCategory,
      brand,
      pro_mrp,
      pro_selling_price,
      pro_quantity,
      specifications,
      status
    } = req.body;

    const newCategory = category || product.category;
    const newSubCategory = subCategory || product.subCategory;
    const newBrand = brand || product.brand;

    // Validate category
    const categoryExists = await CategoryMaster.findById(newCategory);

    if (!categoryExists) {
      return res.status(404).json({
        success: false,
        message: "Category not found"
      });
    }

    // Validate subcategory belongs to category
    const subCategoryExists = await SubCategory.findOne({
      _id: newSubCategory,
      category: newCategory
    });

    if (!subCategoryExists) {
      return res.status(404).json({
        success: false,
        message: "SubCategory not found in selected category"
      });
    }

    const brandExists = await Brand.findOne({ _id: newBrand, status: "Active" });
    if (!brandExists) {
      return res.status(404).json({ success: false, message: "Active brand not found" });
    }

    if (pro_Name !== undefined) product.pro_Name = pro_Name;
    if (pro_description !== undefined) product.pro_description = pro_description;

    product.category = newCategory;
    product.subCategory = newSubCategory;
    product.brand = newBrand;

    if (pro_mrp !== undefined) product.pro_mrp = pro_mrp;
    if (pro_selling_price !== undefined) {
      product.pro_selling_price = pro_selling_price;
    }
    if (pro_quantity !== undefined) product.pro_quantity = pro_quantity;
    if (status !== undefined) product.status = status;

    if (specifications !== undefined) {
      product.specifications = parseSpecifications(specifications);
    }

    // Replace images only if new images are uploaded
    if (req.files && req.files.length > 0) {
      if (req.files.length !== 3) {
        return res.status(400).json({
          success: false,
          message: "Please upload exactly 3 images when replacing product photos"
        });
      }

      const imagePaths = getImageDataUrls(req.files);

      product.image = imagePaths[0];
      product.images = imagePaths;
    }

    product.updatedBy = req.employee?.empName || "";

    await product.save();

    const updatedProduct = await Product.findById(product._id)
      .populate("category", "categoryID title")
      .populate("subCategory", "subCategoryID title")
      .populate("brand", "brandId brandName");

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: updatedProduct
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};



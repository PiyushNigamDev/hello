import CategoryMaster from "../model/categoryMaster.js";
import SubCategory from "../model/subCategory.js";
import Product from "../model/productCatelog.js";

export const GetStoreCategories = async (_req, res) => {
  try {
    const categories = await CategoryMaster.find({ status: "Active" })
      .select("_id categoryID title image")
      .sort({ title: 1 })
      .lean();
    return res.status(200).json({ success: true, data: categories });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const GetStoreSubCategories = async (_req, res) => {
  try {
    const subCategories = await SubCategory.find({ status: "Active" })
      .select("_id category title image")
      .populate("category", "_id")
      .sort({ title: 1 })
      .lean();
    return res.status(200).json({ success: true, data: subCategories });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const GetStoreProducts = async (_req, res) => {
  try {
    const products = await Product.find({ status: "Active" })
      .select("_id productID sku pro_Name pro_description category subCategory brand pro_mrp pro_selling_price pro_quantity image images status")
      .populate("category", "_id title")
      .populate("subCategory", "_id title")
      .populate("brand", "brandName")
      .sort({ createdAt: -1 })
      .lean();
    return res.status(200).json({ success: true, data: products });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

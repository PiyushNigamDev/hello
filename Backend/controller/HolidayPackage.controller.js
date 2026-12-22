
import HolidayPackage from "../model/HolidayPackage.js";

export const AddPackage = async (req, res) => {
  try {

    // =================================
    // 1. CHECK DUPLICATE PACKAGE NAME
    // =================================

    console.log("Request Body:", req.body);

const packageName = req.body?.packageName?.trim();

if (!packageName) {
  return res.status(400).json({
    message: "Package name is required",
    status: false,
  });
}


    const existingPackage = await HolidayPackage.findOne({
      packageName: req.body.packageName.trim(),
    });

    if (existingPackage) {
      return res.status(400).json({
        message: "This package already exists",
        status: false,
      });
    }

    // =================================
    // 2. GET FORM DATA
    // =================================

    const packageData = { ...req.body };

    // Convert JSON string fields from FormData
    const jsonFields = [
      "duration",
      "highlights",
      "itinerary",
      "inclusions",
      "exclusions",
      "availableDates",
    ];

    jsonFields.forEach((field) => {
      if (typeof packageData[field] === "string") {
        packageData[field] = JSON.parse(packageData[field]);
      }
    });

    // Convert boolean fields
    ["isFeatured", "isPopular"].forEach((field) => {
      if (typeof packageData[field] === "string") {
        packageData[field] = packageData[field] === "true";
      }
    });

    // Convert number fields
    [
      "pricePerPerson",
      "childPrice",
      "mrp",
      "discount",
      "tax",
      "minGuests",
      "maxGuests",
    ].forEach((field) => {
      if (packageData[field] !== undefined) {
        packageData[field] = Number(packageData[field]);
      }
    });

    // =================================
    // 3. STORE MAIN IMAGE IN MONGODB
    // =================================

    if (req.file) {
      packageData.mainImage = {
        data: req.file.buffer,
        contentType: req.file.mimetype,
      };
    }

    // =================================
    // 4. CREATE PACKAGE
    // =================================

    const newPackage = await HolidayPackage.create(packageData);

    return res.status(201).json({
      message: "Successfully holiday package added",
      status: true,
      data: newPackage,
    });

  } catch (err) {

    console.error("Add Package Error:", err);

    return res.status(500).json({
      message: err.message,
      status: false,
    });
  }
};


// get all packages 
export const GetAllPackages = async (req, res) => {
  try {
    const packages = await HolidayPackage.find().sort({ createdAt: -1 });

    return res.status(200).json({
      message: "All packages fetched successfully",
      status: true,
      data: packages,
    });

  } catch (err) {
    return res.status(500).json({
      message: err.message,
      status: false,
    });
  }
};



// getbuID


export const GetPackageById = async (req, res) => {
  try {
    const id = req.params.id;

    let packageData;

    if (mongoose.Types.ObjectId.isValid(id)) {
      packageData = await HolidayPackage.findById(id);
    }

    if (!packageData) {
      packageData = await HolidayPackage.findOne({
        $or: [
          { packageID: id },
          { slug: id },
        ],
      });
    }

    if (!packageData) {
      return res.status(404).json({
        message: "Package not found",
        status: false,
      });
    }

    return res.status(200).json({
      message: "Package fetched successfully",
      status: true,
      data: packageData,
    });

  } catch (err) {
    return res.status(500).json({
      message: err.message,
      status: false,
    });
  }
};



// updatePackage

export const UpdatePackage = async (req, res) => {
  try {
    const packageData = { ...req.body };

    // Convert JSON fields
    const jsonFields = [
      "duration",
      "highlights",
      "itinerary",
      "inclusions",
      "exclusions",
      "availableDates",
    ];

    jsonFields.forEach((field) => {
      if (typeof packageData[field] === "string") {
        packageData[field] = JSON.parse(packageData[field]);
      }
    });

    // Convert boolean fields
    ["isFeatured", "isPopular"].forEach((field) => {
      if (typeof packageData[field] === "string") {
        packageData[field] = packageData[field] === "true";
      }
    });

    // Convert number fields
    [
      "pricePerPerson",
      "childPrice",
      "mrp",
      "discount",
      "tax",
      "minGuests",
      "maxGuests",
    ].forEach((field) => {
      if (packageData[field] !== undefined) {
        packageData[field] = Number(packageData[field]);
      }
    });

    // Update image if new image uploaded
    if (req.file) {
      packageData.mainImage = {
        data: req.file.buffer,
        contentType: req.file.mimetype,
      };
    }

    // Do not allow manual ID changes
    delete packageData.packageID;

    const updatedPackage = await HolidayPackage.findByIdAndUpdate(
  req.params.id,
  packageData,
  {
    new: true,
    runValidators: true,
  }
);

    if (!updatedPackage) {
      return res.status(404).json({
        message: "Package not found",
        status: false,
      });
    }

    return res.status(200).json({
      message: "Package updated successfully",
      status: true,
      data: updatedPackage,
    });

  } catch (err) {
    return res.status(500).json({
      message: err.message,
      status: false,
    });
  }
};
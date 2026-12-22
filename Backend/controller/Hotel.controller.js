
import Hotel from "../model/Hotel.model.js";

// ===================================
// 1. ADD NEW HOTEL
// ===================================

export const addHotel = async (req, res) => {
  try {
    const hotelData = { ...req.body };

    // Save actual image in MongoDB
    if (req.file) {
      hotelData.image = {
        data: req.file.buffer,
        contentType: req.file.mimetype,
      };
    }

    // Convert JSON fields received through FormData
    ["galleryImages", "amenities", "facilities", "rooms"].forEach(
      (field) => {
        if (typeof hotelData[field] === "string") {
          hotelData[field] = JSON.parse(hotelData[field]);
        }
      }
    );

    const hotel = new Hotel(hotelData);

    await hotel.save();

    res.status(201).json({
      success: true,
      message: "Hotel added successfully",
      data: hotel,
    });
  } catch (error) {
    console.error("Add Hotel Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===================================
// 2. GET ALL HOTELS
// ===================================

export const getAllHotels = async (req, res) => {
  try {
    const hotels = await Hotel.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      total: hotels.length,
      data: hotels,
    });

  } catch (error) {
    console.error("Get Hotels Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ===================================
// 3. GET SINGLE HOTEL
// ===================================

export const getHotelById = async (req, res) => {
  try {
    const { id } = req.params;

    const hotel = await Hotel.findOne({
      $or: [
        { _id: id },
        { hotelID: id },
        { slug: id },
      ],
    });

    if (!hotel) {
      return res.status(404).json({
        success: false,
        message: "Hotel not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: hotel,
    });

  } catch (error) {
    console.error("Get Hotel Error:", error);

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


// ===================================
// 4. UPDATE HOTEL
// ===================================
export const updateHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);

    if (!hotel) {
      return res.status(404).json({
        success: false,
        message: "Hotel not found",
      });
    }

    const updateData = { ...req.body };

    // Replace image only when a new image is uploaded
    if (req.file) {
      updateData.image = {
        data: req.file.buffer,
        contentType: req.file.mimetype,
      };
    } else {
      delete updateData.image;
    }

    // Convert JSON fields
    ["galleryImages", "amenities", "facilities", "rooms"].forEach(
      (field) => {
        if (typeof updateData[field] === "string") {
          updateData[field] = JSON.parse(updateData[field]);
        }
      }
    );

    Object.assign(hotel, updateData);

    await hotel.save();

    res.status(200).json({
      success: true,
      message: "Hotel updated successfully",
      data: hotel,
    });
  } catch (error) {
    console.error("Update Hotel Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};







export const getHotelImage = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id).select("image");

    if (!hotel || !hotel.image || !hotel.image.data) {
      return res.status(404).json({
        success: false,
        message: "Hotel image not found",
      });
    }

    res.set("Content-Type", hotel.image.contentType);
    res.set("Cache-Control", "public, max-age=86400");

    res.send(hotel.image.data);
  } catch (error) {
    console.error("Get Hotel Image Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch hotel image",
    });
  }
};




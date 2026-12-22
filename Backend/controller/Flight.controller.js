
import Flight from "../model/Flight.model.js";

// Convert multipart form values into the correct data types
const prepareFlightData = (body) => {
  const data = { ...body };

  // Convert stopDetails JSON string into an array
  if (typeof data.stopDetails === "string" && data.stopDetails.trim()) {
    data.stopDetails = JSON.parse(data.stopDetails);
  }

  // Convert boolean strings
  ["mealIncluded", "refundable", "isFeatured"].forEach((field) => {
    if (typeof data[field] === "string") {
      data[field] = data[field] === "true";
    }
  });

  return data;
};

// Remove binary logo data from JSON responses
const flightResponse = (flight) => {
  const data = flight.toObject();
  if (data.airlineLogo) {
    data.airlineLogo = {
      contentType: data.airlineLogo.contentType,
    };
  }
  return data;
};


// ======================================
// 1. ADD FLIGHT
// ======================================
export const AddFlight = async (req, res) => {
  try {
    const flightData = prepareFlightData(req.body);

    // Check whether this flight schedule already exists
    const existingFlight = await Flight.findOne({
      airlineCode: flightData.airlineCode,
      flightNumber: flightData.flightNumber,
      departureDate: new Date(flightData.departureDate),
      departureTime: flightData.departureTime,
    });

    if (existingFlight) {
      return res.status(409).json({
        status: false,
        message: "This flight already exists",
      });
    }

    // Save actual image data in MongoDB
    if (req.file) {
      flightData.airlineLogo = {
        data: req.file.buffer,
        contentType: req.file.mimetype,
      };
    }

    const newFlight = await Flight.create(flightData);

    return res.status(201).json({
      status: true,
      message: "Flight added successfully",
      data: flightResponse(newFlight),
    });

  } catch (err) {
    console.error("Add Flight Error:", err);

    if (err.code === 11000) {
      return res.status(409).json({
        status: false,
        message: "This flight schedule already exists",
      });
    }

    return res.status(500).json({
      status: false,
      message: err.message,
    });
  }
};


// ======================================
// 2. GET ALL FLIGHTS
// ======================================
export const getAllFlightData = async (req, res) => {
  try {
    const flights = await Flight.find().sort({ createdAt: -1 });

    const responseData = flights.map((flight) => {
      const data = flight.toObject();

      if (data.airlineLogo?.data) {
        data.airlineLogo.data =
          data.airlineLogo.data.toString("base64");
      }

      return data;
    });

    return res.status(200).json({
      status: true,
      data: responseData,
    });

  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

// ======================================
// 3. GET FLIGHT BY ID
// ======================================
export const getFlightDataID = async (req, res) => {
  try {
    const flight = await Flight.findById(req.params.id)
      .select("-airlineLogo.data");

    if (!flight) {
      return res.status(404).json({
        status: false,
        message: "Flight not found",
      });
    }

    return res.status(200).json({
      status: true,
      data: flight,
    });

  } catch (err) {
    return res.status(500).json({
      status: false,
      message: err.message,
    });
  }
};


// ======================================
// 4. UPDATE FLIGHT
// ======================================
export const updateFlight = async (req, res) => {
  try {
    const flight = await Flight.findById(req.params.id);

    if (!flight) {
      return res.status(404).json({
        status: false,
        message: "Flight not found",
      });
    }

    const updateData = prepareFlightData(req.body);

    // Do not allow changing the generated flight ID
    delete updateData.flightID;

    // Replace logo only when a new file is uploaded
    if (req.file) {
      updateData.airlineLogo = {
        data: req.file.buffer,
        contentType: req.file.mimetype,
      };
    }

    // Existing logo remains unchanged if no new file is selected
    Object.assign(flight, updateData);

    await flight.save();

    return res.status(200).json({
      status: true,
      message: "Flight updated successfully",
      data: flightResponse(flight),
    });

  } catch (err) {
    console.error("Update Flight Error:", err);

    if (err.code === 11000) {
      return res.status(409).json({
        status: false,
        message: "This flight schedule already exists",
      });
    }

    return res.status(500).json({
      status: false,
      message: err.message,
    });
  }
};


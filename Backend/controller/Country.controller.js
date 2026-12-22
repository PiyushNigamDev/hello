
import Country from "../model/Country.model.js";

// 1. ADD COUNTRY
export const addCountry = async (req, res) => {
  try {
    const { countryName, countryCode, countryFlag, description, status, displayOrder } = req.body;

    const country = new Country({
      countryName,
      countryCode,
      countryFlag,
      description,
      status,
      displayOrder,
    });

    await country.save();

    res.status(201).json({
      success: true,
      message: "Country added successfully",
      data: country,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// 2. GET ALL COUNTRIES
export const getCountries = async (req, res) => {
  try {
    const countries = await Country.find().sort({ displayOrder: 1 });

    res.status(200).json({
      success: true,
      data: countries,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// 3. GET COUNTRY BY ID
export const getCountryById = async (req, res) => {
  try {
    const country = await Country.findById(req.params.id);

    if (!country) {
      return res.status(404).json({
        success: false,
        message: "Country not found",
      });
    }

    res.status(200).json({
      success: true,
      data: country,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// 4. UPDATE COUNTRY
export const updateCountry = async (req, res) => {
  try {
    const country = await Country.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!country) {
      return res.status(404).json({
        success: false,
        message: "Country not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Country updated successfully",
      data: country,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

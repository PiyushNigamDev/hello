import express from "express";

import {
  addHotel,
  getAllHotels,
  getHotelById,
  updateHotel,
  getHotelImage,
} from "../controller/Hotel.controller.js";
import {
  AddFlight,
  updateFlight,
  getAllFlightData,
  getFlightDataID,
} from "../controller/Flight.controller.js";

import upload from "../middleware/uploadMiddleware.js";


import { AddPackage, GetAllPackages, GetPackageById, UpdatePackage } from "../controller/HolidayPackage.controller.js";
import { AddTrain,   GetAllTrains,   GetTrainById, UpdateTrain } from "../controller/Train.controller.js";
import { AddActivity, GetActivityById, GetAllActivities, UpdateActivity } from "../controller/Activities.controller.js";
import { GetAllUsers, GetUserById, GetUserByUserID, LoginUser, RegisterUser, UpdateUser } from "../controller/user.controller.js";
import { AuthMiddleware } from "../middleware/AuthMiddleware.js";
import { AddAddress, DeleteAddress, GetAddressById, GetAddresses, UpdateAddress } from "../controller/Address.controller.js";
import { AddTraveller, DeleteTraveller, GetTravellerById, GetTravellers, UpdateTraveller } from "../controller/Traveller.controller.js";
import { CreateHotelBooking, GetAllHotelBookings, GetHotelBookingById, UpdateHotelBooking } from "../controller/HotelBooking.controller.js";
import { addCountry, getCountries, getCountryById, updateCountry } from "../controller/Country.controller.js";

const router = express.Router();

// Add hotel with image
router.post("/hotel", upload.single("image"), addHotel);

// Get all hotels
router.get("/hotel", getAllHotels);

// Get hotel image from MongoDB
router.get("/hotel/:id/image", getHotelImage);

// Get single hotel
router.get("/hotel/:id", getHotelById);

// Update hotel with optional new image
router.put("/hotel/:id", upload.single("image"), updateHotel);



//flight route

router.post(
  "/flights",
  upload.single("airlineLogo"),
  AddFlight
);

// GET ALL FLIGHTS
router.get(
  "/flights",
  getAllFlightData
);

// GET FLIGHT BY ID
router.get(
  "/flights/:id",
  getFlightDataID
);

// UPDATE FLIGHT
router.put(
  "/flights/:id",
  upload.single("airlineLogo"),
  updateFlight
);




// Holiday Package

router.post(
  "/holidaypackage",
  upload.single("mainImage"),
  AddPackage
);

router.put(
  "/holidaypackage/:id",
  upload.single("mainImage"),
  UpdatePackage
);

router.get("/holidaypackage", GetAllPackages);

router.get("/holidaypackage/:id", GetPackageById);



// train 
// TRAIN MANAGEMENT ROUTES

router.post("/trains", AddTrain);
router.get("/trains", GetAllTrains);
router.get("/trains/:id", GetTrainById);
router.put("/trains/:id", UpdateTrain);




// activities
// ACTIVITIES MANAGEMENT
router.post("/activities", AddActivity);
router.get("/activities", GetAllActivities);
router.get("/activities/:id", GetActivityById);
router.put("/activities/:id", UpdateActivity);



// user


// =====================================
// USER AUTHENTICATION ROUTES
// =====================================

// REGISTER USER
router.post("/register", RegisterUser);

// LOGIN USER
router.post("/login", LoginUser);


// =====================================
// USER ADDRESS MANAGEMENT ROUTES
// Keep these BEFORE /users/:id
// =====================================

router.post("/users/addresses", AuthMiddleware, AddAddress);
router.get("/users/addresses", AuthMiddleware, GetAddresses);
router.get("/users/addresses/:addressId", AuthMiddleware, GetAddressById);
router.put("/users/addresses/:addressId", AuthMiddleware, UpdateAddress);
router.delete("/users/addresses/:addressId", AuthMiddleware, DeleteAddress);



// my traveller


router.post("/users/travellers", AuthMiddleware, AddTraveller);
router.get("/users/travellers", AuthMiddleware, GetTravellers);
router.get("/users/travellers/:travellerId", AuthMiddleware, GetTravellerById);
router.put("/users/travellers/:travellerId", AuthMiddleware, UpdateTraveller);
router.delete("/users/travellers/:travellerId", AuthMiddleware, DeleteTraveller);





// hotel booking by customer

// HOTEL BOOKINGS

// Create booking (Guest + Logged-in Customer)
router.post("/hotel-bookings", CreateHotelBooking);

// Get all bookings
router.get("/hotel-bookings", AuthMiddleware, GetAllHotelBookings);

// Get booking by MongoDB ID
router.get("/hotel-bookings/:id", AuthMiddleware, GetHotelBookingById);

// Update booking
router.put("/hotel-bookings/:id", AuthMiddleware, UpdateHotelBooking);




// country 
router.post("/countries", addCountry);

router.get("/countries", getCountries);

router.get("/countries/:id", getCountryById);

router.put("/countries/:id", updateCountry);


// =====================================
// USER MANAGEMENT ROUTES
// =====================================

// GET ALL USERS
router.get("/users", AuthMiddleware, GetAllUsers);

// UPDATE USER
router.put("/users/:id", AuthMiddleware, UpdateUser);

// GET USER BY MONGODB ID
router.get("/users/:id", GetUserById);






 
export default router;
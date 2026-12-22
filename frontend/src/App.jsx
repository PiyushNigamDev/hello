
import './App.css'

import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import AdminLayout from './Component/AdminLayout'

import { Routes, Route, Navigate } from 'react-router-dom'

import Home from './Pages/Home'
import OfferDetails from "./Pages/OfferDetails"
import HotelListing from "./Pages/HotelListing"
import HotelDetails from "./Pages/HotelDetails"

// Admin pages
import AdminDashboard from "./Pages/Admin/Dashboard"
import HotelBookings from "./Pages/Admin/Bookings/HotelManagement"
import HolidayPackageBookings from "./Pages/Admin/Bookings/HolidayPackageBookings"
import VillaBookings from "./Pages/Admin/Bookings/VillaBookings"
import ActivitiesBookings from "./Pages/Admin/Bookings/ActivitiesBookings"
import FlightBooking from './Pages/Admin/Bookings/FlightBooking'
import TrainManagement from './Pages/Admin/Bookings/TrainManagement'

// Registration page
import Registration from './Pages/Registeration'
import Login from './Pages/Login'
import MyProfile from './Pages/MyProfile'
import HotelBooking from './Pages/HotelBookings/HotelBooking'
import FlightDestinations from './Pages/FlightDestinations'

function App() {
  return (
    <Routes>

      {/* ============================= */}
      {/* PUBLIC WEBSITE PAGES */}
      {/* ============================= */}

      {/* HOME PAGE */}
      <Route
        path="/"
        element={
          <>
            <Navbar />
            <Home />
            <Footer />
          </>
        }
      />

      {/* SEARCH PAGE */}
      <Route
        path="/search"
        element={
          <>
            <Navbar />
            <Home />
            <Footer />
          </>
        }
      />

      {/* FLIGHTS */}
      <Route
        path="/flights"
        element={<Navigate to="/?mode=flight" replace />}
      />

      {/* HOTELS */}
      <Route
        path="/hotels"
        element={<Navigate to="/?mode=stay" replace />}
      />

      {/* VILLA */}
      <Route
        path="/villa"
        element={<Navigate to="/?mode=villa" replace />}
      />

      <Route
        path="/villas"
        element={<Navigate to="/?mode=villa" replace />}
      />

      {/* FLIGHT + HOTEL */}
      <Route
        path="/flight-hotel"
        element={<Navigate to="/?mode=flight-hotel" replace />}
      />

      {/* ACTIVITIES */}
      <Route
        path="/activities"
        element={<Navigate to="/?mode=activities" replace />}
      />

      {/* AIRPORT TRANSFERS */}
      <Route
        path="/airport-transfers"
        element={<Navigate to="/?mode=transfers" replace />}
      />

      {/* TRAINS */}
      <Route
        path="/trains"
        element={<Navigate to="/?mode=train" replace />}
      />

      {/* OFFER DETAILS */}
      <Route
        path="/offer-details"
        element={
          <>
            <Navbar />
            <OfferDetails />
            <Footer />
          </>
        }
      />

      {/* HOTEL LISTING */}
      <Route
        path="/hotels-list"
        element={
          <>
            <Navbar />
            <HotelListing />
            <Footer />
          </>
        }
      />

      {/* HOTEL DETAILS */}
      <Route
        path="/hotel-details"
        element={
          <>
            <Navbar />
            <HotelDetails />
            <Footer />
          </>
        }
      />

      <Route
        path="/flight-destinations"
        element={
          <>
            <Navbar />
            <FlightDestinations />
            <Footer />
          </>
        }
      />

{/* hotel booking */}

<Route
        path="/hotel-bookings"
        element={
          <>
            <Navbar />
            <HotelBooking />
            <Footer />
          </>
        }
      />



      {/* ============================= */}
      {/* REGISTRATION PAGE */}
      {/* NAVBAR YES / FOOTER NO */}
      {/* ============================= */}

      <Route
        path="/sign-up"
        element={
          <>
            <Navbar />
            <Registration />

          </>
        }
      />


      <Route
  path="/login"
  element={
    <>
      <Navbar />
      <Login />
    </>
  }
/>


 <Route
  path="/myaccount"
  element={
    localStorage.getItem("token") ? (
      <>
        <Navbar />
        <MyProfile />
        <Footer />
      </>
    ) : (
      <Navigate to="/login" replace />
    )
  }
/>
      {/* ============================= */}
      {/* ADMIN DASHBOARD */}
      {/* ============================= */}

      <Route path="/admin" element={<AdminLayout />}>

        {/* DEFAULT ADMIN REDIRECT */}
        <Route
          index
          element={<Navigate to="/admin/dashboard" replace />}
        />

        {/* DASHBOARD */}
        <Route
          path="dashboard"
          element={<AdminDashboard />}
        />

        {/* HOTEL MANAGEMENT */}
        <Route
          path="hotel-bookings"
          element={<HotelBookings />}
        />

        {/* FLIGHT MANAGEMENT */}
        <Route
          path="flight-bookings"
          element={<FlightBooking />}
        />

        {/* HOLIDAY PACKAGE MANAGEMENT */}
        <Route
          path="holiday-package-bookings"
          element={<HolidayPackageBookings />}
        />

        {/* VILLA MANAGEMENT */}
        <Route
          path="villa-bookings"
          element={<VillaBookings />}
        />

        {/* TRAIN MANAGEMENT */}
        <Route
          path="train-bookings"
          element={<TrainManagement />}
        />

        {/* ACTIVITIES MANAGEMENT */}
        <Route
          path="activities-bookings"
          element={<ActivitiesBookings />}
        />

      </Route>

    </Routes>
  )
}

export default App

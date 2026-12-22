
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  Plane,
} from "lucide-react";
import Swal from "sweetalert2";
import axios from "axios";

function Registration() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    contact: "",
    password: "",
    confirmPassword: "",
  });

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};

const [fullName, setFullName] = useState("");
const [email, setEmail] = useState("");
const [contact, setContact] = useState("");
const [password, setPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");


const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      "http://localhost:5000/api/register",
      formData
    );

    if (response.data.status) {
      Swal.fire({
        icon: "success",
        title: "Registration Successful!",
        text: `Welcome to VNEX Holidays, ${response.data.data.fullName}!`,
        confirmButtonColor: "#102D52",
      }).then(() => {
        window.location.href = "/login";
      });

      setFormData({
        fullName: "",
        email: "",
        contact: "",
        password: "",
        confirmPassword: "",
      });
    }

  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Registration Failed!",
      text: error.response?.data?.message || "Something went wrong!",
      confirmButtonColor: "#F28A32",
    });
  }
};



  return (

<div className="min-h-screen md:h-screen md:overflow-hidden bg-gray-50 flex items-center justify-center px-4 py-2">

  <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

    {/* LEFT SECTION */}
    <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-[#102D52] via-[#244F78] to-[#102D52] p-7 text-white relative overflow-hidden">

      <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full border-[35px] border-white/10" />

      <div className="absolute -bottom-24 -left-20 w-72 h-72 rounded-full border-[35px] border-white/10" />

      <div className="relative z-10">

        <div className="flex items-center gap-2">
          <Plane size={28} className="text-[#F28A32]" />
          <h2 className="text-xl font-bold">VNEX Holidays</h2>
        </div>

        <div className="mt-10">
          <h1 className="text-3xl font-bold leading-tight">
            Explore the World,
            <span className="block text-[#F28A32]">
              Create Memories.
            </span>
          </h1>

          <p className="text-blue-100 text-sm mt-4 leading-6">
            Join VNEX Holidays and discover amazing destinations,
            exciting experiences and unforgettable journeys.
          </p>
        </div>

      </div>

      <div className="relative z-10 text-sm text-blue-200">
        Your Journey Begins Here!
      </div>

    </div>

    {/* RIGHT SECTION */}
    <div className="p-4 sm:p-5 md:p-6">

      <div className="mb-3">

        <h1 className="text-2xl font-bold text-[#102D52]">
          Create Your Account
        </h1>

        <p className="text-gray-500 text-xs mt-1">
          Register now and start planning your next trip.
        </p>

      </div>

      <form onSubmit={handleSubmit} className="space-y-2">

        {/* FULL NAME */}
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Full Name
          </label>

          <div className="relative">
            <User
              size={17}
              className="absolute left-3 top-2.5 text-gray-400"
            />

            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
              className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-1.5 text-sm outline-none focus:border-[#F28A32] focus:ring-1 focus:ring-[#F28A32]"
            />
          </div>
        </div>

        {/* EMAIL */}
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Email Address
          </label>

          <div className="relative">
            <Mail
              size={17}
              className="absolute left-3 top-2.5 text-gray-400"
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-1.5 text-sm outline-none focus:border-[#F28A32] focus:ring-1 focus:ring-[#F28A32]"
            />
          </div>
        </div>

        {/* CONTACT */}
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Contact Number
          </label>

          <div className="relative">
            <Phone
              size={17}
              className="absolute left-3 top-2.5 text-gray-400"
            />

            <input
              type="tel"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              placeholder="Enter your contact number"
              required
              maxLength={10}
              pattern="[0-9]{10}"
              title="Please enter a valid 10-digit contact number"
              className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-1.5 text-sm outline-none focus:border-[#F28A32] focus:ring-1 focus:ring-[#F28A32]"
            />
          </div>
        </div>

        {/* PASSWORD */}
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Password
          </label>

          <div className="relative">
            <Lock
              size={17}
              className="absolute left-3 top-2.5 text-gray-400"
            />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create your password"
              required
              minLength={8}
              className="w-full border border-gray-300 rounded-lg pl-10 pr-11 py-1.5 text-sm outline-none focus:border-[#F28A32] focus:ring-1 focus:ring-[#F28A32]"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-2 text-gray-400"
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </div>

        {/* CONFIRM PASSWORD */}
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Confirm Password
          </label>

          <div className="relative">
            <Lock
              size={17}
              className="absolute left-3 top-2.5 text-gray-400"
            />

            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              required
              minLength={8}
              className="w-full border border-gray-300 rounded-lg pl-10 pr-11 py-1.5 text-sm outline-none focus:border-[#F28A32] focus:ring-1 focus:ring-[#F28A32]"
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              className="absolute right-3 top-2 text-gray-400"
            >
              {showConfirmPassword ? (
                <EyeOff size={17} />
              ) : (
                <Eye size={17} />
              )}
            </button>
          </div>
        </div>

        {/* REGISTER BUTTON */}
        <button
          type="submit"
          className="w-full bg-[#F28A32] hover:bg-orange-600 text-white text-sm font-semibold py-2 rounded-lg transition shadow-md mt-1"
        >
          Create Account
        </button>

        {/* LOGIN LINK */}
        <p className="text-center text-xs text-gray-600 pt-1">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-[#F28A32] font-bold hover:underline"
          >
            Login
          </Link>
        </p>

      </form>

    </div>

  </div>

</div>

  );
}

export default Registration;

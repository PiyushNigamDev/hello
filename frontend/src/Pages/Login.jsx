
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Plane,
  Mail,
  Lock,
  Eye,
  EyeOff
} from "lucide-react";
import axios from "axios";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

function Login() {
const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      "http://localhost:5000/api/login",
      formData
    );

    if (response.data.status) {
      // Store JWT token
      localStorage.setItem("token", response.data.token);

      // Store user details
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.data)
      );
      window.dispatchEvent(new Event("user-auth-changed"));

      Swal.fire({
        icon: "success",
        title: "Login Successful!",
        text: `Welcome back, ${response.data.data.fullName}!`,
        confirmButtonColor: "#102D52",
      }).then(() => {
        navigate("/myaccount");
      });
    }

  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Login Failed!",
      text:
        error.response?.data?.message ||
        "Something went wrong. Please try again.",
      confirmButtonColor: "#F28A32",
    });
  }
};

  return (
    <div className="min-h-screen md:h-screen md:overflow-hidden bg-gray-50 flex items-center justify-center px-4 py-3">

      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

        {/* LEFT SECTION */}
        <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-[#102D52] via-[#244F78] to-[#102D52] p-7 text-white relative overflow-hidden">

          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full border-[35px] border-white/10" />

          <div className="absolute -bottom-24 -left-20 w-72 h-72 rounded-full border-[35px] border-white/10" />

          <div className="relative z-10">

            <div className="flex items-center gap-2">
              <Plane size={28} className="text-[#F28A32]" />
              <h2 className="text-xl font-bold">
                VNEX Holidays
              </h2>
            </div>

            <div className="mt-12">

              <h1 className="text-3xl font-bold leading-tight">
                Welcome Back,
                <span className="block text-[#F28A32]">
                  Travel More.
                </span>
              </h1>

              <p className="text-blue-100 text-sm mt-4 leading-6">
                Login to your VNEX Holidays account and continue
                exploring amazing destinations and unforgettable
                travel experiences.
              </p>

            </div>

          </div>

          <div className="relative z-10 text-sm text-blue-200">
            Your Journey Begins Here!
          </div>

        </div>

        {/* RIGHT SECTION */}
        <div className="p-5 sm:p-7 md:p-8 flex flex-col justify-center">

          <div className="mb-6">

            <h1 className="text-2xl sm:text-3xl font-bold text-[#102D52]">
              Welcome Back!
            </h1>

            <p className="text-gray-500 text-sm mt-2">
              Login to access your VNEX Holidays account.
            </p>

          </div>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* EMAIL */}
            <div>

              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Email Address
              </label>

              <div className="relative">

                <Mail
                  size={18}
                  className="absolute left-3 top-3 text-gray-400"
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none focus:border-[#F28A32] focus:ring-1 focus:ring-[#F28A32]"
                />

              </div>

            </div>

            {/* PASSWORD */}
            <div>

              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Password
              </label>

              <div className="relative">

                <Lock
                  size={18}
                  className="absolute left-3 top-3 text-gray-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  className="w-full border border-gray-300 rounded-lg pl-10 pr-11 py-2.5 text-sm outline-none focus:border-[#F28A32] focus:ring-1 focus:ring-[#F28A32]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-400"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>

              </div>

            </div>

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              className="w-full bg-[#F28A32] hover:bg-orange-600 text-white font-semibold py-2.5 rounded-lg transition shadow-md mt-2"
            >
              Login
            </button>

            {/* REGISTER LINK */}
            <p className="text-center text-sm text-gray-600 pt-2">
              Don't have an account?{" "}
              <Link
                to="/sign-up"
                className="text-[#F28A32] font-bold hover:underline"
              >
                Create Account
              </Link>
            </p>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Login;

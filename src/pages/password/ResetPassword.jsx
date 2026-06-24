import React, { useState } from "react";
import axios from "axios";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { BeatLoader } from "react-spinners";
import toast from "react-hot-toast";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import API_BASE_URL from "../../config";

export default function ResetPassword() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    email: params.get("email") || "",
    token: params.get("token") || "",
    password: "",
    password_confirmation: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.password_confirmation) {
      toast.error("Passwords do not match!");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API_BASE_URL}/reset-password`, form);
      toast.success("Password reset successfully!");
      navigate("/");
    } catch (err) {
      toast.error("Invalid or expired reset token.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 p-4">
      <div className="bg-white/80 backdrop-blur-sm rounded-xl w-full max-w-sm p-6 shadow-xl border border-gray-200 hover:shadow-2xl transition-shadow duration-300">

        {/* Logo */}
        <div className="flex justify-center mb-3">
          <img
            src="/logo.jpg"
            alt="Logo"
            className="h-16 w-16 object-cover rounded-full shadow-md"
          />
        </div>

        {/* Title */}
        <h1 className="text-2xl font-extrabold text-center mb-5">
          <span className="text-blue-600">Santiago</span>{' '}
          <span className="text-gray-800">Bernabeu</span>
        </h1>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <h3 className="text-lg font-medium text-gray-800 text-center">
            <b>Reset Password</b>
          </h3>

          <p className="text-xs text-gray-500 text-center -mt-1">
            Enter your new password below.
          </p>

          {/* Email (read-only) */}
          <div>
            <label
              htmlFor="email"
              className="text-xs font-medium text-gray-700 block mb-1.5"
            >
              Your email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={form.email}
              readOnly
              className="bg-gray-50 border border-gray-200 text-gray-500 text-sm rounded-lg block w-full p-2.5 cursor-not-allowed"
            />
          </div>

          {/* New Password */}
          <div>
            <label
              htmlFor="password"
              className="text-xs font-medium text-gray-700 block mb-1.5"
            >
              New password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                required
                disabled={loading}
                className="bg-white border border-gray-200 text-gray-900 text-sm rounded-lg
                focus:ring-2 focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 pr-10
                placeholder-gray-400 transition-all duration-200 hover:border-blue-300"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 focus:outline-none"
              >
                {showPassword ? <FaEyeSlash className="h-4 w-4" /> : <FaEye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label
              htmlFor="password_confirmation"
              className="text-xs font-medium text-gray-700 block mb-1.5"
            >
              Confirm new password
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="password_confirmation"
                name="password_confirmation"
                placeholder="••••••••"
                value={form.password_confirmation}
                onChange={handleChange}
                required
                disabled={loading}
                className="bg-white border border-gray-200 text-gray-900 text-sm rounded-lg
                focus:ring-2 focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 pr-10
                placeholder-gray-400 transition-all duration-200 hover:border-blue-300"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 focus:outline-none"
              >
                {showConfirmPassword ? <FaEyeSlash className="h-4 w-4" /> : <FaEye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Loader */}
          {loading && (
            <div className="flex justify-center py-1.5">
              <BeatLoader color="#3B82F6" size={8} />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full text-white font-medium rounded-lg text-sm px-4 py-2.5 text-center transition-all duration-200
            ${loading
              ? 'bg-blue-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 shadow-sm hover:shadow-md transform hover:-translate-y-0.5'}`}
          >
            {loading ? 'Resetting...' : 'Reset Password'}
          </button>
        </form>

        {/* Back to login */}
        <p className="text-center text-xs text-gray-600 mt-4">
          Remembered your password?{' '}
          <Link to="/" className="text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200">
            Login here
          </Link>
        </p>

        <p className="text-center text-[10px] text-gray-500 mt-4">
          © {new Date().getFullYear()} Santiago Bernabeu RMS. All Rights Reserved.
        </p>
      </div>
    </div>
  );
}

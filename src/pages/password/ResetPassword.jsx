import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { useSearchParams, useNavigate } from "react-router-dom";
import API_BASE_URL from "../../config";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function ResetPassword() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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
    try {
      await axios.post(`${API_BASE_URL}/reset-password`, form);
      Swal.fire("Success!", "Your password has been reset successfully!", "success");
      navigate("/"); // Login page is at root
    } catch (err) {
      Swal.fire("Error!", "Failed to reset password.", "error");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gradient-to-br from-indigo-100 to-blue-200">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-2xl p-8 w-96 space-y-6"
      >
        <h2 className="text-2xl font-bold text-center text-brand-900">Reset Password</h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          readOnly
          className="w-full border border-brand-200 rounded-lg p-3 bg-brand-50 text-brand-500"
        />

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="New Password"
            value={form.password}
            onChange={handleChange}
            required
            className="w-full border border-brand-200 rounded-lg p-3 pr-10 focus:ring-2 focus:ring-brand-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 focus:outline-none"
          >
            {showPassword ? <FaEyeSlash className="h-4 w-4" /> : <FaEye className="h-4 w-4" />}
          </button>
        </div>

        <div className="relative">
          <input
            type={showConfirmPassword ? "text" : "password"}
            name="password_confirmation"
            placeholder="Confirm Password"
            value={form.password_confirmation}
            onChange={handleChange}
            required
            className="w-full border border-brand-200 rounded-lg p-3 pr-10 focus:ring-2 focus:ring-brand-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 focus:outline-none"
          >
            {showConfirmPassword ? <FaEyeSlash className="h-4 w-4" /> : <FaEye className="h-4 w-4" />}
          </button>
        </div>

        <button
          type="submit"
          className="w-full bg-brand-900 text-white font-semibold p-3 rounded-lg hover:bg-brand-500 transition duration-200"
        >
          Reset Password
        </button>
      </form>
    </div>
  );
}

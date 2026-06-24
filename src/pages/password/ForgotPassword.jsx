import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import { BeatLoader } from "react-spinners";
import API_BASE_URL from "../../config";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${API_BASE_URL}/forgot-password`, { email });
      Swal.fire("Success!", "Password reset link sent to your email.", "success");
    } catch (err) {
      Swal.fire("Error!", "Failed to send reset link.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-brand-50 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 sm:p-8 relative backdrop-blur-lg bg-opacity-90">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img
            src="/logo.jpg"
            alt="Logo"
            className="h-20 w-20 sm:h-24 sm:w-24 object-cover rounded-full border-4 border-brand-200 shadow-lg"
          />
        </div>

        {/* Title */}
        <h2 className="text-2xl sm:text-3xl font-extrabold text-center text-brand-900 mb-2">
          Forgot Password
        </h2>
        <p className="text-sm sm:text-base text-center text-brand-500 mb-6">
          Enter your email to receive a password reset link.
        </p>

        {/* Form */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="email"
              className="text-sm sm:text-base font-medium text-brand-900 block mb-2"
            >
              Your Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
              className="bg-brand-50 border border-brand-200 text-brand-900 sm:text-sm rounded-lg 
                         focus:ring-brand-500 focus:border-brand-500 block w-full p-3 sm:p-4"
            />
          </div>

          {loading && (
            <div className="flex justify-center py-2">
              <BeatLoader color="#7FA6B8" size={10} />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full text-white font-medium rounded-lg text-sm sm:text-base px-5 py-3 text-center
              ${loading ? "bg-brand-500/50 cursor-not-allowed" : "bg-brand-900 hover:bg-brand-500"}`}
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        <div className="text-center mt-6 text-sm sm:text-base text-brand-500">
          Remembered your password?{" "}
          <Link to="/" className="text-brand-900 hover:underline">
            Login here
          </Link>
        </div>

        <p className="text-center text-xs sm:text-sm text-brand-200 mt-6">
          © {new Date().getFullYear()} SantiagoBernabeu RMS. All Rights Reserved.
        </p>
      </div>
    </div>
  );
}

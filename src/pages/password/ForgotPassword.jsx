import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { BeatLoader } from "react-spinners";
import toast from "react-hot-toast";
import API_BASE_URL from "../../config";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${API_BASE_URL}/forgot-password`, { email });
      toast.success("Reset link sent! Check your email.");
      setEmail("");
    } catch (err) {
      toast.error("Failed to send reset link. Please check the email address.");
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
            <b>Forgot Password?</b>
          </h3>

          <p className="text-xs text-gray-500 text-center -mt-1">
            Enter your email and we'll send you a reset link.
          </p>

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
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
              className="bg-white border border-gray-200 text-gray-900 text-sm rounded-lg
              focus:ring-2 focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5
              placeholder-gray-400 transition-all duration-200 hover:border-blue-300"
            />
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
            {loading ? 'Sending...' : 'Send Reset Link'}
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

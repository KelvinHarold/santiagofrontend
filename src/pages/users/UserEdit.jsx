import React, { useState, useEffect } from "react";
import { FaCheckCircle as AlertSuccess, FaTimesCircle as AlertError } from "react-icons/fa";
import Layout from "../../components/Layout";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { FaUserEdit, FaArrowLeft, FaUser, FaEnvelope, FaUserTag, FaPercent, FaSave, FaChevronDown } from "react-icons/fa";
import { BeatLoader } from "react-spinners";
import Breadcrumbs from "../Breadcrumbs";
import API_BASE_URL from "../../config";

export default function UserEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [roles, setRoles] = useState([]);
  const [revenue, setRevenue] = useState(0);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/users/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const user = res.data;
        setName(user.name);
        setEmail(user.email);
        setRole(user.roles?.[0]?.name || user.role || '');
        setRevenue(user.revenue_percentage);
      } catch (err) {
        console.error("Error fetching user data:", err);
        setMessage("❌ Failed to fetch user data");
      } finally {
        setLoading(false);
      }
    };

    const fetchRoles = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/roles`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRoles(res.data);
      } catch (err) {
        console.error("Failed to fetch roles:", err);
      }
    };

    fetchUser();
    fetchRoles();
  }, [id, token]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setUpdating(true);
    try {
      await axios.put(
        `${API_BASE_URL}/users/${id}`,
        { name, email, role, revenue_percentage: revenue },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage("✅ User updated successfully!");
      setTimeout(() => navigate("/users"), 1500);
    } catch (err) {
      console.error("Error updating user:", err);
      setMessage("❌ Failed to update user");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-screen">
          <div className="text-center">
            <BeatLoader color="#3B82F6" size={12} />
            <p className="mt-3 text-sm text-gray-600">Loading user data...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen p-4 sm:p-6">
        <div className="max-w-md mx-auto">
          {/* Breadcrumbs */}
          <div className="mb-4">
            <Breadcrumbs />
          </div>

          {/* Header Section - Smaller */}
          <div className="flex items-center gap-2 mb-5">
            <button
              onClick={() => navigate("/users")}
              className="flex items-center gap-1.5 text-blue-600 hover:text-blue-800 transition-colors duration-200 p-1.5 rounded-lg hover:bg-blue-50/50 text-sm"
            >
              <FaArrowLeft className="text-xs" />
            </button>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Edit User</h1>
              <p className="text-sm text-gray-600 mt-0.5">Update user information</p>
            </div>
          </div>

          {/* Form Card - Smaller and smoother */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-300">
            <div className="bg-blue-600 p-4">
              <div className="flex items-center gap-3 text-white">
                <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                  <FaUserEdit className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">Edit User Information</h2>
                  <p className="text-blue-100 text-xs">Update the user details below</p>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-5">
              {message && (
                <div
                  className={`mb-4 p-3 rounded-lg border ${
                    message.includes("✅")
                      ? "bg-green-50 border-green-200 text-green-700"
                      : "bg-red-50 border-red-200 text-red-700"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {message.includes("✅") ? <AlertSuccess className="text-green-600 w-4 h-4" /> : <AlertError className="text-red-600 w-4 h-4" />}
                    <span className="font-semibold text-sm">{message.replace("✅ ", "").replace("❌ ", "")}</span>
                  </div>
                </div>
              )}

              <form onSubmit={handleUpdate} className="space-y-4">
                {/* Name Field - Smaller */}
                <div className="space-y-1.5">
                  <label className="flex items-center gap-1.5 font-medium text-gray-700 text-sm">
                    <FaUser className="text-blue-500 text-xs" />
                    Full Name
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      className="w-full border border-gray-200 px-3 py-2 pl-9 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/60 hover:bg-white/80 text-gray-800 placeholder-gray-400 text-sm"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter full name"
                      required
                    />
                    <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-500 text-xs" />
                  </div>
                </div>

                {/* Email Field - Smaller */}
                <div className="space-y-1.5">
                  <label className="flex items-center gap-1.5 font-medium text-gray-700 text-sm">
                    <FaEnvelope className="text-blue-500 text-xs" />
                    Email Address
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      className="w-full border border-gray-200 px-3 py-2 pl-9 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/60 hover:bg-white/80 text-gray-800 placeholder-gray-400 text-sm"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter email address"
                      required
                    />
                    <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-500 text-xs" />
                  </div>
                </div>

                {/* Role Field - Smaller */}
                <div className="space-y-1.5">
                  <label className="flex items-center gap-1.5 font-medium text-gray-700 text-sm">
                    <FaUserTag className="text-blue-500 text-xs" />
                    User Role
                  </label>
                  <div className="relative">
                    <select
                      className="w-full border border-gray-200 px-3 py-2 pl-9 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/60 hover:bg-white/80 appearance-none text-gray-800 text-sm"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      required
                    >
                      <option value="">Select a role</option>
                      {roles.map((r, index) => (
                        <option key={index} value={r.name}>
                          {r.name}
                        </option>
                      ))}
                    </select>
                    <FaUserTag className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-500 text-xs" />
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                      <FaChevronDown className="w-3 h-3" />
                    </div>
                  </div>
                </div>

                {/* Revenue Percentage Field - Smaller */}
                <div className="space-y-1.5">
                  <label className="flex items-center gap-1.5 font-medium text-gray-700 text-sm">
                    <FaPercent className="text-blue-500 text-xs" />
                    Revenue Percentage
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      className="w-full border border-gray-200 px-3 py-2 pl-9 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/60 hover:bg-white/80 text-gray-800 placeholder-gray-400 text-sm"
                      value={revenue}
                      onChange={(e) => setRevenue(e.target.value)}
                      min={0}
                      max={100}
                      placeholder="0-100%"
                      required
                    />
                    <FaPercent className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-500 text-xs" />
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                      <span className="text-xs">%</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 mt-0.5">Percentage of revenue allocated to this user (0-100)</p>
                </div>

                {/* Action Buttons - Smaller */}
                <div className="flex gap-2 pt-3">
                  <button
                    type="button"
                    onClick={() => navigate("/users")}
                    className="flex-1 bg-white/60 text-gray-700 px-4 py-2 rounded-lg hover:bg-white/80 transition-all duration-200 font-medium flex items-center justify-center gap-2 border border-gray-200 text-sm hover:shadow-sm"
                  >
                    <FaArrowLeft className="text-xs" />
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={updating}
                    className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-sm hover:shadow-md transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none font-semibold flex items-center justify-center gap-2 text-sm"
                  >
                    {updating ? (
                      <>
                        <div className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-white border-t-transparent"></div>
                        Updating...
                      </>
                    ) : (
                      <>
                        <FaSave className="text-xs" />
                        Update User
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Additional Info - Smaller */}
          <div className="mt-4 text-center">
            <p className="text-gray-600 text-xs">
              User ID: <span className="font-mono text-gray-800 bg-white/40 px-2 py-0.5 rounded">{id}</span>
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
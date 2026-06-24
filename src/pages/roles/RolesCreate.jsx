import React, { useState } from "react";
import { FaCheckCircle as AlertSuccess, FaTimesCircle as AlertError } from "react-icons/fa";
import Layout from "../../components/Layout";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaPlus, FaArrowLeft, FaUserShield, FaKey, FaUsers, FaLightbulb } from "react-icons/fa";
import Breadcrumbs from "../Breadcrumbs";
import API_BASE_URL from "../../config";

export default function RoleCreate() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(
        `${API_BASE_URL}/roles`,
        { name },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage("✅ Role created successfully!");
      setTimeout(() => navigate("/roles"), 1500);
    } catch (err) {
      console.error("Error creating role:", err);
      const errorMessage = err.response?.data?.message || err.response?.data?.error || "Failed to create role";
      setMessage(`❌ ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  const commonRoles = ["Admin", "Msimamizi", "Msaidizi", "Manager", "Supervisor", "User"];

  return (
    <Layout>
      <div className="min-h-screen p-4 sm:p-6">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumbs - Smaller */}
          <div className="mb-4">
            <Breadcrumbs />
          </div>

          {/* Header Section - Smaller */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 p-4 sm:p-5 mb-5 hover:shadow-md transition-shadow duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-blue-50">
                  <FaPlus className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Create New Role</h1>
                  <p className="text-sm text-gray-600 mt-0.5">Add a new role to the system</p>
                </div>
              </div>
              
              <button
                onClick={() => navigate("/roles")}
                className="bg-white/60 text-gray-700 px-4 py-2 rounded-lg hover:bg-white/80 transition-all duration-200 font-medium flex items-center gap-2 border border-gray-200 text-sm hover:shadow-sm"
              >
                <FaArrowLeft className="text-xs" />
                Back to Roles
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-5">
            {/* Main Form Card - Smaller */}
            <div className="lg:col-span-2">
              <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-300">
                <div className="bg-blue-600 p-4">
                  <div className="flex items-center gap-3 text-white">
                    <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                      <FaUserShield className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-white">Role Information</h2>
                      <p className="text-blue-100 text-xs">Enter the details for the new role</p>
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

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Role Name Field - Smaller */}
                    <div className="space-y-1.5">
                      <label className="flex items-center gap-1.5 font-medium text-gray-700 text-sm">
                        <FaKey className="text-blue-500 text-xs" />
                        Role Name
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="Enter role name (e.g., Admin, Msimamizi, Msaidizi)"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full border border-gray-200 px-3 py-2 pl-9 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/60 hover:bg-white/80 text-gray-800 placeholder-gray-400 text-sm"
                          required
                        />
                        <FaKey className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-500 text-xs" />
                      </div>
                      <p className="text-xs text-gray-600 mt-0.5">
                        Choose a descriptive name that represents the role's responsibilities
                      </p>
                    </div>

                    {/* Action Buttons - Smaller */}
                    <div className="flex gap-2 pt-3">
                      <button
                        type="button"
                        onClick={() => navigate("/roles")}
                        className="flex-1 bg-white/60 text-gray-700 px-4 py-2 rounded-lg hover:bg-white/80 transition-all duration-200 font-medium flex items-center justify-center gap-2 border border-gray-200 text-sm hover:shadow-sm"
                      >
                        <FaArrowLeft className="text-xs" />
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={loading}
                        className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-sm hover:shadow-md transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none font-semibold flex items-center justify-center gap-2 text-sm"
                      >
                        {loading ? (
                          <>
                            <div className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-white border-t-transparent"></div>
                            Creating...
                          </>
                        ) : (
                          <>
                            <FaPlus className="text-xs" />
                            Create Role
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>

            {/* Sidebar - Guidance & Common Roles - Smaller */}
            <div className="space-y-4">
              {/* Common Roles Card - Smaller */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-1.5 rounded-lg bg-blue-50">
                    <FaUsers className="h-4 w-4 text-blue-500" />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-700">Common Role Names</h3>
                </div>
                
                <div className="space-y-1.5">
                  <p className="text-xs text-gray-600 mb-2">Popular role names you can use:</p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {commonRoles.map((role, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => setName(role)}
                        className="text-xs bg-white/60 text-gray-700 px-2.5 py-1.5 rounded-lg hover:bg-white/80 transition-colors duration-200 text-center font-medium border border-gray-200 hover:shadow-sm"
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Best Practices Card - Smaller */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-1.5 rounded-lg bg-blue-50">
                    <FaLightbulb className="h-4 w-4 text-blue-500" />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-700">Best Practices</h3>
                </div>
                
                <ul className="space-y-2 text-xs text-gray-600">
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 mt-0.5">•</span>
                    <span>Use clear, descriptive names</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 mt-0.5">•</span>
                    <span>Consider hierarchy (Admin → Manager → User)</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 mt-0.5">•</span>
                    <span>Keep names consistent across the system</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 mt-0.5">•</span>
                    <span>Avoid special characters and spaces</span>
                  </li>
                </ul>
              </div>

              {/* Next Steps Card - Smaller */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow duration-300">
                <h4 className="font-semibold text-gray-700 text-sm mb-2 flex items-center gap-1.5">
                  <FaUserShield className="text-blue-500 text-xs" />
                  Next Steps
                </h4>
                <ul className="space-y-1.5 text-xs text-gray-600">
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 mt-0.5">1.</span>
                    <span>Create the role</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 mt-0.5">2.</span>
                    <span>Assign permissions to the role</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-blue-500 mt-0.5">3.</span>
                    <span>Assign users to the role</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Additional Info Footer - Smaller */}
          <div className="mt-5 text-center">
            <p className="text-gray-600 text-xs">
              Create roles to organize user permissions and access levels in your system
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
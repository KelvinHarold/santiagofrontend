import React, { useState } from "react";
import { FaCheckCircle as AlertSuccess, FaTimesCircle as AlertError } from "react-icons/fa";
import Layout from "../../components/Layout";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaPlus, FaArrowLeft, FaKey, FaUserShield, FaLightbulb } from "react-icons/fa";
import Breadcrumbs from "../Breadcrumbs";
import API_BASE_URL from "../../config";

export default function PermissionsCreate() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(
        `${API_BASE_URL}/permissions`,
        { 
          name,
          description: description || null 
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage("✅ Permission created successfully!");
      setTimeout(() => navigate("/permissions"), 1500);
    } catch (err) {
      console.error("Error creating permission:", err);
      setMessage("❌ Failed to create permission");
    } finally {
      setLoading(false);
    }
  };

  const permissionCategories = [
    {
      name: "User Management",
      permissions: ["create_user", "edit_user", "delete_user", "view_users"],
      color: "bg-blue-100 text-blue-700 border-blue-200"
    },
    {
      name: "Role Management", 
      permissions: ["create_role", "edit_role", "delete_role", "view_roles"],
      color: "bg-purple-100 text-purple-700 border-purple-200"
    },
    {
      name: "Report Management",
      permissions: ["create_report", "edit_report", "delete_report", "view_reports"],
      color: "bg-green-100 text-green-700 border-green-200"
    },
    {
      name: "Expense Management",
      permissions: ["create_expense", "edit_expense", "delete_expense", "view_expenses"],
      color: "bg-red-100 text-red-700 border-red-200"
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen p-4 sm:p-6">
        <div className="max-w-6xl mx-auto">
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
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Create New Permission</h1>
                  <p className="text-sm text-gray-600 mt-0.5">Add a new permission to the system</p>
                </div>
              </div>
              
              <button
                onClick={() => navigate("/permissions")}
                className="bg-white/60 text-gray-700 px-4 py-2 rounded-lg hover:bg-white/80 transition-all duration-200 font-medium flex items-center gap-2 border border-gray-200 text-sm hover:shadow-sm"
              >
                <FaArrowLeft className="text-xs" />
                Back to Permissions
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
                      <FaKey className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-white">Permission Information</h2>
                      <p className="text-blue-100 text-xs">Enter the details for the new permission</p>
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
                    {/* Permission Name Field - Smaller */}
                    <div className="space-y-1.5">
                      <label className="flex items-center gap-1.5 font-medium text-gray-700 text-sm">
                        <FaUserShield className="text-blue-500 text-xs" />
                        Permission Name
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="Enter permission name (e.g., create_user, view_reports)"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full border border-gray-200 px-3 py-2 pl-9 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/60 hover:bg-white/80 text-gray-800 placeholder-gray-400 text-sm"
                          required
                        />
                        <FaKey className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-500 text-xs" />
                      </div>
                      <p className="text-xs text-gray-600 mt-0.5">
                        Use snake_case format (e.g., create_user, delete_report, view_expenses)
                      </p>
                    </div>

                    {/* Description Field - Smaller */}
                    <div className="space-y-1.5">
                      <label className="flex items-center gap-1.5 font-medium text-gray-700 text-sm">
                        <FaLightbulb className="text-blue-500 text-xs" />
                        Description (Optional)
                      </label>
                      <div className="relative">
                        <textarea
                          placeholder="Enter a description for this permission"
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                          rows={3}
                          className="w-full border border-gray-200 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/60 hover:bg-white/80 text-gray-800 placeholder-gray-400 text-sm resize-none"
                        />
                      </div>
                      <p className="text-xs text-gray-600 mt-0.5">
                        Provide a clear description of what this permission allows
                      </p>
                    </div>

                    {/* Action Buttons - Smaller */}
                    <div className="flex gap-2 pt-3">
                      <button
                        type="button"
                        onClick={() => navigate("/permissions")}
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
                            Create Permission
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>

            {/* Sidebar - Common Permissions & Guidance - Smaller */}
            <div className="space-y-4">
              {/* Common Permissions Card - Smaller */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-1.5 rounded-lg bg-blue-50">
                    <FaUserShield className="h-4 w-4 text-blue-500" />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-700">Common Permissions</h3>
                </div>
                
                <div className="space-y-3">
                  {permissionCategories.map((category, index) => (
                    <div key={index} className="space-y-1.5">
                      <h4 className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold border ${category.color}`}>
                        {category.name}
                      </h4>
                      <div className="grid grid-cols-1 gap-1">
                        {category.permissions.map((permission, permIndex) => (
                          <button
                            key={permIndex}
                            type="button"
                            onClick={() => setName(permission)}
                            className="text-xs bg-white/60 text-gray-700 px-2.5 py-1.5 rounded-lg hover:bg-white/80 transition-colors duration-200 text-left font-mono border border-gray-200 hover:shadow-sm"
                          >
                            {permission}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        
        </div>
      </div>
    </Layout>
  );
}
import React, { useEffect, useState } from "react";
import { FaCheckCircle as AlertSuccess, FaTimesCircle as AlertError } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../../components/Layout";
import axios from "axios";
import { FaEdit, FaArrowLeft, FaKey, FaUserShield, FaSave, FaLightbulb } from "react-icons/fa";
import { BeatLoader } from "react-spinners";
import Breadcrumbs from "../Breadcrumbs";
import API_BASE_URL from "../../config";

export default function PermissionsEdit() {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState("");
  const [permissionDetails, setPermissionDetails] = useState(null);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchPermission = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/permissions/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setName(res.data.name);
        setDescription(res.data.description || "");
        setPermissionDetails(res.data);
      } catch (err) {
        console.error("Error fetching permission:", err);
        setMessage("❌ Failed to fetch permission data");
      } finally {
        setLoading(false);
      }
    };
    fetchPermission();
  }, [id, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUpdating(true);
    try {
      await axios.put(
        `${API_BASE_URL}/permissions/${id}`,
        { 
          name,
          description: description || null 
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage("✅ Permission updated successfully!");
      setTimeout(() => navigate("/permissions"), 1500);
    } catch (err) {
      console.error("Error updating permission:", err);
      setMessage("❌ Failed to update permission");
    } finally {
      setUpdating(false);
    }
  };

  const getPermissionCategory = (permissionName) => {
    if (permissionName?.includes('user')) return 'Users';
    if (permissionName?.includes('role')) return 'Roles';
    if (permissionName?.includes('report')) return 'Reports';
    if (permissionName?.includes('expense')) return 'Expenses';
    if (permissionName?.includes('office')) return 'Office';
    return 'General';
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Users': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Roles': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Reports': return 'bg-green-100 text-green-700 border-green-200';
      case 'Expenses': return 'bg-red-100 text-red-700 border-red-200';
      case 'Office': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-screen">
          <div className="text-center">
            <BeatLoader color="#3B82F6" size={12} />
            <p className="mt-3 text-sm text-gray-600">Loading permission data...</p>
          </div>
        </div>
      </Layout>
    );
  }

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
                  <FaEdit className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Edit Permission</h1>
                  <p className="text-sm text-gray-600 mt-0.5">Update permission information</p>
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
                      <h2 className="text-base font-bold text-white">Edit Permission Information</h2>
                      <p className="text-blue-100 text-xs">Update the permission details below</p>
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
                            Update Permission
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>

            {/* Sidebar - Permission Details & Guidance - Smaller */}
            <div className="space-y-4">
              {/* Permission Summary Card - Smaller */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-1.5 rounded-lg bg-blue-50">
                    <FaUserShield className="h-4 w-4 text-blue-500" />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-700">Permission Summary</h3>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-2.5 bg-white/60 rounded-lg">
                    <span className="text-xs font-medium text-gray-600">Permission ID</span>
                    <span className="font-mono text-xs font-bold text-gray-800">{id}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-2.5 bg-white/60 rounded-lg">
                    <span className="text-xs font-medium text-gray-600">Current Name</span>
                    <span className="text-xs font-semibold text-blue-600">{permissionDetails?.name}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-2.5 bg-white/60 rounded-lg">
                    <span className="text-xs font-medium text-gray-600">Category</span>
                    <span className={`inline-flex px-2 py-0.5 text-xs font-semibold rounded-full border ${getCategoryColor(getPermissionCategory(permissionDetails?.name || ''))}`}>
                      {getPermissionCategory(permissionDetails?.name || '')}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center p-2.5 bg-white/60 rounded-lg">
                    <span className="text-xs font-medium text-gray-600">Status</span>
                    <span className="inline-flex px-2 py-0.5 text-xs font-semibold bg-green-100 text-green-800 rounded-full">
                      Active
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Actions Card - Smaller */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-1.5 rounded-lg bg-blue-50">
                    <FaKey className="h-4 w-4 text-blue-500" />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-700">Quick Actions</h3>
                </div>
                
                <div className="space-y-2">
                  <button
                    onClick={() => navigate("/permissions")}
                    className="w-full bg-blue-50 text-blue-700 px-3 py-2 rounded-lg hover:bg-blue-100 transition-all duration-200 font-medium flex items-center justify-center gap-2 text-sm"
                  >
                    <FaUserShield className="text-xs" />
                    View All Permissions
                  </button>
                  
                  <button
                    onClick={() => navigate("/permissions/create")}
                    className="w-full bg-green-50 text-green-700 px-3 py-2 rounded-lg hover:bg-green-100 transition-all duration-200 font-medium flex items-center justify-center gap-2 text-sm"
                  >
                    <FaEdit className="text-xs" />
                    Create New Permission
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Info Footer - Smaller */}
          <div className="mt-5 text-center">
            <p className="text-gray-600 text-xs">
              Last updated: {new Date().toLocaleDateString()} • Permission ID: {id}
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
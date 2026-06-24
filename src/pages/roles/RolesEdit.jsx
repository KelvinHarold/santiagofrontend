import React, { useEffect, useState } from "react";
import { FaCheckCircle as AlertSuccess, FaTimesCircle as AlertError } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../../components/Layout";
import axios from "axios";
import { FaEdit, FaArrowLeft, FaUserShield, FaSave, FaKey, FaUsers } from "react-icons/fa";
import { BeatLoader } from "react-spinners";
import Breadcrumbs from "../Breadcrumbs";
import API_BASE_URL from "../../config";

export default function RoleEdit() {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState("");
  const [roleDetails, setRoleDetails] = useState(null);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchRole = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/roles/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setName(res.data.name);
        setRoleDetails(res.data);
      } catch (err) {
        console.error("Error fetching role:", err);
        const errorMessage = err.response?.data?.message || err.response?.data?.error || "Failed to fetch role data";
        setMessage(`❌ ${errorMessage}`);
      } finally {
        setLoading(false);
      }
    };
    fetchRole();
  }, [id, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUpdating(true);
    try {
      await axios.put(
        `${API_BASE_URL}/roles/${id}`,
        { name },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage("✅ Role updated successfully!");
      setTimeout(() => navigate("/roles"), 1500);
    } catch (err) {
      console.error("Error updating role:", err);
      const errorMessage = err.response?.data?.message || err.response?.data?.error || "Failed to update role";
      setMessage(`❌ ${errorMessage}`);
    } finally {
      setUpdating(false);
    }
  };

  // Loader while fetching role
  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-screen">
          <div className="text-center">
            <BeatLoader color="#3B82F6" size={12} />
            <p className="mt-3 text-sm text-gray-600">Loading role data...</p>
          </div>
        </div>
      </Layout>
    );
  }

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
                  <FaEdit className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Edit Role</h1>
                  <p className="text-sm text-gray-600 mt-0.5">Update role information and permissions</p>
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
            {/* Role Information Card - Smaller */}
            <div className="lg:col-span-2">
              <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-300">
                <div className="bg-blue-600 p-4">
                  <div className="flex items-center gap-3 text-white">
                    <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                      <FaUserShield className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-white">Role Information</h2>
                      <p className="text-blue-100 text-xs">Update the role details below</p>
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
                            Update Role
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>

            {/* Sidebar - Role Details - Smaller */}
            <div className="space-y-4">
              {/* Role Summary Card - Smaller */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-1.5 rounded-lg bg-blue-50">
                    <FaUserShield className="h-4 w-4 text-blue-500" />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-700">Role Summary</h3>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-2.5 bg-white/60 rounded-lg">
                    <span className="text-xs font-medium text-gray-600">Role ID</span>
                    <span className="font-mono text-xs font-bold text-gray-800">{id}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-2.5 bg-white/60 rounded-lg">
                    <span className="text-xs font-medium text-gray-600">Current Name</span>
                    <span className="text-xs font-semibold text-blue-600">{roleDetails?.name}</span>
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
                    <FaUsers className="h-4 w-4 text-blue-500" />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-700">Quick Actions</h3>
                </div>
                
                <div className="space-y-2">
                  <button
                    onClick={() => navigate(`/roles/${id}/permissions`)}
                    className="w-full bg-purple-50 text-purple-700 px-3 py-2 rounded-lg hover:bg-purple-100 transition-all duration-200 font-medium flex items-center justify-center gap-2 text-sm"
                  >
                    <FaKey className="text-xs" />
                    Manage Permissions
                  </button>
                  
                  <button
                    onClick={() => navigate("/roles")}
                    className="w-full bg-blue-50 text-blue-700 px-3 py-2 rounded-lg hover:bg-blue-100 transition-all duration-200 font-medium flex items-center justify-center gap-2 text-sm"
                  >
                    <FaUsers className="text-xs" />
                    View All Roles
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Info Footer - Smaller */}
          <div className="mt-5 text-center">
            <p className="text-gray-600 text-xs">
              Last updated: {new Date().toLocaleDateString()} • Role ID: {id}
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
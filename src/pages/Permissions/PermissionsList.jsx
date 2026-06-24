import React, { useEffect, useState } from "react";
import { FaCheckCircle as AlertSuccess, FaTimesCircle as AlertError } from "react-icons/fa";
import Layout from "../../components/Layout";
import { Link } from "react-router-dom";
import axios from "axios";
import { FaEdit, FaTrash, FaPlus, FaSearch, FaKey, FaUserShield } from "react-icons/fa";
import { BeatLoader } from "react-spinners";
import Breadcrumbs from "../Breadcrumbs";
import API_BASE_URL from "../../config";

export default function PermissionsList() {
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchPermissions = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/permissions`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPermissions(res.data);
      } catch (err) {
        console.error("Error fetching permissions:", err);
        setMessage("❌ Failed to fetch permissions");
      } finally {
        setLoading(false);
      }
    };
    fetchPermissions();
  }, [token]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this permission?")) return;

    try {
      await axios.delete(`${API_BASE_URL}/permissions/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPermissions(permissions.filter((p) => p.id !== id));
      setMessage("✅ Permission deleted successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error("Error deleting permission:", err);
      setMessage("❌ Failed to delete permission");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const filteredPermissions = permissions.filter(permission => 
    permission.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getPermissionCategory = (permissionName) => {
    if (permissionName.includes('user')) return 'Users';
    if (permissionName.includes('role')) return 'Roles';
    if (permissionName.includes('report')) return 'Reports';
    if (permissionName.includes('expense')) return 'Expenses';
    if (permissionName.includes('office')) return 'Office';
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
            <p className="mt-3 text-sm text-gray-600">Loading permissions...</p>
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
                  <FaUserShield className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Permissions Management</h1>
                  <p className="text-sm text-gray-600 mt-0.5">Manage system permissions and access controls</p>
                </div>
              </div>
              
              <Link
                to="/permissions/create"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-sm hover:shadow-md transform hover:-translate-y-0.5 font-semibold flex items-center gap-2 whitespace-nowrap text-sm"
              >
                <FaPlus className="text-sm" />
                Add New Permission
              </Link>
            </div>
          </div>

          {/* Stats Cards - Smaller */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
            {/* Total Permissions Card - Blue */}
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-3 shadow-sm border-l-4 border-blue-500 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-xs font-medium">Total Permissions</p>
                  <p className="text-xl font-bold text-gray-800 mt-0.5">{permissions.length}</p>
                </div>
                <div className="p-2 rounded-lg bg-blue-50">
                  <FaKey className="h-5 w-5 text-blue-500" />
                </div>
              </div>
            </div>
            
            {/* User Permissions Card - Green */}
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-3 shadow-sm border-l-4 border-green-500 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-xs font-medium">User Permissions</p>
                  <p className="text-xl font-bold text-gray-800 mt-0.5">
                    {permissions.filter(p => p.name.includes('user')).length}
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-green-50">
                  <FaUserShield className="h-5 w-5 text-green-500" />
                </div>
              </div>
            </div>
            
            {/* Role Permissions Card - Purple */}
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-3 shadow-sm border-l-4 border-purple-500 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-xs font-medium">Role Permissions</p>
                  <p className="text-xl font-bold text-gray-800 mt-0.5">
                    {permissions.filter(p => p.name.includes('role')).length}
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-purple-50">
                  <FaUserShield className="h-5 w-5 text-purple-500" />
                </div>
              </div>
            </div>
            
            {/* Report Permissions Card - Red */}
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-3 shadow-sm border-l-4 border-red-500 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-xs font-medium">Report Permissions</p>
                  <p className="text-xl font-bold text-gray-800 mt-0.5">
                    {permissions.filter(p => p.name.includes('report')).length}
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-red-50">
                  <FaKey className="h-5 w-5 text-red-500" />
                </div>
              </div>
            </div>
          </div>

          {/* Message Alert - Smaller */}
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

          {/* Search Section - Smaller */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 p-4 mb-4 hover:shadow-md transition-shadow duration-300">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaSearch className="text-blue-500 text-sm" />
                </div>
                <input
                  type="text"
                  placeholder="Search permissions by name..."
                  className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/60 hover:bg-white/80 transition-colors duration-200 text-gray-800 placeholder-gray-400 text-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Permissions Table - Smaller */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-300">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50/80">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Permission
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Category
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredPermissions.length > 0 ? (
                    filteredPermissions.map((permission, index) => {
                      const category = getPermissionCategory(permission.name);
                      const categoryColor = getCategoryColor(category);
                      
                      return (
                        <tr
                          key={permission.id}
                          className="hover:bg-blue-50/30 transition-colors duration-150"
                        >
                          <td className="px-4 py-3 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="p-1.5 rounded-lg bg-blue-50">
                                <FaKey className="h-4 w-4 text-blue-500" />
                              </div>
                              <div className="ml-3">
                                <div className="text-sm font-semibold text-gray-800">
                                  {permission.name}
                                </div>
                                <div className="text-xs text-gray-600">
                                  ID: {permission.id}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold border ${categoryColor}`}>
                              {category}
                            </span>
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-right">
                            <div className="flex justify-end gap-1.5">
                              <Link
                                to={`/permissions/edit/${permission.id}`}
                                className="bg-green-50 text-green-600 px-2.5 py-1.5 rounded-lg hover:bg-green-100 transition-colors duration-200 hover:text-green-800 flex items-center gap-1.5 text-xs font-medium"
                                title="Edit Permission"
                              >
                                <FaEdit size={12} />
                                Edit
                              </Link>
                              <button
                                onClick={() => handleDelete(permission.id)}
                                className="bg-red-50 text-red-600 px-2.5 py-1.5 rounded-lg hover:bg-red-100 transition-colors duration-200 hover:text-red-800 flex items-center gap-1.5 text-xs font-medium"
                                title="Delete Permission"
                              >
                                <FaTrash size={12} />
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="3" className="px-4 py-10 text-center">
                        <div className="text-gray-800 text-base font-medium">
                          No permissions found
                        </div>
                        <p className="text-gray-600 text-sm mt-1">
                          {searchTerm ? "Try adjusting your search" : "Get started by creating your first permission"}
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer Info - Smaller */}
          <div className="mt-4 text-center text-gray-600 text-xs">
            Showing {filteredPermissions.length} of {permissions.length} permissions
          </div>
        </div>
      </div>
    </Layout>
  );
}
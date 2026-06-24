import React, { useEffect, useState } from "react";
import { FaCheckCircle as AlertSuccess, FaTimesCircle as AlertError } from "react-icons/fa";
import Layout from "../../components/Layout";
import { Link } from "react-router-dom";
import axios from "axios";
import { FaEdit, FaTrash, FaPlus, FaKey, FaSearch, FaUserShield, FaUserCog } from "react-icons/fa";
import { BeatLoader } from "react-spinners";
import Breadcrumbs from "../Breadcrumbs";
import API_BASE_URL from "../../config";

export default function RolesList() {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/roles`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRoles(res.data);
      } catch (err) {
        console.error("Error fetching roles:", err);
        setMessage("❌ Failed to fetch roles");
      } finally {
        setLoading(false);
      }
    };
    fetchRoles();
  }, [token]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this role?")) return;

    try {
      await axios.delete(`${API_BASE_URL}/roles/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRoles(roles.filter((r) => r.id !== id));
      setMessage("✅ Role deleted successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error("Error deleting role:", err);
      setMessage("❌ Failed to delete role");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  // Filter roles based on search
  const filteredRoles = roles.filter(role => 
    role.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRoleBadgeColor = (roleName) => {
    switch (roleName) {
      case "Admin": return "bg-red-100 text-red-700 border-red-200";
      case "Msimamizi": return "bg-green-100 text-green-700 border-green-200";
      case "Msaidizi": return "bg-blue-100 text-blue-700 border-blue-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-screen">
          <div className="text-center">
            <BeatLoader color="#3B82F6" size={12} />
            <p className="mt-3 text-sm text-gray-600">Loading roles...</p>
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
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Roles Management</h1>
                  <p className="text-sm text-gray-600 mt-0.5">Manage system roles and permissions</p>
                </div>
              </div>
              
              <Link
                to="/roles/create"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-sm hover:shadow-md transform hover:-translate-y-0.5 font-semibold flex items-center gap-2 whitespace-nowrap text-sm"
              >
                <FaPlus className="text-sm" />
                Add New Role
              </Link>
            </div>
          </div>

          {/* Stats Cards - Smaller */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
            {/* Total Roles Card - Blue */}
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-3 shadow-sm border-l-4 border-blue-500 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-xs font-medium">Total Roles</p>
                  <p className="text-xl font-bold text-gray-800 mt-0.5">{roles.length}</p>
                </div>
                <div className="p-2 rounded-lg bg-blue-50">
                  <FaUserShield className="h-5 w-5 text-blue-500" />
                </div>
              </div>
            </div>
            
            {/* Admin Roles Card - Red */}
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-3 shadow-sm border-l-4 border-red-500 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-xs font-medium">Admin Roles</p>
                  <p className="text-xl font-bold text-gray-800 mt-0.5">
                    {roles.filter(r => r.name === "Admin").length}
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-red-50">
                  <FaKey className="h-5 w-5 text-red-500" />
                </div>
              </div>
            </div>
            
            {/* Msimamizi Card - Green */}
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-3 shadow-sm border-l-4 border-green-500 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-xs font-medium">Msimamizi</p>
                  <p className="text-xl font-bold text-gray-800 mt-0.5">
                    {roles.filter(r => r.name === "Msimamizi").length}
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-green-50">
                  <FaUserCog className="h-5 w-5 text-green-500" />
                </div>
              </div>
            </div>
            
            {/* Msaidizi Card - Yellow */}
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-3 shadow-sm border-l-4 border-yellow-500 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-xs font-medium">Msaidizi</p>
                  <p className="text-xl font-bold text-gray-800 mt-0.5">
                    {roles.filter(r => r.name === "Msaidizi").length}
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-yellow-50">
                  <FaUserCog className="h-5 w-5 text-yellow-500" />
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
              {/* Search Input */}
              <div className="flex-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaSearch className="text-blue-500 text-sm" />
                </div>
                <input
                  type="text"
                  placeholder="Search roles by name..."
                  className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/60 hover:bg-white/80 transition-colors duration-200 text-gray-800 placeholder-gray-400 text-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Roles Table - Smaller */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-300">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50/80">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Role
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredRoles.length > 0 ? (
                    filteredRoles.map((role, index) => (
                      <tr
                        key={role.id ?? `role-${index}`}
                        className="hover:bg-blue-50/30 transition-colors duration-150"
                      >
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="p-1.5 rounded-lg bg-blue-50">
                              <FaKey className="h-4 w-4 text-blue-500" />
                            </div>
                            <div className="ml-3">
                              <div className="text-sm font-semibold text-gray-800">
                                {role.name}
                              </div>
                              <div className="text-xs text-gray-600">
                                Role ID: {role.id}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold border ${getRoleBadgeColor(role.name)}`}>
                            {role.name}
                          </span>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-right">
                          <div className="flex justify-end gap-1.5">
                            <Link
                              to={`/roles/edit/${role.id}`}
                              className="bg-green-50 text-green-600 px-2.5 py-1.5 rounded-lg hover:bg-green-100 transition-colors duration-200 hover:text-green-800 flex items-center gap-1.5 text-xs font-medium"
                              title="Edit Role"
                            >
                              <FaEdit size={12} />
                              Edit
                            </Link>
                            
                            <Link
                              to={`/roles/${role.id}/permissions`}
                              className="bg-blue-50 text-blue-600 px-2.5 py-1.5 rounded-lg hover:bg-blue-100 transition-colors duration-200 hover:text-blue-800 flex items-center gap-1.5 text-xs font-medium"
                              title="Assign Permissions"
                            >
                              <FaKey size={12} />
                              Permissions
                            </Link>
                            <button
                              onClick={() => handleDelete(role.id)}
                              className="bg-red-50 text-red-600 px-2.5 py-1.5 rounded-lg hover:bg-red-100 transition-colors duration-200 hover:text-red-800 flex items-center gap-1.5 text-xs font-medium"
                              title="Delete Role"
                            >
                              <FaTrash size={12} />
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3" className="px-4 py-10 text-center">
                        <div className="text-gray-800 text-base font-medium">
                          No roles found
                        </div>
                        <p className="text-gray-600 text-sm mt-1">
                          {searchTerm ? "Try adjusting your search" : "Get started by creating your first role"}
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
            Showing {filteredRoles.length} of {roles.length} roles
          </div>
        </div>
      </div>
    </Layout>
  );
}
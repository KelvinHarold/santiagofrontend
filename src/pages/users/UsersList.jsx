import React, { useEffect, useState } from "react";
import { FaCheckCircle as AlertSuccess, FaTimesCircle as AlertError } from "react-icons/fa";
import Layout from "../../components/Layout";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaEdit, FaTrash, FaPlus, FaUser, FaSearch, FaEye, FaUsers } from "react-icons/fa";
import { BeatLoader } from "react-spinners";
import Breadcrumbs from "../Breadcrumbs";
import API_BASE_URL from "../../config";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState("");
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/users`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsers(res.data);
      } catch (err) {
        console.error("Error fetching users:", err);
        setMessage("❌ Failed to fetch users");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [token]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await axios.delete(`${API_BASE_URL}/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(users.filter((u) => u.id !== id));
      setMessage("✅ User deleted successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error("Error deleting user:", err);
      setMessage("❌ Failed to delete user");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const getUserRole = (user) => user.roles?.[0]?.name || user.role || '';

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === "" || getUserRole(user) === filterRole;
    return matchesSearch && matchesRole;
  });

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case "Admin": return "bg-red-100 text-red-800 border-red-200";
      case "Msimamizi": return "bg-purple-100 text-purple-800 border-purple-200";
      case "Msaidizi": return "bg-green-100 text-green-800 border-green-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-screen">
          <div className="text-center">
            <BeatLoader color="#3B82F6" size={12} />
            <p className="mt-3 text-sm text-gray-600">Loading users...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen p-4 sm:p-6">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumbs */}
          <div className="mb-4">
            <Breadcrumbs />
          </div>

          {/* Header Section - Reduced size */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 p-4 sm:p-5 mb-4 hover:shadow-md transition-shadow duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-blue-50">
                  <FaUsers className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-800">User Management</h1>
                  <p className="text-sm text-gray-600 mt-0.5">Manage all system users and their permissions</p>
                </div>
              </div>
              
              <button
                onClick={() => navigate("/users/create")}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-sm hover:shadow-md transform hover:-translate-y-0.5 font-semibold flex items-center gap-2 whitespace-nowrap text-sm"
              >
                <FaPlus className="text-sm" />
                Add New User
              </button>
            </div>
          </div>

          {/* Stats Cards - Smaller and smoother */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
            {/* Total Users Card - Blue */}
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-3 shadow-sm border-l-4 border-blue-500 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-xs font-medium">Total Users</p>
                  <p className="text-xl font-bold text-gray-800 mt-0.5">{users.length}</p>
                </div>
                <div className="p-2 rounded-lg bg-blue-50">
                  <FaUsers className="h-5 w-5 text-blue-500" />
                </div>
              </div>
            </div>
            
            {/* Admins Card - Red */}
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-3 shadow-sm border-l-4 border-red-500 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-xs font-medium">Admins</p>
                  <p className="text-xl font-bold text-gray-800 mt-0.5">
                    {users.filter(u => (u.roles?.[0]?.name || u.role) === "Admin").length}
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-red-50">
                  <FaUser className="h-5 w-5 text-red-500" />
                </div>
              </div>
            </div>
            
            {/* Msimamizi Card - Purple */}
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-3 shadow-sm border-l-4 border-purple-500 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-xs font-medium">Msimamizi</p>
                  <p className="text-xl font-bold text-gray-800 mt-0.5">
                    {users.filter(u => (u.roles?.[0]?.name || u.role) === "Msimamizi").length}
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-purple-50">
                  <FaUser className="h-5 w-5 text-purple-500" />
                </div>
              </div>
            </div>
            
            {/* Msaidizi Card - Green */}
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-3 shadow-sm border-l-4 border-green-500 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-xs font-medium">Msaidizi</p>
                  <p className="text-xl font-bold text-gray-800 mt-0.5">
                    {users.filter(u => (u.roles?.[0]?.name || u.role) === "Msaidizi").length}
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-green-50">
                  <FaUser className="h-5 w-5 text-green-500" />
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

          {/* Filters Section - Smaller */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 p-4 mb-4 hover:shadow-md transition-shadow duration-300">
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Search Input */}
              <div className="flex-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaSearch className="text-blue-500 text-sm" />
                </div>
                <input
                  type="text"
                  placeholder="Search users by name or email..."
                  className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/60 hover:bg-white/80 transition-colors duration-200 text-gray-800 placeholder-gray-400 text-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* Role Filter */}
              <div className="w-full sm:w-48">
                <select
                  className="w-full border border-gray-200 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/60 hover:bg-white/80 transition-colors duration-200 appearance-none text-gray-800 text-sm"
                  value={filterRole}
                  onChange={(e) => setFilterRole(e.target.value)}
                >
                  <option value="">All Roles</option>
                  <option value="Admin">Admin</option>
                  <option value="Msimamizi">Msimamizi</option>
                  <option value="Msaidizi">Msaidizi</option>
                </select>
              </div>
            </div>
          </div>

          {/* Users Table - Smaller */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-300">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50/80">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      User
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Role
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Revenue %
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
                  {filteredUsers.length > 0 ? (
                    filteredUsers.map((user, index) => (
                      <tr
                        key={user.id}
                        className="hover:bg-blue-50/30 transition-colors duration-150"
                      >
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="p-1.5 rounded-lg bg-blue-50">
                              <FaUser className="h-4 w-4 text-blue-500" />
                            </div>
                            <div className="ml-3">
                              <div className="text-sm font-semibold text-gray-800">
                                {user.name}
                              </div>
                              <div className="text-xs text-gray-600">
                                {user.email}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold border ${getRoleBadgeColor(getUserRole(user))}`}>
                            {getUserRole(user) || '—'}
                          </span>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className="inline-flex px-2.5 py-1 bg-blue-50 text-gray-700 border border-blue-200 rounded-full text-xs font-semibold">
                            {user.revenue_percentage}%
                          </span>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className="inline-flex px-2.5 py-1 bg-green-50 text-gray-700 border border-green-200 rounded-full text-xs font-semibold">
                            Active
                          </span>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-right">
                          <div className="flex justify-end gap-1.5">
                            <button
                              onClick={() => navigate(`/users/edit/${user.id}`)}
                              className="bg-blue-50 text-blue-600 p-1.5 rounded-lg hover:bg-blue-100 transition-colors duration-200 hover:text-blue-800"
                              title="Edit User"
                            >
                              <FaEdit size={13} />
                            </button>
                            <button
                              onClick={() => handleDelete(user.id)}
                              className="bg-red-50 text-red-600 p-1.5 rounded-lg hover:bg-red-100 transition-colors duration-200 hover:text-red-800"
                              title="Delete User"
                            >
                              <FaTrash size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="px-4 py-10 text-center">
                        <div className="text-gray-800 text-base font-medium">
                          No users found
                        </div>
                        <p className="text-gray-600 text-sm mt-1">
                          {searchTerm || filterRole ? "Try adjusting your search or filters" : "Get started by creating your first user"}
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
            Showing {filteredUsers.length} of {users.length} users
          </div>
        </div>
      </div>
    </Layout>
  );
}
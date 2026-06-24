import React, { useEffect, useState } from "react";
import { FaCheckCircle as AlertSuccess, FaTimesCircle as AlertError } from "react-icons/fa";
import Layout from "../../components/Layout";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaSave, FaArrowLeft, FaKey, FaUserShield, FaCheck, FaTimes } from "react-icons/fa";
import { BeatLoader } from "react-spinners";
import Breadcrumbs from "../Breadcrumbs";
import API_BASE_URL from "../../config";

export default function RolePermissions() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [permissions, setPermissions] = useState([]);
  const [rolePermissions, setRolePermissions] = useState([]);
  const [roleName, setRoleName] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        const permissionsRes = await axios.get(`${API_BASE_URL}/permissions`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPermissions(permissionsRes.data);

        const roleRes = await axios.get(`${API_BASE_URL}/roles/${id}/permissions`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRolePermissions(roleRes.data.permissions || []);
        setRoleName(roleRes.data.role_name || "");

      } catch (err) {
        console.error(err);
        const errorMessage = err.response?.data?.message || err.response?.data?.error || "Failed to load permissions data";
        setMessage(`❌ ${errorMessage}`);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, token]);

  const handleToggle = (permissionName) => {
    setRolePermissions((prev) =>
      prev.includes(permissionName)
        ? prev.filter((p) => p !== permissionName)
        : [...prev, permissionName]
    );
  };

  const handleSelectAll = () => {
    const allPermissionNames = permissions.map(p => p.name);
    setRolePermissions(allPermissionNames);
  };

  const handleSelectNone = () => {
    setRolePermissions([]);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await axios.post(
        `${API_BASE_URL}/roles/${id}/permissions`,
        { permissions: rolePermissions },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage("✅ Permissions updated successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error(err);
      const errorMessage = err.response?.data?.message || err.response?.data?.error || "Failed to update permissions";
      setMessage(`❌ ${errorMessage}`);
      setTimeout(() => setMessage(""), 3000);
    } finally {
      setSaving(false);
    }
  };

  const getPermissionCategory = (permissionName) => {
    if (permissionName.includes('user')) return 'Users';
    if (permissionName.includes('role')) return 'Roles';
    if (permissionName.includes('report')) return 'Reports';
    if (permissionName.includes('expense')) return 'Expenses';
    if (permissionName.includes('office')) return 'Office';
    return 'General';
  };

  const categorizedPermissions = permissions.reduce((acc, permission) => {
    const category = getPermissionCategory(permission.name.toLowerCase());
    if (!acc[category]) acc[category] = [];
    acc[category].push(permission);
    return acc;
  }, {});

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
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Manage Permissions</h1>
                  <p className="text-sm text-gray-600 mt-0.5">
                    Assign permissions to role: <span className="font-semibold text-blue-600">{roleName}</span>
                  </p>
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

          <div className="grid lg:grid-cols-4 gap-5">
            {/* Main Permissions Card - Smaller */}
            <div className="lg:col-span-3">
              <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-300">
                <div className="bg-blue-600 p-4">
                  <div className="flex items-center gap-3 text-white">
                    <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                      <FaKey className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-white">Role Permissions</h2>
                      <p className="text-blue-100 text-xs">
                        {rolePermissions.length} of {permissions.length} permissions selected
                      </p>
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

                  {/* Bulk Actions - Smaller */}
                  <div className="flex gap-2 mb-4">
                    <button
                      onClick={handleSelectAll}
                      className="bg-green-50 text-green-700 px-3 py-1.5 rounded-lg hover:bg-green-100 transition-colors duration-200 font-medium flex items-center gap-1.5 text-xs"
                    >
                      <FaCheck className="text-xs" />
                      Select All
                    </button>
                    <button
                      onClick={handleSelectNone}
                      className="bg-red-50 text-red-700 px-3 py-1.5 rounded-lg hover:bg-red-100 transition-colors duration-200 font-medium flex items-center gap-1.5 text-xs"
                    >
                      <FaTimes className="text-xs" />
                      Select None
                    </button>
                  </div>

                  {/* Permissions by Category - Smaller */}
                  <div className="space-y-4">
                    {Object.entries(categorizedPermissions).map(([category, categoryPermissions]) => (
                      <div key={category} className="border border-gray-200 rounded-lg overflow-hidden">
                        <div className="bg-gray-50/80 px-3 py-2 border-b border-gray-200">
                          <h3 className="font-semibold text-gray-700 text-xs flex items-center gap-1.5">
                            <FaUserShield className="text-blue-500 text-xs" />
                            {category} Permissions
                          </h3>
                        </div>
                        <div className="p-3 grid md:grid-cols-2 gap-2">
                          {categoryPermissions.map((perm) => (
                            <div
                              key={perm.id}
                              className={`flex items-center gap-2 p-2 rounded-lg border transition-all duration-200 cursor-pointer ${
                                rolePermissions.includes(perm.name)
                                  ? "bg-blue-50/50 border-blue-300 shadow-sm"
                                  : "bg-white/40 border-gray-200 hover:bg-blue-50/30"
                              }`}
                              onClick={() => handleToggle(perm.name)}
                            >
                              <div className={`flex items-center justify-center w-4 h-4 rounded border flex-shrink-0 ${
                                rolePermissions.includes(perm.name)
                                  ? "bg-blue-600 border-blue-600 text-white"
                                  : "bg-white/60 border-gray-300"
                              }`}>
                                {rolePermissions.includes(perm.name) && (
                                  <FaCheck className="w-2.5 h-2.5" />
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="font-medium text-gray-800 text-xs truncate">
                                  {perm.name.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                </div>
                                {perm.description && (
                                  <div className="text-xs text-gray-500 truncate">
                                    {perm.description}
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar - Summary & Actions - Smaller */}
            <div className="space-y-4">
              {/* Summary Card - Smaller */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-1.5 rounded-lg bg-blue-50">
                    <FaUserShield className="h-4 w-4 text-blue-500" />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-700">Permissions Summary</h3>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-2 bg-white/60 rounded-lg">
                    <span className="text-xs font-medium text-gray-600">Total Permissions</span>
                    <span className="font-bold text-gray-800 text-sm">{permissions.length}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-2 bg-white/60 rounded-lg">
                    <span className="text-xs font-medium text-gray-600">Selected</span>
                    <span className="font-bold text-blue-600 text-sm">{rolePermissions.length}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-2 bg-white/60 rounded-lg">
                    <span className="text-xs font-medium text-gray-600">Remaining</span>
                    <span className="font-bold text-gray-800 text-sm">{permissions.length - rolePermissions.length}</span>
                  </div>

                  {/* Progress Bar - Smaller */}
                  <div className="pt-1">
                    <div className="flex justify-between text-[10px] text-gray-600 mb-0.5">
                      <span>Progress</span>
                      <span>{Math.round((rolePermissions.length / permissions.length) * 100)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div 
                        className="bg-blue-600 h-1.5 rounded-full transition-all duration-300" 
                        style={{ width: `${(rolePermissions.length / permissions.length) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions Card - Smaller */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-1.5 rounded-lg bg-blue-50">
                    <FaSave className="h-4 w-4 text-blue-500" />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-700">Save Changes</h3>
                </div>
                
                <div className="space-y-2">
                  <button
                    onClick={handleSave}
                    disabled={saving}
                    className="w-full bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-sm hover:shadow-md transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none font-semibold flex items-center justify-center gap-2 text-sm"
                  >
                    {saving ? (
                      <>
                        <div className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-white border-t-transparent"></div>
                        Saving...
                      </>
                    ) : (
                      <>
                        <FaSave className="text-xs" />
                        Save Permissions
                      </>
                    )}
                  </button>
                  
                  <button
                    onClick={() => navigate("/roles")}
                    className="w-full bg-white/60 text-gray-700 px-3 py-2 rounded-lg hover:bg-white/80 transition-all duration-200 font-medium flex items-center justify-center gap-2 border border-gray-200 text-sm hover:shadow-sm"
                  >
                    <FaArrowLeft className="text-xs" />
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
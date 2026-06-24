import React, { useState } from "react";
import Layout from "../../components/Layout";
import { useNavigate } from "react-router-dom";
import { FaUserPlus, FaArrowLeft, FaUser, FaEnvelope, FaLock, FaUserTag, FaPercent, FaChevronDown, FaEye, FaEyeSlash } from "react-icons/fa";
import Breadcrumbs from "../Breadcrumbs";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import toast from "react-hot-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import api from "../../api";

// Validation Schema
const schema = yup.object().shape({
  name: yup.string().required("Full Name is required"),
  email: yup.string().email("Invalid email format").required("Email is required"),
  password: yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
  role: yup.string().required("Role is required"),
  revenue_percentage: yup.number().min(0).max(100).required("Revenue percentage is required"),
});

export default function UserCreate() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  // Fetch roles with React Query
  const { data: roles = [], isLoading: loadingRoles } = useQuery({
    queryKey: ['roles'],
    queryFn: async () => {
      const res = await api.get('/roles');
      return res.data;
    }
  });

  // React Hook Form
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { revenue_percentage: 0 }
  });

  // Create User Mutation
  const mutation = useMutation({
    mutationFn: async (data) => {
      return await api.post('/users', data);
    },
    onSuccess: () => {
      toast.success("User created successfully!");
      navigate("/users");
    },
    onError: (err) => {
      console.error(err);
      toast.error("Failed to create user. Please try again.");
    }
  });

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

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
              <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Add New User</h1>
              <p className="text-sm text-gray-600 mt-0.5">Create a new user account</p>
            </div>
          </div>

          {/* Form Card - Smaller and smoother */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-300">
            <div className="bg-blue-600 p-4">
              <div className="flex items-center gap-3 text-white">
                <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                  <FaUserPlus className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">User Information</h2>
                  <p className="text-blue-100 text-xs">Fill in the user details below</p>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-5">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Name Field - Smaller */}
                <div className="space-y-1.5">
                  <label className="flex items-center gap-1.5 font-medium text-gray-700 text-sm">
                    <FaUser className="text-blue-500 text-xs" />
                    Full Name
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      className={`w-full border px-3 py-2 pl-9 rounded-lg focus:outline-none focus:ring-2 transition-all duration-200 bg-white/60 hover:bg-white/80 text-gray-800 placeholder-gray-400 text-sm ${
                        errors.name ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-blue-500'
                      }`}
                      {...register("name")}
                      placeholder="Enter full name"
                    />
                    <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-500 text-xs" />
                  </div>
                  {errors.name && <p className="text-red-500 text-xs mt-0.5">{errors.name.message}</p>}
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
                      className={`w-full border px-3 py-2 pl-9 rounded-lg focus:outline-none focus:ring-2 transition-all duration-200 bg-white/60 hover:bg-white/80 text-gray-800 placeholder-gray-400 text-sm ${
                        errors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-blue-500'
                      }`}
                      {...register("email")}
                      placeholder="Enter email address"
                    />
                    <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-500 text-xs" />
                  </div>
                  {errors.email && <p className="text-red-500 text-xs mt-0.5">{errors.email.message}</p>}
                </div>

                {/* Password Field - Smaller */}
                <div className="space-y-1.5">
                  <label className="flex items-center gap-1.5 font-medium text-gray-700 text-sm">
                    <FaLock className="text-blue-500 text-xs" />
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      className={`w-full border px-3 py-2 pl-9 pr-10 rounded-lg focus:outline-none focus:ring-2 transition-all duration-200 bg-white/60 hover:bg-white/80 text-gray-800 placeholder-gray-400 text-sm ${
                        errors.password ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-blue-500'
                      }`}
                      {...register("password")}
                      placeholder="Enter password"
                    />
                    <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-500 text-xs" />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 focus:outline-none"
                    >
                      {showPassword ? <FaEyeSlash className="h-4 w-4" /> : <FaEye className="h-4 w-4" />}
                    </button>
                  </div>
                  {errors.password && <p className="text-red-500 text-xs mt-0.5">{errors.password.message}</p>}
                </div>

                {/* Role Field - Smaller */}
                <div className="space-y-1.5">
                  <label className="flex items-center gap-1.5 font-medium text-gray-700 text-sm">
                    <FaUserTag className="text-blue-500 text-xs" />
                    User Role
                  </label>
                  <div className="relative">
                    <select
                      className={`w-full border px-3 py-2 pl-9 rounded-lg focus:outline-none focus:ring-2 transition-all duration-200 bg-white/60 hover:bg-white/80 appearance-none text-gray-800 text-sm ${
                        errors.role ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-blue-500'
                      }`}
                      {...register("role")}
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
                  {errors.role && <p className="text-red-500 text-xs mt-0.5">{errors.role.message}</p>}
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
                      className={`w-full border px-3 py-2 pl-9 rounded-lg focus:outline-none focus:ring-2 transition-all duration-200 bg-white/60 hover:bg-white/80 text-gray-800 placeholder-gray-400 text-sm ${
                        errors.revenue_percentage ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-blue-500'
                      }`}
                      {...register("revenue_percentage")}
                      min={0}
                      max={100}
                      placeholder="0-100%"
                    />
                    <FaPercent className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-500 text-xs" />
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                      <span className="text-xs">%</span>
                    </div>
                  </div>
                  {errors.revenue_percentage && <p className="text-red-500 text-xs mt-0.5">{errors.revenue_percentage.message}</p>}
                  <p className="text-xs text-gray-600 mt-0.5">Percentage of revenue allocated to this user (0-100)</p>
                </div>

                {/* Submit Button - Smaller */}
                <button
                  type="submit"
                  disabled={mutation.isPending}
                  className="w-full bg-blue-600 text-white px-4 py-2.5 rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-sm hover:shadow-md transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none font-semibold flex items-center justify-center gap-2 text-sm"
                >
                  {mutation.isPending ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                      Creating User...
                    </>
                  ) : (
                    <>
                      <FaUserPlus className="text-sm" />
                      Create User Account
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Additional Info - Smaller */}
          <div className="mt-4 text-center">
            <p className="text-gray-600 text-xs">
              Need help?{" "}
              <a href="#" className="text-blue-600 hover:text-blue-800 font-medium">
                Contact support
              </a>
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
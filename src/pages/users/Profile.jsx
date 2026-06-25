import React, { useState, useRef } from "react";
import Layout from "../../components/Layout";
import { useAuth } from "../../context/AuthContext";
import axios from "axios";
import { FaUser, FaLock, FaCamera, FaSave, FaExclamationCircle, FaEye, FaEyeSlash } from "react-icons/fa";
import { BeatLoader } from "react-spinners";
import API_BASE_URL from "../../config";
import toast from "react-hot-toast";
import Breadcrumbs from "../Breadcrumbs";

export default function Profile() {
  const { user, token, updateUser } = useAuth();
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  // Set avatar fallback or path
  const currentAvatar = user?.profile_picture
    ? (user.profile_picture.startsWith('http')
      ? user.profile_picture
      : (API_BASE_URL === '/api'
        ? user.profile_picture
        : `${API_BASE_URL}${user.profile_picture}`))
    : `https://ui-avatars.com/api/?name=${encodeURIComponent(
        user?.name || "User"
      )}&background=3B82F6&color=fff&size=128`;

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast.error("Picha isizidi MB 2!");
        return;
      }
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password && password !== passwordConfirmation) {
      toast.error("Nenosiri jipya hailingani!");
      return;
    }

    setLoading(true);

    // Prepare FormData
    const formData = new FormData();
    if (password) {
      formData.append("password", password);
      formData.append("password_confirmation", passwordConfirmation);
    }
    if (selectedFile) {
      formData.append("profile_picture", selectedFile);
    }

    try {
      const res = await axios.post(`${API_BASE_URL}/profile`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      // Update local storage and context state
      updateUser(res.data.user);
      
      toast.success("Wasifu wako umebadilishwa kikamilifu!");
      setPassword("");
      setPasswordConfirmation("");
      setSelectedFile(null);
      setPreviewUrl(null);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Imefeli kuhifadhi wasifu.");
    } finally {
      setLoading(false);
    }
  };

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
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 rounded-xl">
                <FaUser className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Wasifu Wangu (Profile)</h1>
                <p className="text-sm text-gray-600 mt-0.5">Hariri taarifa zako binafsi na ubadilishe nenosiri lako</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="grid md:grid-cols-3 gap-5">
            {/* Left side: Avatar Upload - Smaller */}
            <div className="md:col-span-1 flex flex-col items-center">
              <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 p-4 w-full text-center flex flex-col items-center hover:shadow-md transition-shadow duration-300">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Picha ya Wasifu</h3>
                
                {/* Image Container with Hover trigger - Smaller */}
                <div className="relative group cursor-pointer w-28 h-28 mb-3" onClick={triggerFileInput}>
                  <img
                    src={previewUrl || currentAvatar}
                    alt="Profile Preview"
                    className="w-28 h-28 rounded-full object-cover shadow-sm transition-all duration-300 group-hover:opacity-75"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <FaCamera className="text-white text-xl" />
                  </div>
                </div>

                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/*"
                  className="hidden"
                />

                <button
                  type="button"
                  onClick={triggerFileInput}
                  className="text-blue-600 hover:text-blue-800 text-xs font-semibold transition-colors focus:outline-none"
                >
                  Badilisha Picha
                </button>
                <p className="text-gray-500 text-[10px] mt-1.5">Kubali faili za picha zisizozidi 2MB</p>
              </div>
            </div>

            {/* Right side: Password and Save details - Smaller */}
            <div className="md:col-span-2 space-y-4">
              {/* Account Details Read-Only Info - Smaller */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow duration-300">
                <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <FaUser className="text-blue-600 text-xs" />
                  Taarifa za Akaunti
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-gray-500 block">Jina la Mtumiaji</label>
                    <p className="font-semibold text-gray-800 text-sm">{user?.name || "N/A"}</p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 block">Barua Pepe</label>
                    <p className="font-semibold text-gray-800 text-sm">{user?.email || "N/A"}</p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 block">Wajibu (Role)</label>
                    <span className="inline-flex px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 mt-1">
                      {user?.role || "N/A"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Password Change Fields - Smaller */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow duration-300">
                <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <FaLock className="text-blue-600 text-xs" />
                  Badilisha Nenosiri (Password)
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Nenosiri Jipya</label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Weka nenosiri jipya (Zisizopungua herufi 6)"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full border border-gray-200 px-3 py-2 pr-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/60 hover:bg-white/80 text-gray-800 placeholder-gray-400 text-sm transition-all duration-200"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 focus:outline-none"
                      >
                        {showPassword ? <FaEyeSlash className="h-4 w-4" /> : <FaEye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Thibitisha Nenosiri</label>
                    <div className="relative">
                      <input
                        type={showPasswordConfirm ? "text" : "password"}
                        placeholder="Rudia nenosiri jipya"
                        value={passwordConfirmation}
                        onChange={(e) => setPasswordConfirmation(e.target.value)}
                        className="w-full border border-gray-200 px-3 py-2 pr-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/60 hover:bg-white/80 text-gray-800 placeholder-gray-400 text-sm transition-all duration-200"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPasswordConfirm(!showPasswordConfirm)}
                        className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 focus:outline-none"
                      >
                        {showPasswordConfirm ? <FaEyeSlash className="h-4 w-4" /> : <FaEye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit Button - Smaller */}
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-sm hover:shadow-md transform hover:-translate-y-0.5 font-semibold flex items-center justify-center gap-2 disabled:opacity-50 text-sm"
                >
                  {loading ? (
                    <>
                      <BeatLoader color="#fff" size={6} />
                      Inahifadhi...
                    </>
                  ) : (
                    <>
                      <FaSave className="text-xs" />
                      Hifadhi Mabadiliko
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}
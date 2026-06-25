import React, { useState } from "react";
import { FaBars, FaUser, FaSignOutAlt, FaChevronDown, FaSlidersH, FaGlobe, FaBell } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { BeatLoader } from "react-spinners";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../api";
import API_BASE_URL from "../config";

export default function Header({ onToggleSidebar }) {
  const { user, logout } = useAuth();
  const [loggingOut, setLoggingOut] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [bellOpen, setBellOpen] = useState(false);
  const userRole = (typeof user?.roles?.[0] === "object" ? user?.roles?.[0]?.name : user?.roles?.[0]) || user?.role || "";

  // Fetch unread notifications if logged in and user is Admin
  const { data: notifications = [] } = useQuery({
    queryKey: ["unread-notifications"],
    queryFn: async () => {
      const res = await api.get("/notifications");
      return res.data;
    },
    enabled: !!user && userRole.toLowerCase() === "admin",
    refetchInterval: 30000, // Poll every 30 seconds
  });

  // Mutation to mark notifications as read
  const markReadMutation = useMutation({
    mutationFn: async (id = null) => {
      await api.post("/notifications/mark-read", id ? { id } : {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["unread-notifications"]);
    },
  });

  const handleNotificationClick = (notif) => {
    setBellOpen(false);
    markReadMutation.mutate(notif.id);
    navigate("/records");
  };

  const handleMarkAllRead = () => {
    setBellOpen(false);
    markReadMutation.mutate();
  };

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      await logout();
      navigate("/");
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      setLoggingOut(false);
    }
  };

  const userAvatar = user?.profile_picture
    ? (user.profile_picture.startsWith('http')
      ? user.profile_picture
      : (API_BASE_URL === '/api'
        ? user.profile_picture
        : `${API_BASE_URL}${user.profile_picture}`))
    : `https://ui-avatars.com/api/?name=${encodeURIComponent(
      user?.name || "User"
    )}&background=3B82F6&color=fff&size=64`;

  return (
    <header className="w-full bg-white/90 backdrop-blur-sm shadow-sm px-4 sm:px-6 py-3 flex items-center justify-between z-50 border-b border-gray-100">
      {/* Left: Logo + Sidebar Toggle */}
      <div className="flex items-center gap-2.5">
        <button
          onClick={onToggleSidebar}
          className="md:hidden p-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 hover:scale-105"
        >
          <FaBars className="w-4 h-4" />
        </button>

        {/* Logo - Hidden on mobile, visible on desktop */}
        <img
          src="/logo.jpg"
          alt="Logo"
          className="hidden md:block w-8 h-8 object-cover rounded-full"
        />

        <h1 className="text-lg sm:text-xl font-bold tracking-tight">
          <span className="text-blue-600">Santiago</span>{" "}
          <span className="text-gray-800">Bernabeu</span>
        </h1>
      </div>

      {/* Right: User Dropdown menu & Bell Icon */}
      <div className="flex items-center gap-3.5">
        {/* Bell Icon for Admin */}
        {userRole.toLowerCase() === "admin" && (
          <div className="relative">
            <button
              onClick={() => setBellOpen(!bellOpen)}
              className="relative p-2 bg-gray-50 hover:bg-gray-100/80 rounded-full text-gray-500 hover:text-blue-600 transition-all duration-200 cursor-pointer border border-gray-100 flex items-center justify-center"
              title="Notifications"
            >
              <FaBell className="w-4 h-4" />
              {notifications.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 bg-red-500 text-white rounded-full text-[9px] font-bold flex items-center justify-center animate-pulse">
                  {notifications.length}
                </span>
              )}
            </button>

            {bellOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setBellOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-gray-100 py-1.5 z-20 transition-all duration-200">
                  <div className="px-3.5 py-2 border-b border-gray-100 flex items-center justify-between">
                    <span className="font-bold text-xs text-gray-800">
                      {t("Notifications")}
                    </span>
                    {notifications.length > 0 && (
                      <button
                        onClick={handleMarkAllRead}
                        className="text-[10px] text-blue-600 hover:text-blue-800 font-semibold cursor-pointer"
                      >
                        Soma Zote
                      </button>
                    )}
                  </div>

                  <div className="max-h-60 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="px-4 py-6 text-center text-xs text-gray-400">
                        Hakuna taarifa mpya
                      </div>
                    ) : (
                      notifications.map((notif) => (
                        <button
                          key={notif.id}
                          onClick={() => handleNotificationClick(notif)}
                          className="w-full text-left px-3.5 py-2.5 hover:bg-blue-50/40 transition-colors border-b border-gray-50 last:border-b-0 flex flex-col gap-0.5 cursor-pointer"
                        >
                          <p className="font-semibold text-gray-800 text-xs truncate">
                            {notif.title}
                          </p>
                          <p className="text-[10px] text-gray-600 line-clamp-2">
                            {notif.message}
                          </p>
                          <span className="text-[8px] text-gray-400 self-end mt-0.5">
                            {new Date(notif.created_at).toLocaleDateString("sw-TZ", {
                              month: "short",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit"
                            })}
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2.5 bg-transparent px-2.5 py-1.5 rounded-full transition-all duration-200 hover:bg-gray-100/80 cursor-pointer"
          >
            <img
              src={userAvatar}
              alt="User Avatar"
              className="w-8 h-8 rounded-full object-cover"
            />
            <div className="text-right hidden sm:block">
              <p className="text-gray-800 font-semibold text-xs">{user?.name || "User"}</p>
              <p className="text-[10px] text-gray-500">
                {userRole || "Role"}
              </p>
            </div>
            <FaChevronDown
              className={`text-gray-400 w-2.5 h-2.5 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""
                }`}
            />
          </button>

          {dropdownOpen && (
            <>
              {/* Backdrop to close dropdown */}
              <div
                className="fixed inset-0 z-10"
                onClick={() => setDropdownOpen(false)}
              />
              {/* Dropdown Menu - Smaller */}
              <div className="absolute right-0 mt-1.5 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-1.5 z-20 transition-all duration-200">
                <div className="px-3 py-1.5 border-b border-gray-100 sm:hidden">
                  <p className="text-gray-800 font-semibold text-xs truncate">{user?.name || "User"}</p>
                  <p className="text-[10px] text-gray-500 truncate">
                    {userRole || "Role"}
                  </p>
                </div>

                <Link
                  to="/profile"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 text-xs text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150"
                >
                  <FaUser className="text-gray-400 text-xs" />
                  <span>{t("My Profile")}</span>
                </Link>

                <Link
                  to="/settings"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 text-xs text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150"
                >
                  <FaSlidersH className="text-gray-400 text-xs" />
                  <span>{t("Settings")}</span>
                </Link>

                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    handleLogout();
                  }}
                  disabled={loggingOut}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-red-600 hover:bg-red-50 transition-colors duration-150 text-left cursor-pointer"
                >
                  {loggingOut ? (
                    <div className="flex justify-center w-full py-0.5">
                      <BeatLoader size={5} color="#DC2626" />
                    </div>
                  ) : (
                    <>
                      <FaSignOutAlt className="text-xs" />
                      <span>{t("Logout")}</span>
                    </>
                  )}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
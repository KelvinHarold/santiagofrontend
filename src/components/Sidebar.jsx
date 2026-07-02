import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { BiLeftArrowAlt, BiRightArrowAlt } from "react-icons/bi";
import { FaHome, FaSlidersH } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import {
  FaUsers,
  FaUserShield,
  FaKey,
  FaUpload,
  FaFolderOpen,
  FaMoneyBillWave,
} from "react-icons/fa";

const allLinks = [
  { key: "Dashboard", href: "/home", icon: <FaHome />, permission: "ReportView" },
  { key: "Users", href: "/users", icon: <FaUsers />, permission: "UserManagement" },
  { key: "Roles", href: "/roles", icon: <FaUserShield />, permission: "Roles Management" },
  { key: "Permissions", href: "/permissions", icon: <FaKey />, permission: "Permission Management" },
  { key: "Matumizi", href: "/expense-categories", icon: <FaMoneyBillWave />, permission: "ExpensesManagement" },
  { key: "Mapato", href: "/uploads", icon: <FaUpload />, permission: "ReportUpload" },
  { key: "Ripoti", href: "/records", icon: <FaFolderOpen />, permission: "ReportView" },
];

export default function Sidebar({ isOpen, onClose }) {
  const { t } = useTranslation();
  const [user, setUser] = useState({ name: "", role: "", permissions: [] });
  const [collapsed, setCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) {
        setCollapsed(false);
      }
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedRoles = localStorage.getItem("roles");
    const storedPermissions = localStorage.getItem("permissions");

    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      let userRoles = [];
      try {
        userRoles = storedRoles ? JSON.parse(storedRoles) : (parsedUser.roles || []);
      } catch (e) {}

      let userPermissions = [];
      try {
        userPermissions = storedPermissions ? JSON.parse(storedPermissions) : (parsedUser.permissions || []);
      } catch (e) {}

      const roleName = typeof parsedUser.role === 'string' ? parsedUser.role.toLowerCase() : '';
      const hasAdminRole = roleName === 'admin' || 
                           userRoles.some(r => 
                             (typeof r === 'string' && r.toLowerCase() === 'admin') || 
                             (r.name && typeof r.name === 'string' && r.name.toLowerCase() === 'admin')
                           );

      if (hasAdminRole) {
        parsedUser.permissions = allLinks.map((l) => l.permission);
      } else {
        parsedUser.permissions = userPermissions.map(p => typeof p === 'string' ? p : p.name);
      }
      
      setUser(parsedUser);
    }
  }, []);

  const filteredLinks = allLinks.filter((link) =>
    link.permission === null || user.permissions?.includes(link.permission)
  );

  const sidebarWidth = collapsed ? "w-16" : "w-56";
  const sidebarClasses = isMobile
    ? `absolute top-0 left-0 h-full bg-blue-800 shadow-2xl z-40 w-56 transform transition-all duration-300 ease-in-out ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`
    : `relative h-full bg-blue-800 shadow-2xl z-40 transition-all duration-300 ease-in-out ${sidebarWidth}`;

  return (
    <>
      {/* Sidebar */}
      <aside className={sidebarClasses}>
        <div className="h-full flex flex-col">
          {/* User Profile Section - Smaller */}
          <div className="p-3 border-b border-blue-700">
            {!collapsed ? (
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-sm shadow-md flex-shrink-0">
                    {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold text-xs truncate">{user.name || "User"}</p>
                    <p className="text-blue-300 text-[10px] truncate">
                      {(() => {
                        if (!user.role) return "Role";
                        const r = user.role.toLowerCase();
                        if (r === "admin") return "Admin Panel";
                        if (r === "msaidizi") return "Msaidizi Panel";
                        return `${user.role.charAt(0).toUpperCase() + user.role.slice(1)} Panel`;
                      })()}
                    </p>
                  </div>
                </div>
                {!isMobile && (
                  <button
                    onClick={() => setCollapsed(true)}
                    className="text-blue-200 hover:text-white p-1 rounded-lg hover:bg-blue-700/50 transition-colors flex items-center justify-center flex-shrink-0"
                    title="Collapse sidebar"
                  >
                    <BiLeftArrowAlt className="h-4 w-4" />
                  </button>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-sm shadow-md flex-shrink-0">
                  {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                </div>
                {!isMobile && (
                  <button
                    onClick={() => setCollapsed(false)}
                    className="text-blue-200 hover:text-white p-1 rounded-lg hover:bg-blue-700/50 transition-colors flex items-center justify-center"
                    title="Expand sidebar"
                  >
                    <BiRightArrowAlt className="h-4 w-4" />
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Navigation Links - Smaller */}
          <nav className="flex-1 overflow-y-auto py-3">
            <ul className="space-y-0.5 px-1.5">
              {filteredLinks.map((link) => {
                const isActive = location.pathname === link.href;
                return (
                  <li key={link.key}>
                    <Link
                      to={link.href}
                      className={`
                        flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all duration-200 group
                        ${isActive
                          ? "bg-blue-600 text-white shadow-sm"
                          : "text-blue-200 hover:bg-blue-700/50 hover:text-white"
                        }
                        ${collapsed ? "justify-center" : ""}
                      `}
                      onClick={onClose}
                      title={collapsed ? t(link.key) : ""}
                    >
                      <span className={`text-base ${isActive ? "text-white" : "text-blue-300 group-hover:text-white"}`}>
                        {link.icon}
                      </span>
                      {!collapsed && <span className="text-sm font-medium">{t(link.key)}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Footer Section in Sidebar - Smaller */}
          {!collapsed && (
            <div className="p-3 border-t border-blue-700">
              <p className="text-blue-300 text-[10px] text-center">
                © {new Date().getFullYear()}
              </p>
            </div>
          )}
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 md:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}
    </>
  );
}
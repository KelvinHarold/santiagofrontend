import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function ProtectedRoute({ children, requiredPermission }) {
  const { token, user } = useAuth();
  const location = useLocation();

  if (!token || !user) {
    // Redirect them to the login page, but save the current location they were trying to go to
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  // If a specific permission is required for this route, check it
  if (requiredPermission) {
    const storedRoles = localStorage.getItem("roles");
    const storedPermissions = localStorage.getItem("permissions");

    let userRoles = [];
    try { userRoles = storedRoles ? JSON.parse(storedRoles) : (user.roles || []); } catch (e) { }

    let userPermissions = [];
    try { userPermissions = storedPermissions ? JSON.parse(storedPermissions) : (user.permissions || []); } catch (e) { }

    // Check if admin (admins bypass all permission checks)
    const roleName = typeof user.role === 'string' ? user.role.toLowerCase().trim() : '';
    const isAdmin = roleName === 'admin' || roleName === 'super-admin' || roleName === 'super admin' || user.is_admin === true || user.is_super_admin === true ||
      userRoles.some(r => {
        const rName = typeof r === 'string' ? r : (r.name || '');
        const cleanName = rName.toLowerCase().trim();
        return cleanName === 'admin' || cleanName === 'super-admin' || cleanName === 'super admin' || cleanName === 'administrator';
      });

    if (!isAdmin) {
      // Map stored permissions to simple string array just in case they are objects
      const permissionStrings = userPermissions.map(p => typeof p === 'string' ? p : p.name);

      if (!permissionStrings.includes(requiredPermission)) {
        toast.error("You do not have permission to access this page!");
        // Redirect back to home dashboard (which is always available if they are logged in)
        return <Navigate to="/home" replace />;
      }
    }
  }

  return children;
}

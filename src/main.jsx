import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import Home from './pages/Home';
import UserList from './pages/users/UsersList'; 
import UserCreate from "./pages/users/UserCreate";
import UserEdit from "./pages/users/UserEdit";
import RolesList from "./pages/roles/RolesList";
import RoleCreate from "./pages/roles/RolesCreate";
import RoleEdit from "./pages/roles/RolesEdit";
import RolePermissions from "./pages/roles/RolePermissions";
import DailyReport from "./pages/Uploads/DailyReport";
import Reports from "./pages/reports/Reports";
import PermissionsList from "./pages/Permissions/PermissionsList";
import PermissionsCreate from "./pages/Permissions/PermissionsCreate";
import PermissionsEdit from "./pages/Permissions/PermissionsEdit";
import ForgotPassword from "./pages/password/ForgotPassword";
import ResetPassword from "./pages/password/ResetPassword";
import ExpenseCategoriesList from "./pages/expenses/ExpenseCategoriesList";
import Profile from "./pages/users/Profile";
import Settings from "./pages/Settings";
import './index.css';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import './i18n';

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<App />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Protected Routes */}
          <Route path="/home" element={<ProtectedRoute requiredPermission="ReportView"><Home /></ProtectedRoute>} />
          <Route path="/users" element={<ProtectedRoute requiredPermission="UserManagement"><UserList /></ProtectedRoute>} />
          <Route path="/users/create" element={<ProtectedRoute requiredPermission="UserManagement"><UserCreate /></ProtectedRoute>} />
          <Route path="/users/edit/:id" element={<ProtectedRoute requiredPermission="UserManagement"><UserEdit /></ProtectedRoute>} />
          <Route path="/roles" element={<ProtectedRoute requiredPermission="Roles Management"><RolesList /></ProtectedRoute>} />
          <Route path="/roles/create" element={<ProtectedRoute requiredPermission="Roles Management"><RoleCreate /></ProtectedRoute>} />
          <Route path="/roles/edit/:id" element={<ProtectedRoute requiredPermission="Roles Management"><RoleEdit /></ProtectedRoute>} />
          <Route path="/uploads" element={<ProtectedRoute requiredPermission="ReportUpload"><DailyReport /></ProtectedRoute>} />
          <Route path="/records" element={<ProtectedRoute requiredPermission="ReportView"><Reports /></ProtectedRoute>} />
          <Route path="/expense-categories" element={<ProtectedRoute requiredPermission="ExpensesManagement"><ExpenseCategoriesList /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
          <Route path="/permissions" element={<ProtectedRoute requiredPermission="Permission Management"><PermissionsList /></ProtectedRoute>} />
          <Route path="/permissions/create" element={<ProtectedRoute requiredPermission="Permission Management"><PermissionsCreate /></ProtectedRoute>} />
          <Route path="/permissions/edit/:id" element={<ProtectedRoute requiredPermission="Permission Management"><PermissionsEdit /></ProtectedRoute>} />
          <Route path="/roles/:id/permissions" element={<ProtectedRoute requiredPermission="Roles Management"><RolePermissions /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </QueryClientProvider>
);

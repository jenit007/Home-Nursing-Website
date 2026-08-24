import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Layouts
import UserLayout from './layouts/UserLayout';
import AdminLayout from './layouts/AdminLayout';

// Public Pages
import Login from './pages/Login';
import Register from './pages/Register';
import AdminLogin from './pages/admin/AdminLogin';

// User Pages
import UserDashboard from './pages/user/UserDashboard';
import UserServices from './pages/user/UserServices';
import UserRequests from './pages/user/UserRequests';
import UserRequestDetails from './pages/user/UserRequestDetails';
import UserRequest from './pages/user/UserRequest';
import UserNotifications from './pages/user/UserNotifications';
import UserSupport from './pages/user/UserSupport';
import UserProfile from './pages/user/UserProfile';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminRequests from './pages/admin/AdminRequests';
import AdminStaff from './pages/admin/AdminStaff';
import AdminServices from './pages/admin/AdminServices';
import AdminActiveServices from './pages/admin/AdminActiveServices';
import AdminActiveServiceDetails from './pages/admin/AdminActiveServiceDetails';
import AdminReports from './pages/admin/AdminReports';
import AdminNotifications from './pages/admin/AdminNotifications';
import AdminRequestDetails from './pages/admin/AdminRequestDetails';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* User Protected Routes */}
          <Route element={<ProtectedRoute type="user" />}>
            <Route element={<UserLayout />}>
              <Route path="/user/dashboard" element={<UserDashboard />} />
              <Route path="/user/services" element={<UserServices />} />
              <Route path="/user/requests" element={<UserRequests />} />
              <Route path="/user/requests/:requestId" element={<UserRequestDetails />} />
              <Route path="/user/request" element={<UserRequest />} />
              <Route path="/user/notifications" element={<UserNotifications />} />
              <Route path="/user/support" element={<UserSupport />} />
              <Route path="/user/profile" element={<UserProfile />} />
            </Route>
          </Route>

          {/* Admin Protected Routes */}
          <Route element={<ProtectedRoute type="admin" />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/requests" element={<AdminRequests />} />
              <Route path="/admin/requests/:requestId" element={<AdminRequestDetails />} />
              <Route path="/admin/staff" element={<AdminStaff />} />
              <Route path="/admin/services" element={<AdminServices />} />
              <Route path="/admin/active-services" element={<AdminActiveServices />} />
              <Route path="/admin/active-services/:requestId" element={<AdminActiveServiceDetails />} />
              <Route path="/admin/reports" element={<AdminReports />} />
              <Route path="/admin/notifications" element={<AdminNotifications />} />
            </Route>
          </Route>

          {/* Root Redirects */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
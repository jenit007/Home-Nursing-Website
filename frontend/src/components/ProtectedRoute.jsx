import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ type = 'user' }) => {
  const { user, admin } = useAuth();

  if (type === 'admin') {
    return admin ? <Outlet /> : <Navigate to="/admin/login" replace />;
  }

  return user ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;

import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from './LoadingSpinner';

// ─── Requires authentication ───────────────────────────────────────────────
export const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, authInitialized } = useAuth();
  const location = useLocation();

  if (!authInitialized) return <LoadingSpinner fullPage />;
  if (!isAuthenticated) return <Navigate to="/auth" state={{ from: location }} replace />;
  return children;
};

// ─── Requires admin role ───────────────────────────────────────────────────
export const AdminRoute = ({ children }) => {
  const { isAuthenticated, isAdmin, authInitialized } = useAuth();
  const location = useLocation();

  if (!authInitialized) return <LoadingSpinner fullPage />;
  if (!isAuthenticated) return <Navigate to="/auth" state={{ from: location }} replace />;
  if (!isAdmin) return <Navigate to="/" replace />;
  return children;
};

// ─── Redirect if already logged in ────────────────────────────────────────
export const PublicOnlyRoute = ({ children }) => {
  const { isAuthenticated, isAdmin, authInitialized } = useAuth();

  if (!authInitialized) return <LoadingSpinner fullPage />;
  if (isAuthenticated) return <Navigate to={isAdmin ? '/admin' : '/'} replace />;
  return children;
};

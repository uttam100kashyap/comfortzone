import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function HostRoute({ children }) {
  const { isAuthenticated, isHost, loading } = useAuth();
  if (loading) return <div className="page-loader"><div className="spinner" /></div>;
  if (!isAuthenticated) return <Navigate to="/" replace />;
  if (!isHost) return <Navigate to="/profile" replace />;
  return children;
}

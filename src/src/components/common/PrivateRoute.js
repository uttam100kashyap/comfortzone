import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function PrivateRoute({ children }) {
  const { isAuthenticated, loading, setShowLogin } = useAuth();
  if (loading) return <div className="page-loader"><div className="spinner" /></div>;
  if (!isAuthenticated) {
    setShowLogin(true);
    return <Navigate to="/" replace />;
  }
  return children;
}

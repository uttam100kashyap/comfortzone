import React, { createContext, useContext, useState, useEffect } from 'react';
import { getMe } from '../utils/api';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('cz_token');
    if (token) fetchUser();
    else setLoading(false);
  }, []);

  const fetchUser = async () => {
    try {
      const { data } = await getMe();
      setUser(data.user);
    } catch {
      localStorage.removeItem('cz_token');
    } finally {
      setLoading(false);
    }
  };

  const loginUser = (userData, token) => {
    localStorage.setItem('cz_token', token);
    setUser(userData);
    setShowLogin(false);
    setShowSignup(false);
    toast.success(`Welcome back, ${userData.name}!`);
  };

  const logout = () => {
    localStorage.removeItem('cz_token');
    setUser(null);
    toast.success('Logged out successfully');
  };

  const updateUser = (userData) => setUser(userData);

  return (
    <AuthContext.Provider value={{
      user, loading, loginUser, logout, updateUser, fetchUser,
      showLogin, setShowLogin, showSignup, setShowSignup,
      isAuthenticated: !!user,
      isHost: user?.role === 'host' || user?.role === 'admin',
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

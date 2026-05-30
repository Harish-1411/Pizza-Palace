import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authAPI } from '../services/api';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

// Keys for localStorage persistence
const TOKEN_KEY = 'pp_token';
const USER_KEY = 'pp_user';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem(USER_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);
  const [authInitialized, setAuthInitialized] = useState(false);

  // ─── Persist user to localStorage whenever it changes ───────────────────
  useEffect(() => {
    if (user) {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(USER_KEY);
    }
  }, [user]);

  // ─── Verify token on app load ────────────────────────────────────────────
  useEffect(() => {
    const verifyAuth = async () => {
      const token = localStorage.getItem(TOKEN_KEY);
      if (!token) {
        setAuthInitialized(true);
        return;
      }
      try {
        const { data } = await authAPI.getProfile();
        setUser(data.user);
      } catch {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        setUser(null);
      } finally {
        setAuthInitialized(true);
      }
    };
    verifyAuth();
  }, []);

  // ─── Register ────────────────────────────────────────────────────────────
  const register = useCallback(async (formData) => {
    setLoading(true);
    try {
      const { data } = await authAPI.register(formData);
      localStorage.setItem(TOKEN_KEY, data.token);
      setUser(data.user);
      toast.success(data.message || 'Welcome to Pizza Palace! 🍕');
      return { success: true, user: data.user };
    } catch (error) {
      const message = error.response?.data?.message || 'Registration failed';
      toast.error(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  }, []);

  // ─── Login ───────────────────────────────────────────────────────────────
  const login = useCallback(async (formData) => {
    setLoading(true);
    try {
      const { data } = await authAPI.login(formData);
      localStorage.setItem(TOKEN_KEY, data.token);
      setUser(data.user);
      toast.success(`Welcome back, ${data.user.name}! 🍕`);
      return { success: true, user: data.user };
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed';
      toast.error(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  }, []);

  // ─── Logout ──────────────────────────────────────────────────────────────
  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setUser(null);
    toast.success('Logged out successfully');
  }, []);

  // ─── Computed helpers ────────────────────────────────────────────────────
  const isAuthenticated = !!user;
  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider value={{
      user, loading, authInitialized,
      isAuthenticated, isAdmin,
      register, login, logout, setUser,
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

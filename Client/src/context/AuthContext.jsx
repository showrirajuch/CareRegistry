import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in on load
  useEffect(() => {
    const checkLoggedIn = async () => {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
          // Refresh user data from API
          const res = await api.get('/auth/me');
          if (res.data.success) {
            const updatedUser = { ...JSON.parse(storedUser), ...res.data.user };
            setUser(updatedUser);
            localStorage.setItem('user', JSON.stringify(updatedUser));
          }
        } catch (err) {
          console.error('Failed to restore session:', err);
          localStorage.removeItem('user');
          setUser(null);
        }
      }
      setLoading(false);
    };

    checkLoggedIn();
  }, []);

  // Login action
  const login = async (email, password) => {
    try {
      const res = await api.post('/auth/login', { email, password });
      if (res.data.success) {
        const userData = {
          token: res.data.token,
          ...res.data.user
        };
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        return { success: true };
      }
    } catch (err) {
      return {
        success: false,
        error: err.response?.data?.error || 'Invalid credentials'
      };
    }
  };

  // Register action
  const register = async (userData) => {
    try {
      const res = await api.post('/auth/register', userData);
      if (res.data.success) {
        const registeredData = {
          token: res.data.token,
          ...res.data.user
        };
        setUser(registeredData);
        localStorage.setItem('user', JSON.stringify(registeredData));
        return { success: true };
      }
    } catch (err) {
      return {
        success: false,
        error: err.response?.data?.error || err.response?.data?.errors?.[0]?.msg || 'Registration failed'
      };
    }
  };

  // Logout action
  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } catch (err) {
      console.error('Logout error on server:', err);
    } finally {
      setUser(null);
      localStorage.removeItem('user');
    }
  };

  // Update locally stored user profile details
  const updateLocalUser = (updatedProfile) => {
    if (user) {
      const updated = { ...user, profile: { ...user.profile, ...updatedProfile } };
      setUser(updated);
      localStorage.setItem('user', JSON.stringify(updated));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        updateLocalUser,
        isAuthenticated: !!user,
        role: user?.role || null
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

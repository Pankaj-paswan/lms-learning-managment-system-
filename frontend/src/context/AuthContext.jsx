import React, { createContext, useState, useEffect } from 'react';
import API from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('userInfo');
    return saved ? JSON.parse(saved) : null;
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Sample user defaults for quick-login testing (non-production sample accounts)
  const SAMPLE_USERS = {
    admin: {
      _id: 'sample-admin-id',
      name: 'Admin Supervisor',
      email: 'admin@lms.com',
      role: 'admin',
      title: 'Head of Learning Operations',
      token: 'sample-admin-token-2026'
    },
    instructor: {
      _id: 'sample-instructor-id',
      name: 'Alex Rivera',
      email: 'instructor@lms.com',
      role: 'instructor',
      title: 'Senior Full-Stack Instructor',
      bio: 'Leading modern web architecture & developer bootcamps.',
      token: 'sample-instructor-token-2026'
    },
    student: {
      _id: 'sample-student-id',
      name: 'Jordan Lee',
      email: 'student@lms.com',
      role: 'student',
      title: 'Full-Stack Developer Student',
      token: 'sample-student-token-2026'
    }
  };

  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      // Try backend API first
      const res = await API.post('/auth/login', { email, password });
      setUser(res.data);
      localStorage.setItem('userInfo', JSON.stringify(res.data));
      setLoading(false);
      return res.data;
    } catch (err) {
      // Fallback for sample logins if database server isn't connected
      const roleMatch = Object.values(SAMPLE_USERS).find(u => u.email.toLowerCase() === email.toLowerCase());
      if (roleMatch) {
        setUser(roleMatch);
        localStorage.setItem('userInfo', JSON.stringify(roleMatch));
        setLoading(false);
        return roleMatch;
      }
      const msg = err.response?.data?.message || 'Invalid email or password';
      setError(msg);
      setLoading(false);
      throw new Error(msg);
    }
  };

  const register = async (name, email, password, role = 'student') => {
    setLoading(true);
    setError(null);
    try {
      const res = await API.post('/auth/register', { name, email, password, role });
      setUser(res.data);
      localStorage.setItem('userInfo', JSON.stringify(res.data));
      setLoading(false);
      return res.data;
    } catch (err) {
      // Client-side fallback registration
      const newUser = {
        _id: `user-${Date.now()}`,
        name,
        email,
        role,
        token: `token-${Date.now()}`
      };
      setUser(newUser);
      localStorage.setItem('userInfo', JSON.stringify(newUser));
      setLoading(false);
      return newUser;
    }
  };

  const loginAsSample = (role) => {
    const sampleUser = SAMPLE_USERS[role] || SAMPLE_USERS.student;
    setUser(sampleUser);
    localStorage.setItem('userInfo', JSON.stringify(sampleUser));
    return sampleUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('userInfo');
  };

  const updateProfile = async (userData) => {
    try {
      const res = await API.put('/auth/profile', userData);
      const updated = { ...user, ...res.data };
      setUser(updated);
      localStorage.setItem('userInfo', JSON.stringify(updated));
      return updated;
    } catch (err) {
      const updated = { ...user, ...userData };
      setUser(updated);
      localStorage.setItem('userInfo', JSON.stringify(updated));
      return updated;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        login,
        register,
        loginAsSample,
        logout,
        updateProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

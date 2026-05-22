import { createContext, useContext, useState } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

function getSavedUser() {
  const savedUser = localStorage.getItem('user');
  if (!savedUser) return null;

  try {
    return JSON.parse(savedUser);
  } catch (err) {
    console.error('Failed to parse saved user:', err);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getSavedUser);
  const [token, setToken] = useState(() => user ? localStorage.getItem('token') : null);
  const loading = false;

  const login = (accessToken, userData) => {
    localStorage.setItem('token', accessToken);
    localStorage.setItem('user', JSON.stringify(userData));
    setToken(accessToken);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  const googleLogin = async (credentialResponse) => {
    const res = await authAPI.googleLogin(credentialResponse);
    login(res.data.access_token, res.data.user);
    return res.data;
  };

  const emailRegister = async (name, email, password) => {
    const res = await authAPI.register({ name, email, password });
    login(res.data.access_token, res.data.user);
    return res.data;
  };

  const emailLogin = async (email, password) => {
    const res = await authAPI.login({ email, password });
    login(res.data.access_token, res.data.user);
    return res.data;
  };

  return (
    <AuthContext.Provider value={{
      user, token, loading,
      login, logout, googleLogin, emailRegister, emailLogin,
      isAuthenticated: !!token,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}

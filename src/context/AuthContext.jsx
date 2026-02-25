import { createContext, useContext, useState, useCallback } from 'react';
import {
  getSession,
  saveSession,
  validateAdmin,
  findUserByCredentials,
  findDoctorByCredentials,
  ADMIN_CREDENTIALS,
} from '../lib/auth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getSession());

  const login = useCallback((email, password) => {
    const trimmedEmail = email?.trim();
    const trimmedPassword = password;

    // 1. Check fixed admin credentials
    if (validateAdmin(trimmedEmail, trimmedPassword)) {
      const adminUser = {
        id: 'admin',
        name: ADMIN_CREDENTIALS.name,
        email: ADMIN_CREDENTIALS.email,
        role: ADMIN_CREDENTIALS.role,
      };
      setUser(adminUser);
      saveSession(adminUser);
      return { success: true, user: adminUser };
    }

    // 2. Check registered users
    const found = findUserByCredentials(trimmedEmail, trimmedPassword);
    if (found) {
      const userForSession = {
        id: found.id,
        name: found.name,
        email: found.email,
        role: found.role,
      };
      setUser(userForSession);
      saveSession(userForSession);
      return { success: true, user: userForSession };
    }

    // 3. Check predefined doctors
    const doctor = findDoctorByCredentials(trimmedEmail, trimmedPassword);
    if (doctor) {
      const doctorForSession = {
        id: doctor.id,
        name: doctor.name,
        email: doctor.email,
        role: doctor.role,
      };
      setUser(doctorForSession);
      saveSession(doctorForSession);
      return { success: true, user: doctorForSession };
    }

    return { success: false, error: 'Invalid email or password' };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    saveSession(null);
  }, []);

  const value = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

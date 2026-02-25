// Frontend-only auth – no backend. Session and users in localStorage.
import { PREDEFINED_DOCTORS } from '../data/doctors';

export const STORAGE_KEYS = {
  SESSION: 'carelink_session',
  USERS: 'carelink_users',
};

export const ADMIN_CREDENTIALS = {
  email: '2400030190@kluniversity.in',
  password: 'Hasini@2007',
  role: 'admin',
  name: 'Admin',
};

export function getStoredUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USERS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveUsers(users) {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

export function getSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SESSION);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveSession(user) {
  if (user) {
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
  }
}

export function validateAdmin(email, password) {
  return (
    email?.trim() === ADMIN_CREDENTIALS.email &&
    password === ADMIN_CREDENTIALS.password
  );
}

export function findUserByCredentials(email, password) {
  const users = getStoredUsers();
  const normalizedEmail = email?.trim()?.toLowerCase();
  return users.find(
    (u) => u.email?.toLowerCase() === normalizedEmail && u.password === password
  );
}

export function isEmailRegistered(email) {
  const users = getStoredUsers();
  const normalizedEmail = email?.trim()?.toLowerCase();
  return users.some((u) => u.email?.toLowerCase() === normalizedEmail);
}

export function findDoctorByCredentials(email, password) {
  const normalizedEmail = email?.trim()?.toLowerCase();
  return PREDEFINED_DOCTORS.find(
    (doc) => doc.email?.toLowerCase() === normalizedEmail && doc.password === password
  );
}

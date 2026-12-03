import { createContext, useContext, useState } from 'react';
import { getStorageItem, removeStorageItem, setStorageItem } from '../utils/storage';

const AuthContext = createContext(null);

export const DEMO_USER = {
  id: 'demo-student-1',
  name: 'Alex Morgan',
  email: 'alex@skillsphere.io',
  role: 'Product Engineer',
  bio: 'Passionate about building clean interfaces and mastering full-stack architecture.',
  weeklyGoalHours: 6,
  joinedAt: '2026-01-15T09:00:00.000Z',
};

function getInitialUsers() {
  const stored = getStorageItem('users', null);
  if (Array.isArray(stored) && stored.length > 0) return stored;
  const seeded = [{ ...DEMO_USER, password: 'Password123' }];
  setStorageItem('users', seeded);
  return seeded;
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(getInitialUsers);
  const [user, setUser] = useState(() => getStorageItem('session', null));

  const saveSession = (userObj) => {
    if (!userObj) {
      removeStorageItem('session');
      setUser(null);
      return;
    }
    const { password: _removed, ...safeUser } = userObj;
    setStorageItem('session', safeUser);
    setUser(safeUser);
  };

  const login = (email, password) => {
    const normalized = email.trim().toLowerCase();
    const found = users.find((u) => u.email.toLowerCase() === normalized);
    if (!found || found.password !== password) {
      return { ok: false, error: 'Invalid email or password.' };
    }
    saveSession(found);
    return { ok: true };
  };

  const loginAsDemo = () => {
    const demoInStore = users.find((u) => u.email === DEMO_USER.email) || DEMO_USER;
    saveSession(demoInStore);
    return { ok: true };
  };

  const signup = ({ name, email, password }) => {
    const normalized = email.trim().toLowerCase();
    const exists = users.some((u) => u.email.toLowerCase() === normalized);
    if (exists) {
      return { ok: false, error: 'An account with this email already exists.' };
    }

    const newUser = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: normalized,
      password,
      role: 'Learner',
      bio: 'Excited to learn, practice, and grow on SkillSphere.',
      weeklyGoalHours: 5,
      joinedAt: new Date().toISOString(),
    };

    const nextUsers = [...users, newUser];
    setUsers(nextUsers);
    setStorageItem('users', nextUsers);
    saveSession(newUser);
    return { ok: true };
  };

  const updateProfile = (updates) => {
    if (!user) return;
    const updatedUser = { ...user, ...updates };
    const nextUsers = users.map((u) =>
      u.id === user.id ? { ...u, ...updates } : u
    );
    setUsers(nextUsers);
    setStorageItem('users', nextUsers);
    saveSession(updatedUser);
  };

  const logout = () => {
    saveSession(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        loginAsDemo,
        signup,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}

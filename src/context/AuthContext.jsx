import { createContext, useContext, useState, useEffect } from 'react';
import { storageService } from '../services/storageService';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    storageService.initializeDemoData();
    return storageService.getCurrentUser();
  });

  useEffect(() => {
    storageService.saveCurrentUser(user);
  }, [user]);

  const login = (email, password) => {
    const users = storageService.getUsers();
    const matched = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );
    if (!matched) {
      return { success: false, error: 'Invalid email or password (simulated check).' };
    }
    setUser(matched);
    toast.success(`Welcome back, ${matched.name}`);
    return { success: true, user: matched };
  };

  const demoLogin = (role = 'customer') => {
    const users = storageService.getUsers();
    const target =
      role === 'admin'
        ? users.find((u) => u.role === 'admin')
        : users.find((u) => u.role === 'customer');
    if (target) {
      setUser(target);
      toast.success(`Signed in as ${target.name} (Demo)`);
      return target;
    }
    return null;
  };

  const register = ({ name, email, phone, address, password }) => {
    const users = storageService.getUsers();
    const exists = users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (exists) {
      return { success: false, error: 'An account with this email already exists.' };
    }
    const newUser = {
      id: `usr-cust-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      address: address.trim(),
      role: 'customer',
      password,
      preferences: {
        newsletter: true,
        orderUpdates: true,
        preferredPayment: 'Digital Wallet',
      },
      joinedAt: new Date().toISOString().split('T')[0],
    };
    const updatedUsers = [...users, newUser];
    storageService.saveUsers(updatedUsers);
    setUser(newUser);
    toast.success('Simulated account created!');
    return { success: true, user: newUser };
  };

  const updateProfile = (updates) => {
    if (!user) return;
    const updatedUser = { ...user, ...updates };
    const users = storageService.getUsers();
    const updatedUsers = users.map((u) => (u.id === user.id ? updatedUser : u));
    storageService.saveUsers(updatedUsers);
    setUser(updatedUser);
    toast.success('Profile updated in LocalStorage');
  };

  const logout = () => {
    setUser(null);
    toast.success('Signed out');
  };

  const syncFromStorage = () => {
    setUser(storageService.getCurrentUser());
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === 'admin',
        login,
        demoLogin,
        register,
        updateProfile,
        logout,
        syncFromStorage,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

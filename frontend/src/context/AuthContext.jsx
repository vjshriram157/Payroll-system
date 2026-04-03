import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // Try to load user from localStorage immediately
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('payflow_auth_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = async (email, password) => {
    // ---- MOCK FIREBASE LOGIN ----
    // Swap this with real firebase/auth signInWithEmailAndPassword later!
    if (email === 'admin@payflow.com' && password === 'password123') {
      const mockUser = { uid: '123', email, role: 'admin' };
      setUser(mockUser);
      localStorage.setItem('payflow_auth_user', JSON.stringify(mockUser));
      return { success: true };
    } else {
      throw new Error("Invalid credentials. Try admin@payflow.com / password123");
    }
  };

  const logout = async () => {
    // firebase auth signOut() here later
    setUser(null);
    localStorage.removeItem('payflow_auth_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

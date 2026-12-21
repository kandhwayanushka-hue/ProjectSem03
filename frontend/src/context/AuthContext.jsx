import React, { createContext, useContext, useState } from 'react';

// Create context
const AuthContext = createContext();

// Create custom hook
const useAuth = () => useContext(AuthContext);

// Create provider
const AuthProvider = ({ children }) => {
  // Check for demo login state from localStorage or session
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('demoUser');
    return stored ? JSON.parse(stored) : null;
  });

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('demoUser', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('demoUser');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthProvider, useAuth };
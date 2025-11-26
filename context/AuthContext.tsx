import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthContextType } from '../types';
import { useToast } from './ToastContext';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const { showToast } = useToast();

  // Check local storage for existing session
  useEffect(() => {
    const savedUser = localStorage.getItem('zamazone_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (email: string) => {
    // Simulate login - in a real app this would verify password
    // For this demo, we mock a user based on the email
    const mockUser: User = {
      id: Date.now().toString(),
      name: email.split('@')[0], // Use part of email as name if not provided
      email: email
    };
    setUser(mockUser);
    localStorage.setItem('zamazone_user', JSON.stringify(mockUser));
    showToast(`Welcome back, ${mockUser.name}!`, 'success');
  };

  const signup = (name: string, email: string) => {
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email
    };
    setUser(newUser);
    localStorage.setItem('zamazone_user', JSON.stringify(newUser));
    showToast(`Account created! Welcome, ${name}.`, 'success');
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('zamazone_user');
    showToast('You have been signed out.', 'info');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
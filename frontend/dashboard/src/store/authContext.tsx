import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: { firstName: string, lastName: string, email: string, password: string }) => Promise<void>;
  logout: () => void;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  // Check if user is already logged in on mount
  useEffect(() => {
    const checkAuthStatus = async () => {
      setIsLoading(true);
      try {
        // Check if we have a token in localStorage
        const token = localStorage.getItem('auth_token');
        if (!token) {
          setIsLoading(false);
          return;
        }

        // For demo purposes, we'll just check if isAuthenticated is set in localStorage
        // In a real app, you would validate the token with the server
        const isAuth = localStorage.getItem('isAuthenticated');
        if (isAuth === 'true') {
          // Mock user data - in a real app, you would fetch this from the server
          setUser({
            id: '1',
            email: 'user@example.com',
            firstName: 'Demo',
            lastName: 'User',
            role: 'admin'
          });
          setIsAuthenticated(true);
        }
      } catch (err) {
        console.error('Failed to check auth status:', err);
        localStorage.removeItem('auth_token');
        localStorage.removeItem('isAuthenticated');
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthStatus();
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);
    try {
      // In a real app, you would call the API and get a token
      // const response = await api.auth.login(email, password);
      // localStorage.setItem('auth_token', response.token);
      // setUser(response.user);

      // For demo purposes, we'll just set isAuthenticated in localStorage
      localStorage.setItem('isAuthenticated', 'true');
      
      // Mock user data
      setUser({
        id: '1',
        email,
        firstName: 'Demo',
        lastName: 'User',
        role: 'admin'
      });
      
      setIsAuthenticated(true);
      navigate('/');
    } catch (err: any) {
      console.error('Login failed:', err);
      setError(err.message || 'Failed to login. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData: { firstName: string, lastName: string, email: string, password: string }) => {
    setIsLoading(true);
    setError(null);
    try {
      // In a real app, you would call the API and get a token
      // const response = await api.auth.register(userData);
      // localStorage.setItem('auth_token', response.token);
      // setUser(response.user);

      // For demo purposes, we'll just set isAuthenticated in localStorage
      localStorage.setItem('isAuthenticated', 'true');
      
      // Mock user data
      setUser({
        id: '1',
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        role: 'admin'
      });
      
      setIsAuthenticated(true);
      navigate('/');
    } catch (err: any) {
      console.error('Registration failed:', err);
      setError(err.message || 'Failed to register. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('isAuthenticated');
    setUser(null);
    setIsAuthenticated(false);
    navigate('/login');
  };

  const value = {
    user,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
    error
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Auth guard component for protected routes
export const RequireAuth: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, isLoading, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse flex space-x-4">
          <div className="rounded-full bg-indigo-400 h-12 w-12"></div>
          <div className="flex-1 space-y-4 py-1">
            <div className="h-4 bg-indigo-400 rounded w-3/4"></div>
            <div className="space-y-2">
              <div className="h-4 bg-indigo-400 rounded"></div>
              <div className="h-4 bg-indigo-400 rounded w-5/6"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return isAuthenticated ? <>{children}</> : null;
};
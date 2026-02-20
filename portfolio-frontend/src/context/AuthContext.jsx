import { createContext, useContext, useState, useEffect } from 'react';
import { 
  login as apiLogin, 
  getCurrentAdmin, 
  updateProfile as apiUpdateProfile,
  changePassword as apiChangePassword
} from '../services/auth';

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuthStatus = async () => {
      const token = localStorage.getItem('token');
      
      if (!token) {
        setLoading(false);
        return;
      }
      
      try {
        const response = await getCurrentAdmin();
        setAdmin({
          id: response.data._id,
          username: response.data.username,
          email: response.data.email,
          name: response.data.name
        });
        setIsAuthenticated(true);
      } catch (error) {
        console.error('Auth status check failed:', error);
        localStorage.removeItem('token');
      } finally {
        setLoading(false);
      }
    };
    
    checkAuthStatus();
  }, []);

  const login = async (username, password) => {
    try {
      // Trim inputs
      const trimmedUsername = username.trim();
      const trimmedPassword = password.trim();
      
      console.log('Auth context login - sending credentials for:', trimmedUsername);
      const response = await apiLogin({ username: trimmedUsername, password: trimmedPassword });
      const { token, admin: adminData } = response.data;
      
      console.log('Login successful, received token and admin data');
      localStorage.setItem('token', token);
      // Map _id to id from backend response
      setAdmin({
        id: adminData._id || adminData.id,
        username: adminData.username,
        email: adminData.email,
        name: adminData.name
      });
      setIsAuthenticated(true);
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setAdmin(null);
    setIsAuthenticated(false);
  };

  const updateProfile = async (data) => {
    try {
      const response = await apiUpdateProfile(data);
      setAdmin({
        ...admin,
        name: response.data.name,
        email: response.data.email
      });
    } catch (error) {
      console.error('Update profile failed:', error);
      throw error;
    }
  };

  const changePassword = async (data) => {
    try {
      await apiChangePassword(data);
    } catch (error) {
      console.error('Change password failed:', error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        admin,
        loading,
        login,
        logout,
        updateProfile,
        changePassword
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

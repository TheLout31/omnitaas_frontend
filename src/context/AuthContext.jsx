import { createContext, useState } from "react";
import { apiService } from "../services/api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = async (username, password) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await apiService.login(username, password);
      localStorage.setItem("token", response.token);
      const { token: token, user: userData } = response;

      apiService.setToken(token);
      setToken(token);
      setUser(userData);

      return true;
    } catch (err) {
      const errorMessage = err.message || "Login failed. Please try again.";
      setError(errorMessage);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);

    try {
      await apiService.logout();
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      apiService.clearToken();
      localStorage.removeItem("token");
      setToken(null);
      setUser(null);
      setIsLoading(false);
      setError(null);
    }
  };

  const fetchProfile = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await apiService.getProfile();
      setUser(response);
      return true;
    } catch (err) {
      setError(err.message || "Failed to load profile");
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, token, isLoading, error, login, logout, fetchProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
};

import { createContext, useContext, useEffect, useState } from "react";
import { authAPI } from "../api/apiClient";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const authToken = localStorage.getItem("authToken");
    if (savedUser && authToken) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    try {
      setError(null);
      const response = await authAPI.login({ username, password });

      const userData = {
        id: response.user?.id,
        username: response.user?.username,
        email: response.user?.email,
      };

      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("authToken", response.access_token);
      // Refresh token is stored in HttpOnly cookie by backend, not in localStorage
      return true;
    } catch (err) {
      setError(err.message);
      console.error("Login failed:", err);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("authToken");
    // Refresh token is in HttpOnly cookie, will be cleared by backend on logout
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, error }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

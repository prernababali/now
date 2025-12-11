import React, { createContext, useContext, useState } from "react";
import { loginUser, logoutUser, registerUser } from "../services/authService";

interface AuthContextType {
  user: any;
  token: string | null;
  isLoading: boolean;
  login: (data: any) => Promise<void>;
  register: (data: any) => Promise<boolean>;   // FIXED TYPE
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<any>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // ---------------- LOGIN ----------------
  const login = async (data: any) => {
    setIsLoading(true);
    try {
      const res = await loginUser(data);
      setUser(res.user);
      setToken(res.token);
    } catch (error) {
      console.error("Login failed", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // ---------------- REGISTER ----------------
  const register = async (data: any): Promise<boolean> => {
    setIsLoading(true);
    try {
      await registerUser(data);  // backend creates user, no token returned
      return true;               // UI will now navigate to Login screen
    } catch (error) {
      console.error("Registration failed", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // ---------------- LOGOUT ----------------
  const logout = () => {
    logoutUser();
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Hook for using auth in screens
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};

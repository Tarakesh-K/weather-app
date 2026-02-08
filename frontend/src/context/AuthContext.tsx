import { AuthContext } from "@/hooks/authContext";
import { useState, type ReactNode } from "react";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return !!localStorage.getItem("accessToken");
  });
  const [jwtToken, setJwtToken] = useState<string | null>(() => {
    return localStorage.getItem("accessToken");
  });

  // PROPER FIX: Call this immediately after the API returns a token
  const login = (access: string, refresh: string) => {
    localStorage.setItem("accessToken", access);
    localStorage.setItem("refreshToken", refresh);
    setJwtToken(access);
    setIsAuthenticated(true);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, jwtToken, login }}>
      {children}
    </AuthContext.Provider>
  );
};

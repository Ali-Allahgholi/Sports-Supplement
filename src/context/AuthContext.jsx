import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import {
  getStoredUser,
  persistUser,
  adminLogin as adminLoginApi,
  logout as logoutApi,
} from "../api/auth.api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredUser());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    persistUser(user);
  }, [user]);

  const updateUser = useCallback((nextUser) => {
    setUser(nextUser);
  }, []);

  const loginCustomer = useCallback((loggedInUser) => {
    const normalized = {
      role: "user",
      ...loggedInUser,
    };
    setUser(normalized);
    return normalized;
  }, []);

  const adminLogin = useCallback(async (credentials) => {
    setLoading(true);
    try {
      const adminUser = await adminLoginApi(credentials);
      setUser(adminUser);
      return adminUser;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    await logoutApi();
    setUser(null);
  }, []);

  const isAdmin = user?.role === "admin";

  return (
    <AuthContext.Provider
      value={{
        user,
        isAdmin,
        loading,
        loginCustomer,
        adminLogin,
        updateUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}

import { jwtDecode } from "jwt-decode";
import React, { createContext, useContext, useEffect, useState } from "react";
import { loginUser } from "../services/auth.service";
import { clearSession, getSession, initDB, saveSession } from "../services/database.service";

interface User {
  id: number;
  username: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Initialize DB and check for existing session on app start
  useEffect(() => {
    const bootstrap = async () => {
      await initDB();
      await loadSessionFromDB();
      setLoading(false);
    };
    bootstrap();
  }, []);

  const loadSessionFromDB = async () => {
    const session = await getSession();
    if (!session) return;

    const now = Math.floor(Date.now() / 1000);
    if (session.expires_at > now) {
      // Session is still valid
      setUser({ id: session.user_id, username: session.username });
      setToken(session.token);
    } else {
      // Session expired, clear it
      await clearSession();
    }
  };

  const login = async (username: string, password: string) => {
    try {
      // Try online login first
      const response = await loginUser(username, password);
      const { token, user } = response.data;

      // Decode JWT to get expiry
      const decoded: any = jwtDecode(token);
      const expiresAt: number = decoded.exp;

      // Save to SQLite
      await saveSession(user.id, user.username, token, expiresAt);

      setUser(user);
      setToken(token);
    } catch (networkError: any) {
      // Network failed — try offline session
      const session = await getSession();
      if (!session) {
        throw new Error("No internet connection and no saved session found.");
      }

      const now = Math.floor(Date.now() / 1000);
      if (session.expires_at <= now) {
        await clearSession();
        throw new Error("Your offline session has expired. Please connect to the internet.");
      }

      // Check username matches saved session
      if (session.username !== username) {
        throw new Error("Offline login failed: username does not match saved session.");
      }

      setUser({ id: session.user_id, username: session.username });
      setToken(session.token);
    }
  };

  const logout = async () => {
    await clearSession();
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";
import type { ReactNode } from "react";
import api from "../services/api";

interface User {
  _id: string;
  name: string;
  firstName?: string;
  lastName?: string;
  email: string;
  avatar?: string;
  gender?: string;
  createdAt?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  checkAuth: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<User | null>;
  logout: () => Promise<void>;
  updateProfile: (data: { name?: string; firstName?: string; lastName?: string; avatar?: string; gender?: string }) => Promise<void>;
  changePassword: (newPassword: string, confirmPassword: string) => Promise<void>;
  uploadAvatar: (file: File) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(() => {
    const cached = localStorage.getItem("veloura_user");
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (e) {}
    }
    return null;
  });

  const [loading, setLoading] = useState(false);
  const isAuthenticated = user !== null;

  useEffect(() => {
    if (user) {
      localStorage.setItem("veloura_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("veloura_user");
    }
  }, [user]);

  const checkAuth = async () => {
    try {
      const response = await api.get("/auth/me");
      if (response.data?.user) {
        setUser(response.data.user);
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const res = await api.post("/auth/login", { email, password });
      if (res.data?.token) {
        localStorage.setItem("veloura_token", res.data.token);
      }
      if (res.data?.user) {
        setUser(res.data.user);
      } else {
        throw new Error("Invalid credentials");
      }
    } catch (err) {
      throw err;
    }
  };

  const signup = async (name: string, email: string, password: string): Promise<User | null> => {
    try {
      const res = await api.post("/auth/signup", { name, email, password });
      if (res.data?.token) {
        localStorage.setItem("veloura_token", res.data.token);
      }
      if (res.data?.user) {
        setUser(res.data.user);
        return res.data.user;
      }
      return null;
    } catch (err) {
      throw err;
    }
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout").catch(() => {});
    } catch {}
    localStorage.removeItem("veloura_user");
    localStorage.removeItem("veloura_token");
    setUser(null);
  };

  const updateProfile = async (data: { name?: string; firstName?: string; lastName?: string; avatar?: string; gender?: string }) => {
    try {
      const res = await api.put("/auth/profile", data);
      if (res.data?.user) {
        setUser(res.data.user);
      } else if (user) {
        setUser({
          ...user,
          name: data.name || (data.firstName || data.lastName ? `${data.firstName || ''} ${data.lastName || ''}`.trim() : user.name),
          firstName: data.firstName !== undefined ? data.firstName : user.firstName,
          lastName: data.lastName !== undefined ? data.lastName : user.lastName,
          avatar: data.avatar !== undefined ? data.avatar : user.avatar,
          gender: data.gender !== undefined ? data.gender : user.gender,
        });
      }
    } catch {
      if (user) {
        setUser({
          ...user,
          name: data.name || (data.firstName || data.lastName ? `${data.firstName || ''} ${data.lastName || ''}`.trim() : user.name),
          firstName: data.firstName !== undefined ? data.firstName : user.firstName,
          lastName: data.lastName !== undefined ? data.lastName : user.lastName,
          avatar: data.avatar !== undefined ? data.avatar : user.avatar,
          gender: data.gender !== undefined ? data.gender : user.gender,
        });
      }
    }
  };

  const changePassword = async (newPassword: string, confirmPassword: string) => {
    const res = await api.put("/auth/change-password", { newPassword, confirmPassword });
    return res.data;
  };

  const uploadAvatar = async (file: File) => {
    const formData = new FormData();
    formData.append("image", file);
    const res = await api.post("/auth/avatar", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    if (res.data?.user) {
      setUser(res.data.user);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated,
        checkAuth,
        login,
        signup,
        logout,
        updateProfile,
        changePassword,
        uploadAvatar,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
};
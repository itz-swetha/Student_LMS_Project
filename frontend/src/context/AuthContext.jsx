import { useMemo, useState } from "react";
import api from "../api";
import AuthContext from "./AuthContextValue";

export function AuthProvider({ children }) {
  const [student, setStudent] = useState(() => {
    const raw = localStorage.getItem("studentInfo");
    return raw ? JSON.parse(raw) : null;
  });
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", { email, password });
      localStorage.setItem("studentToken", data.token);
      localStorage.setItem("studentInfo", JSON.stringify(data.student));
      setStudent(data.student);
      return { ok: true };
    } catch (error) {
      return { ok: false, message: error?.response?.data?.message || "Login failed" };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("studentToken");
    localStorage.removeItem("studentInfo");
    setStudent(null);
  };

  const value = useMemo(() => ({ student, login, logout, loading }), [student, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

import axios from "axios";

const defaultBaseURL = import.meta.env.VITE_API_URL || (
  import.meta.env.DEV ? "http://localhost:5000/api" : "/api"
);

const api = axios.create({
  baseURL: defaultBaseURL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("studentToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;

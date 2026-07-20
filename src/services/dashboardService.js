import axios from "axios";

const DashboardAPI = axios.create({
  baseURL: "https://localhost:7292/api",
});

DashboardAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default DashboardAPI;
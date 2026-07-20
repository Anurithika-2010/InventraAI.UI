import axios from "axios";

const SettingsAPI = axios.create({
    baseURL: "https://localhost:7292/api/Settings",
});

SettingsAPI.interceptors.request.use((config) => {

    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default SettingsAPI;
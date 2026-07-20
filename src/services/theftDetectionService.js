import axios from "axios";

const TheftDetectionAPI = axios.create({
    baseURL: "https://localhost:7292/api/TheftDetection",
});

TheftDetectionAPI.interceptors.request.use((config) => {

    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default TheftDetectionAPI;
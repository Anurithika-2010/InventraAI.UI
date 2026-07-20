import axios from "axios";

const PredictionAPI = axios.create({
    baseURL: "https://localhost:7292/api/InventoryPrediction",
});

PredictionAPI.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default PredictionAPI;
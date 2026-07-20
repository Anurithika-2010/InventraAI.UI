import axios from "axios";

const InventoryAuditAPI = axios.create({
    baseURL: "https://localhost:7292/api/InventoryAudit",
});

InventoryAuditAPI.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default InventoryAuditAPI;
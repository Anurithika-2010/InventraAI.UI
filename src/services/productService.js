import axios from "axios";

const ProductAPI = axios.create({
    baseURL: "https://localhost:7292/api/Product",
});

ProductAPI.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default ProductAPI;
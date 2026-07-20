import axios from "axios";

const AIService = axios.create({
    baseURL: "https://localhost:7292/api/AI"
});

AIService.interceptors.request.use((config) => {

    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;

});

export default AIService;
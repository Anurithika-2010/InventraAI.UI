import axios from "axios";

const API_URL = "https://localhost:7292/api/AuditLog";

const getToken = () => localStorage.getItem("token");

const AuditLogService = {
    getAll: async () => {
        const response = await axios.get(API_URL, {
            headers: {
                Authorization: `Bearer ${getToken()}`
            }
        });

        return response.data;
    }
};

export default AuditLogService;
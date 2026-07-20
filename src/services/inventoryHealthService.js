import axios from "axios";

const API_URL = "https://localhost:7292/api/InventoryHealth";

const getToken = () => localStorage.getItem("token");

const InventoryHealthService = {

    getInventoryHealth: async () => {

        const response = await axios.get(API_URL, {
            headers: {
                Authorization: `Bearer ${getToken()}`
            }
        });

        return response.data;
    }

};

export default InventoryHealthService;
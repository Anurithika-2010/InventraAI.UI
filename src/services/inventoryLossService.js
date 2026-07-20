import axios from "axios";

const API_URL = "https://localhost:7292/api/InventoryLoss";

const getToken = () => localStorage.getItem("token");

const InventoryLossService = {

    getInventoryLoss: async () => {

        const response = await axios.get(API_URL, {
            headers: {
                Authorization: `Bearer ${getToken()}`
            }
        });

        return response.data;
    }

};

export default InventoryLossService;
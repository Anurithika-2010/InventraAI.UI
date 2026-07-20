import API from "./api";

const stockTransactionService = {

    getAll: () => {
        return API.get("/StockTransaction");
    },


    create: (data) => {
        return API.post("/StockTransaction", data);
    }

};

export default stockTransactionService;
import axios from "axios";

const EmployeeAPI = axios.create({
    baseURL: "https://localhost:7292/api/Employee",
});


EmployeeAPI.interceptors.request.use((config)=>{

    const token = localStorage.getItem("token");

    if(token){
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;

});



export default EmployeeAPI;
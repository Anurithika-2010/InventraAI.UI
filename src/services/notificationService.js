import axios from "axios";

const token = localStorage.getItem("token");

const NotificationAPI = axios.create({
  baseURL: "https://localhost:7292/api/Notification",
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

export default NotificationAPI;
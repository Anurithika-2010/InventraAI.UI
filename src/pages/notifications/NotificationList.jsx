import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import NotificationAPI from "../../services/notificationService";
import "../../styles/notifications/Notification.css";

function NotificationList() {

    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        loadNotifications();
    }, []);

    const loadNotifications = async () => {
        try {
            const response = await NotificationAPI.get("/");
            setNotifications(response.data);
        }
        catch (error) {
            console.log(error);
            alert("Failed to load notifications");
        }
    };

    const markAsRead = async (id) => {
        try {
            await NotificationAPI.put(`/${id}/read`);
            loadNotifications();
        }
        catch (error) {
            console.log(error);
            alert("Failed to update notification");
        }
    };

    const deleteNotification = async (id) => {

        if (!window.confirm("Are you sure you want to delete this notification?"))
            return;

        try {
            await NotificationAPI.delete(`/${id}`);
            loadNotifications();
        }
        catch (error) {
            console.log(error);
            alert("Failed to delete notification");
        }
    };

    return (

        <div className="notification-page">

            <Sidebar />

            <div className="notification-content">

                <Header />

                <div className="notification-container">

                    <h2>Notifications</h2>

                    <table className="notification-table">

                        <thead>

                            <tr>

                                <th>ID</th>
                                <th>Title</th>
                                <th>Message</th>
                                <th>Status</th>
                                <th>Date</th>
                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            {notifications.length === 0 ? (

                                <tr>

                                    <td colSpan="6">
                                        No Notifications Available
                                    </td>

                                </tr>

                            ) : (

                                notifications.map((item) => (

                                    <tr key={item.notificationId}>

                                        <td>{item.notificationId}</td>

                                        <td>{item.title}</td>

                                        <td>{item.message}</td>

                                        <td>

                                            {item.isRead ? (

                                                <span className="read">
                                                    Read
                                                </span>

                                            ) : (

                                                <span className="unread">
                                                    Unread
                                                </span>

                                            )}

                                        </td>

                                        <td>

                                            {new Date(item.createdAt).toLocaleString()}

                                        </td>

                                        <td>

                                            {!item.isRead && (

                                                <button
                                                    className="read-btn"
                                                    onClick={() => markAsRead(item.notificationId)}
                                                >
                                                    Mark Read
                                                </button>

                                            )}

                                            <button
                                                className="delete-btn"
                                                onClick={() => deleteNotification(item.notificationId)}
                                            >
                                                Delete
                                            </button>

                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default NotificationList;
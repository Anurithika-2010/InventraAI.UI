import { useEffect, useState } from "react";
import SalesEmployeeSidebar from "../../components/SalesEmployeeSidebar";
import Header from "../../components/Header";
import API from "../../services/authService";
import "../../styles/salesemployee/NotificationList.css";

function NotificationList() {

    const [notifications, setNotifications] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadNotifications();
    }, []);

    const loadNotifications = async () => {

        try {

            const response = await API.get("/Notification");

            setNotifications(response.data);

        }
        catch (error) {

            console.log(error);
            alert("Unable to load notifications");

        }

    };

    const markAsRead = async (id) => {

        try {

            await API.put(`/Notification/${id}/read`);

            loadNotifications();

        }
        catch (error) {

            console.log(error);
            alert("Unable to update notification");

        }

    };

    const filteredNotifications = notifications.filter((item) =>

        item.title
            .toLowerCase()
            .includes(search.toLowerCase())

    );

    return (

        <div className="dashboard">

            <SalesEmployeeSidebar />

            <div className="dashboard-content">

                <Header />

                <div className="sales-notification-container">

                    <div className="sales-notification-header">

                        <h2>Notifications</h2>

                        <input
                            type="text"
                            placeholder="Search Notification..."
                            className="search-box"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                    </div>

                    <table className="sales-notification-table">

                        <thead>

                            <tr>

                                <th>Title</th>
                                <th>Message</th>
                                <th>Status</th>
                                <th>Date</th>
                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                filteredNotifications.length > 0 ?

                                    filteredNotifications.map((item) => (

                                        <tr key={item.notificationId}>

                                            <td>{item.title}</td>

                                            <td>{item.message}</td>

                                            <td>

                                                {

                                                    item.isRead ?

                                                        <span className="read">
                                                            Read
                                                        </span>

                                                        :

                                                        <span className="unread">
                                                            Unread
                                                        </span>

                                                }

                                            </td>

                                            <td>

                                                {new Date(item.createdAt).toLocaleString()}

                                            </td>

                                            <td>

                                                {

                                                    !item.isRead &&

                                                    <button
                                                        className="read-btn"
                                                        onClick={() => markAsRead(item.notificationId)}
                                                    >
                                                        Mark as Read
                                                    </button>

                                                }

                                            </td>

                                        </tr>

                                    ))

                                    :

                                    <tr>

                                        <td colSpan="5">

                                            No Notifications Found

                                        </td>

                                    </tr>

                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default NotificationList;
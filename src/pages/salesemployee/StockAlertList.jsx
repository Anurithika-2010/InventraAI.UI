import { useEffect, useState } from "react";
import SalesEmployeeSidebar from "../../components/SalesEmployeeSidebar";
import Header from "../../components/Header";
import API from "../../services/authService";
import "../../styles/salesemployee/StockAlertList.css";

function StockAlertList() {

    const [alerts, setAlerts] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadAlerts();
    }, []);

    const loadAlerts = async () => {

        try {

            const response = await API.get("/StockAlert");

            setAlerts(response.data);

        }
        catch (error) {

            console.log(error);
            alert("Unable to load stock alerts");

        }

    };

    const filteredAlerts = alerts.filter((item) =>

        item.product?.productName
            ?.toLowerCase()
            .includes(search.toLowerCase())

    );

    return (

        <div className="dashboard">

            <SalesEmployeeSidebar />

            <div className="dashboard-content">

                <Header />

                <div className="sales-alert-container">

                    <div className="sales-alert-header">

                        <h2>Stock Alerts</h2>

                        <input
                            type="text"
                            placeholder="Search Product..."
                            className="search-box"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                    </div>

                    <table className="sales-alert-table">

                        <thead>

                            <tr>

                                <th>Product</th>
                                <th>Current Stock</th>
                                <th>Minimum Stock</th>
                                <th>Alert</th>
                                <th>Status</th>
                                <th>Date</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                filteredAlerts.length > 0 ?

                                    filteredAlerts.map((item) => (

                                        <tr key={item.stockAlertId}>

                                            <td>{item.product?.productName}</td>

                                            <td>{item.currentStock}</td>

                                            <td>{item.minimumStock}</td>

                                            <td>{item.alertMessage}</td>

                                            <td>

                                                {
                                                    item.isResolved ?

                                                        <span className="resolved">
                                                            Resolved
                                                        </span>

                                                        :

                                                        <span className="pending">
                                                            Pending
                                                        </span>
                                                }

                                            </td>

                                            <td>

                                                {new Date(item.createdAt).toLocaleDateString()}

                                            </td>

                                        </tr>

                                    ))

                                    :

                                    <tr>

                                        <td colSpan="6">

                                            No Stock Alerts Found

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

export default StockAlertList;
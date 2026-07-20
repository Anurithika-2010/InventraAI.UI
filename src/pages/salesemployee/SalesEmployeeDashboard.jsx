import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import SalesEmployeeSidebar from "../../components/SalesEmployeeSidebar";
import Header from "../../components/Header";
import DashboardCard from "../../components/DashboardCard";

import DashboardAPI from "../../services/dashboardService";

import "../../styles/ManagerDashboard.css";

function SalesEmployeeDashboard() {

    const navigate = useNavigate();

    const [dashboard, setDashboard] = useState({
        totalProducts: 0,
        totalStockQuantity: 0,
        lowStockProducts: 0,
        todayTransactions: 0
    });

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        try {

            const response = await DashboardAPI.get("/Dashboard");

            setDashboard(response.data);

        }
        catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="dashboard">

            <SalesEmployeeSidebar />

            <div className="dashboard-content">

                <Header />

                <div className="cards-container">

                    <DashboardCard
                        title="Total Products"
                        value={dashboard.totalProducts}
                        icon="📦"
                    />

                    <DashboardCard
                        title="Available Stock"
                        value={dashboard.totalStockQuantity}
                        icon="📊"
                    />

                    <DashboardCard
                        title="Today's Sales"
                        value={dashboard.todayTransactions}
                        icon="🛒"
                    />

                    <DashboardCard
                        title="Stock Alerts"
                        value={dashboard.lowStockProducts}
                        icon="⚠️"
                    />

                </div>

                <div className="manager-section">

                    <h2>
                        Sales Employee Activities
                    </h2>

                    <div className="manager-actions">

                        <button
                            onClick={() => navigate("/sales-products")}
                        >
                            View Products
                        </button>

                        <button
                            onClick={() => navigate("/sales-stockout")}
                        >
                            Stock Out
                        </button>

                        <button
                            onClick={() => navigate("/sales-stockalerts")}
                        >
                            Stock Alerts
                        </button>

                        <button
                            onClick={() => navigate("/sales-notifications")}
                        >
                            Notifications
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default SalesEmployeeDashboard;
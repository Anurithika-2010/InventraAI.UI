import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import DashboardCard from "../../components/DashboardCard";

import StockOverviewChart from "../../components/dashboard/StockOverviewChart";
import InventoryStatusChart from "../../components/dashboard/InventoryStatusChart";

import DashboardAPI from "../../services/dashboardService";

import "../../styles/AdminDashboard.css";
function AdminDashboard() {

    const [dashboard, setDashboard] = useState({

        totalProducts: 0,
        totalCategories: 0,
        totalSuppliers: 0,
        totalEmployees: 0,

        totalStockQuantity: 0,
        lowStockProducts: 0,
        outOfStockProducts: 0,

        totalInventoryValue: 0,

        totalInventoryAudits: 0,
        totalTheftDetections: 0,
        totalInventoryLoss: 0,

        pendingStockAlerts: 0,

        todayTransactions: 0,
        todayStockIn: 0,
        todayStockOut: 0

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

        <Sidebar />

        <div className="dashboard-content">

            <Header />

            <div className="cards-container">

                <DashboardCard
                    title="Total Products"
                    value={dashboard.totalProducts}
                    icon="📦"
                />

                <DashboardCard
                    title="Categories"
                    value={dashboard.totalCategories}
                    icon="📂"
                />

                <DashboardCard
                    title="Suppliers"
                    value={dashboard.totalSuppliers}
                    icon="🏢"
                />

                <DashboardCard
                    title="Employees"
                    value={dashboard.totalEmployees}
                    icon="👥"
                />

                <DashboardCard
                    title="Total Stock"
                    value={dashboard.totalStockQuantity}
                    icon="📊"
                />

                <DashboardCard
                    title="Low Stock"
                    value={dashboard.lowStockProducts}
                    icon="⚠️"
                />

                <DashboardCard
                    title="Out Of Stock"
                    value={dashboard.outOfStockProducts}
                    icon="❌"
                />

                <DashboardCard
                    title="Inventory Value"
                    value={`₹ ${dashboard.totalInventoryValue}`}
                    icon="💰"
                />

                <DashboardCard
                    title="Inventory Audits"
                    value={dashboard.totalInventoryAudits}
                    icon="📋"
                />

                <DashboardCard
                    title="Theft Detection"
                    value={dashboard.totalTheftDetections}
                    icon="🚨"
                />

                <DashboardCard
                    title="Inventory Loss"
                    value={dashboard.totalInventoryLoss}
                    icon="📉"
                />

                <DashboardCard
                    title="Stock Alerts"
                    value={dashboard.pendingStockAlerts}
                    icon="🔔"
                />

            </div>
                        <div className="charts-container">

                <StockOverviewChart dashboard={dashboard} />

                <InventoryStatusChart dashboard={dashboard} />

            </div>

            <div className="admin-section">

                <h2>⚡ Quick Actions</h2>

                <div className="admin-actions">

                    <Link to="/products/add">
                        <button>📦 Add Product</button>
                    </Link>

                    <Link to="/categories">
                        <button>📂 Categories</button>
                    </Link>

                    <Link to="/suppliers">
                        <button>🏢 Suppliers</button>
                    </Link>

                    <Link to="/employees">
                        <button>👥 Employees</button>
                    </Link>

                    <Link to="/stocktransactions">
                        <button>📥 Stock Transaction</button>
                    </Link>

                    <Link to="/inventoryaudit">
                        <button>📋 Inventory Audit</button>
                    </Link>

                    <Link to="/theftdetection">
                        <button>🚨 Theft Detection</button>
                    </Link>

                    <Link to="/inventoryhealth">
                        <button>💚 Inventory Health</button>
                    </Link>

                    <Link to="/inventoryloss">
                        <button>📉 Inventory Loss</button>
                    </Link>

                    <Link to="/reports">
                        <button>📊 Reports</button>
                    </Link>

                </div>

            </div>
                        <div className="admin-section">

                <h2>🤖 AI Insights (Coming Soon)</h2>

                <div className="ai-insights">

                    <div className="ai-card">
                        <h3>🛡 Theft Risk</h3>
                        <p>AI Risk Detection will appear here.</p>
                    </div>

                    <div className="ai-card">
                        <h3>📦 Reorder Suggestions</h3>
                        <p>ML.NET recommendations will appear here.</p>
                    </div>

                    <div className="ai-card">
                        <h3>💚 Inventory Health</h3>
                        <p>Health Score will appear here.</p>
                    </div>

                    <div className="ai-card">
                        <h3>📈 Demand Prediction</h3>
                        <p>Future demand prediction will appear here.</p>
                    </div>

                </div>

            </div>

        </div>

    </div>
);

}

export default AdminDashboard;
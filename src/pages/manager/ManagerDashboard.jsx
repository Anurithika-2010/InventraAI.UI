import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import ManagerSidebar from "../../components/ManagerSidebar";
import Header from "../../components/Header";
import DashboardCard from "../../components/DashboardCard";
import StockOverviewChart from "../../components/dashboard/StockOverviewChart";
import InventoryStatusChart from "../../components/dashboard/InventoryStatusChart";

import DashboardAPI from "../../services/dashboardService";

import "../../styles/ManagerDashboard.css";


function ManagerDashboard() {


    const [dashboard, setDashboard] = useState({

        totalProducts: 0,

    totalStockQuantity: 0,

    lowStockProducts: 0,

    outOfStockProducts: 0,

    totalInventoryAudits: 0,

    totalTheftDetections: 0,

    totalInventoryLoss: 0,

    pendingStockAlerts: 0,

    todayTransactions: 0

    });



    useEffect(()=>{

        loadDashboard();

    },[]);



    const loadDashboard = async()=>{

        try{

            const response = await DashboardAPI.get("/Dashboard");

            setDashboard(response.data);

        }
        catch(error){

            console.log("Dashboard Error:",error);

        }

    };




    return(

        <div className="dashboard">


            <ManagerSidebar/>


            <div className="dashboard-content">


                <Header/>

                <div className="cards-container">

    <DashboardCard
        title="Total Products"
        value={dashboard.totalProducts}
        icon="📦"
    />

    <DashboardCard
        title="Current Stock"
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
        title="Pending Alerts"
        value={dashboard.pendingStockAlerts}
        icon="🔔"
    />

</div>


<div className="charts-container">

    <StockOverviewChart dashboard={dashboard} />

    <InventoryStatusChart dashboard={dashboard} />

</div>




                

                <div className="manager-section">


                    <h2>
                        Inventory Manager Activities
                    </h2>

                    <div className="manager-section">

    <h2>⚡ Inventory Manager Quick Actions</h2>

    <div className="manager-actions">

        <Link to="/manager-products">
            <button>📦 Products</button>
        </Link>

        <Link to="/manager-stock-transactions">
            <button>📥 Stock Transactions</button>
        </Link>

        <Link to="/manager-stock-alerts">
            <button>⚠️ Stock Alerts</button>
        </Link>

        <Link to="/manager-notifications">
            <button>🔔 Notifications</button>
        </Link>

        <Link to="/manager-inventoryaudit">
            <button>📋 Inventory Audit</button>
        </Link>

        <Link to="/manager-inventoryhealth">
            <button>💚 Inventory Health</button>
        </Link>

        <Link to="/manager-inventoryloss">
            <button>📉 Inventory Loss</button>
        </Link>

        <Link to="/manager-theftdetection">
            <button>🚨 Theft Detection</button>
        </Link>

        <Link to="/manager/inventoryprediction">
            <button>🤖 Inventory Prediction</button>
        </Link>

        <Link to="/manager-reports">
            <button>📊 Reports</button>
        </Link>

    </div>

</div>

<div className="manager-section">

    <h2>📈 Inventory Insights</h2>

    <div className="ai-insights">

        <div className="ai-card">
            <h3>📦 Stock Status</h3>
            <p>
                {dashboard.lowStockProducts} Low Stock Products
            </p>
        </div>

        <div className="ai-card">
            <h3>🚨 Theft Monitoring</h3>
            <p>
                {dashboard.totalTheftDetections} Theft Cases Detected
            </p>
        </div>

        <div className="ai-card">
            <h3>📋 Inventory Audit</h3>
            <p>
                {dashboard.totalInventoryAudits} Audits Completed
            </p>
        </div>

        <div className="ai-card">
            <h3>🤖 AI Prediction</h3>
            <p>
                AI-powered inventory recommendations coming soon.
            </p>
        </div>

    </div>

</div>

  


                    

                </div>



            </div>


        </div>

    );

}


export default ManagerDashboard;
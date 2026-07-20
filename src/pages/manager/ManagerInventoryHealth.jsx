import { useEffect, useState } from "react";

import ManagerSidebar from "../../components/ManagerSidebar";
import Header from "../../components/Header";

import InventoryHealthService from "../../services/inventoryHealthService";

import "../../styles/InventoryHealth.css";

function ManagerInventoryHealth() {

    const [health, setHealth] = useState(null);

    useEffect(() => {

        loadHealth();

    }, []);

    const loadHealth = async () => {

        try {

            const data = await InventoryHealthService.getInventoryHealth();

            setHealth(data);

        }
        catch (error) {

            console.log(error);

            alert("Unable to load Inventory Health");

        }

    };
        if (!health) {

        return (

            <div className="dashboard">

                <ManagerSidebar />

                <div className="dashboard-content">

                    <Header />

                    <h2>Loading Inventory Health...</h2>

                </div>

            </div>

        );

    }

    return (

        <div className="dashboard">

            <ManagerSidebar />

            <div className="dashboard-content">

                <Header />

                <div className="inventory-health-container">

                    <h2>Inventory Health</h2>

                    <div className="health-cards">

                        <div className="health-card">
                            <h3>Total Products</h3>
                            <h1>{health.totalProducts}</h1>
                        </div>

                        <div className="health-card">
                            <h3>Total Stock</h3>
                            <h1>{health.totalStock}</h1>
                        </div>

                        <div className="health-card">
                            <h3>Low Stock Products</h3>
                            <h1>{health.lowStockProducts}</h1>
                        </div>

                        <div className="health-card">
                            <h3>Out Of Stock</h3>
                            <h1>{health.outOfStockProducts}</h1>
                        </div>

                        <div className="health-card">
                            <h3>Inventory Value</h3>
                            <h1>₹ {health.totalInventoryValue}</h1>
                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default ManagerInventoryHealth;
import { useEffect, useState } from "react";

import ManagerSidebar from "../../components/ManagerSidebar";
import Header from "../../components/Header";

import InventoryLossService from "../../services/inventoryLossService";

import "../../styles/InventoryLoss.css";

function ManagerInventoryLoss() {

    const [lossData, setLossData] = useState(null);

    useEffect(() => {

        loadLoss();

    }, []);

    const loadLoss = async () => {

        try {

            const data = await InventoryLossService.getInventoryLoss();

            setLossData(data);

        }

        catch (error) {

            console.log(error);

            alert("Unable to load Inventory Loss");

        }

    };
        if (!lossData) {

        return (

            <div className="dashboard">

                <ManagerSidebar />

                <div className="dashboard-content">

                    <Header />

                    <h2>Loading Inventory Loss...</h2>

                </div>

            </div>

        );

    }

    return (

    <div className="dashboard">

        <ManagerSidebar />

        <div className="dashboard-content">

            <Header />

            <div className="inventory-loss-container">

                <h2>Inventory Loss</h2>

                <table className="inventory-loss-table">

                    <thead>

                        <tr>

                            <th>Product</th>

                            <th>Current Stock</th>

                            <th>Minimum Stock</th>

                            <th>Total Sold</th>

                            <th>Risk Level</th>

                            <th>Recommendation</th>

                        </tr>

                    </thead>

                    <tbody>

                        {lossData.map((item, index) => (

                            <tr key={index}>

                                <td>{item.productName}</td>

                                <td>{item.currentStock}</td>

                                <td>{item.minimumStock}</td>

                                <td>{item.totalSold}</td>

                                <td>{item.riskLevel}</td>

                                <td>{item.recommendation}</td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>

    </div>

);

}

export default ManagerInventoryLoss;
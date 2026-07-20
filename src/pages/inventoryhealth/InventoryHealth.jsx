import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import InventoryHealthService from "../../services/inventoryHealthService";
import "../../styles/InventoryHealth.css";


function InventoryHealth() {

    const [health, setHealth] = useState(null);


    useEffect(() => {

        loadData();

    }, []);



    const loadData = async () => {

        try {

            const data = await InventoryHealthService.getInventoryHealth();

            setHealth(data);

        }
        catch (error) {

            console.log(error);

        }

    };



    return (

        <div className="inventory-health-page">


            <Sidebar />


            <div className="inventory-health-content">


                <Header />



                <div className="inventory-health-container">


                    <div className="inventory-health-card">



                        <h2>
                            Inventory Health
                        </h2>



                        {
                            health && (

                                <table className="inventory-health-table">


                                    <tbody>


                                        <tr>
                                            <td>Total Products</td>
                                            <td>{health.totalProducts}</td>
                                        </tr>



                                        <tr>
                                            <td>Total Stock</td>
                                            <td>{health.totalStock}</td>
                                        </tr>



                                        <tr>
                                            <td>Low Stock Products</td>
                                            <td>{health.lowStockProducts}</td>
                                        </tr>



                                        <tr>
                                            <td>Out Of Stock Products</td>
                                            <td>{health.outOfStockProducts}</td>
                                        </tr>



                                        <tr>
                                            <td>Total Inventory Value</td>
                                            <td>₹ {health.totalInventoryValue}</td>
                                        </tr>



                                        <tr>
                                            <td>Health Score</td>
                                            <td>{health.healthScore}%</td>
                                        </tr>



                                        <tr>
                                            <td>Risk Level</td>
                                            <td>{health.riskLevel}</td>
                                        </tr>



                                    </tbody>


                                </table>

                            )
                        }



                    </div>


                </div>


            </div>


        </div>

    );

}


export default InventoryHealth;
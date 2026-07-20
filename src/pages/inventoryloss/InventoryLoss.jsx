import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import InventoryLossService from "../../services/inventoryLossService";
import "../../styles/InventoryLoss.css";

function InventoryLoss() {

    const [lossData, setLossData] = useState([]);

    useEffect(() => {
        loadInventoryLoss();
    }, []);


    const loadInventoryLoss = async () => {

        try {

            const data = await InventoryLossService.getInventoryLoss();

            setLossData(data);

        }
        catch (error) {

            console.log(error);

        }

    };


    return (

        <div className="inventory-loss-page">

            <Sidebar />


            <div className="inventory-loss-content">

                <Header />


                <div className="inventory-loss-container">

                    <h2>Inventory Loss Analysis</h2>


                    <div className="loss-table-container">


                        <table className="loss-table">

                            <thead>

                                <tr>

                                    <th>Product Name</th>
                                    <th>Current Stock</th>
                                    <th>Minimum Stock</th>
                                    <th>Total Sold</th>
                                    <th>Risk Level</th>
                                    <th>Recommendation</th>

                                </tr>

                            </thead>


                            <tbody>


                                {
                                    lossData.map((item, index) => (

                                        <tr key={index}>

                                            <td>{item.productName}</td>

                                            <td>{item.currentStock}</td>

                                            <td>{item.minimumStock}</td>

                                            <td>{item.totalSold}</td>

                                            <td>{item.riskLevel}</td>

                                            <td>{item.recommendation}</td>


                                        </tr>

                                    ))
                                }


                            </tbody>


                        </table>


                    </div>


                </div>


            </div>


        </div>

    );

}


export default InventoryLoss;
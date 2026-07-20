import { useEffect, useState } from "react";
import ManagerSidebar from "../../components/ManagerSidebar";
import Header from "../../components/Header";

import PredictionAPI from "../../services/inventoryPredictionService";

import "../../styles/prediction/InventoryPrediction.css";

function ManagerInventoryPredictionList() {

    const [predictions, setPredictions] = useState([]);

    useEffect(() => {
        loadPredictions();
    }, []);

    const loadPredictions = async () => {

        try {

            const response = await PredictionAPI.get();

            setPredictions(response.data);

        }
        catch (error) {

            console.log(error);

            alert("Failed to load predictions");

        }

    };

    return (

        <div className="prediction-page">

            <ManagerSidebar />

            <div className="prediction-content">

                <Header />

                <div className="prediction-container">

                    <h2>Inventory Prediction</h2>

                    <table className="prediction-table">

                        <thead>

                            <tr>

                                <th>ID</th>
                                <th>Product</th>
                                <th>Prediction Type</th>
                                <th>Prediction Value</th>
                                <th>Recommendation</th>
                                <th>Prediction Date</th>

                            </tr>

                        </thead>

                        <tbody>

                            {
                                predictions.length === 0 ?

                                    (

                                        <tr>

                                            <td
                                                colSpan="6"
                                                className="no-data"
                                            >

                                                No Predictions Found

                                            </td>

                                        </tr>

                                    )

                                    :

                                    (

                                        predictions.map((prediction) => (

                                            <tr
                                                key={prediction.inventoryPredictionId}
                                            >

                                                <td>

                                                    {prediction.inventoryPredictionId}

                                                </td>

                                                <td>

                                                    {
                                                        prediction.product
                                                            ? prediction.product.productName
                                                            : "N/A"
                                                    }

                                                </td>

                                                <td>

                                                    {prediction.predictionType}

                                                </td>

                                                <td>

                                                    {prediction.predictionValue}

                                                </td>

                                                <td>

                                                    {prediction.predictionResult}

                                                </td>

                                                <td>

                                                    {
                                                        new Date(
                                                            prediction.predictedOn
                                                        ).toLocaleDateString()
                                                    }

                                                </td>

                                            </tr>

                                        ))

                                    )

                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default ManagerInventoryPredictionList;
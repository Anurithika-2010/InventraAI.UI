import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";

import ProductAPI from "../../services/productService";
import PredictionAPI from "../../services/inventoryPredictionService";

import "../../styles/prediction/InventoryPrediction.css";

function InventoryPredictionList() {

    const [products, setProducts] = useState([]);
    const [predictions, setPredictions] = useState([]);

    const [productId, setProductId] = useState("");

    useEffect(() => {

        loadProducts();
        loadPredictions();

    }, []);

    const loadProducts = async () => {

        try {

            const response = await ProductAPI.get();

            setProducts(response.data);

        }
        catch (error) {

            console.log(error);

            alert("Failed to load products");

        }

    };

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

    const generatePrediction = async () => {

        if (productId === "") {

            alert("Select Product");

            return;

        }

        try {

            await PredictionAPI.post("", {

                productId: Number(productId)

            });

            alert("Prediction Generated Successfully");

            setProductId("");

            loadPredictions();

        }
        catch (error) {

            console.log(error);

            alert("Prediction Failed");

        }

    };

    const deletePrediction = async (id) => {

        if (!window.confirm("Delete this prediction?"))
            return;

        try {

            await PredictionAPI.delete(`/${id}`);

            loadPredictions();

        }
        catch (error) {

            console.log(error);

            alert(error.response?.status);

        }

    };

    return (

        <div className="prediction-page">

            <Sidebar />

            <div className="prediction-content">

                <Header />

                <div className="prediction-container">

                    <h2>Inventory Prediction</h2>

                    <div className="prediction-form">

                        <select
                            value={productId}
                            onChange={(e) => setProductId(e.target.value)}
                        >

                            <option value="">

                                Select Product

                            </option>

                            {
                                products.map(product => (

                                    <option
                                        key={product.productId}
                                        value={product.productId}
                                    >

                                        {product.productName}

                                    </option>

                                ))
                            }

                        </select>

                        <button
                            onClick={generatePrediction}
                        >

                            Generate Prediction

                        </button>

                    </div>
                                        <table className="prediction-table">

                        <thead>

                            <tr>

                                <th>ID</th>

                                <th>Product</th>

                                <th>Prediction Type</th>

                                <th>Prediction Value</th>

                                <th>Recommendation</th>

                                <th>Prediction Date</th>

                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            {
                                predictions.length === 0 ?

                                (

                                    <tr>

                                        <td
                                            colSpan="7"
                                            className="no-data"
                                        >

                                            No Predictions Found

                                        </td>

                                    </tr>

                                )

                                :

                                (

                                    predictions.map(prediction => (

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

                                            <td>

                                                <button

                                                    className="delete-btn"

                                                    onClick={() =>
                                                        deletePrediction(
                                                            prediction.inventoryPredictionId
                                                        )
                                                    }

                                                >

                                                    Delete

                                                </button>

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

export default InventoryPredictionList;
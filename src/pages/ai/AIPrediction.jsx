import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import AIService from "../../services/aiService";
import "../../styles/AIPrediction.css";


function AIPrediction() {


    const [products, setProducts] = useState([]);

    const [selectedProduct, setSelectedProduct] = useState("");

    const [result, setResult] = useState(null);



    useEffect(() => {

        loadProducts();

    }, []);




    const loadProducts = async () => {

        try {

            const response = await fetch(
                "https://localhost:7292/api/Product",
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );


            const data = await response.json();


            setProducts(data);


        }
        catch(error){

            console.log(error);

            alert("Failed to load products.");

        }

    };





    const analyzeRisk = async () => {


        if(selectedProduct === ""){

            alert("Please select a product.");

            return;

        }



        try{


            // Send only Product ID
            // Backend will calculate AI features

            const request = {

                productId: Number(selectedProduct)

            };



            const response = await AIService.post(
                "/analyze-product",
                request
            );



            setResult(response.data);


        }
        catch(error){


            console.log("AI Error:", error);

            console.log(error.response?.data);


            alert("AI Prediction Failed");


        }


    };






    return (

        <div className="ai-page">


            <Sidebar />


            <div className="ai-content">


                <Header />



                <div className="ai-container">



                    <h2>
                        🤖 AI Theft Prediction
                    </h2>





                    <div className="ai-card">



                        <label>
                            Select Product
                        </label>




                        <select

                            value={selectedProduct}

                            onChange={(e)=>
                                setSelectedProduct(e.target.value)
                            }

                        >



                            <option value="">
                                -- Select Product --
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

                            className="analyze-btn"

                            onClick={analyzeRisk}

                        >

                            Analyze Risk

                        </button>




                    </div>






                    {
                        result &&


                        <div className="result-card">



                            <h3>
                                Prediction Result
                            </h3>




                            <p>

                                <strong>
                                    Product :
                                </strong>

                                {result.product}

                            </p>





                            <p>

                                <strong>
                                    Risk Level :
                                </strong>

                                {result.riskLevel}

                            </p>





                            <p>

                                <strong>
                                    Probability :
                                </strong>

                                {result.probability}

                            </p>





                            <p>

                                <strong>
                                    Score :
                                </strong>

                                {result.score}

                            </p>





                            <hr />



                            <h4>
                                AI Analysis Data
                            </h4>




                            <p>

                                <strong>
                                    Current Stock :
                                </strong>

                                {result.features.currentStock}

                            </p>





                            <p>

                                <strong>
                                    Previous Losses :
                                </strong>

                                {result.features.previousLosses}

                            </p>





                            <p>

                                <strong>
                                    Stock Movements :
                                </strong>

                                {result.features.stockMovements}

                            </p>





                            <p>

                                <strong>
                                    Product Value :
                                </strong>

                                ₹ {result.features.productValue}

                            </p>





                            <p>

                                <strong>
                                    Audit Mismatch :
                                </strong>

                                {result.features.auditMismatch}

                            </p>





                        </div>


                    }





                </div>



            </div>



        </div>


    );

}


export default AIPrediction;
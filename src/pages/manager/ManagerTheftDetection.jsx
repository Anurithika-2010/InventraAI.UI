import { useEffect, useState } from "react";

import ManagerSidebar from "../../components/ManagerSidebar";
import Header from "../../components/Header";

import TheftDetectionAPI from "../../services/theftDetectionService";

import "../../styles/TheftDetection.css";

function ManagerTheftDetection() {

    const [detections, setDetections] = useState([]);

    const [search, setSearch] = useState("");

    useEffect(() => {

        loadDetections();

    }, []);

    const loadDetections = async () => {

        try {

            const response = await TheftDetectionAPI.get("");

            setDetections(response.data);

        }
        catch (error) {

            console.log(error);

            alert("Unable to load Theft Detection");

        }

    };

    const filteredData = detections.filter(item =>
    item.product?.productName
        ?.toLowerCase()
        .includes(search.toLowerCase())
);
        return (

        <div className="dashboard">

            <ManagerSidebar />

            <div className="dashboard-content">

                <Header />

                <div className="theft-container">

                    <div className="theft-header">

                        <h2>Theft Detection</h2>

                        <input
                            type="text"
                            placeholder="Search Product..."
                            className="search-box"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                    </div>

                    <table className="theft-table">

                        <thead>

                            <tr>

                                <th>Product</th>

                                <th>System Stock</th>

                                <th>Physical Stock</th>

                                <th>Loss Qty</th>

                                <th>Loss Amount</th>

                                <th>Risk</th>

                                <th>Status</th>

                                <th>Date</th>

                            </tr>

                        </thead>

                        <tbody>

                            {filteredData.length > 0 ? (

                                filteredData.map((item) => (

                                    <tr key={item.theftDetectionId}>

                                        <td>{item.product?.productName}</td>

                                        <td>{item.systemStock}</td>

                                        <td>{item.physicalStock}</td>

                                        <td>{item.lossQuantity}</td>

                                        <td>₹ {item.estimatedLossAmount}</td>

                                        <td>{item.riskLevel}</td>

                                        <td>{item.investigationStatus}</td>

                                        <td>
                                            {new Date(item.detectedDate).toLocaleDateString()}
                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>

                                    <td colSpan="8">
                                        No Theft Detection Records Found
                                    </td>

                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default ManagerTheftDetection;
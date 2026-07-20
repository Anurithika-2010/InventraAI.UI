import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";

import TheftDetectionAPI from "../../services/theftDetectionService";

import "../../styles/TheftDetection.css";

function TheftDetectionList() {

    const navigate = useNavigate();

    const [detections, setDetections] = useState([]);

    const [search, setSearch] = useState("");

    useEffect(() => {
        loadDetections();
    }, []);

    const loadDetections = async () => {

        try {

            const response = await TheftDetectionAPI.get("/");

            setDetections(response.data);

        }

        catch (error) {

            console.log(error);

            alert("Unable to load theft detection records.");

        }

    };

    const deleteDetection = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this record?"
        );

        if (!confirmDelete) return;

        try {

            await TheftDetectionAPI.delete(`/${id}`);

            alert("Record deleted successfully.");

            loadDetections();

        }

        catch (error) {

            console.log(error);

            alert("Delete failed.");

        }

    };

    return (

        <div className="dashboard">

            <Sidebar />

            <div className="dashboard-content">

                <Header />

                <div className="theft-container">

                    <div className="theft-header">

                        <h2>Theft Detection</h2>

                        <input
                            type="text"
                            className="search-box"
                            placeholder="Search Product..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                        <button
                            className="add-btn"
                            onClick={() => navigate("/theftdetection/add")}
                        >
                            + Add Detection
                        </button>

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

                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            {
                                detections
                                    .filter(item =>
                                        item.product?.productName
                                            ?.toLowerCase()
                                            .includes(search.toLowerCase())
                                    )
                                    .map(item => (

                                        <tr key={item.theftDetectionId}>

                                            <td>{item.product?.productName}</td>

                                            <td>{item.systemStock}</td>

                                            <td>{item.physicalStock}</td>

                                            <td>{item.lossQuantity}</td>

                                            <td>₹ {item.estimatedLossAmount}</td>

                                            <td>

                                                <span className={`risk ${item.riskLevel.toLowerCase()}`}>
                                                    {item.riskLevel}
                                                </span>

                                            </td>

                                            <td>{item.investigationStatus}</td>

                                            <td>
                                                {new Date(item.detectedDate)
                                                    .toLocaleDateString()}
                                            </td>

                                            <td>

                                                <button
                                                    className="edit-btn"
                                                    onClick={() =>
                                                        navigate(`/theftdetection/edit/${item.theftDetectionId}`)
                                                    }
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="delete-btn"
                                                    onClick={() =>
                                                        deleteDetection(item.theftDetectionId)
                                                    }
                                                >
                                                    Delete
                                                </button>

                                            </td>

                                        </tr>

                                    ))
                            }

                            {
                                detections.filter(item =>
                                    item.product?.productName
                                        ?.toLowerCase()
                                        .includes(search.toLowerCase())
                                ).length === 0 && (

                                    <tr>

                                        <td colSpan="9">
                                            No Records Found
                                        </td>

                                    </tr>

                                )
                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default TheftDetectionList;
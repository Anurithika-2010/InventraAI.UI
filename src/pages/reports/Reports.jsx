import { useState } from "react";

import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";

import "../../styles/reports/Reports.css";

function Reports() {

    const [reportType, setReportType] = useState("");

    const [reportData, setReportData] = useState([]);

    const loadReport = async (type) => {

        try {

            const token = localStorage.getItem("token");

            const response = await fetch(
                `https://localhost:7292/api/Reports/${type}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (!response.ok) {

                throw new Error("Report loading failed");

            }

            const data = await response.json();

            setReportType(type);

            if (Array.isArray(data)) {

                setReportData(data);

            }
            else {

                setReportData([data]);

            }

        }
        catch (error) {

            console.log(error);

            alert("Failed to load report");

        }

    };



    const downloadReport = async (type, format) => {

        try {

            const token = localStorage.getItem("token");

            const response = await fetch(

                `https://localhost:7292/api/Reports/${type}/${format}`,

                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }

            );

            if (!response.ok) {

                throw new Error("Download failed");

            }

            const blob = await response.blob();

            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");

            link.href = url;

            link.download =
                `${type}-report.${format === "pdf" ? "pdf" : "xlsx"}`;

            document.body.appendChild(link);

            link.click();

            link.remove();

            window.URL.revokeObjectURL(url);

        }

        catch (error) {

            console.log(error);

            alert("Download Failed");

        }

    };



    return (

        <div className="reports-page">

            <Sidebar />

            <div className="reports-content">

                <Header />

                <div className="reports-container">

                    <h2>Admin Reports</h2>

                    <div className="report-cards">

                        {/* Product */}

                        <div className="report-card">

                            <div className="report-icon">📦</div>

                            <h3>Product Report</h3>

                            <p>View all products in inventory.</p>

                            <div className="report-buttons">

                                <button
                                    className="view-btn"
                                    onClick={() => loadReport("products")}
                                >
                                    View
                                </button>

                                <button
                                    className="pdf-btn"
                                    onClick={() => downloadReport("products", "pdf")}
                                >
                                    PDF
                                </button>

                                <button
                                    className="excel-btn"
                                    onClick={() => downloadReport("products", "excel")}
                                >
                                    Excel
                                </button>

                            </div>

                        </div>



                        {/* Category */}

                        <div className="report-card">

                            <div className="report-icon">📂</div>

                            <h3>Category Report</h3>

                            <p>View all product categories.</p>

                            <div className="report-buttons">

                                <button
                                    className="view-btn"
                                    onClick={() => loadReport("categories")}
                                >
                                    View
                                </button>

                                <button
                                    className="pdf-btn"
                                    onClick={() => downloadReport("categories", "pdf")}
                                >
                                    PDF
                                </button>

                                <button
                                    className="excel-btn"
                                    onClick={() => downloadReport("categories", "excel")}
                                >
                                    Excel
                                </button>

                            </div>

                        </div>



                        {/* Supplier */}

                        <div className="report-card">

                            <div className="report-icon">🏢</div>

                            <h3>Supplier Report</h3>

                            <p>View all suppliers.</p>

                            <div className="report-buttons">

                                <button
                                    className="view-btn"
                                    onClick={() => loadReport("suppliers")}
                                >
                                    View
                                </button>

                                <button
                                    className="pdf-btn"
                                    onClick={() => downloadReport("suppliers", "pdf")}
                                >
                                    PDF
                                </button>

                                <button
                                    className="excel-btn"
                                    onClick={() => downloadReport("suppliers", "excel")}
                                >
                                    Excel
                                </button>

                            </div>

                        </div>



                        {/* Employee */}

                        <div className="report-card">

                            <div className="report-icon">👨‍💼</div>

                            <h3>Employee Report</h3>

                            <p>View employee information.</p>

                            <div className="report-buttons">

                                <button
                                    className="view-btn"
                                    onClick={() => loadReport("employees")}
                                >
                                    View
                                </button>

                                <button
                                    className="pdf-btn"
                                    onClick={() => downloadReport("employees", "pdf")}
                                >
                                    PDF
                                </button>

                                <button
                                    className="excel-btn"
                                    onClick={() => downloadReport("employees", "excel")}
                                >
                                    Excel
                                </button>

                            </div>

                        </div>



                        {/* Stock Transaction */}

                        <div className="report-card">

                            <div className="report-icon">📊</div>

                            <h3>Stock Transaction Report</h3>

                            <p>View stock in and stock out transactions.</p>

                            <div className="report-buttons">

                                <button
                                    className="view-btn"
                                    onClick={() => loadReport("stocktransactions")}
                                >
                                    View
                                </button>

                                <button
                                    className="pdf-btn"
                                    onClick={() => downloadReport("stocktransactions", "pdf")}
                                >
                                    PDF
                                </button>

                                <button
                                    className="excel-btn"
                                    onClick={() => downloadReport("stocktransactions", "excel")}
                                >
                                    Excel
                                </button>

                            </div>

                        </div>



                        {/* Stock Alert */}

                        <div className="report-card">

                            <div className="report-icon">⚠️</div>

                            <h3>Stock Alert Report</h3>

                            <p>View low stock alerts.</p>

                            <div className="report-buttons">

                                <button
                                    className="view-btn"
                                    onClick={() => loadReport("stockalerts")}
                                >
                                    View
                                </button>

                                <button
                                    className="pdf-btn"
                                    onClick={() => downloadReport("stockalerts", "pdf")}
                                >
                                    PDF
                                </button>

                                <button
                                    className="excel-btn"
                                    onClick={() => downloadReport("stockalerts", "excel")}
                                >
                                    Excel
                                </button>

                            </div>

                        </div>



                        {/* Notification */}

                        <div className="report-card">

                            <div className="report-icon">🔔</div>

                            <h3>Notification Report</h3>

                            <p>View system notifications.</p>

                            <div className="report-buttons">

                                <button
                                    className="view-btn"
                                    onClick={() => loadReport("notifications")}
                                >
                                    View
                                </button>

                                <button
                                    className="pdf-btn"
                                    onClick={() => downloadReport("notifications", "pdf")}
                                >
                                    PDF
                                </button>

                                <button
                                    className="excel-btn"
                                    onClick={() => downloadReport("notifications", "excel")}
                                >
                                    Excel
                                </button>

                            </div>

                        </div>
                                                {/* Inventory Prediction */}

                        <div className="report-card">

                            <div className="report-icon">🤖</div>

                            <h3>Inventory Prediction Report</h3>

                            <p>View AI inventory predictions.</p>

                            <div className="report-buttons">

                                <button
                                    className="view-btn"
                                    onClick={() => loadReport("predictions")}
                                >
                                    View
                                </button>

                                <button
                                    className="pdf-btn"
                                    onClick={() => downloadReport("predictions", "pdf")}
                                >
                                    PDF
                                </button>

                                <button
                                    className="excel-btn"
                                    onClick={() => downloadReport("predictions", "excel")}
                                >
                                    Excel
                                </button>

                            </div>

                        </div>



                        {/* Inventory Audit */}

                        <div className="report-card">

                            <div className="report-icon">📋</div>

                            <h3>Inventory Audit Report</h3>

                            <p>View inventory audit history and stock verification.</p>

                            <div className="report-buttons">

                                <button
                                    className="view-btn"
                                    onClick={() => loadReport("inventoryaudit")}
                                >
                                    View
                                </button>

                                <button
                                    className="pdf-btn"
                                    onClick={() => downloadReport("inventoryaudit", "pdf")}
                                >
                                    PDF
                                </button>

                                <button
                                    className="excel-btn"
                                    onClick={() => downloadReport("inventoryaudit", "excel")}
                                >
                                    Excel
                                </button>

                            </div>

                        </div>



                        {/* Inventory Health */}

                        <div className="report-card">

                            <div className="report-icon">💚</div>

                            <h3>Inventory Health Report</h3>

                            <p>View inventory health score and overall stock performance.</p>

                            <div className="report-buttons">

                                <button
                                    className="view-btn"
                                    onClick={() => loadReport("inventoryhealth")}
                                >
                                    View
                                </button>

                                <button
                                    className="pdf-btn"
                                    onClick={() => downloadReport("inventoryhealth", "pdf")}
                                >
                                    PDF
                                </button>

                                <button
                                    className="excel-btn"
                                    onClick={() => downloadReport("inventoryhealth", "excel")}
                                >
                                    Excel
                                </button>

                            </div>

                        </div>



                        {/* Inventory Loss */}

                        <div className="report-card">

                            <div className="report-icon">📉</div>

                            <h3>Inventory Loss Report</h3>

                            <p>Analyze inventory loss, stock shrinkage and recommendations.</p>

                            <div className="report-buttons">

                                <button
                                    className="view-btn"
                                    onClick={() => loadReport("inventoryloss")}
                                >
                                    View
                                </button>

                                <button
                                    className="pdf-btn"
                                    onClick={() => downloadReport("inventoryloss", "pdf")}
                                >
                                    PDF
                                </button>

                                <button
                                    className="excel-btn"
                                    onClick={() => downloadReport("inventoryloss", "excel")}
                                >
                                    Excel
                                </button>

                            </div>

                        </div>



                        {/* Theft Detection */}

                        <div className="report-card">

                            <div className="report-icon">🚨</div>

                            <h3>Theft Detection Report</h3>

                            <p>Monitor stock mismatch and theft detection records.</p>

                            <div className="report-buttons">

                                <button
                                    className="view-btn"
                                    onClick={() => loadReport("theftdetection")}
                                >
                                    View
                                </button>

                                <button
                                    className="pdf-btn"
                                    onClick={() => downloadReport("theftdetection", "pdf")}
                                >
                                    PDF
                                </button>

                                <button
                                    className="excel-btn"
                                    onClick={() => downloadReport("theftdetection", "excel")}
                                >
                                    Excel
                                </button>

                            </div>

                        </div>

                    </div>

                    {/* Dynamic Report Table starts below */}
                                        {
                        reportData.length > 0 && (

                            <div className="report-table-container">

                                <h3>
                                    {reportType.toUpperCase()} REPORT
                                </h3>

                                <table className="report-table">

                                    <thead>

                                        <tr>

                                            {
                                                Object.keys(reportData[0]).map((key) => (

                                                    <th key={key}>
                                                        {key}
                                                    </th>

                                                ))
                                            }

                                        </tr>

                                    </thead>

                                    <tbody>

                                        {
                                            reportData.map((item, index) => (

                                                <tr key={index}>

                                                    {
                                                        Object.values(item).map((value, i) => (

                                                            <td key={i}>

                                                                {
                                                                    value === null || value === undefined
                                                                        ? "-"
                                                                        : typeof value === "object"
                                                                            ? JSON.stringify(value)
                                                                            : value.toString()
                                                                }

                                                            </td>

                                                        ))
                                                    }

                                                </tr>

                                            ))
                                        }

                                    </tbody>

                                </table>

                            </div>

                        )
                    }

                </div>

            </div>

        </div>

    );

}

export default Reports;
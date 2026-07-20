import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import ManagerSidebar from "../../components/ManagerSidebar";
import Header from "../../components/Header";

import InventoryAuditAPI from "../../services/inventoryAuditService";

import "../../styles/InventoryAudit.css";

function ManagerInventoryAudit() {

    const navigate = useNavigate();

    const [audits, setAudits] = useState([]);

    const [search, setSearch] = useState("");

    useEffect(() => {

        loadAudits();

    }, []);

    const loadAudits = async () => {

        try {

            const response = await InventoryAuditAPI.get("");

            setAudits(response.data);

        }
        catch (error) {

            console.log(error);

            alert("Unable to load inventory audits");

        }

    };
        const filteredAudits = audits.filter((item) =>
    item.product?.productName
        ?.toLowerCase()
        .includes(search.toLowerCase())
);

    return (

        <div className="dashboard">

            <ManagerSidebar />

            <div className="dashboard-content">

                <Header />

                <div className="inventory-audit-container">

                    <div className="inventory-audit-header">

                        <h2>Inventory Audit</h2>

                        <input
                            type="text"
                            placeholder="Search Product..."
                            className="search-box"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                    </div>

                    <table className="inventory-audit-table">

                        <thead>

                            <tr>

                                <th>Product</th>

                                <th>System Stock</th>

                                <th>Physical Stock</th>

                                <th>Difference</th>

                                <th>Status</th>

                                <th>Audit Date</th>

                            </tr>

                        </thead>

                        <tbody>

                            {filteredAudits.map((item) => (

                                <tr key={item.inventoryAuditId}>

                                    <td>{item.product?.productName}</td>

                                    <td>{item.systemStock}</td>

                                    <td>{item.physicalStock}</td>

                                    <td>{item.difference}</td>

                                    <td>{item.status}</td>

                                    <td>
                                        {new Date(item.auditDate).toLocaleDateString()}
                                    </td>

                                </tr>

                            ))}

                            {filteredAudits.length === 0 && (

                                <tr>

                                    <td colSpan="6">
                                        No Inventory Audit Records Found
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

export default ManagerInventoryAudit;
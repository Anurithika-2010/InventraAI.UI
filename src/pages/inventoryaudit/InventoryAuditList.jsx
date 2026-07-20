import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";

import InventoryAuditAPI from "../../services/inventoryAuditService";

import "../../styles/InventoryAudit.css";

function InventoryAuditList() {

    const navigate = useNavigate();

    const [audits, setAudits] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadAudits();
    }, []);

    const loadAudits = async () => {

        try {

            const response = await InventoryAuditAPI.get("/");

            setAudits(response.data);

        }
        catch (error) {

            console.log(error);

            alert("Failed to load Inventory Audits");

        }

    };

    const deleteAudit = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this Audit?"
        );

        if (!confirmDelete) return;

        try {

            await InventoryAuditAPI.delete(`/${id}`);

            alert("Inventory Audit Deleted Successfully");

            loadAudits();

        }
        catch (error) {

            console.log(error);

            alert("Delete Failed");

        }

    };
        return (
        <div className="dashboard">

            <Sidebar />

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

                        <button
                            className="add-btn"
                            onClick={() => navigate("/inventoryaudit/add")}
                        >
                            + Add Audit
                        </button>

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
                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            {
                                audits
                                    .filter(item =>
                                        item.product?.productName
                                            ?.toLowerCase()
                                            .includes(search.toLowerCase())
                                    )
                                    .map(item => (

                                        <tr key={item.inventoryAuditId}>

                                            <td>
                                                {item.product?.productName}
                                            </td>

                                            <td>{item.systemStock}</td>

                                            <td>{item.physicalStock}</td>

                                            <td>{item.difference}</td>

                                            <td>

                                                <span
                                                    className={
                                                        item.status === "Match"
                                                            ? "match-status"
                                                            : "mismatch-status"
                                                    }
                                                >
                                                    {item.status}
                                                </span>

                                            </td>

                                            <td>
                                                {new Date(item.auditDate)
                                                    .toLocaleDateString()}
                                            </td>

                                            <td>

                                                <button
                                                    className="edit-btn"
                                                    onClick={() =>
                                                        navigate(`/inventoryaudit/edit/${item.inventoryAuditId}`)
                                                    }
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="delete-btn"
                                                    onClick={() =>
                                                        deleteAudit(item.inventoryAuditId)
                                                    }
                                                >
                                                    Delete
                                                </button>

                                            </td>

                                        </tr>

                                    ))
                            }

                            {
                                audits.filter(item =>
                                    item.product?.productName
                                        ?.toLowerCase()
                                        .includes(search.toLowerCase())
                                ).length === 0 && (

                                    <tr>

                                        <td colSpan="7">

                                            No Inventory Audits Found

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

export default InventoryAuditList;
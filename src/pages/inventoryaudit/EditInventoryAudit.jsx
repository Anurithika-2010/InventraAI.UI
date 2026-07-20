import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";

import API from "../../services/authService";
import InventoryAuditAPI from "../../services/inventoryAuditService";

import "../../styles/InventoryAudit.css";

function EditInventoryAudit() {

    const navigate = useNavigate();
    const { id } = useParams();

    const [products, setProducts] = useState([]);

    const [formData, setFormData] = useState({
        productId: "",
        physicalStock: "",
        remarks: "",
        auditedBy: ""
    });

    useEffect(() => {

        loadProducts();
        loadAudit();

    }, []);

    const loadProducts = async () => {

        try {

            const response = await API.get("/Product");

            setProducts(response.data);

        }
        catch (error) {

            console.log(error);

            alert("Unable to load products");

        }

    };

    const loadAudit = async () => {

        try {

            const response = await InventoryAuditAPI.get(`/${id}`);

            setFormData({

                productId: response.data.productId,

                physicalStock: response.data.physicalStock,

                remarks: response.data.remarks || "",

                auditedBy: response.data.auditedBy || ""

            });

        }
        catch (error) {

            console.log(error);

            alert("Failed to load Inventory Audit");

        }

    };

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const updateAudit = async (e) => {

        e.preventDefault();

        try {

            await InventoryAuditAPI.put(`/${id}`, {

                productId: Number(formData.productId),

                physicalStock: Number(formData.physicalStock),

                remarks: formData.remarks,

                auditedBy:
                    formData.auditedBy === ""
                        ? null
                        : Number(formData.auditedBy)

            });

            alert("Inventory Audit Updated Successfully");

            navigate("/inventoryaudit");

        }
        catch (error) {

            console.log(error);

            alert("Failed to Update Inventory Audit");

        }

    };
        return (
        <div className="dashboard">

            <Sidebar />

            <div className="dashboard-content">

                <Header />

                <div className="inventory-audit-form-container">

                    <h2>Edit Inventory Audit</h2>

                    <form
                        onSubmit={updateAudit}
                        className="inventory-audit-form"
                    >

                        <div className="form-group">

                            <label>Product</label>

                            <select
                                name="productId"
                                value={formData.productId}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Product</option>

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

                        </div>

                        <div className="form-group">

                            <label>Physical Stock</label>

                            <input
                                type="number"
                                name="physicalStock"
                                value={formData.physicalStock}
                                onChange={handleChange}
                                placeholder="Enter Physical Stock"
                                required
                            />

                        </div>

                        <div className="form-group">

                            <label>Remarks</label>

                            <textarea
                                name="remarks"
                                value={formData.remarks}
                                onChange={handleChange}
                                rows="4"
                                placeholder="Enter Remarks"
                            />

                        </div>

                        <div className="form-group">

                            <label>Audited By (Employee ID)</label>

                            <input
                                type="number"
                                name="auditedBy"
                                value={formData.auditedBy}
                                onChange={handleChange}
                                placeholder="Employee ID"
                            />

                        </div>

                        <div className="form-buttons">

                            <button
                                type="submit"
                                className="save-btn"
                            >
                                Update Audit
                            </button>

                            <button
                                type="button"
                                className="cancel-btn"
                                onClick={() => navigate("/inventoryaudit")}
                            >
                                Cancel
                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>
    );

}

export default EditInventoryAudit;
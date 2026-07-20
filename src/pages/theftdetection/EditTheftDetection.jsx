import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";

import API from "../../services/authService";
import TheftDetectionAPI from "../../services/theftDetectionService";

import "../../styles/TheftDetection.css";

function EditTheftDetection() {

    const navigate = useNavigate();

    const { id } = useParams();

    const [products, setProducts] = useState([]);

    const [employees, setEmployees] = useState([]);

    const [formData, setFormData] = useState({

        productId: "",

        physicalStock: "",

        remarks: "",

        employeeId: ""

    });

    useEffect(() => {

        loadProducts();

        loadEmployees();

        loadDetection();

    }, []);

    const loadProducts = async () => {

        try {

            const response = await API.get("/Product");

            setProducts(response.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    const loadEmployees = async () => {

        try {

            const response = await API.get("/Employee");

            setEmployees(response.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    const loadDetection = async () => {

        try {

            const response = await TheftDetectionAPI.get(`/${id}`);

            setFormData({

                productId: response.data.productId,

                physicalStock: response.data.physicalStock,

                remarks: response.data.remarks || "",

                employeeId: response.data.employeeId || ""

            });

        }

        catch (error) {

            console.log(error);

            alert("Unable to load record.");

        }

    };

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };
        const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await TheftDetectionAPI.put(`/${id}`, {

                productId: parseInt(formData.productId),

                physicalStock: parseInt(formData.physicalStock),

                remarks: formData.remarks,

                employeeId:
                    formData.employeeId === ""
                        ? null
                        : parseInt(formData.employeeId)

            });

            alert("Theft Detection Updated Successfully");

            navigate("/theftdetection");

        }

        catch (error) {

            console.log(error);

            alert(error.response?.data || "Update Failed.");

        }

    };

    return (

        <div className="dashboard">

            <Sidebar />

            <div className="dashboard-content">

                <Header />

                <div className="theft-form-container">

                    <h2>Edit Theft Detection</h2>

                    <form onSubmit={handleSubmit}>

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

                        <label>Physical Stock</label>

                        <input
                            type="number"
                            name="physicalStock"
                            value={formData.physicalStock}
                            onChange={handleChange}
                            required
                        />

                        <label>Employee</label>

                        <select
                            name="employeeId"
                            value={formData.employeeId}
                            onChange={handleChange}
                        >

                            <option value="">Select Employee</option>

                            {
                                employees.map(emp => (

                                    <option
                                        key={emp.employeeId}
                                        value={emp.employeeId}
                                    >
                                        {emp.employeeName}
                                    </option>

                                ))
                            }

                        </select>

                        <label>Remarks</label>

                        <textarea
                            rows="4"
                            name="remarks"
                            value={formData.remarks}
                            onChange={handleChange}
                        />

                        <button
                            type="submit"
                            className="save-btn"
                        >
                            Update
                        </button>

                    </form>

                </div>

            </div>

        </div>

    );

}

export default EditTheftDetection;
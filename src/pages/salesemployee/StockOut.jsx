import { useEffect, useState } from "react";
import SalesEmployeeSidebar from "../../components/SalesEmployeeSidebar";
import Header from "../../components/Header";
import API from "../../services/authService";
import "../../styles/salesemployee/StockOut.css";

function StockOut() {

    const [products, setProducts] = useState([]);

    const [form, setForm] = useState({
        productId: "",
        quantity: "",
        remarks: ""
    });

    useEffect(() => {
        loadProducts();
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

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const employeeId = Number(localStorage.getItem("employeeId"));

            await API.post("/StockTransaction", {

                productId: Number(form.productId),
                employeeId: employeeId,
                transactionType: "Stock Out",
                quantity: Number(form.quantity),
                remarks: form.remarks

            });

            alert("Stock Out Completed Successfully");

            setForm({
                productId: "",
                quantity: "",
                remarks: ""
            });

            loadProducts();

        }
        catch (error) {

            console.log(error);

            alert(
                error.response?.data ||
                "Stock Out Failed"
            );

        }

    };

    return (

        <div className="dashboard">

            <SalesEmployeeSidebar />

            <div className="dashboard-content">

                <Header />

                <div className="stockout-container">

                    <h2>Stock Out</h2>

                    <form
                        className="stockout-form"
                        onSubmit={handleSubmit}
                    >

                        <label>Product</label>

                        <select
                            name="productId"
                            value={form.productId}
                            onChange={handleChange}
                            required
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
                                        {product.productName} (Stock : {product.quantity})
                                    </option>

                                ))
                            }

                        </select>

                        <label>Quantity</label>

                        <input
                            type="number"
                            name="quantity"
                            value={form.quantity}
                            onChange={handleChange}
                            min="1"
                            required
                        />

                        <label>Remarks</label>

                        <textarea
                            name="remarks"
                            value={form.remarks}
                            onChange={handleChange}
                            placeholder="Enter Remarks"
                        />

                        <button type="submit">
                            Stock Out
                        </button>

                    </form>

                </div>

            </div>

        </div>

    );

}

export default StockOut;
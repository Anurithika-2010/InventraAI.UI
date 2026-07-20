import { useEffect, useState } from "react";
import ManagerSidebar from "../../components/ManagerSidebar";
import Header from "../../components/Header";
import API from "../../services/authService";
import "../../styles/ManagerProductList.css";

function ManagerProductList() {

    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");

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

    return (

        <div className="dashboard">

            <ManagerSidebar />

            <div className="dashboard-content">

                <Header />

                <div className="manager-products-container">

                    <div className="manager-products-header">

                        <h2>Products</h2>

                        <input
                            type="text"
                            placeholder="Search Product..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="search-box"
                        />

                    </div>

                    <table className="manager-products-table">

                        <thead>

                            <tr>

                                <th>Code</th>
                                <th>Name</th>
                                <th>Category</th>
                                <th>Supplier</th>
                                <th>Price</th>
                                <th>Quantity</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                products
                                    .filter((item) =>
                                        item.productName
                                            .toLowerCase()
                                            .includes(search.toLowerCase())
                                    )

                                    .map((item) => (

                                        <tr key={item.productId}>

                                            <td>{item.productCode}</td>

                                            <td>{item.productName}</td>

                                            <td>{item.categoryId}</td>

                                            <td>{item.supplierId}</td>

                                            <td>₹ {item.price}</td>

                                            <td>{item.quantity}</td>

                                        </tr>

                                    ))

                            }

                            {

                                products.filter((item) =>
                                    item.productName
                                        .toLowerCase()
                                        .includes(search.toLowerCase())
                                ).length === 0 &&

                                (

                                    <tr>

                                        <td colSpan="6">

                                            No Products Found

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

export default ManagerProductList;
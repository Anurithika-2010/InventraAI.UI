import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import "../../styles/products/ProductList.css";
import API from "../../services/authService";

function ProductList() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const response = await API.get("/Product");
      setProducts(response.data);
    } catch (error) {
      console.log(error);
      alert("Unable to load products");
    }
  };

  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/Product/${id}`);
      alert("Product Deleted Successfully");
      loadProducts();
    } catch (error) {
      console.log(error);
      alert("Failed to delete product");
    }
  };

  return (
    <div className="dashboard">
      <Sidebar />

      <div className="dashboard-content">
        <Header />

        <div className="products-container">
          <div className="products-header">
            <h2>Products</h2>

            <input
              type="text"
              placeholder="Search Product..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-box"
            />

            <button
              className="add-btn"
              onClick={() => navigate("/products/add")}
            >
              + Add Product
            </button>
          </div>

          <table className="products-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Name</th>
                <th>Category</th>
                <th>Supplier</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {products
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

                    <td>
                      <button
                        className="edit-btn"
                        onClick={() =>
                          navigate(`/products/edit/${item.productId}`)
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => deleteProduct(item.productId)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

              {products.filter((item) =>
                item.productName
                  .toLowerCase()
                  .includes(search.toLowerCase())
              ).length === 0 && (
                <tr>
                  <td colSpan="7">No Products Found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ProductList;
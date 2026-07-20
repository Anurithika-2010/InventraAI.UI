import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/authService";
import "../../styles/products/ProductForm.css";

function AddProduct() {
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    productName: "",
    productCode: "",
    barcode: "",
    price: "",
    quantity: "",
    minimumStock: "",
    categoryId: "",
    supplierId: ""
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await API.post("/Product", {
      productName: product.productName,
      productCode: product.productCode,
      barcode: product.barcode,
      price: Number(product.price),
      quantity: Number(product.quantity),
      minimumStock: Number(product.minimumStock),
      categoryId: Number(product.categoryId),
      supplierId: Number(product.supplierId),
    });

    alert(response.data);
    navigate("/products");

  } catch (error) {
    console.log(error.response);

    if (error.response) {
      alert(error.response.data);
    } else {
      alert("Server Error");
    }
  }
};

  return (
    <div className="product-form-container">

      <h2>Add Product</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="productName"
          placeholder="Product Name"
          value={product.productName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="productCode"
          placeholder="Product Code"
          value={product.productCode}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="barcode"
          placeholder="Barcode"
          value={product.barcode}
          onChange={handleChange}
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={product.price}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={product.quantity}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="minimumStock"
          placeholder="Minimum Stock"
          value={product.minimumStock}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="categoryId"
          placeholder="Category ID"
          value={product.categoryId}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="supplierId"
          placeholder="Supplier ID"
          value={product.supplierId}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Save Product
        </button>

      </form>

    </div>
  );
}

export default AddProduct;
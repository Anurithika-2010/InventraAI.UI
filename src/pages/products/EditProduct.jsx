import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../services/authService";
import "../../styles/products/ProductForm.css";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    productName: "",
    productCode: "",
    barcode: "",
    price: "",
    quantity: "",
    minimumStock: "",
    categoryId: "",
    supplierId: "",
  });

  useEffect(() => {
    loadProduct();
  }, []);

  const loadProduct = async () => {
    try {
      const response = await API.get(`/Product/${id}`);
      setProduct(response.data);
    } catch (error) {
      console.log(error);
      alert("Unable to load product");
    }
  };

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/Product/${id}`, product);

      alert("Product Updated Successfully");
      navigate("/products");
    } catch (error) {
      console.log(error);
      alert("Failed to update product");
    }
  };

  return (
    <div className="product-form-container">
      <h2>Edit Product</h2>

      <form onSubmit={handleUpdate}>
        <input
          type="text"
          name="productName"
          placeholder="Product Name"
          value={product.productName}
          onChange={handleChange}
        />

        <input
          type="text"
          name="productCode"
          placeholder="Product Code"
          value={product.productCode}
          onChange={handleChange}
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
        />

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={product.quantity}
          onChange={handleChange}
        />

        <input
          type="number"
          name="minimumStock"
          placeholder="Minimum Stock"
          value={product.minimumStock}
          onChange={handleChange}
        />

        <input
          type="number"
          name="categoryId"
          placeholder="Category ID"
          value={product.categoryId}
          onChange={handleChange}
        />

        <input
          type="number"
          name="supplierId"
          placeholder="Supplier ID"
          value={product.supplierId}
          onChange={handleChange}
        />

        <button type="submit">Update Product</button>
      </form>
    </div>
  );
}

export default EditProduct;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/authService";
import "../../styles/suppliers/SupplierForm.css";

function AddSupplier() {
  const navigate = useNavigate();

  const [supplier, setSupplier] = useState({
    supplierName: "",
    contactPerson: "",
    phone: "",
    email: "",
    address: "",
  });

  const handleChange = (e) => {
    setSupplier({
      ...supplier,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/Supplier", supplier);

      alert("Supplier Added Successfully");

      navigate("/suppliers");
    } catch (error) {
      console.log(error);
      alert(error.response?.data || "Failed to add supplier");
    }
  };

  return (
    <div className="category-form">
      <h2>Add Supplier</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="supplierName"
          placeholder="Supplier Name"
          value={supplier.supplierName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="contactPerson"
          placeholder="Contact Person"
          value={supplier.contactPerson}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={supplier.phone}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={supplier.email}
          onChange={handleChange}
          required
        />

        <textarea
          name="address"
          placeholder="Address"
          rows="4"
          value={supplier.address}
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit" className="save-btn">
          Save Supplier
        </button>
      </form>
    </div>
  );
}

export default AddSupplier;
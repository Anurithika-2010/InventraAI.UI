import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../services/authService";
import "../../styles/suppliers/SupplierForm.css";

function EditSupplier() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [supplier, setSupplier] = useState({
    supplierName: "",
    contactPerson: "",
    phone: "",
    email: "",
    address: "",
  });

  useEffect(() => {
    loadSupplier();
  }, []);

  const loadSupplier = async () => {
    try {
      const response = await API.get(`/Supplier/${id}`);
      setSupplier(response.data);
    } catch (error) {
      console.log(error);
      alert("Unable to load supplier");
    }
  };

  const handleChange = (e) => {
    setSupplier({
      ...supplier,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/Supplier/${id}`, supplier);

      alert("Supplier Updated Successfully");

      navigate("/suppliers");
    } catch (error) {
      console.log(error);
      alert(error.response?.data || "Failed to update supplier");
    }
  };

  return (
    <div className="category-form">
      <h2>Edit Supplier</h2>

      <form onSubmit={handleUpdate}>
        <input
          type="text"
          name="supplierName"
          value={supplier.supplierName}
          onChange={handleChange}
          placeholder="Supplier Name"
          required
        />

        <input
          type="text"
          name="contactPerson"
          value={supplier.contactPerson}
          onChange={handleChange}
          placeholder="Contact Person"
          required
        />

        <input
          type="text"
          name="phone"
          value={supplier.phone}
          onChange={handleChange}
          placeholder="Phone Number"
          required
        />

        <input
          type="email"
          name="email"
          value={supplier.email}
          onChange={handleChange}
          placeholder="Email"
          required
        />

        <textarea
          name="address"
          value={supplier.address}
          onChange={handleChange}
          placeholder="Address"
          rows="4"
          required
        ></textarea>

        <button type="submit" className="save-btn">
          Update Supplier
        </button>
      </form>
    </div>
  );
}

export default EditSupplier;
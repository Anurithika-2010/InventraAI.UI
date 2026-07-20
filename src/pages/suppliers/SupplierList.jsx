import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import "../../styles/suppliers/SupplierForm.css";
import API from "../../services/authService";

function SupplierList() {
  const navigate = useNavigate();

  const [suppliers, setSuppliers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadSuppliers();
  }, []);

  const loadSuppliers = async () => {
    try {
      const response = await API.get("/Supplier");
      setSuppliers(response.data);
    } catch (error) {
      console.log(error);
      alert("Unable to load suppliers");
    }
  };

  const deleteSupplier = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this supplier?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/Supplier/${id}`);
      alert("Supplier Deleted Successfully");
      loadSuppliers();
    } catch (error) {
      console.log(error);
      alert("Failed to delete supplier");
    }
  };

  return (
    <div className="dashboard">
      <Sidebar />

      <div className="dashboard-content">
        <Header />

        <div className="products-container">
          <div className="products-header">
            <h2>Suppliers</h2>

            <input
              type="text"
              placeholder="Search Supplier..."
              className="search-box"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button
              className="add-btn"
              onClick={() => navigate("/suppliers/add")}
            >
              + Add Supplier
            </button>
          </div>

          <table className="products-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Contact Person</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {suppliers
                .filter((item) =>
                  item.supplierName
                    .toLowerCase()
                    .includes(search.toLowerCase())
                )
                .map((item) => (
                  <tr key={item.supplierId}>
                    <td>{item.supplierName}</td>
                    <td>{item.contactPerson}</td>
                    <td>{item.phone}</td>
                    <td>{item.email}</td>

                    <td>
                      <button
                        className="edit-btn"
                        onClick={() =>
                          navigate(`/suppliers/edit/${item.supplierId}`)
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => deleteSupplier(item.supplierId)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

              {suppliers.filter((item) =>
                item.supplierName
                  .toLowerCase()
                  .includes(search.toLowerCase())
              ).length === 0 && (
                <tr>
                  <td colSpan="5">No Suppliers Found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default SupplierList;
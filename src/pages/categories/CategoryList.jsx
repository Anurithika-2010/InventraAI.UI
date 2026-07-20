import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import "../../styles/categories/CategoryForm.css";
import API from "../../services/authService";

function CategoryList() {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const response = await API.get("/Category");
      setCategories(response.data);
    } catch (error) {
      console.log(error);
      alert("Unable to load categories");
    }
  };

  const deleteCategory = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/Category/${id}`);
      alert("Category Deleted Successfully");
      loadCategories();
    } catch (error) {
      console.log(error);
      alert("Failed to delete category");
    }
  };

  return (
    <div className="dashboard">
      <Sidebar />

      <div className="dashboard-content">
        <Header />

        <div className="products-container">
          <div className="products-header">
            <h2>Categories</h2>

            <input
              type="text"
              placeholder="Search Category..."
              className="search-box"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button
              className="add-btn"
              onClick={() => navigate("/categories/add")}
            >
              + Add Category
            </button>
          </div>

          <table className="products-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Category Name</th>
                <th>Description</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {categories
                .filter((item) =>
                  item.categoryName
                    .toLowerCase()
                    .includes(search.toLowerCase())
                )
                .map((item) => (
                  <tr key={item.categoryId}>
                    <td>{item.categoryId}</td>
                    <td>{item.categoryName}</td>
                    <td>{item.description}</td>

                    <td>
                      <button
                        className="edit-btn"
                        onClick={() =>
                          navigate(`/categories/edit/${item.categoryId}`)
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => deleteCategory(item.categoryId)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

              {categories.filter((item) =>
                item.categoryName
                  .toLowerCase()
                  .includes(search.toLowerCase())
              ).length === 0 && (
                <tr>
                  <td colSpan="4">No Categories Found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default CategoryList;
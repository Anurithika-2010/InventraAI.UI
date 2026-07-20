import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/authService";
import "../../styles/categories/CategoryForm.css";

function AddCategory() {
  const navigate = useNavigate();

  const [category, setCategory] = useState({
    categoryName: "",
    description: "",
  });

  const handleChange = (e) => {
    setCategory({
      ...category,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/Category", category);

      alert("Category Added Successfully");

      navigate("/categories");
    } catch (error) {
      console.log(error);
      alert(error.response?.data || "Failed to add category");
    }
  };

  return (
    <div className="category-form">
      <h2>Add Category</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="categoryName"
          placeholder="Category Name"
          value={category.categoryName}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          rows="4"
          value={category.description}
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit" className="save-btn">
          Save Category
        </button>
      </form>
    </div>
  );
}

export default AddCategory;
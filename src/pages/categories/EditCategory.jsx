import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../services/authService";
import "../../styles/categories/CategoryForm.css";

function EditCategory() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [category, setCategory] = useState({
    categoryName: "",
    description: "",
  });

  useEffect(() => {
    loadCategory();
  }, []);

  const loadCategory = async () => {
    try {
      const response = await API.get(`/Category/${id}`);
      setCategory(response.data);
    } catch (error) {
      console.log(error);
      alert("Unable to load category");
    }
  };

  const handleChange = (e) => {
    setCategory({
      ...category,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/Category/${id}`, category);

      alert("Category Updated Successfully");
      navigate("/categories");
    } catch (error) {
      console.log(error);
      alert(error.response?.data || "Failed to update category");
    }
  };

  return (
    <div className="category-form">
      <h2>Edit Category</h2>

      <form onSubmit={handleUpdate}>
        <input
          type="text"
          name="categoryName"
          value={category.categoryName}
          onChange={handleChange}
          placeholder="Category Name"
          required
        />

        <textarea
          name="description"
          value={category.description}
          onChange={handleChange}
          placeholder="Description"
          rows="4"
          required
        />

        <button type="submit" className="save-btn">
          Update Category
        </button>
      </form>
    </div>
  );
}

export default EditCategory;
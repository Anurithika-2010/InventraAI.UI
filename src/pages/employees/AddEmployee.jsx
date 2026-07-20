import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/authService";
import "../../styles/employees/EmployeeForm.css";

function AddEmployee() {
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    userId: "",
    fullName: "",
    email: "",
    phone: "",
    address: "",
    gender: "",
    dateOfJoining: "",
    salary: ""
  });

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/Employee", employee);

      alert("Employee Added Successfully");

      navigate("/employees");
    } catch (error) {
      console.log(error);
      alert(error.response?.data || "Failed to add employee");
    }
  };

  return (
    <div className="category-form">
      <h2>Add Employee</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          name="userId"
          placeholder="User ID"
          value={employee.userId}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={employee.fullName}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={employee.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={employee.phone}
          onChange={handleChange}
          required
        />

        <textarea
          name="address"
          placeholder="Address"
          value={employee.address}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="gender"
          placeholder="Gender"
          value={employee.gender}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="dateOfJoining"
          value={employee.dateOfJoining}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="salary"
          placeholder="Salary"
          value={employee.salary}
          onChange={handleChange}
          required
        />

        <button type="submit" className="save-btn">
          Save Employee
        </button>
      </form>
    </div>
  );
}

export default AddEmployee;
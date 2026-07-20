import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../services/authService";
import "../../styles/employees/EmployeeForm.css";

function EditEmployee() {
  const { id } = useParams();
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

  useEffect(() => {
    loadEmployee();
  }, []);

  const loadEmployee = async () => {
    try {
      const response = await API.get(`/Employee/${id}`);

      setEmployee({
        ...response.data,
        dateOfJoining: response.data.dateOfJoining
          ? response.data.dateOfJoining.substring(0, 10)
          : "",
      });
    } catch (error) {
      console.log(error);
      alert("Unable to load employee");
    }
  };

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/Employee/${id}`, employee);

      alert("Employee Updated Successfully");

      navigate("/employees");
    } catch (error) {
      console.log(error);
      alert(error.response?.data || "Failed to update employee");
    }
  };

  return (
    <div className="category-form">
      <h2>Edit Employee</h2>

      <form onSubmit={handleUpdate}>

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
          placeholder="Phone Number"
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
          Update Employee
        </button>

      </form>
    </div>
  );
}

export default EditEmployee;
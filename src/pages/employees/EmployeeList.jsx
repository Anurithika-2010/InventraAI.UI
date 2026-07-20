import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import "../../styles/employees/EmployeeForm.css";
import API from "../../services/authService";

function EmployeeList() {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      const response = await API.get("/Employee");
      setEmployees(response.data);
    } catch (error) {
      console.log(error);
      alert("Unable to load employees");
    }
  };

  const deleteEmployee = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/Employee/${id}`);
      alert("Employee Deleted Successfully");
      loadEmployees();
    } catch (error) {
      console.log(error);
      alert("Failed to delete employee");
    }
  };

  return (
    <div className="dashboard">
      <Sidebar />

      <div className="dashboard-content">
        <Header />

        <div className="products-container">
          <div className="products-header">
            <h2>Employees</h2>

            <input
              type="text"
              placeholder="Search Employee..."
              className="search-box"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button
              className="add-btn"
              onClick={() => navigate("/employees/add")}
            >
              + Add Employee
            </button>
          </div>

          <table className="products-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Gender</th>
                <th>Salary</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {employees
                .filter((item) =>
                  item.fullName
                    .toLowerCase()
                    .includes(search.toLowerCase())
                )
                .map((item) => (
                  <tr key={item.employeeId}>
                    <td>{item.fullName}</td>
                    <td>{item.email}</td>
                    <td>{item.phone}</td>
                    <td>{item.gender}</td>
                    <td>₹ {item.salary}</td>

                    <td>
                      <button
                        className="edit-btn"
                        onClick={() =>
                          navigate(`/employees/edit/${item.employeeId}`)
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => deleteEmployee(item.employeeId)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

              {employees.filter((item) =>
                item.fullName
                  .toLowerCase()
                  .includes(search.toLowerCase())
              ).length === 0 && (
                <tr>
                  <td colSpan="6">No Employees Found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default EmployeeList;
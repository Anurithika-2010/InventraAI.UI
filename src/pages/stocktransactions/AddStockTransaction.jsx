import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/authService";
import "../../styles/stocktransactions/StockTransactionForm.css";

function AddStockTransaction() {
  const navigate = useNavigate();

  const [transaction, setTransaction] = useState({
    productId: "",
    employeeId: "",
    transactionType: "Stock In",
    quantity: "",
    remarks: ""
  });

  const handleChange = (e) => {
    setTransaction({
      ...transaction,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/StockTransaction", transaction);

      alert("Stock Transaction Completed Successfully");

      navigate("/stocktransactions");
    } catch (error) {
      console.log(error);
      alert(error.response?.data || "Failed to save transaction");
    }
  };

  return (
    <div className="category-form">
      <h2>Add Stock Transaction</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="number"
          name="productId"
          placeholder="Product ID"
          value={transaction.productId}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="employeeId"
          placeholder="Employee ID"
          value={transaction.employeeId}
          onChange={handleChange}
          required
        />

        <select
          name="transactionType"
          value={transaction.transactionType}
          onChange={handleChange}
        >
          <option value="Stock In">Stock In</option>
          <option value="Stock Out">Stock Out</option>
        </select>

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={transaction.quantity}
          onChange={handleChange}
          required
        />

        <textarea
          name="remarks"
          placeholder="Remarks"
          value={transaction.remarks}
          onChange={handleChange}
        />

        <button type="submit" className="save-btn">
          Save Transaction
        </button>

      </form>
    </div>
  );
}

export default AddStockTransaction;
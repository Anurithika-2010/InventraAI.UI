import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../services/authService";
import "../../styles/stocktransactions/StockTransactionForm.css";

function EditStockTransaction() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [transaction, setTransaction] = useState({
    productId: "",
    employeeId: "",
    transactionType: "Stock In",
    quantity: "",
    remarks: ""
  });

  useEffect(() => {
    loadTransaction();
  }, []);

  const loadTransaction = async () => {
    try {
      const response = await API.get(`/StockTransaction/${id}`);

      setTransaction({
        productId: response.data.productId,
        employeeId: response.data.employeeId,
        transactionType: response.data.transactionType,
        quantity: response.data.quantity,
        remarks: response.data.remarks
      });
    } catch (error) {
      console.log(error);
      alert("Unable to load transaction");
    }
  };

  const handleChange = (e) => {
    setTransaction({
      ...transaction,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/StockTransaction/${id}`, transaction);

      alert("Transaction Updated Successfully");

      navigate("/stocktransactions");
    } catch (error) {
      console.log(error);
      alert(error.response?.data || "Failed to update transaction");
    }
  };

  return (
    <div className="transaction-form">

      <h2>Edit Stock Transaction</h2>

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

        <button className="save-btn" type="submit">
          Update Transaction
        </button>

      </form>

    </div>
  );
}

export default EditStockTransaction;
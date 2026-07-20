import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import "../../styles/stocktransactions/StockTransactionForm.css";
import API from "../../services/authService";

function StockTransactionList() {
  const navigate = useNavigate();

  const [transactions, setTransactions] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    try {
      const response = await API.get("/StockTransaction");
      setTransactions(response.data);
    } catch (error) {
      console.log(error);
      alert("Unable to load transactions");
    }
  };

 
  return (
    <div className="dashboard">
      <Sidebar />

      <div className="dashboard-content">
        <Header />

        <div className="products-container">

          <div className="products-header">

            <h2>Stock Transactions</h2>

            <input
              type="text"
              placeholder="Search..."
              className="search-box"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button
              className="add-btn"
              onClick={() => navigate("/stocktransactions/add")}
            >
              + Add Transaction
            </button>

          </div>

          <table className="products-table">

            <thead>
              <tr>
                <th>ID</th>
                <th>Product ID</th>
                <th>Employee ID</th>
                <th>Type</th>
                <th>Quantity</th>
                <th>Date</th>
                <th>Remarks</th>
                
              </tr>
            </thead>

            <tbody>

              {transactions
                .filter((item) =>
                  item.transactionType
                    .toLowerCase()
                    .includes(search.toLowerCase())
                )
                .map((item) => (
                  <tr key={item.stockTransactionId}>
                    <td>{item.stockTransactionId}</td>
                    <td>{item.productId}</td>
                    <td>{item.employeeId}</td>
                    <td>{item.transactionType}</td>
                    <td>{item.quantity}</td>
                    <td>
                      {new Date(item.transactionDate).toLocaleDateString()}
                    </td>
                    <td>{item.remarks}</td>
                    
                  </tr>
                ))}

            </tbody>

          </table>

        </div>
      </div>
    </div>
  );
}

export default StockTransactionList;
import { useEffect, useState } from "react";
import ManagerSidebar from "../../components/ManagerSidebar";
import Header from "../../components/Header";
import API from "../../services/authService";
import "../../styles/ManagerStockAlertList.css";

function ManagerStockAlertList() {

  const [alerts, setAlerts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadAlerts();
  }, []);

  const loadAlerts = async () => {
    try {
      const response = await API.get("/StockAlert");
      setAlerts(response.data);
    } catch (error) {
      console.log(error);
      alert("Unable to load Stock Alerts");
    }
  };

  return (
    <div className="dashboard">

      <ManagerSidebar />

      <div className="dashboard-content">

        <Header />

        <div className="manager-stockalert-container">

          <div className="manager-stockalert-header">

            <h2>Stock Alerts</h2>

            <input
              type="text"
              placeholder="Search Product..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-box"
            />

          </div>

          <table className="manager-stockalert-table">

            <thead>

              <tr>
                <th>ID</th>
                <th>Product ID</th>
                <th>Current Stock</th>
                <th>Minimum Stock</th>
                <th>Alert Message</th>
                <th>Status</th>
              </tr>

            </thead>

            <tbody>

              {alerts
                .filter((item) =>
                  item.alertMessage
                    .toLowerCase()
                    .includes(search.toLowerCase())
                )
                .map((item) => (

                  <tr key={item.stockAlertId}>

                    <td>{item.stockAlertId}</td>

                    <td>{item.productId}</td>

                    <td>{item.currentStock}</td>

                    <td>{item.minimumStock}</td>

                    <td>{item.alertMessage}</td>

                    <td>
                      {item.isResolved ? (
                        <span className="resolved">
                          Resolved
                        </span>
                      ) : (
                        <span className="pending">
                          Pending
                        </span>
                      )}
                    </td>

                  </tr>

                ))}

              {alerts.length === 0 && (
                <tr>
                  <td colSpan="6">
                    No Stock Alerts Found
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default ManagerStockAlertList;
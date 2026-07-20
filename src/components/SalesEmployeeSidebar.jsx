import { Link } from "react-router-dom";
import "../styles/Sidebar.css";

function SalesEmployeeSidebar() {
  return (
    <div className="sidebar">

      <h2 className="logo">
        InventraAI
      </h2>

      <ul className="sidebar-menu">

        <li>
          <Link to="/sales-dashboard">
            Dashboard
          </Link>
        </li>

        <li>
          <Link to="/sales-products">
            Products
          </Link>
        </li>

        <li>
          <Link to="/sales-stockout">
            Stock Out
          </Link>
        </li>

        <li>
          <Link to="/sales-stockalerts">
            Stock Alerts
          </Link>
        </li>

        <li>
          <Link to="/sales-notifications">
            Notifications
          </Link>
        </li>

        <li>
          <Link to="/login">
            Logout
          </Link>
        </li>

      </ul>

    </div>
  );
}

export default SalesEmployeeSidebar;
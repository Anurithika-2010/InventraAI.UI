import { Link } from "react-router-dom";
import "../styles/Sidebar.css";

function Sidebar() {
  
  return (
    <div className="sidebar">

      <h2 className="logo">InventraAI</h2>

      <ul className="sidebar-menu">

        <li>
          <Link to="/dashboard">Dashboard</Link>
        </li>

        
        <li>
          <Link to="/categories">Category</Link>
        </li>

        <li>
          <Link to="/suppliers">Suppliers</Link>
        </li>

        <li>
          <Link to="/products">Products</Link>
        </li>

        <li>
          <Link to="/employees">Employees</Link>
        </li>

        <li>
          <Link to="/stocktransactions">Stock Transactions</Link>
        </li>

        <li>
          <Link to="/stockalerts">Stock Alerts</Link>
        </li>

        <li>
          <Link to="/notifications">Notifications</Link>
        </li>

        <li>
          <Link to="/predictions">Inventory Prediction</Link>
        </li>

        

        <li>
          <Link to="/inventoryaudit">Inventory Audit</Link>
        </li>


        <li>
    <Link to="/inventoryhealth">Inventory Health</Link>
</li>

<li>
    <Link to="/inventoryloss">Inventory Loss</Link>
</li>

<li>
    <Link to="/theftdetection">Theft Detection</Link>
</li>
<li>
    <Link to="/ai-prediction">AI Prediction</Link>
</li>

        <li>
          <Link to="/reports">Reports</Link>
        </li>

        <li>
          <Link to="/settings">Settings</Link>
        </li>

        <li>
          <Link to="/login">Logout</Link>
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;
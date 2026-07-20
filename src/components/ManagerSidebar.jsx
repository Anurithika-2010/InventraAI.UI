import { Link } from "react-router-dom";
import "../styles/Sidebar.css";

function ManagerSidebar() {

    return (

        <div className="sidebar">

            <h2 className="logo">
                InventraAI
            </h2>

            <ul className="sidebar-menu">

                <li>
                    <Link to="/manager-dashboard">
                        Dashboard
                    </Link>
                </li>

                <li>
                    <Link to="/manager-products">
                        Products
                    </Link>
                </li>

                <li>
                    <Link to="/manager-stock-transactions">
                        Stock Transactions
                    </Link>
                </li>

                <li>
                    <Link to="/manager-stock-alerts">
                        Stock Alerts
                    </Link>
                </li>

                <li>
                    <Link to="/manager-notifications">
                        Notifications
                    </Link>
                </li>

                <li>
                    <Link to="/manager/inventoryprediction">
                        Inventory Prediction
                    </Link>
                </li>

                <li>
                    <Link to="/manager-inventoryaudit">
                        Inventory Audit
                    </Link>
                </li>

                <li>
                    <Link to="/manager-inventoryhealth">
                        Inventory Health
                    </Link>
                </li>

                <li>
                    <Link to="/manager-inventoryloss">
                        Inventory Loss
                    </Link>
                </li>

                <li>
                    <Link to="/manager-theftdetection">
                        Theft Detection
                    </Link>
                </li>

                <li>
                    <Link to="/manager-reports">
                        Reports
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

export default ManagerSidebar;
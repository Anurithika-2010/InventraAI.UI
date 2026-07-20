import { Routes, Route } from "react-router-dom";
import "./styles/Footer.css";

// Public Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";

// Admin Pages
import AdminDashboard from "./pages/dashboard/AdminDashboard";

import ProductList from "./pages/products/ProductList";
import AddProduct from "./pages/products/AddProduct";
import EditProduct from "./pages/products/EditProduct";
import ProductDetails from "./pages/products/ProductDetails";

import CategoryList from "./pages/categories/CategoryList";
import AddCategory from "./pages/categories/AddCategory";
import EditCategory from "./pages/categories/EditCategory";

import SupplierList from "./pages/suppliers/SupplierList";
import AddSupplier from "./pages/suppliers/AddSupplier";
import EditSupplier from "./pages/suppliers/EditSupplier";

import EmployeeList from "./pages/employees/EmployeeList";
import AddEmployee from "./pages/employees/AddEmployee";
import EditEmployee from "./pages/employees/EditEmployee";

import StockTransactionList from "./pages/stocktransactions/StockTransactionList";
import AddStockTransaction from "./pages/stocktransactions/AddStockTransaction";

import StockAlertList from "./pages/stockalerts/StockAlertList";

import NotificationList from "./pages/notifications/NotificationList";

import InventoryPredictionList from "./pages/prediction/InventoryPredictionList";

import AuditLogList from "./pages/auditlogs/AuditLogList";

import InventoryAuditList from "./pages/inventoryaudit/InventoryAuditList";
import AddInventoryAudit from "./pages/inventoryaudit/AddInventoryAudit";
import EditInventoryAudit from "./pages/inventoryaudit/EditInventoryAudit";
import TheftDetectionList from "./pages/theftdetection/TheftDetectionList";
import AddTheftDetection from "./pages/theftdetection/AddTheftDetection";
import EditTheftDetection from "./pages/theftdetection/EditTheftDetection";

import InventoryHealth from "./pages/inventoryhealth/InventoryHealth";

import InventoryLoss from "./pages/inventoryloss/InventoryLoss";
import AIPrediction from "./pages/ai/AIPrediction";
import Reports from "./pages/reports/Reports";

import Settings from "./pages/settings/Settings";


// Manager Pages
import ManagerDashboard from "./pages/manager/ManagerDashboard";
import ManagerStockTransactions from "./pages/manager/ManagerStockTransactions";
import ManagerProductList from "./pages/manager/ManagerProductList";
import ManagerStockAlertList from "./pages/manager/ManagerStockAlertList";
import ManagerReports from "./pages/manager/ManagerReports";
import ManagerNotificationList from "./pages/manager/ManagerNotificationList";
import ManagerInventoryPredictionList from "./pages/prediction/ManagerInventoryPredictionList";
import ManagerInventoryAudit from "./pages/manager/ManagerInventoryAudit";
import ManagerInventoryHealth from "./pages/manager/ManagerInventoryHealth";
import ManagerInventoryLoss from "./pages/manager/ManagerInventoryLoss";
import ManagerTheftDetection from "./pages/manager/ManagerTheftDetection";


// Sales Employee Pages
import SalesEmployeeDashboard from "./pages/salesemployee/SalesEmployeeDashboard";
import SalesProductList from "./pages/salesemployee/ProductList";
import SalesStockOut from "./pages/salesemployee/StockOut";
import SalesStockAlertList from "./pages/salesemployee/StockAlertList";
import SalesNotificationList from "./pages/salesemployee/NotificationList";


function App() {


return (

<Routes>


{/* Public */}

<Route path="/" element={<Home />} />

<Route path="/about" element={<About />} />

<Route path="/contact" element={<Contact />} />

<Route path="/login" element={<Login />} />



{/* Admin */}

<Route path="/dashboard" element={<AdminDashboard />} />


<Route path="/products" element={<ProductList />} />

<Route path="/products/add" element={<AddProduct />} />

<Route path="/products/edit/:id" element={<EditProduct />} />

<Route path="/products/details/:id" element={<ProductDetails />} />



<Route path="/categories" element={<CategoryList />} />

<Route path="/categories/add" element={<AddCategory />} />

<Route path="/categories/edit/:id" element={<EditCategory />} />



<Route path="/suppliers" element={<SupplierList />} />

<Route path="/suppliers/add" element={<AddSupplier />} />

<Route path="/suppliers/edit/:id" element={<EditSupplier />} />



<Route path="/employees" element={<EmployeeList />} />

<Route path="/employees/add" element={<AddEmployee />} />

<Route path="/employees/edit/:id" element={<EditEmployee />} />



<Route path="/stocktransactions" element={<StockTransactionList />} />

<Route path="/stocktransactions/add" element={<AddStockTransaction />} />



<Route path="/stockalerts" element={<StockAlertList />} />


<Route path="/notifications" element={<NotificationList />} />


<Route path="/predictions" element={<InventoryPredictionList />} />

<Route path="/inventoryaudit" element={<InventoryAuditList />} />
<Route path="/inventoryaudit/add" element={<AddInventoryAudit />} />
<Route path="/inventoryaudit/edit/:id" element={<EditInventoryAudit />} />

<Route
    path="/theftdetection"
    element={<TheftDetectionList />}
/>

<Route
    path="/theftdetection/add"
    element={<AddTheftDetection />}
/>

<Route
    path="/theftdetection/edit/:id"
    element={<EditTheftDetection />}
/>

<Route
    path="/inventoryhealth"
    element={<InventoryHealth />}
/>

<Route
    path="/inventoryloss"
    element={<InventoryLoss />}
/>
<Route
    path="/ai-prediction"
    element={<AIPrediction />}
/>
<Route path="/reports" element={<Reports />} />

<Route path="/settings" element={<Settings />} />


{/* Inventory Manager */}


<Route 
path="/manager-dashboard" 
element={<ManagerDashboard />} 
/>



<Route
path="/manager-products"
element={<ManagerProductList />}
/>



<Route
path="/manager-stock-transactions"
element={<ManagerStockTransactions />}
/>



<Route
path="/manager-stock-alerts"
element={<ManagerStockAlertList />}
/>



<Route
path="/manager-notifications"
element={<ManagerNotificationList />}
/>



<Route
path="/manager-reports"
element={<ManagerReports />}
/>


<Route
    path="/manager/inventoryprediction"
    element={<ManagerInventoryPredictionList />}
/>

<Route
    path="/manager-inventoryaudit"
    element={<ManagerInventoryAudit />}
/>

<Route
    path="/manager-inventoryhealth"
    element={<ManagerInventoryHealth />}
/>

<Route
    path="/manager-inventoryloss"
    element={<ManagerInventoryLoss />}
/>

<Route
    path="/manager-theftdetection"
    element={<ManagerTheftDetection />}
/>


{/* Sales Employee */}


<Route
path="/sales-dashboard"
element={<SalesEmployeeDashboard />}
/>



<Route
path="/sales-products"
element={<SalesProductList />}
/>



<Route
path="/sales-stockout"
element={<SalesStockOut />}
/>



<Route
path="/sales-stockalerts"
element={<SalesStockAlertList />}
/>



<Route
path="/sales-notifications"
element={<SalesNotificationList />}
/>



</Routes>

);

}


export default App;
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function StockOverviewChart({ dashboard }) {
  const data = {
    labels: [
      "Products",
      "Categories",
      "Suppliers",
      "Employees",
      "Stock",
      "Low Stock",
    ],

    datasets: [
      {
        label: "Overview",
        data: [
          dashboard.totalProducts,
          dashboard.totalCategories,
          dashboard.totalSuppliers,
          dashboard.totalEmployees,
          dashboard.totalStockQuantity,
          dashboard.lowStockProducts,
        ],
      },
    ],
  };

  const options = {
    responsive: true,

    maintainAspectRatio: false,

    plugins: {
      legend: {
        display: false,
      },

      title: {
        display: true,
        text: "Inventory Overview",
        font: {
          size: 18,
        },
      },
    },

    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "15px",
        height: "400px",
        boxShadow: "0 5px 20px rgba(0,0,0,.08)",
      }}
    >
      <Bar data={data} options={options} />
    </div>
  );
}

export default StockOverviewChart;
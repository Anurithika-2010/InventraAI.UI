import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Doughnut } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function InventoryStatusChart({ dashboard }) {
  const data = {
    labels: [
      "Total Stock",
      "Low Stock",
      "Out Of Stock",
      "Inventory Audits",
      "Theft Detection",
      "Inventory Loss",
    ],

    datasets: [
      {
        data: [
          dashboard.totalStockQuantity,
          dashboard.lowStockProducts,
          dashboard.outOfStockProducts,
          dashboard.totalInventoryAudits,
          dashboard.totalTheftDetections,
          dashboard.totalInventoryLoss,
        ],
      },
    ],
  };

  const options = {
    responsive: true,

    maintainAspectRatio: false,

    plugins: {
      title: {
        display: true,
        text: "Inventory Status",
        font: {
          size: 18,
        },
      },

      legend: {
        position: "bottom",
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
      <Doughnut data={data} options={options} />
    </div>
  );
}

export default InventoryStatusChart;
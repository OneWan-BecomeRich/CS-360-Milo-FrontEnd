import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  Title,
  Tooltip,
  Legend,
  CategoryScale,
} from "chart.js";

// Registering Chart.js components
ChartJS.register(LineElement, PointElement, LinearScale, Title, Tooltip, Legend, CategoryScale);

const SalesChart4 = () => {
  const data = {
    labels: ["Oct 1", "Oct 5", "Oct 10", "Oct 15", "Oct 20", "Oct 25", "Oct 30",],
    datasets: [
      {
        label: "Total Sales",
        data: [1112, 1498, 1589, 1780, 1709, 1905, 1998,],
        borderColor: "#F2B705", // Milo Gold
        backgroundColor: "rgba(242, 183, 5, 0.3)", // Lighter Milo Gold
        tension: 0.4,
        pointBackgroundColor: "#F2C641", // Lighter Milo Accent
        pointBorderColor: "#F2D479",
        pointRadius: 5,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, // Allows us to control height
    scales: {
      x: {
        ticks: { color: "#F2B705" }, // Milo Gold
        grid: { color: "rgba(242, 183, 5, 0.1)" }, // Light Grid Color
      },
      y: {
        ticks: { color: "#F2C641" }, // Milo Accent
        grid: { color: "rgba(242, 183, 5, 0.1)" }, // Light Grid Color
      },
    },
    plugins: {
      legend: {
        display: true,
        labels: { color: "#F2B705" }, // Milo Gold
      },
    },
  };

  return (
    <div className="max-w-full bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Total Sales Over Time</h3>
      <div className="max-h-[400px] overflow-auto">
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

export default SalesChart4;

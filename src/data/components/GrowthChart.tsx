import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function GrowthChart() {
  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "white",
        },
      },
    },
    scales: {
      x: {
        ticks: { color: "gray" },
      },
      y: {
        ticks: { color: "gray" },
      },
    },
  };

  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Portfolio Growth",
        data: [12, 19, 3, 5, 2, 3],
        borderColor: "rgb(34, 197, 94)",
        backgroundColor: "rgba(34, 197, 94, 0.1)",
        tension: 0.4,
      },
    ],
  };

  return (
    <div className="bg-[#111827] border border-gray-800 p-6 rounded-2xl shadow-lg">
      <h3 className="text-xl font-semibold mb-4 text-green-400">
        Portfolio Growth
      </h3>
      <Line options={options} data={data} />
    </div>
  );
}
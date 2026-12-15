import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

function LibraryChart({ books }) {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    const available = books.filter(
      (book) => book.status === "Available"
    ).length;

    const borrowed = books.filter(
      (book) => book.status === "Borrowed"
    ).length;

    chartInstance.current = new Chart(chartRef.current, {
      type: "bar",
      data: {
        labels: ["Available", "Borrowed"],
        datasets: [
          {
            label: "Number of Books",
            data: [available, borrowed],
            backgroundColor: ["#3B82F6", "#F59E0B"],
            borderRadius: 8,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
        },
      },
    });

    return () => {
      chartInstance.current?.destroy();
    };
  }, [books]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border mt-8">
      <h2 className="text-xl font-bold mb-5">
        Library Statistics
      </h2>

      <div className="h-64">
        <canvas ref={chartRef}></canvas>
      </div>
    </div>
  );
}

export default LibraryChart;
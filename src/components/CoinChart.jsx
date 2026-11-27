import { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
const API_URL = import.meta.env.VITE_COIN_API_URL;

import {
  Chart as ChartJS,
  LinearScale,
  TimeScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import "chartjs-adapter-date-fns";

ChartJS.register(
  LinearScale,
  TimeScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
);
const CoinChart = ({ coinId }) => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchPrices = async () => {
      const res = await fetch(
        `${API_URL}/${coinId}/market_chart?vs_currency=usd&days=7`,
      );
      const data = await res.json();

      const prices = data.prices.map((price) => {
        return {
          x: price[0],
          y: price[1],
        };
      });
      console.log(prices);

      setChartData({
        datasets: [
          {
            label: "price (usd)",
            data: prices,
            fill: true,
            borderColor: "red",
            backgroundColor: "blue",
            pointRadius: 0,
            tension: 0.3,
          },
        ],
      });
      setLoading(false);
    };
    fetchPrices();
  }, [coinId]);
  if (loading) {
    return "loeading...";
  }

  return (
    <>
      <div className="coin-chart-container">
        <Line
          data={chartData}
          options={{
            responsive: true,
            plugins: {
              legend: { display: true },
              tooltip: { mode: "index", intersect: false },
            },
            scales: {
              x: {
                type: "time",
                time: {
                  unit: "day",
                },
                ticks: {
                  autoSkip: true,
                  maxTicksLimit: 7,
                },
              },
              y: {
                ticks: {
                  callback: (value) => `$${value.toLocaleString()}`,
                },
              },
            },
          }}
        />
      </div>
    </>
  );
};

export default CoinChart;

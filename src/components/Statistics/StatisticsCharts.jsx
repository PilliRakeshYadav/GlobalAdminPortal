import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const commonOptions = {
  responsive: true,
  maintainAspectRatio: true,

  interaction: {
    mode: "nearest",
    axis: "y",
    intersect: false,
  },

  scales: {
    x: {
      offset: true,
    },

    y: {
      offset: true,
    },
  },

  plugins: {
    tooltip: {
      position: "nearest",
    },
  },
};

const versionData = {
  labels: [
    "v1.0.60.1",
    "v1.0.60.2",
    "v1.0.60.3",
    "v1.0.60.4",
    "v1.0.60.5",
    "v1.0.60.6",
  ],

  datasets: [
    {
      label: "Versions",
      data: [312, 3000, 1090, 2056, 1278, 700],
      borderColor: "rgb(54, 162, 235)",
      backgroundColor: "rgba(54, 162, 235, 0.5)",
      tension: 0.1,
      borderWidth: 1,
      pointRadius: 4,
      pointHoverRadius: 6,
    },
  ],
};

const userData = {
  labels: [
    "v1.0.60.1",
    "v1.0.60.2",
    "v1.0.60.3",
    "v1.0.60.4",
    "v1.0.60.5",
    "v1.0.60.6",
  ],

  datasets: [
    {
      label: "30 Days",
      data: [3, 30, 10, 20, 12, 7],
      borderColor: "rgb(75, 192, 192)",
      backgroundColor: "rgba(75, 192, 192, 0.2)",
      tension: 0.1,
      borderWidth: 1,
      pointRadius: 4,
      pointHoverRadius: 6,
    },
    {
      label: "7 Days",
      data: [5, 20, 18, 2, 10, 5],
      borderColor: "rgb(255, 99, 132)",
      backgroundColor: "rgba(255, 99, 132, 0.2)",
      tension: 0.1,
      borderWidth: 1,
      pointRadius: 4,
      pointHoverRadius: 6,
    },
    {
      label: "1 Day",
      data: [20, 12, 2, 4, 20, 1],
      borderColor: "rgb(137, 121, 255)",
      backgroundColor: "rgba(137, 121, 255, 0.2)",
      tension: 0.1,
      borderWidth: 1,
      pointRadius: 4,
      pointHoverRadius: 6,
    },
  ],
};

const paymentData = {
  labels: [
    "April",
    "May",
    "Jun",
    "July",
    "Aug",
    "Sep",
  ],

  datasets: [
    {
      label: "Payments",
      data: [312, 3000, 1090, 2056, 1278, 700],
      borderColor: "rgb(255, 159, 64)",
      backgroundColor: "rgba(255, 159, 64, 0.2)",
      fill: true,
      tension: 0.1,
      borderWidth: 1,
      pointRadius: 4,
      pointHoverRadius: 6,
    },
  ],
};

const deviceData = {
  labels: [
    "v12",
    "v13",
    "v14",
    "v15",
    "v16",
    "v17",
  ],

  datasets: [
    {
      label: "Devices",
      data: [3, 30, 10, 20, 12, 7],
      borderColor: "rgb(153, 102, 255)",
      backgroundColor: "rgba(153, 102, 255, 0.2)",
      fill: true,
      pointRadius: 4,
      borderWidth: 1,
      pointHoverRadius: 6,
    },
  ],
};

function StatisticsCharts() {
  return (
    <section className="my-tickets-list pt-0">
      <div className="container-fixed">
        <div className="card-row">
          <div className="card-wrapper-col two-column">
            <div className="card-block">
              <h3>App Version Details</h3>

              <div className="card-block-inner">
                <Line
                  data={versionData}
                  options={commonOptions}
                />
              </div>
            </div>

            <div className="card-block">
              <h3>Users Details</h3>

              <div className="card-block-inner">
                <Line
                  data={userData}
                  options={commonOptions}
                />
              </div>
            </div>

            <div className="card-block">
              <h3>Payments Details</h3>

              <div className="card-block-inner">
                <Line
                  data={paymentData}
                  options={commonOptions}
                />
              </div>
            </div>

            <div className="card-block">
              <h3>Device Details</h3>

              <div className="card-block-inner">
                <Line
                  data={deviceData}
                  options={commonOptions}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StatisticsCharts;
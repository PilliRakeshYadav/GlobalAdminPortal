import { useMemo, useState } from "react";

import {
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";


import ProductSelector from "../../components/Statistics/ProductSelector";
import StatisticsCharts from "../../components/Statistics/StatisticsCharts";
import StatisticsTables from "../../components/Statistics/StatisticsTables";

import DateRangePicker from "../../components/Statistics/DateRangePicker";

import { apps } from "../../data/apps";

function Statistics() {
  const { appId } = useParams();

  const location = useLocation();
  const navigate = useNavigate();

  const routeApp = location.state?.app;

  const initialApp = useMemo(() => {
    if (routeApp) {
      return routeApp;
    }

    return (
      apps.find(
        (app) =>
          String(app.id) === String(appId)
      ) || apps[0]
    );
  }, [appId, routeApp]);

  const [selectedApp, setSelectedApp] =
    useState(initialApp);

  const [activeTab, setActiveTab] =
    useState("line");

    const [dateRange, setDateRange] =
  useState({
    startDate: new Date(),
    endDate: new Date(),
  });

  return (
    <>
      <div className="page-title">

        {/* LEFT SIDE */}

        <div className="statistics-title-wrap">
          <button
            type="button"
            className="statistics-back-btn"
            onClick={() => navigate(-1)}
            aria-label="Go back"
          >
            <i className="fa-solid fa-arrow-left"></i>
          </button>

          <h2 className="h2-title">
            Statistics
          </h2>
        </div>


        {/* RIGHT SIDE */}

        <div className="action-group">

          {/* DATE RANGE */}

          <div className="form-group form-group-inline w_auto">
  <DateRangePicker
    value={dateRange}
    onChange={setDateRange}
  />
</div>


          {/* EXPORT REPORT */}

          <div className="form-group form-group-inline w_auto">
            <select
              className="select-field"
              defaultValue="export"
            >
              <option value="export">
                Export Report
              </option>
            </select>
          </div>


          {/* PRODUCT SEARCH */}

          <div className="form-group form-group-inline w_auto">
            <ProductSelector
              apps={apps}
              selectedApp={selectedApp}
              onSelect={setSelectedApp}
            />
          </div>

        </div>
      </div>


      {/* LINE / DATA TABS */}

      <div className="tab-list">

        <button
          type="button"
          className={`tab-btn ${
            activeTab === "line"
              ? "active"
              : ""
          }`}
          onClick={() =>
            setActiveTab("line")
          }
        >
          Line

          <i className="fa-solid fa-chart-line"></i>
        </button>


        <button
          type="button"
          className={`tab-btn ${
            activeTab === "data"
              ? "active"
              : ""
          }`}
          onClick={() =>
            setActiveTab("data")
          }
        >
          Data

          <i className="fa-solid fa-table"></i>
        </button>

      </div>


      {/* LINE CHARTS */}

      {activeTab === "line" && (
        <div className="panel active">
          <StatisticsCharts />
        </div>
      )}


      {/* DATA TABLES */}

      {activeTab === "data" && (
        <div className="panel active">
          <StatisticsTables />
        </div>
      )}
    </>
  );
}

export default Statistics;
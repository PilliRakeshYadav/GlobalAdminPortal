import { useState } from "react";

import DateRangePicker from "../../components/Statistics/DateRangePicker";
import ReportProductSelector from "../../components/Reports/ReportProductSelector";

import { apps } from "../../data/apps";

function Reports() {
  const [selectedApp, setSelectedApp] =
    useState(null);

  const [reportType, setReportType] =
    useState("");

  const [dateRange, setDateRange] =
    useState({
      startDate: new Date(),
      endDate: new Date(),
    });

  const handleExport = () => {
    if (!selectedApp) {
      alert("Please select a product.");
      return;
    }

    if (!reportType) {
      alert("Please select a report type.");
      return;
    }

    console.log({
      dateRange,
      appId: selectedApp.id,
      packageName: selectedApp.packageName,
      reportType,
    });
  };

  return (
    <>
      <div className="page-title">
        <h2 className="h2-title">
          Reports
        </h2>
      </div>

      <section className="my-tickets-list pt-0">
        <div className="container-fixed">
          <div className="card-row">
            <div className="card-wrapper">

              <div className="action-group reports-action-group">

                {/* DATE RANGE */}

                <div className="form-group w_auto">
                  <label className="form-label">
                    Date Range
                  </label>

                  <DateRangePicker
                    value={dateRange}
                    onChange={setDateRange}
                  />
                </div>


                {/* PRODUCT NAME */}

                <div className="form-group w_auto">
                  <label className="form-label">
                    Product Name
                  </label>

                  <ReportProductSelector
                    apps={apps}
                    selectedApp={selectedApp}
                    onSelect={setSelectedApp}
                  />
                </div>


                {/* REPORT TYPE */}

                <div className="form-group form-group-inline w_auto">
                  <div className="form-label">
                    Report Type
                  </div>

                  <select
                    className="input-field w-auto"
                    value={reportType}
                    onChange={(event) =>
                      setReportType(
                        event.target.value
                      )
                    }
                  >
                    <option value="">
                      Select Report Type
                    </option>

                    <option value="app-version">
                      App Version Details
                    </option>

                    <option value="user">
                      User Details
                    </option>

                    <option value="payment">
                      Payment Details
                    </option>

                    <option value="device">
                      Device Details
                    </option>
                  </select>
                </div>




                {/* EXPORT BUTTON */}

                <button
                  type="button"
                  className="btn-primary reports-export-button"
                  onClick={handleExport}
                >
                  <i className="fa-solid fa-file-export"></i>

                  Export Report
                </button>

              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Reports;
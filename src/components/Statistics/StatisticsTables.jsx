import { useState } from "react";

const versionRows = [
  {
    id: 77891,
    addedDate: "06/09/2026 2:04:23 PM",
    imei: "fe8477a4f0a50b1f",
    updatedDate: "06/10/2026 8:48:44 PM",
    versionCode: "74",
    versionName: "1.0.74.1",
  },
  {
    id: 77892,
    addedDate: "06/09/2026 2:04:23 PM",
    imei: "fe8477a4f0a50b1f",
    updatedDate: "06/10/2026 8:48:44 PM",
    versionCode: "74",
    versionName: "1.0.74.1",
  },
  {
    id: 77893,
    addedDate: "06/09/2026 2:04:23 PM",
    imei: "fe8477a4f0a50b1f",
    updatedDate: "06/10/2026 8:48:44 PM",
    versionCode: "74",
    versionName: "1.0.74.1",
  },
  {
    id: 77894,
    addedDate: "06/09/2026 2:04:23 PM",
    imei: "fe8477a4f0a50b1f",
    updatedDate: "06/10/2026 8:48:44 PM",
    versionCode: "74",
    versionName: "1.0.74.1",
  },
  {
    id: 77895,
    addedDate: "06/09/2026 2:04:23 PM",
    imei: "fe8477a4f0a50b1f",
    updatedDate: "06/10/2026 8:48:44 PM",
    versionCode: "74",
    versionName: "1.0.74.1",
  },
];

const userRows = Array.from(
  { length: 5 },
  (_, index) => ({
    id: index + 1,
    addedDate: "06/09/2026 2:04:23 PM",
    email: "amar001@gmail.com",
    deviceType: "Mobile",
    manufacturer: "Samsung",
    deviceName: "Samsung Galaxy F22",
    osVersion: "v13.0",
    configuredDevices: "2",
    updatedDate: "06/26/2026 1:45:40 AM",
  })
);

const paymentRows = Array.from(
  { length: 5 },
  (_, index) => ({
    id: index + 1,
    createdDate: "10/09/2024 3:34:05 AM",
    orderId: "ORD-20241215-8F3H2K",
    amount: "$49.99",
    productId: "PROD-VIP-ANNUAL-001",
    purchaseTime: "14:32:45 UTC",
    purchaseToken: "tok_8f3h2k9j4d7s2l1m5n6b",
    currencyCode: "USD",
    deviceName: "iPhone 15 Pro",
    osVersion: "v13.0",
    appVersion: "v1.0.74.1",
    imei:
      "aopjgaidcalbcikmljmknnkh.AO-J1OzSO336yXe9As9-F80Oa2cUzf-Cq58mjsyAy_whNJ1xAQAGmkY6LVr7WnqyjJyJZChPRbKPKEKOkr6YCFD2kMglH8DzAWkjwdzCTJfl3ip3_MEUBfU",
  })
);

const deviceRows = Array.from(
  { length: 5 },
  (_, index) => ({
    id: index + 1,
    addedDate: "06/09/2026 2:04:23 PM",
    manufacturer: "Samsung",
    deviceName: "F22",
    deviceType: "Mobile",
    updatedDate: "07-06-2026 1:45:40 AM",
    osVersion: "rajesh@gmail.com",
    imei: "358234110987654",
  })
);

function StatisticsTables() {
  const [activeSubTab, setActiveSubTab] =
    useState("versions");

  const [currentPage, setCurrentPage] =
    useState(1);

  const [itemsPerPage, setItemsPerPage] =
    useState(10);

  const [searchTerm, setSearchTerm] =
    useState("");

  const handleTabChange = (tabName) => {
    setActiveSubTab(tabName);
    setCurrentPage(1);
    setSearchTerm("");
  };

  const tableConfigs = {
    versions: {
      rows: versionRows,

      columns: [
        {
          key: "id",
          label: "ID",
        },
        {
          key: "addedDate",
          label: "Added Date",
        },
        {
          key: "imei",
          label: "IMEI",
        },
        {
          key: "updatedDate",
          label: "Updated Date",
        },
        {
          key: "versionCode",
          label: "Version Code",
        },
        {
          key: "versionName",
          label: "Version Name",
        },
      ],
    },

    users: {
      rows: userRows,

      columns: [
        {
          key: "addedDate",
          label: "Added Date",
        },
        {
          key: "email",
          label: "User Email",
        },
        {
          key: "deviceType",
          label: "Device Type",
        },
        {
          key: "manufacturer",
          label: "Device Manufacturer",
        },
        {
          key: "deviceName",
          label: "Device Name",
        },
        {
          key: "osVersion",
          label: "Device OS Version",
        },
        {
          key: "configuredDevices",
          label: "Configured Devices",
        },
        {
          key: "updatedDate",
          label: "Updated Date",
        },
      ],
    },

    payments: {
      rows: paymentRows,

      columns: [
        {
          key: "createdDate",
          label: "Created Date",
        },
        {
          key: "orderId",
          label: "Order ID",
        },
        {
          key: "amount",
          label: "Subscription Amount",
        },
        {
          key: "productId",
          label: "Product ID",
        },
        {
          key: "purchaseTime",
          label: "Purchase Time",
        },
        {
          key: "purchaseToken",
          label: "Purchase Token",
        },
        {
          key: "currencyCode",
          label: "Currency Code",
        },
        {
          key: "deviceName",
          label: "Device Name",
        },
        {
          key: "osVersion",
          label: "Device OS Version",
        },
        {
          key: "appVersion",
          label: "App Version",
        },
        {
          key: "imei",
          label: "IMEI",
        },
      ],
    },

    devices: {
      rows: deviceRows,

      columns: [
        {
          key: "addedDate",
          label: "Added Date",
        },
        {
          key: "manufacturer",
          label: "Device Manufacture",
        },
        {
          key: "deviceName",
          label: "Device Name",
        },
        {
          key: "deviceType",
          label: "Device Type",
        },
        {
          key: "updatedDate",
          label: "Updated Date",
        },
        {
          key: "osVersion",
          label: "OS Version",
        },
        {
          key: "imei",
          label: "IMEI",
        },
      ],
    },
  };

  const activeTable =
    tableConfigs[activeSubTab];

  const filteredRows =
    activeTable.rows.filter((row) => {
      const value = searchTerm
        .trim()
        .toLowerCase();

      if (!value) {
        return true;
      }

      return Object.values(row).some(
        (fieldValue) =>
          String(fieldValue)
            .toLowerCase()
            .includes(value)
      );
    });

  const totalPages = Math.max(
    1,
    Math.ceil(
      filteredRows.length / itemsPerPage
    )
  );

  const startIndex =
    (currentPage - 1) * itemsPerPage;

  const currentRows = filteredRows.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const startEntry =
    filteredRows.length === 0
      ? 0
      : startIndex + 1;

  const endEntry = Math.min(
    startIndex + itemsPerPage,
    filteredRows.length
  );

  const handleItemsPerPage = (event) => {
    setItemsPerPage(
      Number(event.target.value)
    );

    setCurrentPage(1);
  };

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
    setCurrentPage(1);
  };

  return (
    <>
      <div className="subtab-list">
        <button
          type="button"
          className={`subtab-btn ${activeSubTab === "versions"
              ? "active"
              : ""
            }`}
          onClick={() =>
            handleTabChange("versions")
          }
        >
          App Versions Details
        </button>

        <button
          type="button"
          className={`subtab-btn ${activeSubTab === "users"
              ? "active"
              : ""
            }`}
          onClick={() =>
            handleTabChange("users")
          }
        >
          User Details
        </button>

        <button
          type="button"
          className={`subtab-btn ${activeSubTab === "payments"
              ? "active"
              : ""
            }`}
          onClick={() =>
            handleTabChange("payments")
          }
        >
          Payment Details
        </button>

        <button
          type="button"
          className={`subtab-btn ${activeSubTab === "devices"
              ? "active"
              : ""
            }`}
          onClick={() =>
            handleTabChange("devices")
          }
        >
          Device Details
        </button>
      </div>

      <div className="sub-panel active">
        <div className="statistics-data-table">
          {/* TOP ROW */}

          <div className="dt-layout-row">
            <div className="dt-layout-cell dt-layout-start">
              <div className="dt-length">
                <select
                  value={itemsPerPage}
                  onChange={handleItemsPerPage}
                  aria-label="Entries per page"
                >
                  <option value={5}>
                    5
                  </option>

                  <option value={10}>
                    10
                  </option>

                  <option value={25}>
                    25
                  </option>

                  <option value={50}>
                    50
                  </option>
                </select>

                <span>
                  entries per page
                </span>
              </div>
            </div>

            <div className="dt-layout-cell dt-layout-end">
              <div className="dt-search">
                <label htmlFor="statistics-search">
                  Search:
                </label>

                <input
                  id="statistics-search"
                  type="search"
                  value={searchTerm}
                  onChange={handleSearch}
                />
              </div>
            </div>
          </div>

          {/* TABLE */}

          <div className="table-wrapper">
            <table className="table-list tableBorder">
              <thead>
                <tr>
                  {activeTable.columns.map(
                    (column) => (
                      <th key={column.key}>
                        {column.label}
                      </th>
                    )
                  )}
                </tr>
              </thead>

              <tbody>
                {currentRows.map(
                  (row, rowIndex) => (
                    <tr
                      key={
                        row.id ??
                        `${activeSubTab}-${rowIndex}`
                      }
                    >
                      {activeTable.columns.map(
                        (column) => (
                          <td key={column.key}>
                            {row[column.key]}
                          </td>
                        )
                      )}
                    </tr>
                  )
                )}

                {currentRows.length === 0 && (
                  <tr>
                    <td
                      colSpan={
                        activeTable.columns.length
                      }
                      className="no-data"
                    >
                      No matching records found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* BOTTOM ROW */}

          <div className="dt-layout-row">
            <div className="dt-layout-cell dt-layout-start">
              <div
                className="dt-info"
                aria-live="polite"
                role="status"
              >
                Showing {startEntry} to{" "}
                {endEntry} of{" "}
                {filteredRows.length} entries
              </div>
            </div>

            <div className="dt-layout-cell dt-layout-end">
              <div className="dt-paging">
                <nav aria-label="pagination">
                  <button
                    type="button"
                    className={`dt-paging-button first ${currentPage === 1
                        ? "disabled"
                        : ""
                      }`}
                    disabled={
                      currentPage === 1
                    }
                    onClick={() =>
                      setCurrentPage(1)
                    }
                    aria-label="First"
                  >
                    «
                  </button>

                  <button
                    type="button"
                    className={`dt-paging-button previous ${currentPage === 1
                        ? "disabled"
                        : ""
                      }`}
                    disabled={
                      currentPage === 1
                    }
                    onClick={() =>
                      setCurrentPage(
                        (page) =>
                          Math.max(
                            page - 1,
                            1
                          )
                      )
                    }
                    aria-label="Previous"
                  >
                    ‹
                  </button>

                  {Array.from(
                    {
                      length: totalPages,
                    },
                    (_, index) => {
                      const pageNumber =
                        index + 1;

                      return (
                        <button
                          type="button"
                          key={pageNumber}
                          className={`dt-paging-button ${currentPage ===
                              pageNumber
                              ? "current"
                              : ""
                            }`}
                          onClick={() =>
                            setCurrentPage(
                              pageNumber
                            )
                          }
                          aria-current={
                            currentPage ===
                              pageNumber
                              ? "page"
                              : undefined
                          }
                        >
                          {pageNumber}
                        </button>
                      );
                    }
                  )}

                  <button
                    type="button"
                    className={`dt-paging-button next ${currentPage ===
                        totalPages
                        ? "disabled"
                        : ""
                      }`}
                    disabled={
                      currentPage ===
                      totalPages
                    }
                    onClick={() =>
                      setCurrentPage(
                        (page) =>
                          Math.min(
                            page + 1,
                            totalPages
                          )
                      )
                    }
                    aria-label="Next"
                  >
                    ›
                  </button>

                  <button
                    type="button"
                    className={`dt-paging-button last ${currentPage ===
                        totalPages
                        ? "disabled"
                        : ""
                      }`}
                    disabled={
                      currentPage ===
                      totalPages
                    }
                    onClick={() =>
                      setCurrentPage(
                        totalPages
                      )
                    }
                    aria-label="Last"
                  >
                    »
                  </button>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default StatisticsTables;
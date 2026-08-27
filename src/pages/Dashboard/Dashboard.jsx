import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { API_URLS } from "../../api/apiUrls";


function Dashboard() {
  const [searchTerm, setSearchTerm] = useState("");
  // const [itemsPerPage, setItemsPerPage] = useState(10);
  // const [currentPage, setCurrentPage] = useState(1);

  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [size] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [totalRecords, setTotalRecords] = useState(0);

  useEffect(() => {
    const getDashboardCount = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `${API_URLS.GET_DASHBOARD_COUNT}?page=${page - 1}&size=${size}`
        );

        const result = await response.json();

        if (result.status) {


          const dashboardApps = result.data.data.map((app, index) => ({
            id: index + 1,
            name: app.application,
            logo: app.appUrl,
            totalUsers: app.total_users,
            activeUsers: app.active_users,
            totalSubscriptions: app.total_subscriptions,
            activeSubscriptions: app.active_subscriptions,
          }));

          setTotalPages(result.data.totalPages);
          setTotalRecords(result.data.totalRecords);

          setApps(dashboardApps);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    getDashboardCount();
  }, [page]);



  const filteredApps = apps.filter(app =>
    app.name.toLowerCase().includes(searchTerm.toLowerCase())
  );


  // const totalPages = Math.max(
  //   1,
  //   Math.ceil(filteredApps.length / itemsPerPage)
  // );

  // useEffect(() => {
  //   if (currentPage > totalPages) {
  //     setCurrentPage(totalPages);
  //   }
  // }, [currentPage, totalPages]);

  // const currentApps = useMemo(() => {
  //   const startIndex = (currentPage - 1) * itemsPerPage;

  //   return filteredApps.slice(
  //     startIndex,
  //     startIndex + itemsPerPage
  //   );
  // }, [filteredApps, currentPage, itemsPerPage]);

  // const startEntry =
  //   filteredApps.length === 0
  //     ? 0
  //     : (currentPage - 1) * itemsPerPage + 1;

  // const endEntry = Math.min(
  //   currentPage * itemsPerPage,
  //   filteredApps.length
  // );

  // const handlePageSizeChange = (event) => {
  //   setItemsPerPage(Number(event.target.value));
  //   setCurrentPage(1);
  // };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
    setPage(1);
  };

  const handleReset = () => {
    setSearchTerm("");
    setPage(1);
  };

  return (
    <>
      <div className="page-title">
        <h2 className="h2-title">
          {totalRecords} Apps</h2>
      </div>

      <section className="my-tickets-list pt-0">
        <div className="container-fixed">
          <div className="card-row">
            <div className="card-wrapper">
              <div className="dt-container">
                {/* TOP CONTROLS */}

                <div className="dt-layout-row">
                  {/* <div className="dt-layout-cell dt-layout-start">
                    <div className="dt-length">
                      <select
                        value={itemsPerPage}
                        onChange={handlePageSizeChange}
                        aria-label="Entries per page"
                      >
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={25}>25</option>
                        <option value={50}>50</option>
                      </select>

                      <span>entries per page</span>
                    </div>
                  </div> */}

                  <div className="dt-layout-cell dt-layout-end">
                    <div className="dashboard-search-controls">
                      <div className="dt-search">
                        <label htmlFor="dashboard-search">
                          Search:
                        </label>

                        <input
                          id="dashboard-search"
                          type="search"
                          value={searchTerm}
                          onChange={handleSearchChange}
                        />
                      </div>

                      <button
                        type="button"
                        className="btn-primary dashboard-reset-btn"
                        onClick={handleReset}
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                </div>

                {/* TABLE */}

                <div className="table-wrapper">
                  <table
                    className="table-list tableBorder"
                    id="productsTable"
                  >
                    <thead>
                      <tr>
                        <th>APP</th>
                        <th>Total Users</th>
                        <th>Active Users</th>
                        <th>Total Subscriptions</th>
                        <th>Active Subscriptions</th>
                        <th>&nbsp;</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredApps.map((app) => (
                        <tr key={app.id}>
                          <td>
                            <div className="comp_info_wrap">
                              <span className="comp_logo">
                                <img
                                  src={app.logo}
                                  alt={app.name}
                                  onError={(e) => {
                                    e.target.src = "/images/default-app.png";
                                  }}
                                />
                              </span>

                              <span className="comp_desc">
                                <span className="comp_title">
                                  {app.name}
                                </span>
                              </span>
                            </div>
                          </td>

                          <td>{app.totalUsers}</td>
                          <td>{app.activeUsers}</td>
                          <td>{app.totalSubscriptions}</td>
                          <td>{app.activeSubscriptions}</td>

                          <td>
                            <Link
                              to={`/statistics/${app.id}`}
                              state={{ app }}
                              className="statistics-link"
                              aria-label={`View ${app.name} statistics`}
                            >
                              <i className="fa-solid fa-arrow-right"></i>
                            </Link>
                          </td>
                        </tr>
                      ))}

                      {filteredApps.length === 0 && (
                        <tr>
                          <td colSpan="6" className="no-data">
                            No matching apps found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* BOTTOM INFO + PAGINATION */}

                <div className="dt-layout-row dashboard-table-footer">
                  <div className="dt-layout-cell dt-layout-start">
                    <div
                      className="dt-info"
                      aria-live="polite"
                      role="status"
                    >
                      {/* Showing {startEntry} to {endEntry} of{" "}
                      {filteredApps.length} entries */}
                      Showing {apps.length} of {totalRecords} applications
                      {/* Showing page {page} of {totalPages} ({totalRecords} applications) */}
                    </div>
                  </div>

                  <div className="dt-layout-cell dt-layout-end">
                    <div className="dt-paging">
                      <nav aria-label="pagination">
                        <button
                          type="button"
                          className={`dt-paging-button first ${page === 1 ? "disabled" : ""
                            }`}
                          disabled={page === 1}
                          onClick={() => setPage(1)}
                          aria-label="First"
                        >
                          «
                        </button>

                        <button
                          type="button"
                          className={`dt-paging-button previous ${page === 1 ? "disabled" : ""
                            }`}
                          disabled={page === 1}
                          onClick={() =>
                            setPage((page) =>
                              Math.max(page - 1, 1)
                            )
                          }
                          aria-label="Previous"
                        >
                          ‹
                        </button>

                        {Array.from(
                          { length: totalPages },
                          (_, index) => {
                            const pageNumber = index + 1;

                            return (
                              <button
                                type="button"
                                key={pageNumber}
                                className={`dt-paging-button ${page === pageNumber
                                  ? "current"
                                  : ""
                                  }`}
                                onClick={() =>
                                  setPage(pageNumber)
                                }
                                aria-current={
                                  page === pageNumber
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
                          className={`dt-paging-button next ${page === totalPages
                            ? "disabled"
                            : ""
                            }`}
                          disabled={page === totalPages}
                          onClick={() =>
                            setPage((page) =>
                              Math.min(page + 1, totalPages)
                            )
                          }
                          aria-label="Next"
                        >
                          ›
                        </button>

                        <button
                          type="button"
                          className={`dt-paging-button last ${page === totalPages
                            ? "disabled"
                            : ""
                            }`}
                          disabled={page === totalPages}
                          onClick={() =>
                            setPage(totalPages)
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
          </div>
        </div>
      </section>
    </>
  );
}

export default Dashboard;
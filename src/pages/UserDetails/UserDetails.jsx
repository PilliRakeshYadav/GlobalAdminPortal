import { useState } from "react";
// import FooterCards from "../../components/FooterCards/FooterCards";

const initialUsers = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
  },
  {
    id: 2,
    name: "Jane Doe",
    email: "jane.doe@example.com",
  },
  {
    id: 3,
    name: "Bob Smith",
    email: "bob.smith@example.com",
  },
  {
    id: 4,
    name: "Alice Johnson",
    email: "alice.johnson@example.com",
  },
  {
    id: 5,
    name: "Charlie Brown",
    email: "charlie.brown@example.com",
  },
];

function UserDetails() {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const handleApply = () => {
    console.log("Apply User Date Filter", {
      fromDate,
      toDate,
    });

    // API integration will be added here.
  };

  const handleReset = () => {
    setFromDate("");
    setToDate("");
  };

  const handleDownload = () => {
    console.log("Download User Details");
  };

  return (
    <>
      <div className="page-title">
        <h2 className="h2-title">User</h2>

        <div className="action-group">
          <div className="form-label font-weight-bold">
            <i className="fa fa-calendar"></i>
            {" "}Date Range
          </div>

          <div className="form-label">
            From
          </div>

          <div className="form-group form-group-inline w_auto">
            <div className="input-field w-auto">
              <input
                type="date"
                value={fromDate}
                onChange={(event) =>
                  setFromDate(event.target.value)
                }
              />
              <i className="fa fa-calendar"></i>
            </div>
          </div>

          <div className="form-label">
            To
          </div>

          <div className="form-group form-group-inline w_auto">
            <div className="input-field w-auto">
              <input
                type="date"
                value={toDate}
                onChange={(event) =>
                  setToDate(event.target.value)
                }
              />
              <i className="fa fa-calendar"></i>
            </div>
          </div>

          <div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleApply}
            >
              Apply
            </button>
          </div>

          <div>
            <button
              type="button"
              className="btn btn-outline-tertiary"
              onClick={handleReset}
            >
              <i className="fa-solid fa-arrow-rotate-right"></i>
              {" "}Reset
            </button>
          </div>
        </div>
      </div>

      <section className="my-tickets-list">
        <div className="container-fixed">
          <div className="card-row">
            <div className="card-wrapper">
              <div className="heading-panel">
                <h2 className="h2-title">
                  <span className="badge badge-green">
                    <i className="fa-solid fa-user-alt"></i>
                  </span>
                  {" "}User Details
                </h2>

                <div className="container-fixed justify-content-end d-flex gap-3">
                  <button
                    type="button"
                    className="btn btn-outline-tertiary"
                    onClick={handleDownload}
                  >
                    <i className="fa-solid fa-download"></i>
                    {" "}Download
                  </button>
                </div>
              </div>

              <div className="table-wrapper">
                <table className="table-list tableBorder">
                  <thead>
                    <tr>
                      <th>User Name</th>
                      <th>User Email</th>
                    </tr>
                  </thead>

                  <tbody>
                    {initialUsers.map((user) => (
                      <tr key={user.id}>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <Pagination />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <FooterCards /> */}
    </>
  );
}

function Pagination() {
  return (
    <nav className="page-navigation">
      <div className="pagination">
        <div className="page-item">
          <button
            type="button"
            className="page-link"
            aria-label="Previous"
          >
            <span>
              <img
                src="/images/pagination-left.svg"
                alt="pagination-left"
              />
            </span>
          </button>
        </div>

        {[1, 2, 3].map((page) => (
          <div className="page-item" key={page}>
            <button
              type="button"
              className="page-link"
            >
              {page}
            </button>
          </div>
        ))}

        <div className="page-item">
          <button
            type="button"
            className="page-link"
            aria-label="Next"
          >
            <span>
              <img
                src="/images/pagination-right.svg"
                alt="pagination-right"
              />
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default UserDetails;
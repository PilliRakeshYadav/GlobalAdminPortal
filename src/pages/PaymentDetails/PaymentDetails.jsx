import { useState } from "react";
// import FooterCards from "../../components/FooterCards/FooterCards";

const paymentData = [
  {
    id: 1,
    planUniqueId: "NULL",
    appVersion: "1.0.50.1",
    createdDate: "NULL",
    currencyCode: "PKR",
    deviceName: "samsung",
    imei: "NULL",
    orderId: "GPA.3313-0077-2896-24816",
    osVersion: "12",
    productId: "secureme_18",
    purchaseTime: "1.67E+12",
    purchaseToken:
      "cjmhkidhehjcdjbbegipnjha.AO-J1OyxdQyp3FBIxSGtZL6Y6cG48KKNF25llrlj7vJsGLfb9xtdtIrl5fmxyWp6dTP",
    subscriptionAmount: "Rs 160.00",
    subscriptionPeriod: "P1Y",
    userEmail: "akaramat69@gmail.com",
    userLocation: "NULL",
    paymentType: "NULL",
    renewalStatus: "NULL",
  },
  {
    id: 2,
    planUniqueId: "NULL",
    appVersion: "1.0.50.1",
    createdDate: "NULL",
    currencyCode: "TRY",
    deviceName: "Redmi",
    imei: "NULL",
    orderId: "GPA.3320-4377-1016-70222",
    osVersion: "11",
    productId: "secureme_18",
    purchaseTime: "1.67E+12",
    purchaseToken:
      "dogdgpmebbncaghcbbecahfd.AO-J1Ox7St7VSxiCj3inXqMEYfSASg6mlT7JXMfgnq_c_2RYtZDhE6jrgu5WlByAWoYet4y",
    subscriptionAmount: "TRY 9.99",
    subscriptionPeriod: "P1Y",
    userEmail: "malshiekh15@gmail.com",
    userLocation: "NULL",
    paymentType: "NULL",
    renewalStatus: "NULL",
  },
  {
    id: 3,
    planUniqueId: "NULL",
    appVersion: "1.0.50.1",
    createdDate: "NULL",
    currencyCode: "USD",
    deviceName: "motorola",
    imei: "NULL",
    orderId: "GPA.3397-7913-4092-60831",
    osVersion: "11",
    productId: "secureme_18",
    purchaseTime: "1.67E+12",
    purchaseToken:
      "mnbballmohkdcmpnhnknpomf.AO-J1OzHIK2_1Jf641_VAOJh0OoK8e3BQW5Yn6lwAeP7dPVRDZ9TL4cCphrE8ilf1",
    subscriptionAmount: "$0.99",
    subscriptionPeriod: "P1Y",
    userEmail: "rosssteph222@gmail.com",
    userLocation: "NULL",
    paymentType: "NULL",
    renewalStatus: "NULL",
  },
];

const columns = [
  ["planUniqueId", "Plan Unique Id"],
  ["appVersion", "App Version"],
  ["createdDate", "Created Date"],
  ["currencyCode", "Currency Code"],
  ["deviceName", "Device Name"],
  ["imei", "Imei"],
  ["orderId", "Order Id"],
  ["osVersion", "Os Version"],
  ["productId", "Product Id"],
  ["purchaseTime", "Purchase Time"],
  ["purchaseToken", "Purchase Token"],
  ["subscriptionAmount", "Subscription Amount"],
  ["subscriptionPeriod", "Subscription Period"],
  ["userEmail", "User Email ID"],
  ["userLocation", "User Location"],
  ["paymentType", "Payment Type"],
  ["renewalStatus", "Renewal Status"],
];

function PaymentDetails() {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const handleReset = () => {
    setFromDate("");
    setToDate("");
  };

  return (
    <>
      <div className="page-title">
        <h2 className="h2-title">Payment</h2>

        <div className="action-group">
          <div className="form-label font-weight-bold">
            <i className="fa fa-calendar"></i>
            {" "}Date Range
          </div>

          <div className="form-label">From</div>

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

          <div className="form-label">To</div>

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
                  <span className="badge badge-orange">
                    <i className="fa-solid fa-credit-card"></i>
                  </span>
                  {" "}Payment Details
                </h2>

                <div className="container-fixed justify-content-end d-flex gap-3">
                  <button
                    type="button"
                    className="btn btn-outline-tertiary"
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
                      {columns.map(([key, label]) => (
                        <th key={key}>{label}</th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {paymentData.map((payment) => (
                      <tr key={payment.id}>
                        {columns.map(([key]) => (
                          <td key={key}>
                            {payment[key]}
                          </td>
                        ))}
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
            className="page-link"
            type="button"
          >
            <img
              src="/images/pagination-left.svg"
              alt="pagination-left"
            />
          </button>
        </div>

        {[1, 2, 3].map((page) => (
          <div className="page-item" key={page}>
            <button
              className="page-link"
              type="button"
            >
              {page}
            </button>
          </div>
        ))}

        <div className="page-item">
          <button
            className="page-link"
            type="button"
          >
            <img
              src="/images/pagination-right.svg"
              alt="pagination-right"
            />
          </button>
        </div>
      </div>
    </nav>
  );
}

export default PaymentDetails;
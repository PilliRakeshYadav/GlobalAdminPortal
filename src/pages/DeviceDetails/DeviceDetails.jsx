import { useState } from "react";
// import FooterCards from "../../components/FooterCards/FooterCards";

const columns = [
  ["imei", "IMEI"],
  ["addedDate", "Added Date"],
  ["basebandVersion", "Baseband Version"],
  ["bluetoothAddress", "Bluetooth Address"],
  ["cpuMake", "CPU Make"],
  ["cpuModel", "CPU Model"],
  ["deviceId", "Device ID"],
  ["internalStorage", "Device Internal Storage"],
  ["language", "Device Language"],
  ["manufacturer", "Device Manufacturer"],
  ["deviceName", "Device Name"],
  ["ram", "Device RAM"],
  ["deviceType", "Device Type"],
  ["macAddress", "MAC Address"],
  ["screenDisplay", "Screen Display"],
  ["screenSize", "Screen Size"],
  ["serialNumber", "Serial Number"],
  ["typeOfDevice", "Type of Device"],
  ["updatedDate", "Updated Date"],
  ["email", "Email"],
  ["fcmId", "FCM Id"],
  ["fcmToken", "FCM Token"],
  ["isReviewed", "Is Reviewed"],
  ["imeiUnique", "IMEI Unique"],
];

const deviceData = [
  {
    id: 1,
    imei: "003bd5f3177f7a641728444845447",
    addedDate: "10/09/2024 3:34",
    basebandVersion: "NULL",
    bluetoothAddress: "NULL",
    cpuMake: "NULL",
    cpuModel: "NULL",
    deviceId: "NULL",
    internalStorage: "19456",
    language: "Português",
    manufacturer: "Zebra Technologies",
    deviceName: "Zebra Technologies MC93",
    ram: "0",
    deviceType: "Phone",
    macAddress: "NULL",
    screenDisplay: "NULL",
    screenSize: "NULL",
    serialNumber: "NULL",
    typeOfDevice: "NULL",
    updatedDate: "05/26/2026 1:45",
    email: "ptcoficab@gmail.com",
    fcmId: "NULL",
    fcmToken:
      "dHLbtd5DRWaBU47oM5ROet:APA91bHLDm6i0sTDbMYYNY82ur532ZM2pJex1gBfkhVfT7DeKhEsX5CIDi5er3SCfzuqp",
    isReviewed: "0",
    imeiUnique: "003bd5f3177f7a64",
  },
  {
    id: 2,
    imei: "007cfc70510c0a1c1722934520545",
    addedDate: "08/06/2024 8:55",
    basebandVersion: "NULL",
    bluetoothAddress: "NULL",
    cpuMake: "NULL",
    cpuModel: "NULL",
    deviceId: "NULL",
    internalStorage: "20 Go",
    language: "Français",
    manufacturer: "Honeywell",
    deviceName: "Honeywell EDA52",
    ram: "2.78 Go",
    deviceType: "Phone",
    macAddress: "NULL",
    screenDisplay: "NULL",
    screenSize: "NULL",
    serialNumber: "NULL",
    typeOfDevice: "NULL",
    updatedDate: "05/22/2026 6:39",
    email: "service-info@gmail.com",
    fcmId: "NULL",
    fcmToken:
      "dtEMd1jKT8SxIiaCrjKxK_:APA91bEiR0GQwQQOOv2cOBEYD8R2raspxLUBa_ftK77itYa1w447jc7Vjo",
    isReviewed: "0",
    imeiUnique: "007cfc70510c0a1c",
  },
  {
    id: 3,
    imei: "00aa8cc8025534d01777963049942",
    addedDate: "05/05/2026 6:37",
    basebandVersion: "NULL",
    bluetoothAddress: "NULL",
    cpuMake: "NULL",
    cpuModel: "NULL",
    deviceId: "NULL",
    internalStorage: "0",
    language: "Deutsch",
    manufacturer: "OUKITEL",
    deviceName: "OUKITEL C2",
    ram: "0",
    deviceType: "Phone",
    macAddress: "NULL",
    screenDisplay: "NULL",
    screenSize: "NULL",
    serialNumber: "NULL",
    typeOfDevice: "NULL",
    updatedDate: "05/20/2026 6:51",
    email: "it-support@promota.de",
    fcmId: "NULL",
    fcmToken:
      "f6N32Lr0QK2Klx9_qdtfXo:APA91bFB_PUG-ifytE3A1phW7knyR4AdLs5MEDd6DwddMw5NXjkWJqOco",
    isReviewed: "0",
    imeiUnique: "00aa8cc8025534d0",
  },
];

function DeviceDetails() {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const handleReset = () => {
    setFromDate("");
    setToDate("");
  };

  return (
    <>
      <div className="page-title">
        <h2 className="h2-title">Device</h2>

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

      <section className="my-tickets-list pt-0">
        <div className="container-fixed">
          <div className="card-row">
            <div className="card-wrapper">
              <div className="heading-panel">
                <h2 className="h2-title">
                  <span className="badge badge-primary">
                    <i className="fa-solid fa-mobile-alt"></i>
                  </span>
                  {" "}Device Details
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
                        <th key={key}>
                          {label}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {deviceData.map((device) => (
                      <tr key={device.id}>
                        {columns.map(([key]) => (
                          <td key={key}>
                            {device[key]}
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
            type="button"
            className="page-link"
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

export default DeviceDetails;
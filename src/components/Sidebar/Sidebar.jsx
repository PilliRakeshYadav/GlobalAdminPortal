import { NavLink } from "react-router-dom";

import gapLogo from "../../assets/images/gap-logo.svg";
import unfoldLabsLogo from "../../assets/images/logo-unfoldlabs.svg";

function Sidebar({ isCollapsed, onToggle }) {
  return (
    <div
      className={`sidebar ${
        isCollapsed ? "collapsed" : ""
      }`}
      id="sidebar"
    >
      <span
        className="toggle-btn"
        id="toggleBtn"
        onClick={onToggle}
      >
        <i className="fa-solid fa-circle-left"></i>
      </span>

      <div className="brand">
        <span className="logo-bg">
          <img
            className="logo-img"
            src={gapLogo}
            alt="Global Admin Portal"
          />
        </span>

        <h1>Global Admin Portal</h1>
      </div>

      <nav
        className={`sidenav-block ${
          isCollapsed ? "menu-closed" : ""
        }`}
      >
        <ul className="menu list-unstyled side-nav-menus">
          <li className="main-menu home-li">
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `dashboard ${isActive ? "active" : ""}`
              }
              aria-label="Dashboard"
              data-title="Dashboard"
            >
              <i className="fas fa-home"></i>

              <span>Dashboard</span>
            </NavLink>
          </li>

          <li className="main-menu paymentdetails-li">
            <NavLink
              to="/reports"
              className={({ isActive }) =>
                `Reports ${isActive ? "active" : ""}`
              }
              aria-label="Reports"
              data-title="Reports"
            >
              <i className="fa-solid fa-chart-pie"></i>

              <span>Reports</span>
            </NavLink>
          </li>
        </ul>
      </nav>

      <div className="header-footer">
        {/* <div className="flex-center mb-5">
          <button className="btn btn-outline-secondary">
            <i className="fa-solid fa-cloud-arrow-down"></i>

            <span className="btn-text">
              Download All
            </span>
          </button>
        </div> */}

        <div className="devider"></div>

        <div className="flex-center flex-column">
          <img
            className="logo-img-f"
            src={unfoldLabsLogo}
            alt="UnfoldLabs logo"
          />

          <p>Version v1</p>

          <p>
            © 2026{" "}
            <a
              href="https://www.unfoldlabs.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              UnfoldLabs Inc.
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
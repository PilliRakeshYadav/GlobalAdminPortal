import {
  useEffect,
  useRef,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";

import uflLogo from "../../assets/images/ufl-logo.png";
import userImage from "../../assets/images/user-img.jpg";

function Topbar() {
  const navigate = useNavigate();

  const [showProfile, setShowProfile] =
    useState(false);

  const profileRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setShowProfile(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setShowProfile(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("rememberFlag");

    navigate("/login", {
      replace: true,
    });
  };

  return (
    <header className="header" id="header">
      <div className="container-fixed">
        <nav
          className="navbar"
          role="navigation"
          aria-label="Main navigation"
        >
          <div className="form-group project-selecter select-cnr">
            <div className="comp-profile-wrap">
              <div className="comp-profle">
                <img
                  src={uflLogo}
                  alt="Company Profile"
                />
              </div>

              <span className="comp-profile-name">
                Unfoldlabs Inc
              </span>
            </div>
          </div>

          <div className="header-right-section">
            <div className="search-bar search-lg">
              <input
                type="text"
                className="search-input"
                placeholder="Search..."
                aria-label="Search"
              />

              <button
                className="search-button"
                aria-label="Submit Search"
              >
                <i className="fas fa-search"></i>
              </button>
            </div>

            <div
              className="topbar-actions"
              ref={profileRef}
            >
              <div
                className="user-profile-wrap"
                onClick={() =>
                  setShowProfile(
                    (previous) => !previous
                  )
                }
              >
                <div className="user-profle">
                  <img
                    src={userImage}
                    alt="Profile"
                    id="userPhoto"
                  />
                </div>

                {/* <span className="user-profile-email">
                  admin@unfoldlabs.com
                </span>

                <i className="fa-solid fa-chevron-down"></i> */}
              </div>

              <div
                className={`profile-dropdown ${
                  showProfile ? "show" : ""
                }`}
                id="profileDropdown"
              >
                <div className="dropdown-header">
                  <span className="user-name">
                    Admin
                  </span>

                  <span className="user-email">
                    admin@unfoldlabs.com
                  </span>
                </div>

                <div className="dropdown-divider"></div>

                <button
                  type="button"
                  className="dropdown-item logout-item logout-btn"
                  onClick={handleLogout}
                >
                  <i className="fas fa-sign-out-alt"></i>

                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Topbar;
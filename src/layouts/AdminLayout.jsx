import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar/Sidebar";
import Topbar from "../components/Topbar/Topbar";

function AdminLayout() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] =
    useState(window.innerWidth <= 899);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 899) {
        setIsSidebarCollapsed(true);
      } else {
        setIsSidebarCollapsed(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const toggleSidebar = () => {
    setIsSidebarCollapsed((previous) => !previous);
  };

  return (
    <div className="main_wrapper">
      <Sidebar
        isCollapsed={isSidebarCollapsed}
        onToggle={toggleSidebar}
      />

      <main
        className={`right-sidebar ${
          isSidebarCollapsed
            ? "main-content-block-full"
            : ""
        }`}
      >
        <Topbar />

        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
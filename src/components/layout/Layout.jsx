import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import "./Layout.css";

function Layout() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Escuchar cambios en el sidebar
  useEffect(() => {
    const handleSidebarToggle = () => {
      // Verificar el estado actual del sidebar leyendo la clase del elemento
      const sidebar = document.querySelector(".sidebar");
      if (sidebar) {
        setIsSidebarCollapsed(sidebar.classList.contains("collapsed"));
      }
    };

    // Observar cambios en el DOM
    const observer = new MutationObserver(handleSidebarToggle);
    const sidebar = document.querySelector(".sidebar");
    if (sidebar) {
      observer.observe(sidebar, {
        attributes: true,
        attributeFilter: ["class"],
      });
    }

    handleSidebarToggle();

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      <Sidebar />
      <main
        className={`main-content ${isSidebarCollapsed ? "sidebar-collapsed" : ""}`}
      >
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;

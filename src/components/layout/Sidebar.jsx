import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const menuItems = [
    { path: "/", icon: "📋", label: "Portada" },
    { path: "/indice", icon: "📚", label: "Índice" },
    { path: "/fundamentos", icon: "🏛️", label: "Fundamentos" },
    { path: "/teoria-x", icon: "⚠️", label: "Teoría X" },
    { path: "/teoria-y", icon: "🌟", label: "Teoría Y" },
    { path: "/comparativa", icon: "⚔️", label: "Comparativa" },
    { path: "/casos", icon: "💼", label: "Casos Prácticos" },
    { path: "/aplicacion", icon: "🎯", label: "Aplicación" },
    { path: "/ruleta", icon: "🎰", label: "La Ruleta" },
    { path: "/que-harias-tu", icon: "🎭", label: "¿Qué harías?" },
    { path: "/agradecimientos", icon: "🙏", label: "Gracias" },
  ];

  const navigateTo = (path) => {
    navigate(path);
  };

  return (
    <>
      <button
        className={`sidebar-toggle ${isCollapsed ? "collapsed" : ""}`}
        onClick={toggleSidebar}
        aria-label={isCollapsed ? "Expandir menú" : "Colapsar menú"}
      >
        {isCollapsed ? "→" : "←"}
      </button>

      <aside className={`sidebar ${isCollapsed ? "collapsed" : ""}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <span className="logo-icon">⚙️</span>
            {!isCollapsed && <span className="logo-text">Teoría XY</span>}
          </div>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item, index) => (
            <button
              key={item.path}
              className={`sidebar-item ${location.pathname === item.path ? "active" : ""}`}
              onClick={() => navigateTo(item.path)}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <span className="sidebar-icon">{item.icon}</span>
              {!isCollapsed && (
                <span className="sidebar-label">{item.label}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-credits">
            {!isCollapsed ? (
              <span className="credits-text">
                Ing. Sistemas
                <br />
                7mo Semestre
              </span>
            ) : (
              <span className="credits-icon">🎓</span>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;

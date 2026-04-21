import React from "react";
import { useNavigate } from "react-router-dom";
import Card from "../../components/ui/Card";
import { modules } from "./utils";
import "./Indice.css";

function Indice() {
  const navigate = useNavigate();

  return (
    <div className="page-indice">
      <div className="indice-header">
        <h1>📚 Índice de Contenidos</h1>
        <p>Navega por los 10 módulos de la presentación</p>
      </div>

      <div className="indice-grid">
        {modules.map((module, index) => (
          <Card
            key={module.id}
            title={module.title}
            icon={module.icon}
            description={module.description}
            variant={module.variant}
            onClick={() => navigate(module.path)}
            className="fade-in-up"
            style={{ animationDelay: `${index * 0.05}s` }}
          />
        ))}
      </div>

      <div className="indice-footer">
        <p>✨ Haz clic en cualquier tarjeta para ir directamente al módulo</p>
        <p className="indice-total">
          📦 Total: 10 módulos | 🎮 2 juegos interactivos | 🏆 8 dilemas
        </p>
      </div>
    </div>
  );
}

export default Indice;

import React from "react";
import { useNavigate } from "react-router-dom";
import { teamData } from "../../data/teamData";
import Button from "../../components/ui/Button";
import "./Portada.css";

function Portada() {
  const navigate = useNavigate();

  return (
    <div className="page-portada">
      <div className="portada-container">
        {/* Título principal */}
        <div className="portada-titulo fade-in-up">
          <h1 className="titulo-principal">
            <span className="text-x">Teoría X</span>
            <span className="text-vs"> vs </span>
            <span className="text-y">Teoría Y</span>
          </h1>
          <p className="subtitulo">
            El modelo mental que define tu éxito como líder técnico
          </p>
        </div>

        {/* Equipo de 4 integrantes (ahora primero) */}
        <div className="portada-equipo fade-in-up delay-100">
          <h3 className="equipo-titulo">Equipo de exposición</h3>
          <div className="equipo-grid">
            {teamData.map((integrante, index) => (
              <div key={integrante.id} className="integrante-card">
                <div className="integrante-foto">
                  <img
                    src={integrante.foto}
                    alt={`Foto de ${integrante.nombre}`}
                    onError={(e) => {
                      e.target.src = `https://via.placeholder.com/120x120/1a1a2e/10b981?text=${integrante.nombre.charAt(0)}`;
                    }}
                  />
                </div>
                <p className="integrante-nombre">{integrante.nombre}</p>
                <p className="integrante-rol">
                  Estudiante de Ingeniería en Sistemas
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Información académica en CARD (ahora después del equipo) */}
        <div className="portada-info-card fade-in-up delay-200">
          <div className="info-card">
            <div className="info-card-icon">🎓</div>
            <div className="info-card-content">
              <p className="info-materia">Organización y Administración</p>
              <p className="info-carrera">Ingeniería en Sistemas</p>
              <p className="info-carrera">
                Institución Universitaria Antonio José Camacho
              </p>
            </div>
          </div>
        </div>

        {/* Botón para comenzar */}
        <div className="portada-button fade-in-up delay-300">
          <Button
            variant="primary"
            icon="👉"
            onClick={() => navigate("/indice")}
          >
            Comenzar exploración
          </Button>
        </div>

        {/* Fecha */}
        <div className="portada-fecha fade-in-up delay-400">
          <p>Cali {new Date().getFullYear()}</p>
        </div>
      </div>
    </div>
  );
}

export default Portada;

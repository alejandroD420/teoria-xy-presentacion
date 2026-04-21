import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";
import Tooltip from "../../components/ui/Tooltip";
import {
  areas,
  contenidoAreas,
  hibridoEjemplos,
  debateOpciones,
  getAreaIcono,
} from "./utils";
import "./Aplicacion.css";

function Aplicacion() {
  const navigate = useNavigate();
  const [areaActiva, setAreaActiva] = useState("desarrollo");
  const area = contenidoAreas[areaActiva];

  return (
    <div className="page-aplicacion">
      {/* Encabezado */}
      <div className="aplicacion-header fade-in-up">
        <h1>🎯 Aplicación a tu Carrera</h1>
        <p>
          ¿Cómo se aplica la Teoría X y Teoría Y en cada área de Ingeniería en
          Sistemas?
        </p>
      </div>

      {/* Selector de áreas */}
      <div className="areas-selector fade-in-up delay-100">
        {areas.map((areaItem) => (
          <button
            key={areaItem.id}
            className={`area-tab ${areaActiva === areaItem.id ? "activo" : ""}`}
            onClick={() => setAreaActiva(areaItem.id)}
          >
            <span className="area-icono">{areaItem.icono}</span>
            <span className="area-nombre">{areaItem.nombre}</span>
          </button>
        ))}
      </div>

      {/* Contenido del área seleccionada */}
      <div className="area-contenido fade-in-up delay-200">
        <div className="area-header">
          <div className="area-icono-grande">{getAreaIcono(area.titulo)}</div>
          <div className="area-titulo">
            <h2>{area.titulo}</h2>
            <p>{area.descripcion}</p>
          </div>
        </div>

        <div className="area-comparacion">
          <div className="comparacion-columna x">
            <div className="columna-header">
              <span className="columna-icono">⚠️</span>
              <h3>Teoría X</h3>
              <p>Lo que NO debes hacer</p>
            </div>
            <ul className="columna-lista">
              {area.aplicacionX.map((item, idx) => (
                <li key={idx}>
                  <span className="lista-icono">❌</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="comparacion-columna y">
            <div className="columna-header">
              <span className="columna-icono">🌟</span>
              <h3>Teoría Y</h3>
              <p>Lo que debes aplicar</p>
            </div>
            <ul className="columna-lista">
              {area.aplicacionY.map((item, idx) => (
                <li key={idx}>
                  <span className="lista-icono">✅</span>
                  <span>
                    {item.includes("Blameless") ? (
                      <>
                        <Tooltip text="Análisis de errores sin buscar culpables">
                          Blameless post-mortems
                        </Tooltip>
                        : se aprende del error
                      </>
                    ) : (
                      item
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="area-consejo">
          <div className="consejo-icono">💡</div>
          <div className="consejo-texto">
            <strong>Consejo para tu carrera:</strong> {area.consejo}
          </div>
        </div>
      </div>

      {/* Reflexión adicional */}
      <div className="reflexion-adicional fade-in-up delay-300">
        <h3>🤔 ¿Y si mi área necesita ambos estilos?</h3>
        <p>
          La realidad es que <strong>ningún área es 100% X o 100% Y</strong>.
          Los mejores profesionales saben cuándo aplicar control y cuándo
          soltar.
        </p>
        <div className="hibrido-ejemplos">
          {hibridoEjemplos.map((ejemplo, idx) => (
            <div key={idx} className="hibrido-ejemplo">
              <span className="ejemplo-icono">{ejemplo.icono}</span>
              <div>
                <strong>{ejemplo.texto.split(":")[0]}:</strong>{" "}
                {ejemplo.texto.split(":")[1]}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pregunta para debate */}
      <div className="debate-section fade-in-up delay-400">
        <h3>🗣️ Pregunta para reflexionar</h3>
        <div className="debate-card">
          <p className="debate-pregunta">
            "Si fueras líder de un equipo de ingenieros, ¿cómo equilibrarías la
            necesidad de
            <strong> control</strong> (calidad, plazos, seguridad) con la
            necesidad de
            <strong> autonomía</strong> (creatividad, innovación, motivación)?"
          </p>
          <div className="debate-opciones">
            {debateOpciones.map((opcion, idx) => (
              <div key={idx} className="opcion">
                <span className="opcion-icono">{opcion.icono}</span>
                <span>{opcion.texto}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Navegación */}
      <div className="aplicacion-navegacion fade-in-up delay-500">
        <Button variant="secondary" icon="←" onClick={() => navigate("/casos")}>
          Anterior: Casos Prácticos
        </Button>
        <Button variant="primary" icon="→" onClick={() => navigate("/ruleta")}>
          Siguiente: Ruleta
        </Button>
      </div>
    </div>
  );
}

export default Aplicacion;

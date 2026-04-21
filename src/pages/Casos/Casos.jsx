import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";
import Tooltip from "../../components/ui/Tooltip";
import {
  casos,
  andonPasos,
  microsoftTimeline,
  startupMetricas,
  hibridoContextos,
} from "./utils";
import "./Casos.css";

function Casos() {
  const navigate = useNavigate();
  const [casoActivo, setCasoActivo] = useState(1);
  const caso = casos.find((c) => c.id === casoActivo);

  return (
    <div className="page-casos">
      {/* Encabezado */}
      <div className="casos-header fade-in-up">
        <h1>💼 Casos Prácticos</h1>
        <p>Ejemplos reales de aplicación de Teoría X y Teoría Y</p>
      </div>

      {/* Selector de casos */}
      <div className="casos-selector fade-in-up delay-100">
        {casos.map((c) => (
          <button
            key={c.id}
            className={`caso-tab ${casoActivo === c.id ? "activo" : ""} ${c.color}`}
            onClick={() => setCasoActivo(c.id)}
          >
            <span className="caso-tab-icono">{c.icono}</span>
            <span className="caso-tab-titulo">{c.titulo}</span>
          </button>
        ))}
      </div>

      {/* Contenido del caso activo */}
      <div className="caso-contenido fade-in-up delay-200">
        <div className={`caso-card ${caso.color}`}>
          <div className="caso-header">
            <div className="caso-icono">{caso.icono}</div>
            <div className="caso-titulo">
              <h2>{caso.titulo}</h2>
              <p className="caso-resumen">{caso.resumen}</p>
            </div>
          </div>

          <div className="caso-body">
            <div className="caso-seccion">
              <h3>📖 La historia</h3>
              <p>{caso.descripcion}</p>
            </div>

            <div className="caso-seccion">
              <h3>💻 Aplicación a Ingeniería en Sistemas</h3>
              <p>{caso.aplicacionSoftware}</p>
            </div>

            <div className="caso-seccion leccion">
              <h3>🎯 Lección aprendida</h3>
              <p>{caso.leccion}</p>
            </div>

            <div className="caso-seccion teoria">
              <h3>📌 Teoría aplicada</h3>
              <p className={`teoria-badge ${caso.color}`}>{caso.teoria}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Caso extra: Toyota Andón */}
      {casoActivo === 1 && (
        <div className="caso-extra fade-in-up delay-300">
          <h3>🔧 ¿Cómo funciona el Sistema Andón de Toyota?</h3>
          <div className="andon-diagrama">
            {andonPasos.map((paso, idx) => (
              <React.Fragment key={idx}>
                <div className="andon-paso">
                  <span className="andon-icono">{paso.icono}</span>
                  <span>{paso.texto}</span>
                </div>
                {idx < andonPasos.length - 1 && (
                  <span className="andon-flecha">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
          <p className="andon-nota">
            <strong>En software:</strong> Cualquier developer puede hacer{" "}
            <Tooltip text="Detener el despliegue de código a producción">
              rollback
            </Tooltip>
            si detecta un bug grave, sin esperar aprobación de managers.
          </p>
        </div>
      )}

      {/* Caso extra: Microsoft timeline */}
      {casoActivo === 2 && (
        <div className="caso-extra fade-in-up delay-300">
          <h3>📅 La transformación de Microsoft</h3>
          <div className="microsoft-timeline">
            {microsoftTimeline.map((item, idx) => (
              <React.Fragment key={idx}>
                <div className={`timeline-punto ${item.color}`}>
                  <div className="timeline-fecha">{item.periodo}</div>
                  <div className="timeline-descripcion">
                    <strong>{item.titulo}</strong>
                    <p>{item.descripcion}</p>
                  </div>
                </div>
                {idx < microsoftTimeline.length - 1 && (
                  <div className="timeline-flecha">→</div>
                )}
              </React.Fragment>
            ))}
          </div>
          <p className="andon-nota">
            <strong>Resultado:</strong> Microsoft pasó de estar estancada a
            valer más de 3 billones de dólares.
          </p>
        </div>
      )}

      {/* Caso extra: Startup fallida */}
      {casoActivo === 3 && (
        <div className="caso-extra fade-in-up delay-300">
          <h3>📉 El costo del micro-management</h3>
          <div className="startup-grafico">
            {startupMetricas.map((metrica, idx) => (
              <div key={idx} className="grafico-barra">
                <span className="grafico-label">{metrica.label}</span>
                <div className="barra-container">
                  <div
                    className="barra roja"
                    style={{
                      width: `${Math.min(Math.abs(metrica.valor), 100)}%`,
                    }}
                  ></div>
                  <span className="grafico-valor">{metrica.cambio}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="andon-nota">
            <strong>Conclusión:</strong> La empresa cerró su división de
            tecnología 8 meses después.
          </p>
        </div>
      )}

      {/* Caso extra: Modelo híbrido */}
      {casoActivo === 4 && (
        <div className="caso-extra fade-in-up delay-300">
          <h3>⚖️ ¿Cuándo aplicar cada teoría?</h3>
          <div className="hibrido-tabla">
            <div className="hibrido-fila header">
              <span>Contexto / Rol</span>
              <span>Enfoque recomendado</span>
              <span>Por qué</span>
            </div>
            {hibridoContextos.map((item, idx) => (
              <div key={idx} className="hibrido-fila">
                <span>{item.contexto}</span>
                <span
                  className={
                    item.enfoque.includes("Teoría X")
                      ? "x"
                      : item.enfoque.includes("Teoría Y")
                        ? "y"
                        : "hibrido"
                  }
                >
                  {item.enfoque}
                </span>
                <span>{item.razon}</span>
              </div>
            ))}
          </div>
          <p className="andon-nota">
            <strong>💡 La clave:</strong> No es elegir un bando. Es saber{" "}
            <strong>cuándo usar cada filtro</strong>.
          </p>
        </div>
      )}

      {/* Navegación */}
      <div className="casos-navegacion fade-in-up delay-400">
        <Button
          variant="secondary"
          icon="←"
          onClick={() => navigate("/comparativa")}
        >
          Anterior: Comparativa
        </Button>
        <Button
          variant="primary"
          icon="→"
          onClick={() => navigate("/aplicacion")}
        >
          Siguiente: Aplicación
        </Button>
      </div>
    </div>
  );
}

export default Casos;

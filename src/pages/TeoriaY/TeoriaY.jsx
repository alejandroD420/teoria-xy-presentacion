import React from "react";
import { useNavigate } from "react-router-dom";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Tooltip from "../../components/ui/Tooltip";
import {
  supuestos,
  aplicacionesBase,
  tiposDeJefeY,
  ejemplosCotidianosY,
  empresasY,
  beneficios,
} from "./utils";
import "./TeoriaY.css";

function TeoriaY() {
  const navigate = useNavigate();

  // Función para renderizar consecuencia con tooltips
  const renderConsecuencia = (app) => {
    if (app.tieneOwnership) {
      return (
        <>
          Aprendizaje continuo,{" "}
          <Tooltip text="Sentido de pertenencia sobre el código o proyecto. Cuando un dev siente que el producto es suyo, se esfuerza más.">
            ownership
          </Tooltip>{" "}
          compartido
        </>
      );
    } else if (app.tieneBurnout) {
      return (
        <>
          Crecimiento profesional,{" "}
          <Tooltip text="Agotamiento extremo físico y emocional por estrés laboral crónico. Bajo Teoría Y se reduce significativamente.">
            burnout
          </Tooltip>{" "}
          reducido
        </>
      );
    } else if (app.tienePerdidaTalento) {
      return (
        <>
          Alta retención,{" "}
          <Tooltip text="Cuando los mejores empleados se van porque no soportan el ambiente. Bajo Teoría Y, el talento se queda.">
            pérdida de talento
          </Tooltip>{" "}
          reducida
        </>
      );
    } else {
      return app.consecuenciaTexto;
    }
  };

  return (
    <div className="page-teoria-y">
      {/* Encabezado */}
      <div className="teoria-y-header fade-in-up">
        <h1>🌟 Teoría Y</h1>
        <p>El enfoque moderno de confianza y autonomía</p>
      </div>

      {/* Los 4 supuestos */}
      <div className="teoria-y-section fade-in-up delay-100">
        <h2>📜 Los 4 Supuestos Fundamentales</h2>
        <div className="supuestos-grid">
          {supuestos.map((supuesto) => (
            <Card key={supuesto.id} variant="y" className="supuesto-card">
              <div className="supuesto-icono">{supuesto.icono}</div>
              <h3>{supuesto.titulo}</h3>
              <Tooltip text={supuesto.tooltip}>
                <p className="supuesto-texto">"{supuesto.texto}"</p>
              </Tooltip>
              <div className="supuesto-aplicacion">
                <span className="aplicacion-label">Aplicación:</span>
                <p>{supuesto.aplicacion}</p>
              </div>
              <div className="supuesto-tipo-jefe">
                <span className="tipo-jefe-label">
                  👔 Tipo de jefe asociado:
                </span>
                <p>{supuesto.tipoJefe}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Tipos de jefe Teoría Y */}
      <div className="teoria-y-section fade-in-up delay-150">
        <h2>👔 Tipos de Jefe Teoría Y</h2>
        <div className="tipos-jefe-grid">
          {tiposDeJefeY.map((tipo, index) => (
            <div key={index} className="tipo-jefe-card">
              <div className="tipo-jefe-header">
                <span className="tipo-icono">{tipo.icono}</span>
                <div>
                  <h3>{tipo.tipo}</h3>
                  <span className="supuesto-asociado">
                    {tipo.supuestoAsociado}
                  </span>
                </div>
              </div>
              <div className="tipo-caracteristicas">
                {tipo.caracteristicas.map((c, i) => (
                  <span key={i} className="caracteristica-badge">
                    {c}
                  </span>
                ))}
              </div>
              <div className="tipo-experiencia">
                <strong>😊 Cómo es tenerlo:</strong>
                <p>{tipo.comoEsTenerlo}</p>
              </div>
              <div className="tipo-manejo">
                <strong>💡 Cómo manejarlo:</strong>
                <p>{tipo.comoManejarlo}</p>
              </div>
              <div className="tipo-ejemplo">
                <strong>📖 Ejemplo vivido:</strong>
                <p>{tipo.ejemploVivido}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ejemplos en la Vida Cotidiana */}
      <div className="teoria-y-section fade-in-up delay-175">
        <h2>🏠 Ejemplos en la Vida Cotidiana</h2>
        <div className="ejemplos-cotidianos-grid">
          {ejemplosCotidianosY.map((ejemplo, index) => (
            <div key={index} className="ejemplo-card">
              <div className="ejemplo-ambito">{ejemplo.ambito}</div>
              <div className="ejemplo-situacion">
                <strong>Situación:</strong> {ejemplo.situacion}
              </div>
              <div className="ejemplo-conducta">
                <strong>Conducta Teoría Y:</strong> {ejemplo.conductaY}
              </div>
              <div className="ejemplo-efecto">
                <strong>Efecto:</strong> {ejemplo.efecto}
              </div>
              <div className="ejemplo-consejo">
                <strong>💡 Consejo:</strong> {ejemplo.consejo}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Aplicación en Ingeniería en Sistemas */}
      <div className="teoria-y-section fade-in-up delay-200">
        <h2>💻 Aplicación en Ingeniería en Sistemas</h2>
        <div className="tabla-aplicaciones">
          <div className="tabla-header">
            <span>Área</span>
            <span>Ejemplo</span>
            <span>Consecuencia</span>
          </div>
          {aplicacionesBase.map((app, index) => (
            <div key={index} className="tabla-fila">
              <span className="area">{app.area}</span>
              <Tooltip text={app.tooltip}>
                <span className="ejemplo">{app.ejemplo}</span>
              </Tooltip>
              <span className="consecuencia">{renderConsecuencia(app)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Empresas que aplican Teoría Y */}
      <div className="teoria-y-section fade-in-up delay-225">
        <h2>🏢 Empresas que Aplican Teoría Y</h2>
        <div className="empresas-grid">
          {empresasY.map((empresa, index) => (
            <div key={index} className="empresa-card">
              <div className="empresa-icono">{empresa.icono}</div>
              <h4>{empresa.nombre}</h4>
              <p className="empresa-practica">{empresa.practica}</p>
              <p className="empresa-resultado">{empresa.resultado}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Beneficios */}
      <div className="teoria-y-section fade-in-up delay-250">
        <h2>📊 Beneficios en Equipos de Software</h2>
        <div className="beneficios-grid">
          {beneficios.map((beneficio, index) => (
            <div key={index} className="beneficio-card">
              <div className="beneficio-icono">{beneficio.icono}</div>
              <div className="beneficio-info">
                <h4>{beneficio.label}</h4>
                <div className="barra-container">
                  <div
                    className="barra-verde"
                    style={{ width: `${beneficio.valor}%` }}
                  ></div>
                </div>
                <p className="beneficio-valor">+{beneficio.valor}%</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reflexión */}
      <div className="teoria-y-section fade-in-up delay-300">
        <div className="reflexion-card">
          <div className="reflexion-icono">💭</div>
          <div className="reflexion-contenido">
            <h3>¿Qué tipo de líder quieres ser?</h3>
            <p>
              La Teoría Y no es solo para jefes.{" "}
              <strong>Cualquiera puede aplicarla:</strong>
              <br />- Con tus compañeros de equipo
              <br />- Con tus alumnos (si enseñas)
              <br />- Con tus hijos
              <br />- Contigo mismo
            </p>
            <p className="reflexion-pregunta">
              La confianza genera confianza. La autonomía genera
              responsabilidad.
              <br />
              <small>Empieza hoy: confía más, controla menos.</small>
            </p>
          </div>
        </div>
      </div>

      {/* Navegación */}
      <div className="teoria-y-navegacion fade-in-up delay-400">
        <Button
          variant="secondary"
          icon="←"
          onClick={() => navigate("/teoria-x")}
        >
          Anterior: Teoría X
        </Button>
        <Button
          variant="primary"
          icon="→"
          onClick={() => navigate("/comparativa")}
        >
          Siguiente: Comparativa
        </Button>
      </div>
    </div>
  );
}

export default TeoriaY;

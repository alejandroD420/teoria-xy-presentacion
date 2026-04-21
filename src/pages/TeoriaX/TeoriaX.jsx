import React from "react";
import { useNavigate } from "react-router-dom";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Tooltip from "../../components/ui/Tooltip";
import {
  supuestos,
  aplicaciones,
  tiposDeJefeX,
  ejemplosCotidianos,
  empresasX,
  consecuencias,
} from "./utils";
import "./TeoriaX.css";

function TeoriaX() {
  const navigate = useNavigate();

  return (
    <div className="page-teoria-x">
      {/* Encabezado */}
      <div className="teoria-x-header fade-in-up">
        <h1>⚠️ Teoría X</h1>
        <p>El enfoque tradicional de control y desconfianza</p>
      </div>

      {/* Los 4 supuestos */}
      <div className="teoria-x-section fade-in-up delay-100">
        <h2>📜 Los 4 Supuestos Fundamentales</h2>
        <div className="supuestos-grid">
          {supuestos.map((supuesto) => (
            <Card key={supuesto.id} variant="x" className="supuesto-card">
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

      {/* Tipos de jefe Teoría X */}
      <div className="teoria-x-section fade-in-up delay-150">
        <h2>👔 Tipos de Jefe Teoría X</h2>
        <div className="tipos-jefe-grid">
          {tiposDeJefeX.map((tipo, index) => (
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
                <strong>😰 Cómo es tenerlo:</strong>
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
      <div className="teoria-x-section fade-in-up delay-175">
        <h2>🏠 Ejemplos en la Vida Cotidiana</h2>
        <div className="ejemplos-cotidianos-grid">
          {ejemplosCotidianos.map((ejemplo, index) => (
            <div key={index} className="ejemplo-card">
              <div className="ejemplo-ambito">{ejemplo.ambito}</div>
              <div className="ejemplo-situacion">
                <strong>Situación:</strong> {ejemplo.situacion}
              </div>
              <div className="ejemplo-conducta">
                <strong>Conducta Teoría X:</strong> {ejemplo.conductaX}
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
      <div className="teoria-x-section fade-in-up delay-200">
        <h2>💻 Aplicación en Ingeniería en Sistemas</h2>
        <div className="tabla-aplicaciones">
          <div className="tabla-header">
            <span>Área</span>
            <span>Ejemplo</span>
            <span>Consecuencia</span>
          </div>
          {aplicaciones.map((app, index) => (
            <div key={index} className="tabla-fila">
              <span className="area">{app.area}</span>
              <Tooltip text={app.tooltip}>
                <span className="ejemplo">{app.ejemplo}</span>
              </Tooltip>
              <span className="consecuencia">{app.consecuencia}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Empresas que aplican Teoría X */}
      <div className="teoria-x-section fade-in-up delay-225">
        <h2>🏢 Empresas que aplican Teoría X</h2>
        <div className="empresas-x-grid">
          {empresasX.map((empresa, index) => (
            <div key={index} className="empresa-x-card">
              <div className="empresa-x-icono">{empresa.icono}</div>
              <h4>{empresa.nombre}</h4>
              <p className="empresa-x-practica">{empresa.practica}</p>
              <p className="empresa-x-contexto">{empresa.contexto}</p>
              <p className="empresa-x-leccion">{empresa.leccion}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Consecuencias */}
      <div className="teoria-x-section fade-in-up delay-250">
        <h2>📊 Consecuencias en Equipos de Software</h2>
        <div className="consecuencias-grid">
          {consecuencias.map((cons, index) => (
            <div key={index} className={`consecuencia-card ${cons.color}`}>
              <div className="consecuencia-icono">{cons.icono}</div>
              <div className="consecuencia-info">
                <h4>{cons.label}</h4>
                <div className="barra-container">
                  <div
                    className="barra"
                    style={{ width: `${Math.min(Math.abs(cons.valor), 100)}%` }}
                  ></div>
                </div>
                <p className="consecuencia-valor">
                  {cons.valor > 0 ? `+${cons.valor}%` : `${cons.valor}%`}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reflexión */}
      <div className="teoria-x-section fade-in-up delay-300">
        <div className="reflexion-card">
          <div className="reflexion-icono">🤔</div>
          <div className="reflexion-contenido">
            <h3>¿Te suena familiar?</h3>
            <p>
              Si has tenido un jefe que revisaba hasta los espacios en blanco de
              tu código, que medía horas tecleadas o que no confiaba en el
              trabajo remoto...
              <strong> ¡Has vivido la Teoría X!</strong>
            </p>
          </div>
        </div>
      </div>

      {/* Navegación */}
      <div className="teoria-x-navegacion fade-in-up delay-400">
        <Button
          variant="secondary"
          icon="←"
          onClick={() => navigate("/fundamentos")}
        >
          Anterior: Fundamentos
        </Button>
        <Button
          variant="primary"
          icon="→"
          onClick={() => navigate("/teoria-y")}
        >
          Siguiente: Teoría Y
        </Button>
      </div>
    </div>
  );
}

export default TeoriaX;

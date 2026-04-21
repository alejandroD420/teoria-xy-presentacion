import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";
import Tooltip from "../../components/ui/Tooltip";
import {
  comparativas,
  lideresX,
  lideresY,
  lideresHibridos,
  fraseMcGregor,
} from "./utils";
import "./Comparativa.css";

function Comparativa() {
  const navigate = useNavigate();
  const [modoComparacion, setModoComparacion] = useState("ambos"); // 'x', 'y', 'ambos'

  const filtrarDimensiones = () => {
    if (modoComparacion === "x") {
      return comparativas.filter((_, index) => index % 2 === 0);
    }
    if (modoComparacion === "y") {
      return comparativas.filter((_, index) => index % 2 === 1);
    }
    return comparativas;
  };

  const renderYContent = (item) => {
    if (item.yConTooltip) {
      return (
        <>
          Cultura del aprendizaje.{" "}
          <Tooltip text="Análisis de errores sin buscar culpables. Se aprende del error.">
            Blameless Post-Mortem
          </Tooltip>
        </>
      );
    }
    return item.y;
  };

  return (
    <div className="page-comparativa">
      {/* Encabezado */}
      <div className="comparativa-header fade-in-up">
        <h1>⚔️ Tabla Comparativa</h1>
        <p>Enfrentamiento visual entre Teoría X y Teoría Y</p>
      </div>

      {/* Selector de modo */}
      <div className="comparativa-modos fade-in-up delay-50">
        <button
          className={`modo-btn ${modoComparacion === "ambos" ? "activo" : ""}`}
          onClick={() => setModoComparacion("ambos")}
        >
          🔄 Ver ambas
        </button>
        <button
          className={`modo-btn x ${modoComparacion === "x" ? "activo" : ""}`}
          onClick={() => setModoComparacion("x")}
        >
          ⚠️ Solo Teoría X
        </button>
        <button
          className={`modo-btn y ${modoComparacion === "y" ? "activo" : ""}`}
          onClick={() => setModoComparacion("y")}
        >
          🌟 Solo Teoría Y
        </button>
      </div>

      {/* Tabla comparativa */}
      <div className="comparativa-tabla-container fade-in-up delay-100">
        <div className="comparativa-tabla">
          {/* Cabecera */}
          <div className="tabla-row header">
            <div className="celda dimension">Dimensión</div>
            {(modoComparacion === "ambos" || modoComparacion === "x") && (
              <div className="celda teoria-x">
                <span className="teoria-x-icono">⚠️</span>
                Teoría X
              </div>
            )}
            {(modoComparacion === "ambos" || modoComparacion === "y") && (
              <div className="celda teoria-y">
                <span className="teoria-y-icono">🌟</span>
                Teoría Y
              </div>
            )}
          </div>

          {/* Filas */}
          {filtrarDimensiones().map((item, index) => (
            <div
              key={index}
              className="tabla-row fade-in-up"
              style={{ animationDelay: `${0.1 + index * 0.02}s` }}
            >
              <div className="celda dimension">
                <Tooltip text={item.tooltip}>
                  <span className="dimension-texto">{item.dimension}</span>
                </Tooltip>
              </div>
              {(modoComparacion === "ambos" || modoComparacion === "x") && (
                <div className="celda teoria-x-contenido">
                  <span className="contenido-icono">❌</span>
                  {item.x}
                </div>
              )}
              {(modoComparacion === "ambos" || modoComparacion === "y") && (
                <div className="celda teoria-y-contenido">
                  <span className="contenido-icono">✅</span>
                  {renderYContent(item)}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Frase célebre de McGregor */}
      <div className="frase-mcgregor fade-in-up delay-200">
        <div className="frase-contenido">
          <span className="frase-comillas">"</span>
          <p className="frase-texto">{fraseMcGregor.texto}</p>
          <p className="frase-autor">— {fraseMcGregor.autor}</p>
        </div>
      </div>

      {/* Grandes Líderes */}
      <div className="grandes-lideres fade-in-up delay-250">
        <h2>👑 Grandes Líderes y sus estilos</h2>
        <p className="lideres-intro">
          La historia nos muestra que no hay un solo estilo "correcto". Grandes
          líderes han triunfado con enfoques muy diferentes.
        </p>

        {/* Líderes Teoría X */}
        <div className="lideres-categoria">
          <h3 className="categoria-titulo x">
            <span className="categoria-icono">⚠️</span>
            Líderes con tendencia Teoría X
            <span className="categoria-nota">
              Control, disciplina, resultados a toda costa
            </span>
          </h3>
          <div className="lideres-grid">
            {lideresX.map((lider, idx) => (
              <div key={idx} className="lider-card x">
                <div className="lider-icono">{lider.icono}</div>
                <h4>{lider.nombre}</h4>
                <p className="lider-cargo">{lider.cargo}</p>
                <p className="lider-frase">"{lider.frase}"</p>
                <div className="lider-analisis">
                  <strong>Estilo Teoría X:</strong> {lider.analisis}
                </div>
                <div className="lider-resultado">
                  <strong>Resultado:</strong> {lider.resultado}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Líderes Teoría Y */}
        <div className="lideres-categoria">
          <h3 className="categoria-titulo y">
            <span className="categoria-icono">🌟</span>
            Líderes con tendencia Teoría Y
            <span className="categoria-nota">
              Confianza, propósito, desarrollo humano
            </span>
          </h3>
          <div className="lideres-grid">
            {lideresY.map((lider, idx) => (
              <div key={idx} className="lider-card y">
                <div className="lider-icono">{lider.icono}</div>
                <h4>{lider.nombre}</h4>
                <p className="lider-cargo">{lider.cargo}</p>
                <p className="lider-frase">"{lider.frase}"</p>
                <div className="lider-analisis">
                  <strong>Estilo Teoría Y:</strong> {lider.analisis}
                </div>
                <div className="lider-resultado">
                  <strong>Resultado:</strong> {lider.resultado}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Líderes Híbridos */}
        <div className="lideres-categoria destacado">
          <h3 className="categoria-titulo hibrido">
            <span className="categoria-icono">⚡</span>
            Líderes que dominan AMBAS teorías
            <span className="categoria-nota">
              Saben cuándo controlar y cuándo confiar. ¡Los mejores!
            </span>
          </h3>
          <div className="lideres-grid-hibrido">
            {lideresHibridos.map((lider, idx) => (
              <div key={idx} className="lider-card hibrido">
                <div className="lider-icono-grande">{lider.icono}</div>
                <h4>{lider.nombre}</h4>
                <p className="lider-cargo">{lider.cargo}</p>
                <div className="lider-hibrido-analisis">
                  <div className="hibrido-x">
                    <strong>⚠️ Teoría X:</strong> {lider.analisisX}
                  </div>
                  <div className="hibrido-y">
                    <strong>🌟 Teoría Y:</strong> {lider.analisisY}
                  </div>
                </div>
                <div className="lider-leccion">
                  <strong>🎯 Lección:</strong> {lider.leccion}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Resumen final */}
        <div className="resumen-lideres">
          <div className="resumen-icono">💎</div>
          <div className="resumen-contenido">
            <h4>La verdadera maestría del liderazgo</h4>
            <p>
              <strong>No existe un "mejor" estilo.</strong> Existe el{" "}
              <strong>estilo adecuado para cada contexto</strong>.
              <br />
              <br />
              Los líderes extraordinarios no se casan con una sola teoría.
              <strong>
                Saben cuándo aplicar Teoría X (control, disciplina, estándares
                altos)
              </strong>{" "}
              y{" "}
              <strong>
                cuándo aplicar Teoría Y (confianza, autonomía, propósito)
              </strong>
              .
              <br />
              <br />
              La clave está en leer el contexto, la tarea y la persona.
            </p>
          </div>
        </div>
      </div>

      {/* Conclusión interactiva */}
      <div className="conclusion-interactiva fade-in-up delay-300">
        <h3>🎯 ¿Qué tipo de líder eres (o quieres ser)?</h3>
        <div className="conclusion-botones">
          <div className="conclusion-card x">
            <div className="conclusion-icono">⚠️</div>
            <h4>Teoría X</h4>
            <p>Control, desconfianza, micro-management</p>
            <p className="conclusion-nota">
              Útil en contextos de alta seguridad o procesos repetitivos
            </p>
          </div>
          <div className="conclusion-card y">
            <div className="conclusion-icono">🌟</div>
            <h4>Teoría Y</h4>
            <p>Confianza, autonomía, propósito</p>
            <p className="conclusion-nota">
              Ideal para entornos creativos, innovación y talento calificado
            </p>
          </div>
        </div>
        <div className="conclusion-final">
          <p>
            <strong>💡 La respuesta sabia:</strong> No se trata de elegir un
            bando. Se trata de saber <strong>cuándo aplicar cada filtro</strong>{" "}
            según el contexto, la tarea y la persona.
          </p>
          <p className="conclusion-ejemplo">
            Ejemplo: Para un equipo de <strong>soporte técnico N1</strong>,
            quizás necesites más Teoría X (métricas, protocolos). Para un equipo
            de <strong>desarrollo R&D</strong>, necesitas Teoría Y (libertad,
            creatividad).
          </p>
        </div>
      </div>

      {/* Navegación */}
      <div className="comparativa-navegacion fade-in-up delay-400">
        <Button
          variant="secondary"
          icon="←"
          onClick={() => navigate("/teoria-y")}
        >
          Anterior: Teoría Y
        </Button>
        <Button variant="primary" icon="→" onClick={() => navigate("/casos")}>
          Siguiente: Casos Prácticos
        </Button>
      </div>
    </div>
  );
}

export default Comparativa;

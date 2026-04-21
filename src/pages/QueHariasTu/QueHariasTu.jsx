import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";
import {
  dilemas,
  coloresEquipos,
  mensajesEvaluacion,
  mensajeFinal,
} from "./utils";
import "./QueHariasTu.css";

function QueHariasTu() {
  const navigate = useNavigate();

  // Estado del juego
  const [configurando, setConfigurando] = useState(true);
  const [numEquipos, setNumEquipos] = useState(4);
  const [equipos, setEquipos] = useState([]);
  const [dilemaActual, setDilemaActual] = useState(0);
  const [equipoActual, setEquipoActual] = useState(null);
  const [mostrandoEvaluacion, setMostrandoEvaluacion] = useState(false);
  const [evaluacion, setEvaluacion] = useState(null);
  const [juegoTerminado, setJuegoTerminado] = useState(false);
  const [dilemasRespondidos, setDilemasRespondidos] = useState([]);

  const inicializarJuego = () => {
    const nuevosEquipos = [];
    for (let i = 0; i < numEquipos; i++) {
      const colorInfo = coloresEquipos[i % coloresEquipos.length];
      nuevosEquipos.push({
        id: i + 1,
        nombre: `Equipo ${i + 1}`,
        nombrePersonalizado: "",
        puntos: 0,
        respondedor: false,
        ...colorInfo,
      });
    }
    setEquipos(nuevosEquipos);
    setConfigurando(false);
    setDilemaActual(0);
    setDilemasRespondidos([]);
    setJuegoTerminado(false);
    setEquipoActual(null);
  };

  const actualizarNombreEquipo = (id, nuevoNombre) => {
    setEquipos((prev) =>
      prev.map((eq) =>
        eq.id === id
          ? {
              ...eq,
              nombrePersonalizado: nuevoNombre.toUpperCase(),
              nombre: nuevoNombre.toUpperCase() || `Equipo ${eq.id}`,
            }
          : eq,
      ),
    );
  };

  const seleccionarEquipoParaDilema = (equipo) => {
    setEquipos((prev) =>
      prev.map((eq) =>
        eq.id === equipo.id ? { ...eq, respondedor: true } : eq,
      ),
    );
    setEquipoActual(equipo);
  };

  const evaluarRespuesta = (puntaje) => {
    if (equipoActual) {
      setEquipos((prev) =>
        prev.map((eq) =>
          eq.id === equipoActual.id
            ? { ...eq, puntos: eq.puntos + puntaje, respondedor: false }
            : eq,
        ),
      );
      setDilemasRespondidos([...dilemasRespondidos, dilemaActual]);
    }

    setEvaluacion({ puntaje, mensaje: mensajesEvaluacion[puntaje] });
    setMostrandoEvaluacion(true);
  };

  const siguienteDilema = () => {
    setMostrandoEvaluacion(false);
    setEvaluacion(null);
    setEquipoActual(null);

    const siguienteIndex = dilemaActual + 1;

    if (siguienteIndex >= dilemas.length) {
      setJuegoTerminado(true);
    } else {
      setDilemaActual(siguienteIndex);
    }
  };

  const reiniciarJuego = () => {
    setConfigurando(true);
    setJuegoTerminado(false);
    setEquipos([]);
    setDilemaActual(0);
    setDilemasRespondidos([]);
    setEquipoActual(null);
    setEvaluacion(null);
  };

  const obtenerPodio = () => {
    return [...equipos].sort((a, b) => b.puntos - a.puntos);
  };

  const podio = obtenerPodio();
  const dilema = dilemas[dilemaActual];

  return (
    <div className="page-queharias">
      <div className="qh-header">
        <h1>🎭 ¿Qué harías tú?</h1>
        <p>8 dilemas reales para poner a prueba tu liderazgo</p>
      </div>

      {/* Configuración inicial */}
      {configurando && (
        <div className="configuracion-juego">
          <h2>📝 Configuración del juego</h2>

          <div className="config-num-equipos">
            <label>¿Cuántos equipos participan?</label>
            <div className="num-equipos-selector">
              {[2, 3, 4, 5, 6, 7, 8].map((num) => (
                <button
                  key={num}
                  className={`num-btn ${numEquipos === num ? "activo" : ""}`}
                  onClick={() => setNumEquipos(num)}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>

          <div className="equipos-nombres">
            <h3>Nombres de los equipos</h3>
            <div className="nombres-grid">
              {Array.from({ length: numEquipos }).map((_, i) => (
                <div key={i} className="nombre-input-equipo">
                  <span className="equipo-icono">
                    {coloresEquipos[i % coloresEquipos.length].icono}
                  </span>
                  <input
                    type="text"
                    placeholder={`Equipo ${i + 1}`}
                    onChange={(e) =>
                      actualizarNombreEquipo(i + 1, e.target.value)
                    }
                    maxLength={20}
                  />
                </div>
              ))}
            </div>
          </div>

          <button className="btn-iniciar-juego" onClick={inicializarJuego}>
            🎮 ¡Comenzar juego!
          </button>
        </div>
      )}

      {/* Juego en curso */}
      {!configurando && !juegoTerminado && equipoActual === null && (
        <div className="seleccion-equipo">
          <h2>
            🎯 Dilema {dilemaActual + 1} de {dilemas.length}
          </h2>
          <div className="dilema-preview">
            <h3>{dilema.titulo}</h3>
            <p>{dilema.situacion}</p>
          </div>
          <h3>🤔 ¿Qué equipo responde este dilema?</h3>
          <div className="equipos-botones">
            {equipos.map((equipo) => (
              <button
                key={equipo.id}
                className="btn-equipo-dilema"
                style={{ backgroundColor: equipo.color }}
                onClick={() => seleccionarEquipoParaDilema(equipo)}
              >
                {equipo.icono} {equipo.nombre}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Dilema actual con el equipo seleccionado */}
      {!configurando &&
        !juegoTerminado &&
        equipoActual !== null &&
        !mostrandoEvaluacion && (
          <div className="dilema-activo">
            <div className="dilema-card">
              <div className="dilema-header">
                <span className="dilema-icono">🎭</span>
                <h2>{dilema.titulo}</h2>
              </div>
              <div className="dilema-situacion">
                <strong>📖 Situación:</strong>
                <p>{dilema.situacion}</p>
              </div>
              <div className="dilema-preguntas">
                <strong>❓ Preguntas para responder:</strong>
                <ul>
                  {dilema.preguntas.map((p, idx) => (
                    <li key={idx}>{p}</li>
                  ))}
                </ul>
              </div>
              <div
                className="equipo-turno"
                style={{ backgroundColor: equipoActual.bg }}
              >
                <span className="turno-icono">{equipoActual.icono}</span>
                <span className="turno-nombre">{equipoActual.nombre}</span>
                <span className="turno-texto">¡Es tu turno!</span>
              </div>
            </div>

            <div className="evaluacion-panel">
              <h3>📊 Evalúa la respuesta del equipo:</h3>
              <div className="puntaje-botones">
                <button
                  className="puntaje-excelente"
                  onClick={() => evaluarRespuesta(3)}
                >
                  🌟 Excelente (3 pts) - Aplica Teoría Y
                </button>
                <button
                  className="puntaje-bueno"
                  onClick={() => evaluarRespuesta(2)}
                >
                  👍 Bueno (2 pts) - Parcialmente Teoría Y
                </button>
                <button
                  className="puntaje-regular"
                  onClick={() => evaluarRespuesta(1)}
                >
                  📚 Regular (1 pt) - Tendencia Teoría X
                </button>
              </div>
            </div>
          </div>
        )}

      {/* Evaluación */}
      {mostrandoEvaluacion && (
        <div className="evaluacion-modal">
          <div
            className={`evaluacion-contenido ${evaluacion.puntaje === 3 ? "excelente" : evaluacion.puntaje === 2 ? "bueno" : "regular"}`}
          >
            <span className="evaluacion-emoji">
              {evaluacion.puntaje === 3
                ? "🎉"
                : evaluacion.puntaje === 2
                  ? "👍"
                  : "📚"}
            </span>
            <h3>{evaluacion.mensaje}</h3>
            <p className="puntos-obtenidos">
              +{evaluacion.puntaje} puntos para {equipoActual?.nombre}
            </p>
            <button onClick={siguienteDilema}>
              {dilemaActual + 1 >= dilemas.length
                ? "🏆 Ver podio final"
                : "➡️ Siguiente dilema"}
            </button>
          </div>
        </div>
      )}

      {/* Podio en vivo durante el juego */}
      {!configurando && !juegoTerminado && (
        <div className="podio-vivo">
          <h3>🏆 Puntuación actual</h3>
          <div className="puntuacion-lista">
            {podio.map((eq, idx) => (
              <div
                key={eq.id}
                className={`puntuacion-item ${idx === 0 ? "lider" : ""}`}
              >
                <span className="puntuacion-posicion">
                  {idx === 0 ? "👑" : `${idx + 1}º`}
                </span>
                <span className="puntuacion-equipo">
                  {eq.icono} {eq.nombre}
                </span>
                <span className="puntuacion-puntos">{eq.puntos} pts</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Podio final */}
      {juegoTerminado && (
        <div className="final-podio">
          <div className="confeti-animado">🏆 🎉 🎊 👏 🎊 🎉 🏆</div>
          <h2>🏆 PODIO FINAL</h2>

          <div className="podio-principal">
            {podio[0] && (
              <div className="campeon-card">
                <div className="corona">👑</div>
                <div
                  className="campeon-icono"
                  style={{ backgroundColor: podio[0].bg }}
                >
                  {podio[0].icono}
                </div>
                <div className="campeon-nombre">{podio[0].nombre}</div>
                <div className="campeon-puntos">{podio[0].puntos} puntos</div>
                <div className="campeon-medalla">🥇 PRIMER LUGAR</div>
              </div>
            )}
          </div>

          <div className="otros-puestos">
            {podio.slice(1, 4).map((eq, idx) => (
              <div key={eq.id} className="otro-puesto">
                <div className="otro-medalla">{idx === 0 ? "🥈" : "🥉"}</div>
                <div className="otro-icono">{eq.icono}</div>
                <div className="otro-nombre">{eq.nombre}</div>
                <div className="otro-puntos">{eq.puntos} pts</div>
              </div>
            ))}
          </div>

          <div className="ranking-completo-final">
            <h3>📊 Ranking completo</h3>
            {podio.map((eq, idx) => (
              <div key={eq.id} className="ranking-fila-final">
                <span className="rank-pos">{idx + 1}º</span>
                <span className="rank-equipo">
                  {eq.icono} {eq.nombre}
                </span>
                <span className="rank-puntos">{eq.puntos} puntos</span>
              </div>
            ))}
          </div>

          <div className="mensaje-final">
            <p>{mensajeFinal.titulo}</p>
            <p>{mensajeFinal.subtitulo}</p>
            <p>{mensajeFinal.consejo}</p>
          </div>

          <button className="btn-reiniciar" onClick={reiniciarJuego}>
            🔄 Jugar de nuevo
          </button>
        </div>
      )}

      {/* Navegación */}
      <div className="qh-navegacion">
        <Button
          variant="secondary"
          icon="←"
          onClick={() => navigate("/ruleta")}
        >
          Anterior: Ruleta
        </Button>
        <Button
          variant="primary"
          icon="→"
          onClick={() => navigate("/agradecimientos")}
        >
          Siguiente: Agradecimientos
        </Button>
      </div>
    </div>
  );
}

export default QueHariasTu;

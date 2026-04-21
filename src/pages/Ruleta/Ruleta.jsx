import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";
import { retosBase, coloresEquipos } from "./utils";
import "./Ruleta.css";

function Ruleta() {
  const navigate = useNavigate();

  // Estado del juego
  const [equipos, setEquipos] = useState([]);
  const [retosDisponibles, setRetosDisponibles] = useState([]);
  const [retosEliminados, setRetosEliminados] = useState([]);
  const [configurando, setConfigurando] = useState(true);
  const [numEquipos, setNumEquipos] = useState(4);
  const [nombresEquipos, setNombresEquipos] = useState({});

  // Estado del turno actual
  const [girandoEquipo, setGirandoEquipo] = useState(false);
  const [girandoReto, setGirandoReto] = useState(false);
  const [equipoActual, setEquipoActual] = useState(null);
  const [retoActual, setRetoActual] = useState(null);
  const [mostrandoResultado, setMostrandoResultado] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [resultadoRespuesta, setResultadoRespuesta] = useState(null);
  const [juegoTerminado, setJuegoTerminado] = useState(false);
  const [desempate, setDesempate] = useState(false);

  const inicializarJuego = () => {
    const nuevosEquipos = [];
    for (let i = 0; i < numEquipos; i++) {
      const colorInfo = coloresEquipos[i % coloresEquipos.length];
      const nombrePersonalizado = nombresEquipos[i + 1] || `Equipo ${i + 1}`;
      nuevosEquipos.push({
        id: i + 1,
        nombre: nombrePersonalizado.toUpperCase(),
        vidas: 3,
        puntos: 0,
        ...colorInfo,
      });
    }
    setEquipos(nuevosEquipos);
    setRetosDisponibles([...retosBase]);
    setRetosEliminados([]);
    setConfigurando(false);
    setMensaje(`🎮 ¡Juego iniciado! ${numEquipos} equipos, 3 vidas cada uno.`);
  };

  const actualizarNombreEquipo = (id, nombre) => {
    setNombresEquipos((prev) => ({ ...prev, [id]: nombre.toUpperCase() }));
  };

  const girarEquipo = () => {
    if (girandoEquipo) return;
    const equiposConVidas = equipos.filter((eq) => eq.vidas > 0);
    if (equiposConVidas.length === 0) {
      terminarJuego();
      return;
    }

    setGirandoEquipo(true);
    setEquipoActual(null);
    setMensaje("🎲 ¡Girando ruleta de equipos!");

    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * equiposConVidas.length);
      const seleccionado = equiposConVidas[randomIndex];
      setEquipoActual(seleccionado);
      setGirandoEquipo(false);
      setMensaje(
        `🎉 ¡${seleccionado.icono} ${seleccionado.nombre} seleccionado! Le quedan ${seleccionado.vidas} vidas.`,
      );
    }, 1500);
  };

  const girarReto = () => {
    if (girandoReto || !equipoActual || retosDisponibles.length === 0) return;

    setGirandoReto(true);
    setRetoActual(null);
    setMensaje("🎯 ¡Girando ruleta de retos!");

    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * retosDisponibles.length);
      const seleccionado = retosDisponibles[randomIndex];
      setRetoActual(seleccionado);
      setGirandoReto(false);
      setMensaje(`📋 ${seleccionado.nombre}: ${seleccionado.descripcion}`);
    }, 1500);
  };

  const evaluarRespuesta = (esCorrecta) => {
    if (!equipoActual || !retoActual) return;

    setMostrandoResultado(true);

    if (esCorrecta) {
      setEquipos((prev) =>
        prev.map((eq) =>
          eq.id === equipoActual.id
            ? { ...eq, puntos: eq.puntos + 1, vidas: eq.vidas - 1 }
            : eq,
        ),
      );
      setRetosDisponibles((prev) => prev.filter((r) => r.id !== retoActual.id));
      setRetosEliminados((prev) => [...prev, retoActual]);
      setResultadoRespuesta({
        correcta: true,
        mensaje: `✅ ¡CORRECTO! +1 punto para ${equipoActual.nombre}. Le quedan ${equipoActual.vidas - 1} vidas.`,
      });
    } else {
      setEquipos((prev) =>
        prev.map((eq) =>
          eq.id === equipoActual.id ? { ...eq, vidas: eq.vidas - 1 } : eq,
        ),
      );
      setResultadoRespuesta({
        correcta: false,
        mensaje: `❌ ¡INCORRECTO! ${equipoActual.nombre} pierde 1 vida. Le quedan ${equipoActual.vidas - 1} vidas. El reto vuelve.`,
      });
    }
  };

  const continuar = () => {
    setMostrandoResultado(false);
    setResultadoRespuesta(null);
    setEquipoActual(null);
    setRetoActual(null);

    if (
      equipos.filter((eq) => eq.vidas > 0).length === 0 ||
      retosDisponibles.length === 0
    ) {
      terminarJuego();
    }
  };

  const terminarJuego = () => {
    const ordenados = [...equipos].sort((a, b) => b.puntos - a.puntos);
    const maxPuntos = ordenados[0]?.puntos || 0;
    const empatados = ordenados.filter((eq) => eq.puntos === maxPuntos);

    if (empatados.length > 1) {
      setDesempate(true);
    }
    setJuegoTerminado(true);
  };

  const reiniciar = () => {
    setConfigurando(true);
    setJuegoTerminado(false);
    setEquipos([]);
    setRetosDisponibles([]);
    setRetosEliminados([]);
    setNombresEquipos({});
    setEquipoActual(null);
    setRetoActual(null);
    setMensaje("");
  };

  const podio = [...equipos].sort((a, b) => b.puntos - a.puntos);

  return (
    <div className="page-ruleta">
      <div className="ruleta-header">
        <h1>🎰 La Ruleta del Liderazgo</h1>
        <p>Gira, responde, gana puntos</p>
      </div>

      {/* Configuración */}
      {configurando && (
        <div className="configuracion-equipos">
          <h2>📝 Configuración</h2>
          <div className="config-num-equipos">
            <label>¿Cuántos equipos?</label>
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
            <h3>Nombres de equipos</h3>
            <div className="nombres-grid">
              {Array.from({ length: numEquipos }).map((_, i) => (
                <div key={i} className="nombre-input">
                  <span>{coloresEquipos[i % coloresEquipos.length].icono}</span>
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
          <button className="btn-iniciar" onClick={inicializarJuego}>
            🎮 Comenzar
          </button>
        </div>
      )}

      {/* Juego */}
      {!configurando && !juegoTerminado && (
        <>
          {/* Podio en vivo */}
          <div className="podio-vivo">
            <h3>🏆 PODIO EN VIVO</h3>
            {podio.map((eq, idx) => (
              <div
                key={eq.id}
                className={`podio-fila ${idx === 0 ? "primero" : ""}`}
              >
                <span>
                  {idx === 0
                    ? "🥇"
                    : idx === 1
                      ? "🥈"
                      : idx === 2
                        ? "🥉"
                        : `${idx + 1}º`}
                </span>
                <span>
                  {eq.icono} {eq.nombre}
                </span>
                <span>{eq.puntos} pts</span>
                <span>❤️ {eq.vidas}</span>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="estadisticas-rapidas">
            <div className="stat-card">📦 Retos: {retosDisponibles.length}</div>
            <div className="stat-card">
              ✅ Completados: {retosEliminados.length}
            </div>
            <div className="stat-card">
              💀 Eliminados: {equipos.filter((eq) => eq.vidas === 0).length}
            </div>
          </div>

          {/* Mensaje */}
          {mensaje && <div className="mensaje-estado">{mensaje}</div>}

          {/* Botones */}
          <div className="botones-giro">
            <button
              className={`btn-girar ${girandoEquipo ? "girando" : ""}`}
              onClick={girarEquipo}
              disabled={girandoEquipo || !!equipoActual}
            >
              {girandoEquipo ? "🎲..." : "🎰 GIRAR EQUIPO"}
            </button>
            <button
              className={`btn-girar ${girandoReto ? "girando" : ""}`}
              onClick={girarReto}
              disabled={girandoReto || !equipoActual || !!retoActual}
            >
              {girandoReto ? "🎯..." : "🎯 GIRAR RETO"}
            </button>
          </div>

          {/* Equipo seleccionado */}
          {equipoActual && !retoActual && (
            <div
              className="equipo-seleccionado"
              style={{
                borderColor: equipoActual.color,
                backgroundColor: equipoActual.bg,
              }}
            >
              <span className="seleccionado-icono">{equipoActual.icono}</span>
              <span className="seleccionado-nombre">
                ¡{equipoActual.nombre}!
              </span>
              <span>❤️ {equipoActual.vidas} vidas</span>
            </div>
          )}

          {/* Reto actual */}
          {retoActual && !mostrandoResultado && (
            <div
              className="reto-card"
              style={{ borderColor: retoActual.color }}
            >
              <h3>{retoActual.nombre}</h3>
              <p>{retoActual.descripcion}</p>
              <p>
                <strong>{retoActual.pregunta}</strong>
              </p>
              <small>💡 {retoActual.ayuda}</small>
              <div className="reto-acciones">
                <button
                  className="btn-correcto"
                  onClick={() => evaluarRespuesta(true)}
                >
                  ✅ Correcto
                </button>
                <button
                  className="btn-incorrecto"
                  onClick={() => evaluarRespuesta(false)}
                >
                  ❌ Incorrecto
                </button>
              </div>
            </div>
          )}

          {/* Resultado */}
          {resultadoRespuesta && (
            <div className="resultado-modal-overlay">
              <div
                className={`resultado-modal ${resultadoRespuesta.correcta ? "correcto" : "incorrecto"}`}
              >
                <span>{resultadoRespuesta.correcta ? "🎉" : "😢"}</span>
                <p>{resultadoRespuesta.mensaje}</p>
                <button onClick={continuar}>Continuar ➡️</button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Final */}
      {juegoTerminado && (
        <div className="final-juego">
          <h2>🏆 PODIO FINAL 🏆</h2>
          {podio.map((eq, idx) => (
            <div
              key={eq.id}
              className={`final-fila ${idx === 0 ? "campeon" : ""}`}
            >
              <span>
                {idx === 0
                  ? "🥇"
                  : idx === 1
                    ? "🥈"
                    : idx === 2
                      ? "🥉"
                      : `${idx + 1}º`}
              </span>
              <span>
                {eq.icono} {eq.nombre}
              </span>
              <span>{eq.puntos} puntos</span>
              <span>❤️ {eq.vidas}</span>
            </div>
          ))}
          {desempate && (
            <div className="desempate">
              🏆 ¡EMPATE! El profesor decide al ganador
            </div>
          )}
          <button className="btn-reiniciar" onClick={reiniciar}>
            🔄 Jugar de nuevo
          </button>
        </div>
      )}

      <div className="ruleta-navegacion">
        <Button
          variant="secondary"
          icon="←"
          onClick={() => navigate("/aplicacion")}
        >
          Anterior
        </Button>
        <Button
          variant="primary"
          icon="→"
          onClick={() => navigate("/que-harias-tu")}
        >
          Siguiente
        </Button>
      </div>
    </div>
  );
}

export default Ruleta;

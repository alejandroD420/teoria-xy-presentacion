import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import "./ProcesoPasoAPaso.css";

function ProcesoPasoAPaso({ titulo, nodos, onCompletar }) {
  const [pasoActual, setPasoActual] = useState(0);
  const [reproduciendo, setReproduciendo] = useState(false);
  const [modalInfo, setModalInfo] = useState(null);
  const intervaloRef = useRef(null);
  const nodosRefs = useRef({});

  const pasoAnterior = () => {
    if (pasoActual > 0) {
      setPasoActual(pasoActual - 1);
    }
  };

  const pasoSiguiente = () => {
    if (pasoActual < nodos.length) {
      setPasoActual(pasoActual + 1);
    } else if (pasoActual === nodos.length && onCompletar) {
      onCompletar();
    }
  };

  const reproducirAutomatico = () => {
    if (reproduciendo) {
      if (intervaloRef.current) {
        clearInterval(intervaloRef.current);
      }
      setReproduciendo(false);
    } else {
      setReproduciendo(true);
      setPasoActual(1);
      intervaloRef.current = setInterval(() => {
        setPasoActual((prev) => {
          if (prev < nodos.length) {
            return prev + 1;
          } else {
            if (intervaloRef.current) {
              clearInterval(intervaloRef.current);
            }
            setReproduciendo(false);
            if (onCompletar) onCompletar();
            return 0;
          }
        });
      }, 4000);
    }
  };

  // Limpiar intervalo al desmontar
  useEffect(() => {
    return () => {
      if (intervaloRef.current) {
        clearInterval(intervaloRef.current);
      }
    };
  }, []);

  // Calcular posición del modal
  const getModalPosition = (pasoId) => {
    const nodoElement = nodosRefs.current[pasoId];
    if (!nodoElement) return { left: "100px", top: "100px" };

    const rect = nodoElement.getBoundingClientRect();
    const modalAncho = 320;
    const modalAlto = 350;
    const ventanaAncho = window.innerWidth;
    const ventanaAlto = window.innerHeight;

    let left = rect.right + 20;
    let top = rect.top - 50;

    if (left + modalAncho > ventanaAncho) {
      left = rect.left - modalAncho - 20;
    }

    if (left < 10) {
      left = rect.right + 20;
    }

    if (top < 10) {
      top = rect.bottom + 20;
    }

    if (top + modalAlto > ventanaAlto) {
      top = rect.top - modalAlto - 10;
    }

    if (top < 5) top = 5;
    if (left < 5) left = 5;

    return { left: `${left}px`, top: `${top}px` };
  };

  // Mostrar modal cuando cambia el paso
  useEffect(() => {
    if (pasoActual > 0 && pasoActual <= nodos.length) {
      const posicion = getModalPosition(pasoActual);
      setModalInfo({
        ...nodos[pasoActual - 1],
        posicion,
        pasoId: pasoActual,
      });
    } else {
      setModalInfo(null);
    }
  }, [pasoActual, nodos]);

  return (
    <div className="proceso-pasoapaso">
      <div className="proceso-fondo-decorativo">
        <div className="proceso-red-lineas"></div>
        <div className="proceso-puntos-flotantes"></div>
      </div>

      <div className="proceso-contenido">
        <h2 className="proceso-titulo flotante">{titulo}</h2>

        <div className="proceso-visualizador">
          {nodos.map((nodo, index) => (
            <React.Fragment key={nodo.id}>
              {/* Nodo */}
              <div
                ref={(el) => (nodosRefs.current[nodo.id] = el)}
                className={`proceso-nodo ${pasoActual >= nodo.id ? "activo" : ""}`}
              >
                <div className="proceso-icono-nodo">{nodo.icono}</div>
                <div className="proceso-etiqueta-nodo">{nodo.nombre}</div>
                {pasoActual === nodo.id && (
                  <div className="proceso-brillo-nodo"></div>
                )}
              </div>

              {/* Línea de conexión */}
              {index < nodos.length - 1 && (
                <div
                  className={`proceso-linea-conexion ${
                    pasoActual >= nodo.id + 1 ? "activa" : ""
                  }`}
                >
                  <div
                    className={`proceso-flecha ${
                      pasoActual === nodo.id + 1 ? "moviendo" : ""
                    }`}
                  >
                    →
                  </div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Controles */}
        <div className="proceso-controles">
          <button
            className="proceso-btn-control"
            onClick={pasoAnterior}
            disabled={pasoActual === 0}
          >
            ← Anterior
          </button>

          <div className="proceso-indicador-paso">
            {nodos.map((nodo) => (
              <span
                key={nodo.id}
                className={`proceso-punto-paso ${
                  pasoActual >= nodo.id ? "activo" : ""
                }`}
                onClick={() => setPasoActual(nodo.id)}
              />
            ))}
          </div>

          <button
            className="proceso-btn-control"
            onClick={pasoSiguiente}
            disabled={pasoActual === nodos.length}
          >
            Siguiente →
          </button>

          <button
            className="proceso-btn-control proceso-btn-reproducir"
            onClick={reproducirAutomatico}
          >
            {reproduciendo ? "⏸️ Auto" : "▶️ Auto"}
          </button>
        </div>
      </div>

      {/* Modal con createPortal */}
      {modalInfo &&
        createPortal(
          <div className="proceso-modal" style={modalInfo.posicion}>
            <div className="proceso-modal-header">
              <span className="proceso-modal-paso">
                PASO {modalInfo.pasoId}
              </span>
              <span className="proceso-modal-icono">{modalInfo.icono}</span>
            </div>
            <h4>{modalInfo.nombre}</h4>
            <p>{modalInfo.descripcion}</p>
            {modalInfo.detalles && (
              <div className="proceso-modal-detalle">
                {modalInfo.detalles.map((detalle, i) => (
                  <span key={i} className="proceso-badge-modal">
                    {detalle}
                  </span>
                ))}
              </div>
            )}
            {modalInfo.guion && (
              <div className="proceso-modal-guion">
                <strong>🗣️ </strong>"{modalInfo.guion}"
              </div>
            )}
          </div>,
          document.body,
        )}
    </div>
  );
}

export default ProcesoPasoAPaso;

import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import "./Tooltip.css";

// Configuración del tooltip
const configTooltip = {
  ancho: 300,
  offsetX: 20,
  offsetY: -30,
};

function Tooltip({ children, text, definicion, ingles, espanol }) {
  const [mostrar, setMostrar] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [tooltipStyles, setTooltipStyles] = useState({});
  const [flechaStyles, setFlechaStyles] = useState({});
  const triggerRef = useRef(null);

  const actualizarPosicion = (event) => {
    setMousePos({ x: event.clientX, y: event.clientY });
  };

  const mostrarTooltip = () => setMostrar(true);
  const ocultarTooltip = () => setMostrar(false);

  useEffect(() => {
    if (!mostrar) return;

    const tooltipAncho = configTooltip.ancho;
    const ventanaAncho = window.innerWidth;
    const ventanaAlto = window.innerHeight;

    let left = mousePos.x + configTooltip.offsetX;
    let top = mousePos.y + configTooltip.offsetY;

    // Ajustes para no salir de la pantalla
    if (left + tooltipAncho > ventanaAncho) {
      left = mousePos.x - tooltipAncho - configTooltip.offsetX;
    }

    if (top - 200 < 0) {
      top = mousePos.y + 30;
    }

    if (top + 200 > ventanaAlto) {
      top = ventanaAlto - 220;
    }

    setTooltipStyles({
      position: "fixed",
      left: `${left}px`,
      top: `${top}px`,
      zIndex: 999999,
    });

    // Calcular posición de la flecha (apunta al cursor)
    const flechaLeft = mousePos.x - left;
    setFlechaStyles({
      left: `${flechaLeft}px`,
    });
  }, [mostrar, mousePos]);

  // Contenido a mostrar en el tooltip
  const tooltipContent = () => {
    if (definicion) {
      return (
        <>
          <strong>{text || definicion.split(".")[0]}</strong>
          <p className="definicion">{definicion}</p>
          {ingles && <p className="ingles">🇬🇧 {ingles}</p>}
          {espanol && <p className="espanol">🇪🇸 {espanol}</p>}
        </>
      );
    }
    // Si solo hay texto simple
    return <strong>{text}</strong>;
  };

  return (
    <span
      className="termino-con-tooltip"
      onMouseEnter={mostrarTooltip}
      onMouseLeave={ocultarTooltip}
      onMouseMove={actualizarPosicion}
      ref={triggerRef}
    >
      {children}

      {mostrar &&
        createPortal(
          <div className="tooltip-modal" style={tooltipStyles}>
            {tooltipContent()}
            <div className="tooltip-flecha" style={flechaStyles}></div>
          </div>,
          document.body,
        )}
    </span>
  );
}

export default Tooltip;

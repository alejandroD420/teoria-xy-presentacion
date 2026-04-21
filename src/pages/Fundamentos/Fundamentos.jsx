import React from "react";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Tooltip from "../../components/ui/Tooltip";
import ProcesoPasoAPaso from "../../components/ui/ProcesoPasoAPaso";
import { pigmalionData } from "../../data/pigmalionData";
import { useNavigate } from "react-router-dom";
import "./Fundamentos.css";

// Importar imagen de McGregor (después pones la foto en public/images/authors/)
import mcgregorImg from "/images/authors/mcgregor.jpg";

function Fundamentos() {
  const navigate = useNavigate();

  return (
    <div className="page-fundamentos">
      {/* Encabezado */}
      <div className="fundamentos-header fade-in-up">
        <h1>🏛️ Fundamentos Teóricos</h1>
        <p>El origen de las Teorías X y Y y su contexto histórico</p>
      </div>

      {/* Sección 1: Douglas McGregor */}
      <div className="fundamentos-section fade-in-up delay-100">
        <div className="autor-container">
          <div className="autor-foto">
            <img
              src={mcgregorImg}
              alt="Douglas McGregor"
              onError={(e) => {
                e.target.src =
                  "https://via.placeholder.com/200x200/14141f/10b981?text=McGregor";
              }}
            />
          </div>
          <div className="autor-info">
            <h2>Douglas Murray McGregor</h2>
            <p className="autor-fechas">1906 - 1964</p>
            <p className="autor-descripcion">
              Psicólogo organizacional del{" "}
              <Tooltip text="Massachusetts Institute of Technology - Instituto Tecnológico de Massachusetts">
                MIT
              </Tooltip>
              . En 1960 publicó su obra maestra:
              <strong> "The Human Side of Enterprise"</strong> (El lado humano
              de las organizaciones).
            </p>
            <p className="autor-aporte">
              Su gran contribución fue demostrar que el estilo de liderazgo
              depende de los <strong>supuestos</strong> que el líder tiene sobre
              sus empleados.
            </p>
          </div>
        </div>
      </div>

      {/* Sección 2: Contexto histórico con línea de tiempo */}
      <div className="fundamentos-section fade-in-up delay-200">
        <h2>📅 Contexto Histórico</h2>
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-year">1940</div>
            <div className="timeline-content">
              <Tooltip text="Administración científica de Frederick Taylor. Enfoque en eficiencia y control.">
                <strong>Taylorismo</strong>
              </Tooltip>
              <p>Modelo de control rígido. Predecesor de la Teoría X.</p>
            </div>
          </div>
          <div className="timeline-line"></div>
          <div className="timeline-item">
            <div className="timeline-year">1960</div>
            <div className="timeline-content">
              <Tooltip text="Douglas Murray McGregor - Publicación de The Human Side of Enterprise">
                <strong>McGregor</strong>
              </Tooltip>
              <p>Publica su obra y presenta las Teorías X y Y.</p>
            </div>
          </div>
          <div className="timeline-line"></div>
          <div className="timeline-item">
            <div className="timeline-year">2001</div>
            <div className="timeline-content">
              <Tooltip text="Manifiesto Ágil. Autonomía de equipos. Hereje de Teoría Y.">
                <strong>Manifiesto Ágil</strong>
              </Tooltip>
              <p>Equipos autoorganizados. Rescata principios de Teoría Y.</p>
            </div>
          </div>
          <div className="timeline-line"></div>
          <div className="timeline-item">
            <div className="timeline-year">2020+</div>
            <div className="timeline-content">
              <Tooltip text="Trabajo remoto masivo. Exige confianza (Teoría Y) en lugar de control (Teoría X).">
                <strong>Remote Work</strong>
              </Tooltip>
              <p>La pandemia acelera el debate: ¿control o confianza?</p>
            </div>
          </div>
        </div>
      </div>

      {/* Sección 3: Concepto central */}
      <div className="fundamentos-section fade-in-up delay-300">
        <h2>💡 El Concepto Central</h2>
        <div className="concepto-container">
          <Card variant="default" className="concepto-card">
            <div className="concepto-texto">
              <p className="concepto-frase">
                "No son instrucciones. Son los <strong>lentes</strong> con que
                miras a tu equipo."
              </p>
              <Tooltip text="McGregor llamó a esto 'supuestos del líder'">
                <span className="concepto-nota">📌 ¿Qué significa?</span>
              </Tooltip>
              <p className="concepto-explicacion">
                La Teoría X y la Teoría Y no son manuales de "cómo hacer". Son
                los <strong>supuestos inconscientes</strong> que un líder tiene
                sobre sus colaboradores, y esos supuestos determinan su estilo
                de liderazgo.
              </p>
            </div>
          </Card>
        </div>
      </div>

      {/* Sección 4: El Efecto Pigmalión */}
      <div className="fundamentos-section fade-in-up delay-400">
        <h2>🔄 El Efecto Pigmalión</h2>
        <ProcesoPasoAPaso
          titulo={pigmalionData.titulo}
          nodos={pigmalionData.nodos}
          onCompletar={() => console.log("Proceso completado")}
        />
      </div>

      {/* Botones de navegación */}
      <div className="fundamentos-navegacion fade-in-up delay-500">
        <Button
          variant="secondary"
          icon="←"
          onClick={() => navigate("/indice")}
        >
          Volver al Índice
        </Button>
        <Button
          variant="primary"
          icon="→"
          onClick={() => navigate("/teoria-x")}
        >
          Siguiente: Teoría X
        </Button>
      </div>
    </div>
  );
}

export default Fundamentos;

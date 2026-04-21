import React from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";
import { teamData } from "../../data/teamData";
import "./Agradecimientos.css";

function Agradecimientos() {
  const navigate = useNavigate();

  return (
    <div className="page-agradecimientos">
      {/* Encabezado */}
      <div className="agradecimientos-header fade-in-up">
        <h1>🙏 Agradecimientos</h1>
        <p>Gracias por ser parte de esta experiencia de aprendizaje</p>
      </div>

      {/* Mensaje de agradecimiento */}
      <div className="mensaje-agradecimiento fade-in-up delay-100">
        <div className="corazon-animado">💙</div>
        <h2>¡Gracias por tu atención!</h2>
        <p>
          Esta presentación fue creada con dedicación para la materia de
          <strong> Organización y Administración</strong> de
          <strong> Ingeniería en Sistemas - 7mo Semestre</strong>.
        </p>
        <p>
          Esperamos que hayas aprendido a diferenciar la Teoría X de la Teoría
          Y, y que puedas aplicar estos conceptos en tu vida profesional y
          personal.
        </p>
      </div>

      {/* Créditos del equipo - Usando teamData */}
      <div className="creditos-equipo fade-in-up delay-200">
        <h3>🎓 Equipo de exposición</h3>
        <div className="integrantes-grid">
          {teamData.map((integrante) => (
            <div key={integrante.id} className="integrante-credito">
              <div className="integrante-foto">
                <img
                  src={integrante.foto}
                  alt={integrante.nombre}
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/100x100/14141f/10b981?text=${integrante.nombre.charAt(0)}`;
                  }}
                />
              </div>
              <strong>{integrante.nombre}</strong>
            </div>
          ))}
        </div>
      </div>

      {/* Sección de preguntas, sugerencias y retroalimentación EN VIVO */}
      <div className="seccion-interactiva fade-in-up delay-300">
        <div className="seccion-card preguntas">
          <div className="seccion-icono">❓</div>
          <h3>Preguntas</h3>
          <p>¿Algo no quedó claro? ¿Quieres profundizar en algún tema?</p>
          <div className="mensaje-en-vivo">
            <span className="mic-icono">🎤</span>
            <p>¡Levanta la mano y haz tu pregunta en vivo!</p>
          </div>
        </div>

        <div className="seccion-card sugerencias">
          <div className="seccion-icono">💡</div>
          <h3>Sugerencias</h3>
          <p>¿Cómo podemos mejorar esta presentación?</p>
          <div className="mensaje-en-vivo">
            <span className="mic-icono">🗣️</span>
            <p>Comparte tus sugerencias con el grupo</p>
          </div>
        </div>

        <div className="seccion-card retroalimentacion">
          <div className="seccion-icono">⭐</div>
          <h3>Retroalimentación</h3>
          <p>¿Qué te pareció la presentación? ¿Qué aprendiste?</p>
          <div className="mensaje-en-vivo">
            <span className="mic-icono">💬</span>
            <p>Tu opinión es importante para nosotros</p>
          </div>
        </div>
      </div>

      {/* Reflexión final */}
      <div className="reflexion-final fade-in-up delay-400">
        <div className="reflexion-cita">
          <span className="cita-comillas">"</span>
          <p className="cita-texto">
            La confianza genera confianza. La autonomía genera responsabilidad.
            El miedo genera parálisis. El control genera dependencia.
          </p>
          <p className="cita-autor">— Reflexión final</p>
        </div>
        <div className="llamada-accion-final">
          <p>
            🌟 Recuerda:{" "}
            <strong>Tú eliges qué tipo de líder quieres ser.</strong>
          </p>
          <p>
            🚀 Aplica Teoría Y en tu equipo, en tu universidad, en tu familia.
          </p>
          <p>💪 El cambio empieza por ti.</p>
        </div>
      </div>

      {/* Mensaje de cierre */}
      <div className="cierre-final fade-in-up delay-500">
        <div className="emoji-cerrada">🎯</div>
        <p>¡Gracias por acompañarnos!</p>
        <p className="pequeno">¿Preguntas? ¡Este es el momento!</p>
      </div>

      {/* Navegación */}
      <div className="agradecimientos-navegacion">
        <Button
          variant="secondary"
          icon="←"
          onClick={() => navigate("/que-harias-tu")}
        >
          Anterior: ¿Qué harías tú?
        </Button>
        <Button variant="primary" icon="🏠" onClick={() => navigate("/")}>
          Volver al inicio
        </Button>
      </div>
    </div>
  );
}

export default Agradecimientos;

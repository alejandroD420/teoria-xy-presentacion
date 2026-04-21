import React from "react";
import Sidebar from "./components/layout/Sidebar";
import Module1_Portada from "./components/modules/Module1_Portada";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Sidebar />
      <main className="main-content">
        {/* Módulo 1 - Portada con equipo */}
        <Module1_Portada />

        {/* Placeholders para los otros módulos */}
        <section
          id="modulo2"
          style={{ minHeight: "100vh", paddingTop: "var(--spacing-3xl)" }}
        >
          <h2>Módulo 2: Índice</h2>
          <p>Próximamente...</p>
        </section>

        <section
          id="modulo3"
          style={{ minHeight: "100vh", paddingTop: "var(--spacing-3xl)" }}
        >
          <h2>Módulo 3: Fundamentos Teóricos</h2>
          <p>Próximamente...</p>
        </section>

        <section
          id="modulo4"
          style={{ minHeight: "100vh", paddingTop: "var(--spacing-3xl)" }}
        >
          <h2>Módulo 4: Teoría X</h2>
          <p>Próximamente...</p>
        </section>

        <section
          id="modulo5"
          style={{ minHeight: "100vh", paddingTop: "var(--spacing-3xl)" }}
        >
          <h2>Módulo 5: Teoría Y</h2>
          <p>Próximamente...</p>
        </section>

        <section
          id="modulo6"
          style={{ minHeight: "100vh", paddingTop: "var(--spacing-3xl)" }}
        >
          <h2>Módulo 6: Tabla Comparativa</h2>
          <p>Próximamente...</p>
        </section>

        <section
          id="modulo7"
          style={{ minHeight: "100vh", paddingTop: "var(--spacing-3xl)" }}
        >
          <h2>Módulo 7: Casos Prácticos</h2>
          <p>Próximamente...</p>
        </section>

        <section
          id="modulo8"
          style={{ minHeight: "100vh", paddingTop: "var(--spacing-3xl)" }}
        >
          <h2>Módulo 8: Aplicación a tu Carrera</h2>
          <p>Próximamente...</p>
        </section>

        <section
          id="modulo9"
          style={{ minHeight: "100vh", paddingTop: "var(--spacing-3xl)" }}
        >
          <h2>Módulo 9: Referencias</h2>
          <p>Próximamente...</p>
        </section>
      </main>
    </div>
  );
}

export default App;

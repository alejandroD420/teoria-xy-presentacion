import React from "react";
import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/layout/Layout";

// Importar todas las páginas desde index.js
import {
  Portada,
  Indice,
  Fundamentos,
  TeoriaX,
  TeoriaY,
  Comparativa,
  Casos,
  Aplicacion,
  Ruleta,
  QueHariasTu,
  Agradecimientos,
} from "./pages";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Portada /> },
      { path: "indice", element: <Indice /> },
      { path: "fundamentos", element: <Fundamentos /> },
      { path: "teoria-x", element: <TeoriaX /> },
      { path: "teoria-y", element: <TeoriaY /> },
      { path: "comparativa", element: <Comparativa /> },
      { path: "casos", element: <Casos /> },
      { path: "aplicacion", element: <Aplicacion /> },
      { path: "ruleta", element: <Ruleta /> },
      { path: "que-harias-tu", element: <QueHariasTu /> },
      { path: "agradecimientos", element: <Agradecimientos /> },
    ],
  },
]);

export default router;

// src/pages/Casos/utils.js
// Datos específicos de la página Casos

export const casos = [
    {
        id: 1,
        titulo: "Toyota - El Sistema Andón",
        icono: "🚗",
        color: "y",
        resumen: "Cualquier trabajador puede detener la línea de producción",
        descripcion: "Toyota implementó el sistema Andón, donde cualquier empleado puede tirar de una cuerda para detener toda la línea de producción si detecta un defecto.",
        aplicacionSoftware: "En desarrollo de software, cualquier desarrollador puede detener un deploy en producción si detecta un bug crítico, sin pedir permiso a 3 jefes.",
        leccion: "La calidad es responsabilidad de todos, no solo del control de calidad. El poder de detener el proceso empodera al equipo.",
        teoria: "Teoría Y - Confianza en el criterio del trabajador"
    },
    {
        id: 2,
        titulo: "Microsoft - La transformación cultural",
        icono: "💻",
        color: "y",
        resumen: "De stack ranking a growth mindset",
        descripcion: "Bajo Steve Ballmer, Microsoft usaba 'stack ranking' (evaluación forzada donde siempre había un peor empleado). En 2014, Satya Nadella cambió la cultura a 'growth mindset'.",
        aplicacionSoftware: "Se eliminaron las evaluaciones punitivas y se fomentó el aprendizaje continuo, la colaboración y la aceptación del error como parte del crecimiento.",
        leccion: "Una cultura de miedo mata la innovación. Una cultura de aprendizaje multiplica el talento.",
        teoria: "Teoría X → Teoría Y (transformación exitosa)"
    },
    {
        id: 3,
        titulo: "Startup Tech - Micro-management fallido",
        icono: "📱",
        color: "x",
        resumen: "El control excesivo que destruyó un equipo",
        descripcion: "Una startup instaló software que tomaba screenshots cada 5 minutos a los programadores y medía tiempo de tecleo activo.",
        aplicacionSoftware: "3 desarrolladores renunciaron en 2 meses. Los que quedaron trabajaban lento a propósito para 'parecer ocupados'. La deuda técnica se disparó.",
        leccion: "El micro-management no aumenta productividad: la destruye. La confianza es más efectiva que el control.",
        teoria: "Teoría X - Ejemplo de lo que NO hacer"
    },
    {
        id: 4,
        titulo: "Modelo Híbrido - El equilibrio real",
        icono: "⚖️",
        color: "hibrido",
        resumen: "Saber cuándo aplicar cada teoría",
        descripcion: "Las organizaciones más exitosas no eligen un bando. Aplican Teoría X o Teoría Y según el contexto.",
        aplicacionSoftware: "Soporte técnico N1 → más Teoría X (métricas, protocolos). Desarrollo R&D → más Teoría Y (libertad, creatividad).",
        leccion: "La clave no es qué teoría usas, sino saber cuándo usar cada una.",
        teoria: "Híbrido - Lo más realista y efectivo"
    }
]

export const andonPasos = [
    { icono: "🔍", texto: "Trabajador detecta defecto" },
    { icono: "🟡", texto: "Jala cuerda Andón (luz amarilla)" },
    { icono: "🛑", texto: "Línea se detiene (luz roja)" },
    { icono: "🔧", texto: "Supervisor ayuda a resolver" },
    { icono: "✅", texto: "Problema solucionado, línea reanuda" }
]

export const microsoftTimeline = [
    { periodo: "2000-2014", titulo: "⚠️ Era Ballmer (Teoría X)", descripcion: "Stack ranking, cultura del miedo, innovación estancada", color: "x" },
    { periodo: "2014", titulo: "🌟 Llega Satya Nadella", descripcion: "Cambia la cultura a 'growth mindset'", color: "y" },
    { periodo: "2024", titulo: "✅ Microsoft recupera innovación", descripcion: "Azure, GitHub, VS Code, AI líder mundial", color: "y" }
]

export const startupMetricas = [
    { label: "Productividad", valor: -70, cambio: "-70%" },
    { label: "Rotación", valor: 300, cambio: "+300%" },
    { label: "Deuda técnica", valor: 200, cambio: "+200%" }
]

export const hibridoContextos = [
    { contexto: "Soporte técnico N1", enfoque: "Mayormente Teoría X", razon: "Métricas de tiempo, protocolos estrictos, tickets por hora" },
    { contexto: "Desarrollo R&D", enfoque: "Mayormente Teoría Y", razon: "Libertad para innovar, experimentar, fallar rápido" },
    { contexto: "Seguridad informática", enfoque: "Híbrido", razon: "Políticas claras (X) + educación y confianza (Y)" },
    { contexto: "Equipo en crisis (crunch)", enfoque: "Temporalmente Teoría X", razon: "Situación excepcional, volver a Y después" }
]
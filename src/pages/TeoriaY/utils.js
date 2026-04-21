// src/pages/TeoriaY/utils.js
// Datos específicos de la página Teoría Y

export const supuestos = [
    {
        id: 1,
        icono: "🌱",
        titulo: "Supuesto 1",
        texto: "El trabajo es tan natural como descansar o jugar",
        aplicacion: "Se fomenta la autonomía y el trabajo por objetivos",
        tooltip: "Supuesto optimista sobre la naturaleza humana",
        tipoJefe: "El Facilitador"
    },
    {
        id: 2,
        icono: "🎯",
        titulo: "Supuesto 2",
        texto: "La persona se autodirige si está comprometida con el objetivo",
        aplicacion: "OKRs, equipos auto-organizados, confianza",
        tooltip: "Autonomía como motor de motivación",
        tipoJefe: "El Coach"
    },
    {
        id: 3,
        icono: "🧠",
        titulo: "Supuesto 3",
        texto: "La capacidad creativa está ampliamente distribuida",
        aplicacion: "Hackathons, 20% de tiempo libre, innovación colaborativa",
        tooltip: "Todos pueden innovar, no solo los líderes",
        tipoJefe: "El Mentor"
    },
    {
        id: 4,
        icono: "🚀",
        titulo: "Supuesto 4",
        texto: "El potencial humano está semi-utilizado en condiciones modernas",
        aplicacion: "Planes de carrera, upskilling, desafíos constantes",
        tooltip: "Siempre hay espacio para crecer y aprender",
        tipoJefe: "El Desafiador"
    }
]

export const aplicacionesBase = [
    {
        area: "Desarrollo de Software",
        ejemplo: "Code reviews colaborativos",
        consecuenciaTexto: "Aprendizaje continuo, ownership compartido",
        tooltip: "Se aprende juntos, no se castiga",
        tieneOwnership: true
    },
    {
        area: "Gestión de Proyectos",
        ejemplo: "Equipos auto-organizados (Spotify model)",
        consecuenciaTexto: "Alta motivación, ownership, innovación",
        tooltip: "El equipo decide cómo hacerlo",
        tieneOwnership: true
    },
    {
        area: "Evaluación de Desempeño",
        ejemplo: "OKRs trimestrales + feedback 360",
        consecuenciaTexto: "Crecimiento profesional, burnout reducido",
        tooltip: "Se mide resultados, no horas",
        tieneBurnout: true
    },
    {
        area: "Seguridad Informática",
        ejemplo: "Confianza zero con educación",
        consecuenciaTexto: "Cultura de seguridad, no miedo",
        tooltip: "Se educa, no se vigila",
        tieneOwnership: false
    },
    {
        area: "Trabajo Remoto",
        ejemplo: "Trabajo por resultados, horario flexible",
        consecuenciaTexto: "Alta retención, pérdida de talento reducida",
        tooltip: "Importa el entregable, no el horario",
        tienePerdidaTalento: true
    }
]

export const tiposDeJefeY = [
    {
        tipo: "El Facilitador",
        supuestoAsociado: "Supuesto 1: El trabajo es natural",
        icono: "🤝",
        caracteristicas: ["Elimina obstáculos", "Provee recursos", "Confía en el equipo"],
        comoEsTenerlo: "Te sientes apoyado, tienes lo necesario para trabajar, hay confianza",
        comoManejarlo: "Aprovecha la autonomía, comunica tus necesidades, sé proactivo",
        ejemploVivido: "El profesor que pone los materiales y dice 'cuenten conmigo'"
    },
    {
        tipo: "El Coach",
        supuestoAsociado: "Supuesto 2: Se autodirige con compromiso",
        icono: "🏋️",
        caracteristicas: ["Pregunta en lugar de ordenar", "Desarrolla talento", "Da feedback constructivo"],
        comoEsTenerlo: "Creces profesionalmente, te sientes valorado, aprendes constantemente",
        comoManejarlo: "Acepta feedback, busca crecer, propón tus objetivos",
        ejemploVivido: "El líder que te pregunta '¿cómo lo resolverías?' en lugar de decirte cómo hacerlo"
    },
    {
        tipo: "El Mentor",
        supuestoAsociado: "Supuesto 3: Creatividad distribuida",
        icono: "📚",
        caracteristicas: ["Comparte conocimiento", "Conecta con expertos", "Fomenta la innovación"],
        comoEsTenerlo: "Aprendes de su experiencia, te reta a pensar diferente, te abre puertas",
        comoManejarlo: "Absorbe conocimiento, pregunta, experimenta",
        ejemploVivido: "El senior que te enseña trucos y te guía sin hacerte el trabajo"
    },
    {
        tipo: "El Desafiador",
        supuestoAsociado: "Supuesto 4: Potencial semi-utilizado",
        icono: "⛰️",
        caracteristicas: ["Asigna proyectos desafiantes", "Empuja fuera de zona de confort", "Cree en tu crecimiento"],
        comoEsTenerlo: "Te sientes retado, creces rápido, a veces incomodidad productiva",
        comoManejarlo: "Acepta retos, comunica límites, usa el error como aprendizaje",
        ejemploVivido: "El líder que te asigna una tarea difícil diciendo 'sé que puedes'"
    }
]

export const ejemplosCotidianosY = [
    {
        ambito: "Padres",
        situacion: "Padre que confía en que el hijo hará sus tareas",
        conductaY: "Da responsabilidades gradualmente, permite errores, celebra logros",
        efecto: "Hijo desarrolla autonomía, confianza, responsabilidad",
        consejo: "Soltar el control, confiar en el proceso"
    },
    {
        ambito: "Profesores",
        situacion: "Profesor que fomenta la participación activa",
        conductaY: "Hace preguntas abiertas, valora opiniones, permite debates",
        efecto: "Estudiantes críticos, participativos, aprenden significativamente",
        consejo: "Ser facilitador, no dictador"
    },
    {
        ambito: "Pareja",
        situacion: "Pareja que respeta espacios y decisiones",
        conductaY: "Confía, comunica, apoya metas individuales",
        efecto: "Relación sana, crecimiento mutuo, felicidad",
        consejo: "Construir confianza, no control"
    },
    {
        ambito: "Amistades",
        situacion: "Amigo que apoya tus decisiones",
        conductaY: "Escucha, aconseja si pides, respeta tus elecciones",
        efecto: "Autoestima alta, relación duradera, apoyo mutuo",
        consejo: "Ser apoyo, no juez"
    }
]

export const empresasY = [
    { nombre: "Google", practica: "20% de tiempo libre", icono: "🔍", resultado: "Gmail, Ads, Maps nacieron así" },
    { nombre: "Netflix", practica: "Cultura de libertad y responsabilidad", icono: "🎬", resultado: "Alta innovación, sin control de vacaciones" },
    { nombre: "Valve", practica: "Estructura plana sin jefes", icono: "🎮", resultado: "Empleados eligen proyectos" },
    { nombre: "GitLab", practica: "Remote-first por defecto", icono: "🦊", resultado: "Manual público de cultura remota" },
    { nombre: "Spotify", practica: "Modelo de squads autónomos", icono: "🎵", resultado: "Escalabilidad y agilidad" }
]

export const beneficios = [
    { label: "Productividad", valor: 35, icono: "📈", color: "verde" },
    { label: "Retención de talento", valor: 50, icono: "💎", color: "verde" },
    { label: "Innovación", valor: 60, icono: "💡", color: "verde" },
    { label: "Satisfacción laboral", valor: 75, icono: "😊", color: "verde" }
]
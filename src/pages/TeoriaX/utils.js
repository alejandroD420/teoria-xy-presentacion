// src/pages/TeoriaX/utils.js
// Datos específicos de la página Teoría X

export const supuestos = [
    {
        id: 1,
        icono: "🦥",
        titulo: "Supuesto 1",
        texto: "Al ser humano no le gusta trabajar y lo evitará si puede",
        aplicacion: "Se implementan sistemas de monitoreo constante y control horario estricto",
        tooltip: "Supuesto pesimista sobre la naturaleza humana",
        tipoJefe: "El Controlador"
    },
    {
        id: 2,
        icono: "👊",
        titulo: "Supuesto 2",
        texto: "Hay que obligarlo, controlarlo y amenazarlo con castigos",
        aplicacion: "Micro-management, revisiones punitivas, amenazas de despido",
        tooltip: "Justifica el micro-management y liderazgo autocrático",
        tipoJefe: "El Castigador"
    },
    {
        id: 3,
        icono: "🏃",
        titulo: "Supuesto 3",
        texto: "Prefiere ser dirigido, no quiere responsabilidades",
        aplicacion: "Estructuras jerárquicas rígidas, poca autonomía",
        tooltip: "Niega la capacidad de autogestión",
        tipoJefe: "El Micro-manager"
    },
    {
        id: 4,
        icono: "🔒",
        titulo: "Supuesto 4",
        texto: "Busca seguridad por encima de todo",
        aplicacion: "Resistencia al cambio, procesos burocráticos excesivos",
        tooltip: "Explica la resistencia al cambio y preferencia por rutinas",
        tipoJefe: "El Desconfiado"
    }
]

export const aplicaciones = [
    {
        area: "Desarrollo de Software",
        ejemplo: "Code reviews como 'cacería de brujas'",
        consecuencia: "Los devs ocultan errores en lugar de aprender",
        tooltip: "Se castiga, no se enseña"
    },
    {
        area: "Gestión de Proyectos",
        ejemplo: "Sprint planning impuesto desde arriba",
        consecuencia: "Equipo desmotivado, sin ownership",
        tooltip: "El equipo no opina, solo ejecuta órdenes"
    },
    {
        area: "Evaluación de Desempeño",
        ejemplo: "Medir líneas de código por hora",
        consecuencia: "Código inflado, mala calidad, burnout",
        tooltip: "Métrica absurda y contraproducente"
    },
    {
        area: "Seguridad Informática",
        ejemplo: "Monitoreo de teclas + screenshots",
        consecuencia: "Desconfianza, ambiente tóxico, rotación",
        tooltip: "Software espía corporativo"
    },
    {
        area: "Trabajo Remoto",
        ejemplo: "Geolocalización obligatoria + cámaras prendidas 24/7",
        consecuencia: "Estrés, pérdida de talento, baja productividad",
        tooltip: "Control de ubicación en tiempo real"
    }
]

export const tiposDeJefeX = [
    {
        tipo: "El Controlador",
        supuestoAsociado: "Supuesto 1: No le gusta trabajar",
        icono: "🔍",
        caracteristicas: ["Revisa cada línea de código", "Quiere aprobar todo", "No delega"],
        comoEsTenerlo: "Vives con ansiedad, sientes que no confían en ti, pierdes motivación",
        comoManejarlo: "Anticípate: muéstrale avances frecuentes, documenta todo, gana su confianza gradualmente",
        ejemploVivido: "El profesor que pedía revisar cada ejercicio antes de continuar"
    },
    {
        tipo: "El Castigador",
        supuestoAsociado: "Supuesto 2: Hay que obligarlo con castigos",
        icono: "⚡",
        caracteristicas: ["Humillaciones públicas", "Amenazas de despido", "Sanciones por errores"],
        comoEsTenerlo: "Miedo constante, ocultas errores, estrés crónico, burnout",
        comoManejarlo: "Documenta todo por escrito, busca aliados, si es extremo → busca otro equipo",
        ejemploVivido: "El papá que castigaba las malas notas en lugar de ayudar a mejorar"
    },
    {
        tipo: "El Micro-manager",
        supuestoAsociado: "Supuesto 3: Prefiere ser dirigido",
        icono: "📋",
        caracteristicas: ["Quiere saber qué haces cada hora", "Reúne innecesariamente", "No permite decisiones"],
        comoEsTenerlo: "Frustración, pierdes autonomía, sientes que no vales",
        comoManejarlo: "Establece límites claros, propone checkpoints en lugar de control constante",
        ejemploVivido: "El profesor que pedía explicar cada paso del código"
    },
    {
        tipo: "El Desconfiado",
        supuestoAsociado: "Supuesto 4: Busca seguridad",
        icono: "👀",
        caracteristicas: ["Cámaras en oficina", "Monitorea horarios", "No acepta trabajo remoto"],
        comoEsTenerlo: "Te sientes vigilado, pierdes creatividad, haces solo lo mínimo necesario",
        comoManejarlo: "Sobrecumple expectativas, muestra resultados constantes, construye récord de confianza",
        ejemploVivido: "El jefe que pedía foto del escritorio para 'verificar' que trabajabas"
    }
]

export const ejemplosCotidianos = [
    {
        ambito: "Padres",
        situacion: "Padre que no confía en que el hijo haga tareas solo",
        conductaX: "Supervisa cada tarea, revisa mochila, llama al profesor",
        efecto: "El hijo no desarrolla autonomía, se vuelve dependiente",
        consejo: "Soltar gradualmente, permitir errores controlados"
    },
    {
        ambito: "Profesores",
        situacion: "Profesor que solo dicta, no permite preguntas",
        conductaX: "Castiga la creatividad, exige respuestas literales",
        efecto: "Estudiantes memorizan sin entender, pierden interés",
        consejo: "Fomentar participación, valorar preguntas"
    },
    {
        ambito: "Pareja",
        situacion: "Pareja controladora que revisa el celular",
        conductaX: "Celos, desconfianza, vigilancia constante",
        efecto: "Relación tóxica, ansiedad, secretos",
        consejo: "Trabajar confianza, terapia de pareja"
    },
    {
        ambito: "Amistades",
        situacion: "Amigo que critica todas tus decisiones",
        conductaX: "Cree saber más, minimiza tus logros",
        efecto: "Baja autoestima, te alejas",
        consejo: "Establecer límites, rodearte de apoyo"
    }
]

export const empresasX = [
    {
        nombre: "Amazon (warehouses)",
        icono: "📦",
        practica: "Micro-management extremo, métricas por segundo",
        contexto: "Logística de alta presión",
        leccion: "Eficiencia sí, pero alta rotación y burnout"
    },
    {
        nombre: "McDonald's",
        icono: "🍔",
        practica: "Procesos estandarizados, poca autonomía",
        contexto: "Fast food global",
        leccion: "Consistencia sí, pero empleados prescindibles"
    },
    {
        nombre: "Call centers",
        icono: "🎧",
        practica: "Monitoreo de llamadas, métricas de tiempo",
        contexto: "Servicio al cliente masivo",
        leccion: "Eficiencia medida sí, pero burnout masivo"
    },
    {
        nombre: "Minería / Construcción",
        icono: "⛏️",
        practica: "Control estricto por seguridad, jerarquía rígida",
        contexto: "Industria pesada",
        leccion: "Seguridad obliga control, no es negociable"
    }
]

export const consecuencias = [
    { label: "Productividad", valor: -25, icono: "📉", color: "rojo" },
    { label: "Rotación de personal", valor: 300, icono: "🚪", color: "rojo" },
    { label: "Deuda técnica", valor: 40, icono: "🐛", color: "rojo" },
    { label: "Burnout", valor: 85, icono: "🔥", color: "rojo" }
]
// src/pages/Aplicacion/utils.js
// Datos específicos de la página Aplicación

export const areas = [
    { id: "desarrollo", nombre: "💻 Desarrollo de Software", icono: "💻" },
    { id: "gerencial", nombre: "👔 Gestión / Gerencial", icono: "👔" },
    { id: "redes", nombre: "🌐 Redes y Telecomunicaciones", icono: "🌐" },
    { id: "administracion", nombre: "🏢 Administración de TI", icono: "🏢" },
    { id: "bases", nombre: "🗄️ Bases de Datos", icono: "🗄️" },
    { id: "seguridad", nombre: "🔐 Seguridad Informática", icono: "🔐" },
    { id: "soporte", nombre: "🛠️ Soporte Técnico", icono: "🛠️" },
    { id: "devops", nombre: "🚀 DevOps / Cloud", icono: "🚀" },
]

export const contenidoAreas = {
    desarrollo: {
        titulo: "Desarrollo de Software",
        descripcion: "El corazón de la ingeniería de sistemas. Donde más se nota el impacto de la Teoría X vs Teoría Y.",
        aplicacionX: [
            "Code reviews como cacería de brujas (se castiga, no se enseña)",
            "Métricas absurdas: líneas de código por hora",
            "Micro-management: cada línea debe ser aprobada",
            "Cultura del miedo al error → código defensivo, baja innovación",
            "Estimaciones impuestas desde arriba, sin consultar al equipo",
        ],
        aplicacionY: [
            "Code reviews colaborativos: todos aprendemos",
            "Métricas de valor: bugs resueltos, features entregadas",
            "Autonomía: el equipo decide cómo implementar",
            "Blameless post-mortems: se aprende del error",
            "Estimaciones en equipo: los devs son los expertos",
        ],
        consejo: "Para desarrollar software de calidad, necesitas Teoría Y. La creatividad no florece bajo presión.",
    },
    gerencial: {
        titulo: "Gestión / Gerencial",
        descripcion: "Liderazgo de equipos, proyectos y personas. Donde se definen las culturas organizacionales.",
        aplicacionX: [
            "Reuniones unidireccionales: solo se dan órdenes",
            "Evaluaciones anuales sorpresa, sin feedback continuo",
            "Castigar errores en lugar de analizarlos",
            "No delegar: el gerente cree que solo él sabe",
            "Rotación masiva: 'la gente ya no quiere trabajar'",
        ],
        aplicacionY: [
            "Feedback 360°: todos evalúan a todos, incluyendo al gerente",
            "Objetivos claros (OKRs) y autonomía para lograrlos",
            "Cultura de aprendizaje: el error es oportunidad",
            "Delegar con confianza: empoderar al equipo",
            "Alta retención: la gente se queda porque crece",
        ],
        consejo: "Un gerente Teoría Y multiplica el talento. Uno Teoría X lo ahoga.",
    },
    redes: {
        titulo: "Redes y Telecomunicaciones",
        descripcion: "Infraestructura crítica donde el control es necesario... pero no todo.",
        aplicacionX: [
            "Cambios en red solo con triple aprobación (procesos lentos)",
            "Monitoreo punitivo: reportes para castigar, no para mejorar",
            "Documentación obsoleta porque 'no hay tiempo'",
            "Prohibición total de experimentación en entornos de prueba",
        ],
        aplicacionY: [
            "Protocolos claros + autonomía para cambios documentados",
            "Monitoreo proactivo: alertas para prevenir, no castigar",
            "Ambientes de prueba para experimentar sin miedo",
            "Mejora continua: el equipo propone optimizaciones",
        ],
        consejo: "En redes, la Teoría X es necesaria para seguridad, pero la Teoría Y impulsa la innovación.",
    },
    administracion: {
        titulo: "Administración de TI",
        descripcion: "Gestión de recursos, presupuestos, proveedores y equipos multidisciplinarios.",
        aplicacionX: [
            "Presupuestos rígidos: 'siempre se ha hecho así'",
            "Proveedores fijos sin evaluación de alternativas",
            "Métricas de eficiencia que no miden valor real",
            "Cultura de 'cubrirse las espaldas' con papeleo excesivo",
        ],
        aplicacionY: [
            "Presupuestos flexibles con justificación de valor",
            "Evaluación continua de proveedores y tecnologías",
            "Métricas de valor: retorno de inversión, satisfacción",
            "Simplificación de procesos: eliminar burocracia inútil",
        ],
        consejo: "La administración moderna necesita agilidad. La burocracia excesiva es enemiga de la innovación.",
    },
    bases: {
        titulo: "Bases de Datos",
        descripcion: "Datos críticos, rendimiento y seguridad. El equilibrio perfecto entre control y autonomía.",
        aplicacionX: [
            "Acceso a datos restringido al 100% (nadie puede consultar)",
            "Cambios en esquemas solo con juntas interminables",
            "Miedo a optimizar: 'si funciona, no lo toques'",
            "Documentación inexistente o desactualizada",
        ],
        aplicacionY: [
            "Acceso controlado pero con autonomía para consultas",
            "Cambios documentados y revisados, pero rápidos",
            "Cultura de mejora continua: siempre se puede optimizar",
            "Documentación viva: todos contribuyen",
        ],
        consejo: "Las bases de datos necesitan control (seguridad, integridad) pero también libertad para innovar.",
    },
    seguridad: {
        titulo: "Seguridad Informática",
        descripcion: "Protección de activos. Aquí el control es necesario, pero no suficiente.",
        aplicacionX: [
            "Políticas prohibitivas: 'no se puede hacer nada'",
            "Castigar al usuario en lugar de educarlo",
            "Seguridad por oscuridad: ocultar vulnerabilidades",
            "Equipo de seguridad aislado del resto de la empresa",
        ],
        aplicacionY: [
            "Educación continua: usuarios conscientes, no temerosos",
            "Reporte de vulnerabilidades recompensado, no castigado",
            "Transparencia: todos conocen los riesgos",
            "Seguridad integrada al desarrollo (DevSecOps)",
        ],
        consejo: "La mejor seguridad es la que educa, no la que prohibe. El usuario informado es el mejor firewall.",
    },
    soporte: {
        titulo: "Soporte Técnico",
        descripcion: "Atención a usuarios, resolución de incidentes. Donde la Teoría X predomina, pero no debe ser todo.",
        aplicacionX: [
            "Métricas de tiempo: castigar si te excedes 1 minuto",
            "Scripts rígidos: no se permite desviarse",
            "Cliente siempre tiene la culpa",
            "Alta rotación: soporte es 'trampolín' para irse",
        ],
        aplicacionY: [
            "Métricas de calidad: satisfacción del cliente",
            "Autonomía para resolver creativamente",
            "Empatía: entender al usuario, no juzgarlo",
            "Carrera profesional en soporte: no es un 'castigo'",
        ],
        consejo: "El soporte es la cara de TI. Si tratas mal a tu equipo de soporte, los clientes lo notarán.",
    },
    devops: {
        titulo: "DevOps / Cloud",
        descripcion: "Automatización, integración continua, despliegue continuo. La Teoría Y en su máxima expresión.",
        aplicacionX: [
            "Aprobaciones manuales para cada cambio (cuellos de botella)",
            "Miedo a automatizar: 'puede romper algo'",
            "Equipos separados: devs vs ops (cultura de silos)",
            "Despliegues mensuales (o trimestrales)",
        ],
        aplicacionY: [
            "Automatización total: los humanos piensan, las máquinas ejecutan",
            "Cultura de confianza: si pasa algo, se aprende",
            "Equipos integrados: 'you build it, you run it'",
            "Despliegues continuos (múltiples por día)",
        ],
        consejo: "DevOps ES Teoría Y. Sin confianza y autonomía, no hay DevOps real.",
    },
}

export const hibridoEjemplos = [
    { icono: "🔐", texto: "Seguridad + Desarrollo: Políticas claras (X) pero educación continua (Y)" },
    { icono: "🗄️", texto: "Bases de datos + Equipo ágil: Control de integridad (X) pero libertad para consultar (Y)" },
    { icono: "👔", texto: "Gerencia + Crisis: En emergencia, directivo (X); en calma, facilitador (Y)" },
]

export const debateOpciones = [
    { icono: "📊", texto: "Métricas claras pero no punitivas" },
    { icono: "🎯", texto: "Objetivos compartidos, no órdenes" },
    { icono: "🔄", texto: "Feedback constante, no anual" },
    { icono: "🚀", texto: "Espacio para experimentar y fallar" },
]

export const getAreaIcono = (titulo) => {
    if (titulo.includes("Desarrollo")) return "💻"
    if (titulo.includes("Gestión")) return "👔"
    if (titulo.includes("Redes")) return "🌐"
    if (titulo.includes("Administración")) return "🏢"
    if (titulo.includes("Bases")) return "🗄️"
    if (titulo.includes("Seguridad")) return "🔐"
    if (titulo.includes("Soporte")) return "🛠️"
    return "🚀"
}
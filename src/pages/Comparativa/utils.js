// src/pages/Comparativa/utils.js
// Datos específicos de la página Comparativa

export const comparativas = [
    {
        dimension: "Naturaleza humana",
        x: "Perezosa por defecto. Evita el trabajo si puede.",
        y: "Motivada por defecto. El trabajo es natural.",
        tooltip: "Supuesto base de cada teoría",
    },
    {
        dimension: "Estilo de liderazgo",
        x: "Autocrático / Director. Ordena y controla.",
        y: "Participativo / Facilitador. Escucha y confía.",
        tooltip: "Cómo ejerce el poder el líder",
    },
    {
        dimension: "Estructura",
        x: "Jerárquica rígida. Muchos niveles de mando.",
        y: "Plana y flexible. Equipos autónomos.",
        tooltip: "Organigrama de la empresa",
    },
    {
        dimension: "Comunicación",
        x: "Unidireccional. Órdenes de arriba hacia abajo.",
        y: "Bidireccional. Feedback constante en todas direcciones.",
        tooltip: "Flujo de información en la organización",
    },
    {
        dimension: "Control",
        x: "Externo. Supervisión constante y castigos.",
        y: "Interno. Autogestión y responsabilidad personal.",
        tooltip: "Quién vigila y cómo se motiva",
    },
    {
        dimension: "Motivación",
        x: "Castigos + incentivos económicos. Miedo y recompensa.",
        y: "Propósito + crecimiento. Sentido de pertenencia y desarrollo.",
        tooltip: "Qué mueve a la persona a trabajar",
    },
    {
        dimension: "Metodologías ágiles",
        x: "Scrum como ritual vacío. Se cumplen pasos sin sentido.",
        y: "Scrum como mejora continua. Equipos que aprenden.",
        tooltip: "Aplicación práctica en desarrollo de software",
    },
    {
        dimension: "Trabajo remoto",
        x: "Vigilancia constante. Geolocalización, cámaras, screenshots.",
        y: "Confianza y objetivos. Importa el resultado, no el horario.",
        tooltip: "Post-pandemia: el gran debate",
    },
    {
        dimension: "Manejo del error",
        x: "Cultura del castigo. Se busca al culpable.",
        y: "Cultura del aprendizaje. Blameless Post-Mortem",
        tooltip: "Cómo se reacciona ante los fallos",
        yConTooltip: true
    },
    {
        dimension: "Innovación",
        x: "Se teme al fracaso. Solo se hacen cosas seguras.",
        y: "Se experimenta. El fracaso es parte del proceso.",
        tooltip: "Capacidad de generar nuevas ideas",
    },
    {
        dimension: "Retención de talento",
        x: "Alta rotación. Los mejores se van rápido.",
        y: "Alta retención. La gente quiere quedarse.",
        tooltip: "Capacidad de mantener empleados valiosos",
    },
]

export const lideresX = [
    {
        nombre: "Steve Jobs",
        cargo: "Apple (1985-2011)",
        frase: "La gente no sabe lo que quiere hasta que se lo muestras",
        icono: "👔",
        analisis: "Exigencia extrema, micro-management en detalles de diseño, humillaciones públicas a empleados, control obsesivo del producto.",
        resultado: "Revolucionó múltiples industrias, pero a costa de un ambiente de terror."
    },
    {
        nombre: "Henry Ford",
        cargo: "Ford Motor Company",
        frase: "Cualquier cliente puede tener el coche del color que quiera, siempre que sea negro",
        icono: "🏭",
        analisis: "Control absoluto de la línea de producción, espías en fábrica, prohibición de sindicatos, vigilancia constante.",
        resultado: "Revolucionó la producción industrial, pero con alta rotación y descontento."
    },
    {
        nombre: "Jack Welch",
        cargo: "General Electric (1981-2001)",
        frase: "Una empresa sin límites elimina la jerarquía, las barreras y el control",
        icono: "🏢",
        analisis: "Rank and yank - despedir al 10% inferior cada año, cultura de miedo, competencia interna extrema.",
        resultado: "GE multiplicó su valor x40, pero la cultura que creó fue insostenible."
    }
]

export const lideresY = [
    {
        nombre: "Satya Nadella",
        cargo: "Microsoft (2014-actualidad)",
        frase: "No se trata de ser un sabelotodo, sino de ser un aprendiz de todo",
        icono: "🍃",
        analisis: "Cambió la cultura de 'sabelotodos' a 'aprendices', eliminó el stack ranking, fomentó la empatía y colaboración.",
        resultado: "Microsoft pasó de estar estancada a valer más de 3 billones de dólares."
    },
    {
        nombre: "Reed Hastings",
        cargo: "Netflix",
        frase: "Libertad y responsabilidad",
        icono: "📚",
        analisis: "Sin control de vacaciones, sin aprobaciones para gastos, cultura de alto rendimiento basada en confianza.",
        resultado: "Netflix se convirtió en líder mundial del streaming con empleados altamente comprometidos."
    },
    {
        nombre: "Tony Hsieh",
        cargo: "Zappos",
        frase: "La felicidad de los empleados es la clave del éxito",
        icono: "💚",
        analisis: "Holocracia (sin jefes), cultura basada en valores, libertad total para servir al cliente.",
        resultado: "Zappos se convirtió en referente mundial de servicio al cliente y cultura organizacional."
    }
]

export const lideresHibridos = [
    {
        nombre: "Jeff Bezos",
        cargo: "Amazon (fundador)",
        icono: "👑",
        analisisX: "En warehouses: métricas por segundo, micro-management extremo, eficiencia obsesiva.",
        analisisY: "En AWS y equipos de innovación: 'equipos de dos pizzas', autonomía total, libertad para experimentar.",
        leccion: "Bezos entiende que el contexto define el estilo. Logística necesita control. Innovación necesita libertad."
    },
    {
        nombre: "Linus Torvalds",
        cargo: "Creador de Linux / Git",
        icono: "🐧",
        analisisX: "Control férreo del kernel de Linux, decisiones finales unilaterales, comunicación directa y a veces dura.",
        analisisY: "Comunidad open source autónoma de miles de desarrolladores, meritocracia, confianza en que cualquiera puede contribuir.",
        leccion: "Torvalds demuestra que se puede tener estándares altísimos (X) mientras se confía en la comunidad (Y)."
    },
    {
        nombre: "Tim Cook",
        cargo: "Apple (2011-actualidad)",
        icono: "🍎",
        analisisX: "Excelencia operativa, control de cadena de suministro más eficiente del mundo, métricas estrictas, secretismo extremo.",
        analisisY: "Cultura de innovación, libertad creativa a equipos de diseño, diversidad e inclusión, liderazgo calmado que empodera.",
        leccion: "Cook tomó una empresa obsesionada con un genio (Jobs) y la convirtió en una organización sistémica."
    }
]

export const fraseMcGregor = {
    texto: "El estilo de liderazgo que adoptamos depende de los supuestos que tenemos sobre la naturaleza humana. Si cambiamos nuestros supuestos, podemos cambiar nuestra forma de liderar.",
    autor: "Douglas McGregor"
}
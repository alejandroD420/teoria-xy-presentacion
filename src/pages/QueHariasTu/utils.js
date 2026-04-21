// src/pages/QueHariasTu/utils.js
// Datos específicos de la página ¿Qué harías tú?

export const dilemas = [
    {
        id: 1,
        titulo: "🔴 Dilema 1: El error en producción",
        situacion: "Un desarrollador junior de tu equipo cometió un error en una consulta SQL que afectó a los usuarios durante 30 minutos. El cliente está enojado. El chico es talentoso pero novato.",
        preguntas: [
            "¿Cómo reaccionas como líder?",
            "¿Castigas o educas?",
            "¿Qué medidas implementas para que no vuelva a pasar?",
        ],
    },
    {
        id: 2,
        titulo: "🟠 Dilema 2: El trabajo remoto",
        situacion: "Tu equipo de desarrolladores pide trabajo remoto híbrido (3 días en casa, 2 en oficina). La dirección duda porque 'no se puede controlar' y 'la productividad bajará'.",
        preguntas: [
            "¿Cómo convences a dirección?",
            "¿Qué métricas propones para medir productividad?",
            "¿Cómo aseguras la colaboración del equipo?",
        ],
    },
    {
        id: 3,
        titulo: "🟡 Dilema 3: El bug crítico",
        situacion: "Hay un bug crítico en producción y el deadline es mañana. Un desarrollador senior sugiere una solución arriesgada pero innovadora que podría solucionar el problema rápido, pero también podría empeorarlo.",
        preguntas: [
            "¿Qué decisión tomas?",
            "¿Cómo evalúas el riesgo?",
            "¿Qué harías si la solución falla?",
        ],
    },
    {
        id: 4,
        titulo: "🟢 Dilema 4: El compañero que no rinde",
        situacion: "Un compañero de equipo no está cumpliendo con sus tareas. Sus entregas son de baja calidad y siempre pide extensiones. El resto del equipo está frustrado.",
        preguntas: [
            "¿Cómo abordas la situación?",
            "¿Hablas primero con él o con el equipo?",
            "¿Qué plan de acción propones?",
        ],
    },
    {
        id: 5,
        titulo: "🔵 Dilema 5: El cliente furioso",
        situacion: "Un cliente está furioso porque una funcionalidad prometida no se entregó a tiempo. Tu equipo trabajó horas extras pero no logró cumplir. El cliente amenaza con cancelar el contrato.",
        preguntas: [
            "¿Cómo manejas la comunicación con el cliente?",
            "¿Qué le dices a tu equipo?",
            "¿Cómo evitas que esto vuelva a pasar?",
        ],
    },
    {
        id: 6,
        titulo: "🟣 Dilema 6: La idea innovadora",
        situacion: "Un desarrollador junior propone una idea innovadora que podría mejorar mucho el producto, pero requiere reescribir una parte importante del código y retrasaría el entregable actual 2 semanas.",
        preguntas: [
            "¿Aceptas la propuesta o la pospones?",
            "¿Cómo motivas al junior?",
            "¿Cómo convences a stakeholders?",
        ],
    },
    {
        id: 7,
        titulo: "🔵 Dilema 7: El crunch eterno",
        situacion: "Tu equipo lleva 3 semanas trabajando horas extras. La moral está baja, hay señales de burnout, pero la fecha de entrega es inamovible y el cliente no negocia.",
        preguntas: [
            "¿Qué haces para proteger a tu equipo?",
            "¿Cómo negocias con el cliente?",
            "¿Qué medidas tomas a corto y largo plazo?",
        ],
    },
    {
        id: 8,
        titulo: "🟤 Dilema 8: El líder ausente",
        situacion: "Tu jefe directo (líder del área) está ausente por enfermedad por 2 meses. Tú debes asumir el liderazgo interino de un equipo de 12 personas. No tienes experiencia formal como líder.",
        preguntas: [
            "¿Cuál es tu primera acción?",
            "¿Cómo ganas la confianza del equipo?",
            "¿Qué estilo de liderazgo aplicas?",
        ],
    },
]

export const coloresEquipos = [
    { icono: "🔴", color: "#dc2626", bg: "rgba(220,38,38,0.1)" },
    { icono: "🟠", color: "#f97316", bg: "rgba(249,115,22,0.1)" },
    { icono: "🟡", color: "#f59e0b", bg: "rgba(245,158,11,0.1)" },
    { icono: "🟢", color: "#10b981", bg: "rgba(16,185,129,0.1)" },
    { icono: "🔵", color: "#3b82f6", bg: "rgba(59,130,246,0.1)" },
    { icono: "🟣", color: "#a855f7", bg: "rgba(168,85,247,0.1)" },
    { icono: "⚪", color: "#94a3b8", bg: "rgba(148,163,184,0.1)" },
    { icono: "💗", color: "#ec4898", bg: "rgba(236,72,152,0.1)" },
]

export const mensajesEvaluacion = {
    3: "🎉 ¡Excelente respuesta! Aplicaste perfectamente la Teoría Y.",
    2: "👍 Buena respuesta, pero puedes mejorar aplicando más autonomía y confianza.",
    1: "📚 Respuesta con tendencia Teoría X. Recuerda que la confianza y autonomía dan mejores resultados.",
}

export const mensajeFinal = {
    titulo: "🎯 Los mejores líderes no nacen, se hacen.",
    subtitulo: "🌟 La confianza y la autonomía son la clave del éxito.",
    consejo: "💡 Aplica Teoría Y en tu día a día.",
}
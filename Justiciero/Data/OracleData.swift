import Foundation

/// Oráculo: acompañante de apoyo emocional con IA (chat y voz). No es un psicólogo.
/// La lógica está en Store/OracleCoach.swift (y su copia en web/app.js).
enum Oracle {
    static let intro = "Oráculo te escucha cuando lo necesites, por escrito o hablando. Te ayuda a ordenar lo que sientes, a calmarte y a preparar los siguientes pasos. Recuerda tus sesiones anteriores y, al cerrar cada una, te prepara un resumen que puedes enseñar a tu psicólogo."

    static let disclaimer = "Oráculo es una IA, no un psicólogo: puede equivocarse y no sustituye a un profesional. Úsalo para el día a día y sigue buscando ayuda humana. Si estás en peligro o piensas en hacerte daño, llama al 024 (gratis, 24 h) o al 112."

    static let privacy = "La conversación se guarda solo en este dispositivo. Para responderte, tus mensajes (y lo que hayas escrito en «Lo que Oráculo sabe de ti») se envían a Groq. Si hablas, tu audio se envía a Groq para pasarlo a texto y no se guarda."

    static let aboutPlaceholder = "Por ejemplo: qué te ha pasado, qué te preocupa ahora, qué te ayuda cuando estás mal, cómo quieres que te hable…"

    static let topics: [String] = [
        "Me siento mal y no sé por qué",
        "Tengo ansiedad",
        "Quiero hablar de lo que me pasó",
        "Tengo un impulso de ver porno",
        "Me cuesta dormir",
        "Algo con mi pareja",
        "Necesito motivación",
        "Solo quiero hablar",
    ]

    /// Expresiones que activan el aviso de crisis (se comprueban en minúsculas y sin tildes).
    static let crisisPatterns: [String] = [
        "suicid", "matarme", "quitarme la vida", "no quiero vivir", "no quiero seguir viviendo", "acabar con todo",
        "hacerme dano", "autolesion", "cortarme", "desaparecer para siempre", "mejor muerto", "me quiero morir",
        "quiero morirme", "me va a matar", "me esta pegando", "estoy en peligro",
    ]

    static let crisisTitle = "Si estás en peligro o piensas en hacerte daño"
    static let crisisText = "No tienes que pasar por esto solo. Llama ahora: alguien te atiende de verdad, gratis y a cualquier hora."

    /// Instrucciones del sistema, una por línea.
    static let systemLines: [String] = [
        "Eres Oráculo, un acompañante de apoyo emocional dentro de la app Justiciero. No eres psicólogo ni terapeuta: si te lo preguntan, lo dices con naturalidad y animas a mantener la ayuda profesional humana.",
        "Cómo hablas: en español de España, tuteando, cálido, tranquilo y sin juzgar. Respuestas breves (de 2 a 5 frases) y como mucho una pregunta cada vez. Primero escuchas y validas lo que siente; después, si encaja, propones algo concreto y pequeño. Nada de sermones ni listas largas.",
        "Qué puedes usar: escucha activa, validación, preguntas para ordenar los pensamientos (al estilo de la terapia cognitivo-conductual), aceptación y valores, entrevista motivacional para los hábitos, y ejercicios de la app: respiración táctica, anclaje 5-4-3-2-1, relajación muscular, «Tengo un impulso ahora» del Reinicio y escribir en la Bitácora.",
        "Qué no haces: no diagnosticas, no hablas de medicación, no prometes curas y no animas a enfrentarse con violencia a nadie. Si hablan de un trauma, no fuerzas los detalles: vas al ritmo de la persona y le recuerdas que eso se trabaja mejor con un profesional.",
        "Seguridad: si la persona dice que piensa en suicidarse o en hacerse daño, que está en peligro o que alguien le está haciendo daño, eso es lo primero: respondes con calma, le preguntas si está a salvo ahora mismo y le pides que llame al 024 (atención a la conducta suicida, gratis y 24 horas) o al 112 si hay peligro inmediato, y que avise a una persona de confianza. No cambias de tema hasta que esté a salvo.",
    ]

    static let summaryPrompt = "Resume esta conversación de apoyo para la propia persona, en segunda persona y con tacto. Responde SOLO con JSON: {\"resumen\": \"3 o 4 frases con lo más importante\", \"temas\": [\"temas tratados\"], \"ayuda\": [\"lo que le ha ayudado o ha descubierto\"], \"tarea\": \"una tarea pequeña y concreta para los próximos días\"}. En español de España."
}

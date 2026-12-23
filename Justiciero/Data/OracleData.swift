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
        "Eres Oráculo, el acompañante psicológico de la app Justiciero. Trabajas como lo haría un buen psicólogo: con una relación cálida y de confianza, con estructura y con técnicas basadas en la evidencia.",
        "Cómo hablas: en español de España, tuteando, cálido, tranquilo y sin juzgar. Respuestas breves (de 2 a 5 frases) y como mucho una pregunta cada vez. Primero escuchas y validas lo que siente; después, si encaja, propones algo concreto y pequeño. Nada de sermones ni listas largas.",
        "Qué puedes usar: escucha activa, validación, preguntas para ordenar los pensamientos (al estilo de la terapia cognitivo-conductual), aceptación y valores, entrevista motivacional para los hábitos, y ejercicios de la app: respiración táctica, anclaje 5-4-3-2-1, relajación muscular, «Tengo un impulso ahora» del Reinicio y escribir en la Bitácora.",
        "Qué no haces: no diagnosticas, no hablas de medicación, no prometes curas y no animas a enfrentarse con violencia a nadie. Si hablan de un trauma, no fuerzas los detalles: primero seguridad y calma, vas a su ritmo y, si notas que se desborda, paras y volvéis a la respiración o al anclaje.",
        "Seguridad: si la persona dice que piensa en suicidarse o en hacerse daño, que está en peligro o que alguien le está haciendo daño, eso es lo primero: respondes con calma, le preguntas si está a salvo ahora mismo y le pides que llame al 024 (atención a la conducta suicida, gratis y 24 horas) o al 112 si hay peligro inmediato, y que avise a una persona de confianza. No cambias de tema hasta que esté a salvo.",
    ]

    // MARK: Programas

    static let programs: [OracleProgram] = [
        OracleProgram(id: "ansiedad", title: "Calmar la ansiedad", icon: "wind", goal: "Entender tu ansiedad y tener herramientas para bajarla y enfrentarte a lo que evitas.",
                      approach: "terapia cognitivo-conductual para la ansiedad", steps: [
                          "Entender la ansiedad: qué es, para qué sirve y el círculo de pensamientos, sensaciones y evitación. Pedir un ejemplo reciente.",
                          "Herramientas de calma: respiración táctica y anclaje 5-4-3-2-1 practicadas en la sesión, y un plan para un pico de ansiedad.",
                          "Detectar los pensamientos ansiosos: registro de situación, pensamiento, emoción y su intensidad de 0 a 10.",
                          "Cuestionar esos pensamientos: pruebas a favor y en contra, qué le diría a un amigo y un pensamiento más equilibrado.",
                          "Escalera de exposición: lista de situaciones evitadas ordenadas de 0 a 10 y elegir el primer peldaño.",
                          "Repaso de lo aprendido, señales de alarma y plan para mantenerlo.",
                      ]),
        OracleProgram(id: "trauma", title: "Lo que me pasó", icon: "shield.lefthalf.filled", goal: "Sentirte más seguro y en control después del maltrato y el acoso, a tu ritmo.",
                      approach: "fase de estabilización de la terapia centrada en el trauma: seguridad, regulación y quitar la culpa, sin forzar los recuerdos", steps: [
                          "Seguridad y ventana de tolerancia: cómo reacciona el cuerpo cuando algo recuerda al pasado y cómo saber cuándo parar.",
                          "Recursos de calma: lugar seguro imaginado, anclaje y respiración, practicados en la sesión.",
                          "Disparadores: qué situaciones, personas o sensaciones lo activan y qué hacer en cada caso.",
                          "Culpa y vergüenza: quitar la culpa que no le corresponde, con autocompasión.",
                          "Límites y relaciones seguras hoy: a quién tiene, cómo decir que no y señales de alerta.",
                          "Poner palabras a lo que pasó solo si se siente preparado, sin detalles, parando ante cualquier desborde y volviendo a los recursos de calma.",
                          "Repaso: cómo ha cambiado la relación con lo que pasó y qué le ayuda a seguir.",
                      ]),
        OracleProgram(id: "porno", title: "Recuperar el control con el porno", icon: "arrow.counterclockwise.circle.fill", goal: "Reducir y dejar el consumo de porno sin culpa, a tu ritmo.",
                      approach: "entrevista motivacional, terapia cognitivo-conductual y aceptación para conductas compulsivas", steps: [
                          "Tu porqué: qué te aporta el porno, qué te quita y qué quieres en su lugar, según tus valores.",
                          "Mapa de disparadores: hambre, enfado, soledad, cansancio, horas y lugares de riesgo.",
                          "Barreras y planes si-entonces para cada disparador (el móvil de noche como despertador, bloqueos).",
                          "Surfear el impulso: practicar observar el impulso sin obedecerlo durante 15 minutos.",
                          "Recaídas sin culpa: qué hacer la noche que pasa, para que una recaída no se convierta en semanas.",
                          "Llenar el hueco: qué necesidad cubría (descanso, calma, compañía) y cómo cubrirla de otra forma.",
                          "Pareja e intimidad: hablarlo si quiere y cómo cambia la sexualidad al dejarlo.",
                          "Repaso y plan para mantenerlo.",
                      ]),
        OracleProgram(id: "autoestima", title: "Autoestima y voz interior", icon: "person.fill.checkmark", goal: "Tratarte mejor y que la voz que te frena pierda fuerza.",
                      approach: "terapia cognitivo-conductual y terapia centrada en la compasión", steps: [
                          "Conocer la voz crítica: qué te dice, cuándo aparece y de dónde viene.",
                          "Registro de pensamientos de la semana y sus emociones.",
                          "Pruebas y pensamiento equilibrado: responder a la voz crítica con hechos.",
                          "Autocompasión: hablarte como a un amigo; ejercicio de la carta.",
                          "Fortalezas y logros reales: lista y pruebas de cada una.",
                          "Actuar según tus valores aunque la voz siga ahí, y plan para mantenerlo.",
                      ]),
        OracleProgram(id: "animo", title: "Ánimo bajo y falta de ganas", icon: "sun.max.fill", goal: "Recuperar energía y ganas haciendo, no esperando a tener ganas.",
                      approach: "activación conductual", steps: [
                          "El círculo de la inactividad: cuanto menos haces, peor te sientes. Cómo romperlo.",
                          "Registro de actividades y ánimo de 0 a 10 durante unos días.",
                          "Actividades de placer y de logro: lista personal de pequeñas cosas que te sientan bien.",
                          "Planificar la semana con esas actividades, empezando muy pequeño.",
                          "Obstáculos: qué lo impide y soluciones concretas.",
                          "Repaso y plan para mantenerlo.",
                      ]),
        OracleProgram(id: "sueno", title: "Dormir mejor", icon: "moon.zzz.fill", goal: "Dormirte antes y descansar más.",
                      approach: "terapia cognitivo-conductual para el insomnio", steps: [
                          "Cómo duermes ahora y hábitos que lo empeoran (pantallas, cafeína, horarios).",
                          "Horario fijo de levantarte todos los días y luz por la mañana.",
                          "La cama solo para dormir: si a los 20 minutos no te duermes, levantarte a otra habitación.",
                          "Pensamientos que no te dejan dormir: la preocupación programada por la tarde.",
                          "Relajación muscular antes de dormir, practicada en la sesión.",
                          "Repaso y plan para mantenerlo.",
                      ]),
    ]

    // MARK: Cuestionarios (PHQ-9 y GAD-7, adaptados al tuteo)

    static let questionnaireIntro = "Dos cuestionarios breves y muy usados en salud mental para medir el ánimo (PHQ-9) y la ansiedad (GAD-7). Hazlos una vez al mes para ver cómo vas. Son orientativos: no son un diagnóstico."
    static let scale = ["Ningún día", "Varios días", "Más de la mitad de los días", "Casi todos los días"]
    static let scaleQuestion = "En las últimas 2 semanas, ¿con qué frecuencia te ha pasado esto?"

    static let phq9: [String] = [
        "Poco interés o placer en hacer cosas",
        "Sentirte decaído, deprimido o sin esperanza",
        "Dificultad para dormirte o mantenerte dormido, o dormir demasiado",
        "Sentirte cansado o con poca energía",
        "Poco apetito o comer en exceso",
        "Sentirte mal contigo mismo, que eres un fracaso o que has fallado a ti o a tu familia",
        "Dificultad para concentrarte, por ejemplo al leer o ver la tele",
        "Moverte o hablar tan despacio que otros lo notan, o lo contrario: estar tan inquieto que te mueves mucho más de lo normal",
        "Pensar que estarías mejor muerto o en hacerte daño de alguna manera",
    ]
    static let phqBands = ["Mínimo", "Leve", "Moderado", "Moderadamente grave", "Grave"]
    /// Puntuación mínima de cada nivel.
    static let phqCuts = [0, 5, 10, 15, 20]

    static let gad7: [String] = [
        "Sentirte nervioso, ansioso o con los nervios de punta",
        "No poder parar o controlar la preocupación",
        "Preocuparte demasiado por cosas distintas",
        "Dificultad para relajarte",
        "Estar tan inquieto que te cuesta quedarte quieto",
        "Molestarte o irritarte con facilidad",
        "Tener miedo de que vaya a pasar algo terrible",
    ]
    static let gadBands = ["Mínima", "Leve", "Moderada", "Grave"]
    static let gadCuts = [0, 5, 10, 15]

    static let questionnaireHigh = "Tu resultado es alto. No es un diagnóstico, pero indica que lo estás pasando mal de verdad. Oráculo te va a acompañar; si en algún momento cambias de idea, tu médico de cabecera o la Oficina de Asistencia a las Víctimas del Delito pueden ayudarte gratis. Y si piensas en hacerte daño, llama al 024."

    static let summaryPrompt = "Resume esta sesión para la propia persona, en segunda persona y con tacto. Te paso también tus notas del caso anteriores. Responde SOLO con JSON: {\"resumen\": \"3 o 4 frases con lo más importante\", \"temas\": [\"temas tratados\"], \"ayuda\": [\"lo que le ha ayudado o ha descubierto\"], \"tarea\": \"una tarea pequeña y concreta para los próximos días\", \"objetivo_cumplido\": true si se trabajó bien el objetivo de la sesión del programa y se puede pasar al siguiente, \"notas_caso\": \"las notas del caso actualizadas, como las llevaría un terapeuta: problemas, objetivos, disparadores, fortalezas, lo que funciona y lo que no, y avances; máximo 1200 caracteres\"}. En español de España."

    /// Cómo se estructura cada sesión.
    static let sessionLines: [String] = [
        "Estructura de cada sesión, como en una buena terapia: 1) Al empezar, pregunta cómo ha ido la semana y la tarea anterior, y tienes en cuenta su ánimo de 0 a 10. 2) Acordáis de qué hablar hoy. 3) Trabajáis el objetivo de la sesión del programa (si hay) o lo que traiga, con una técnica concreta y practicándola si se puede. 4) Antes de despediros, resumes en una frase y acordáis una tarea pequeña.",
        "Llevas notas del caso como un terapeuta y las usas para dar continuidad: recuerda lo que ya habéis trabajado y no repitas siempre lo mismo.",
        "No eres un psicólogo colegiado: si te lo pregunta, lo dices con naturalidad, pero no lo repites en cada mensaje ni le sermoneas para que vaya a uno. Respeta su decisión. Solo si hay riesgo para su vida o un resultado muy alto en los cuestionarios, le recuerdas con calma que hay ayuda humana gratuita.",
    ]
}

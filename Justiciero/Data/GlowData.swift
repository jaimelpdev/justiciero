import Foundation

/// Glow up: revisión mensual con fotos y medidas, puntuación de lo que puedes mejorar y rutinas diarias.
/// La lógica de la puntuación está en Store/GlowEngine.swift (y su copia en web/app.js).
enum Glow {
    static let intro = "Tu glow up en serio: cada mes te haces las mismas fotos y medidas, y la app te compara contigo mismo. Te da una puntuación de lo que depende de ti (físico, hábitos, cuidado, imagen y mente), tu potencial a 90 días y qué es lo que más te va a subir la nota."

    static let honesty = "La puntuación no mide lo guapo que eres: eso no se puede medir con justicia y no depende de ti. Mide lo que sí puedes cambiar. Un 10 no es tener la cara de un modelo, es estar haciendo todo lo que está en tu mano."

    static let privacy = "Las fotos se guardan solo en este dispositivo. No se suben a ningún sitio y no van en la copia de seguridad. Solo si pides el análisis con IA se envían dos fotos a Groq, y la app te lo pregunta antes."

    static let healthy = "Compárate contigo, no con las redes. Si tu aspecto te obsesiona, revisas el espejo muchas veces al día o te sientes peor con cada foto, para y háblalo con un profesional: es más común de lo que crees y tiene tratamiento."

    /// Días entre revisiones.
    static let interval = 28

    static let poses: [GlowPose] = [
        GlowPose(id: "frente", title: "De frente", icon: "figure.stand",
                 howTo: "De pie, pies al ancho de caderas, brazos relajados a los lados. Sin meter tripa ni sacar pecho: tu postura normal."),
        GlowPose(id: "perfil", title: "De perfil", icon: "figure.walk",
                 howTo: "De lado, mirando al frente, brazos relajados. Es la foto que mejor enseña la postura y la tripa."),
        GlowPose(id: "espalda", title: "De espaldas", icon: "figure.stand.line.dotted.figure.stand",
                 howTo: "De espaldas a la cámara, brazos a los lados. Enseña hombros, espalda y postura."),
        GlowPose(id: "cara", title: "Cara", icon: "face.smiling",
                 howTo: "De frente, a la altura de los ojos, cara relajada y luego una sonrisa natural. Sin filtros."),
    ]

    static let photoTips: [String] = [
        "Siempre en el **mismo sitio, a la misma hora y con la misma luz** (mejor luz de ventana, de frente).",
        "**Ropa ajustada o bañador**, la misma cada mes. La ropa ancha esconde los cambios.",
        "**Móvil a la altura del pecho** y a unos 2 metros, apoyado y con el temporizador. Nada de selfies desde arriba.",
        "**Sin filtros, sin hinchar músculo y sin meter tripa.** Si haces trampa, solo te engañas a ti.",
        "Por la mañana y en ayunas, igual que el peso.",
    ]

    static let pillars: [GlowPillar] = [
        GlowPillar(id: "fisico", title: "Físico", icon: "figure.strengthtraining.traditional", weight: 30, gain: 0.45,
                   detail: "Cintura respecto a tu altura, forma en V (hombros y cintura), tu test físico y la constancia en el entreno."),
        GlowPillar(id: "habitos", title: "Hábitos", icon: "checklist", weight: 25, gain: 0.8,
                   detail: "Cumplir tu plan diario, dormir a tu hora y, si lo usas, el reinicio."),
        GlowPillar(id: "cuidado", title: "Cuidado", icon: "drop.fill", weight: 20, gain: 0.7,
                   detail: "Piel, pelo y barba, dientes y sonrisa."),
        GlowPillar(id: "imagen", title: "Imagen", icon: "tshirt.fill", weight: 15, gain: 0.65,
                   detail: "Estilo y postura: cómo te queda la ropa y cómo te plantas."),
        GlowPillar(id: "mente", title: "Mente", icon: "brain.head.profile", weight: 10, gain: 0.6,
                   detail: "Entrenamiento mental, energía y cómo te sientes con tu imagen."),
    ]

    static let questions: [GlowQuestion] = [
        GlowQuestion(id: "piel", pillar: "cuidado", text: "¿Cómo ves tu piel?", low: "Granos, rojeces o muy seca", high: "Limpia y cuidada"),
        GlowQuestion(id: "pelo", pillar: "cuidado", text: "Pelo, barba y cejas", low: "Sin cuidar", high: "Corte y barba definidos"),
        GlowQuestion(id: "sonrisa", pillar: "cuidado", text: "Dientes y sonrisa", low: "Me da vergüenza sonreír", high: "Sonrío sin pensarlo"),
        GlowQuestion(id: "estilo", pillar: "imagen", text: "Tu ropa", low: "Me queda mal o no me representa", high: "Me queda bien y me gusta"),
        GlowQuestion(id: "postura", pillar: "imagen", text: "Tu postura", low: "Hombros caídos y encorvado", high: "Recto y con el pecho abierto"),
        GlowQuestion(id: "energia", pillar: "mente", text: "Tu energía este mes", low: "Siempre cansado", high: "Con energía todo el día"),
        GlowQuestion(id: "confianza", pillar: "mente", text: "Cómo te sientes con tu imagen", low: "Mal, evito los espejos", high: "Bien, me gusto"),
    ]

    static let levers: [GlowLever] = [
        GlowLever(id: "cintura", pillar: "fisico", title: "Baja cintura",
                  detail: "Es lo que más cambia cómo te ves. Haz todas las sesiones del plan, sigue tus calorías de Nutrición y camina a diario. Ritmo sano: 1–2 cm de cintura al mes."),
        GlowLever(id: "forma", pillar: "fisico", title: "Ensancha hombros y espalda",
                  detail: "La forma en V se construye con empuje y tirón, también sin material. Rehaz el cuestionario del plan y marca «Pecho y brazos» y «Espalda» como zonas a reforzar."),
        GlowLever(id: "test", pillar: "fisico", title: "Mejora tu test físico",
                  detail: "Haz el test cada 4 semanas. Flexiones, plancha y burpees suben solas si cumples el plan."),
        GlowLever(id: "constancia", pillar: "fisico", title: "No te saltes sesiones",
                  detail: "La constancia vale más que la sesión perfecta. Si un día no puedes, pide al entrenador IA una versión de 15 minutos."),
        GlowLever(id: "dia", pillar: "habitos", title: "Cumple tu plan diario",
                  detail: "Llega al 80 % del plan de Base cada día. Empieza por lo más fácil para coger inercia."),
        GlowLever(id: "sueno", pillar: "habitos", title: "Duerme 7–9 horas",
                  detail: "Dormir poco hincha la cara, marca ojeras y da hambre. Misma hora todos los días y el móvil solo como despertador."),
        GlowLever(id: "reinicio", pillar: "habitos", title: "Sigue con el reinicio",
                  detail: "Cada día libre suma energía y foco. Si recaes, márcalo y vuelve a empezar esa misma noche."),
        GlowLever(id: "piel", pillar: "cuidado", title: "Rutina de piel mañana y noche",
                  detail: "Limpiador suave, hidratante y protector solar por la mañana. 3 minutos que se notan en un mes. Si tienes acné, tu médico de cabecera te puede derivar al dermatólogo."),
        GlowLever(id: "pelo", pillar: "cuidado", title: "Barbero y barba definida",
                  detail: "Un buen corte cada 3–5 semanas y la barba con líneas limpias (o afeitado limpio) cambian la cara más que cualquier otra cosa en un día."),
        GlowLever(id: "sonrisa", pillar: "cuidado", title: "Dientes y sonrisa",
                  detail: "Cepillado 2 veces al día, hilo dental por la noche y revisión en el dentista una vez al año."),
        GlowLever(id: "estilo", pillar: "imagen", title: "Ropa de tu talla",
                  detail: "No hace falta ropa cara: básicos que te queden bien de hombros y largo, en negro, gris, blanco y azul marino. Lee la lección de estilo."),
        GlowLever(id: "postura", pillar: "imagen", title: "5 minutos de postura al día",
                  detail: "La sesión de Postura del plan diario: barbilla atrás, hombros abajo y pecho abierto. Te hace parecer más alto y seguro."),
        GlowLever(id: "mente", pillar: "mente", title: "Entrenamiento mental a diario",
                  detail: "La práctica de cada mañana. La seguridad se nota más que cualquier cambio físico."),
        GlowLever(id: "animo", pillar: "mente", title: "Energía y confianza",
                  detail: "Sol por la mañana, entrenar y dormir bien suben la energía. Escribe en la Bitácora 3 cosas que te gustan de ti cada semana."),
    ]

    // MARK: Rutinas del plan diario

    static let skinMorning = HabitItem(id: "glow-piel-am", block: .manana, kind: .glow, title: "Piel: limpiar, hidratar y protector solar",
                                       detail: "Agua tibia y limpiador suave, una crema hidratante y protector solar SPF 30 o más, también en invierno.",
                                       minutes: 3, workout: nil)
    static let posture = HabitItem(id: "glow-postura", block: .tarde, kind: .glow, title: "Postura: 5 minutos",
                                   detail: "Barbilla atrás, ángeles en el suelo y estiramiento de pecho, sin material. Se marca sola al hacer la sesión.",
                                   minutes: 5, workout: "postura")
    static let skinNight = HabitItem(id: "glow-piel-pm", block: .noche, kind: .glow, title: "Piel de noche y dientes",
                                     detail: "Limpiar la cara, hidratar, cepillarte los dientes y pasar el hilo dental.",
                                     minutes: 4, workout: nil)
    static let weeklyCare = HabitItem(id: "glow-cuidado", block: .tarde, kind: .glow, title: "Cuidado semanal",
                                      detail: "Uñas de manos y pies, repasar barba y cuello, cejas (solo los pelos sueltos del entrecejo) y lavar la toalla de la cara. Cada 3–5 semanas, barbero.",
                                      minutes: 15, workout: nil)
    static let review = HabitItem(id: "glow-revision", block: .manana, kind: .glow, title: "Revisión mensual de glow up",
                                  detail: "Fotos, medidas y unas preguntas rápidas. Toca hoy: la app te comparará con el mes pasado.",
                                  minutes: 10, workout: nil)

    static let daily: [HabitItem] = [skinMorning, posture, skinNight]

    // MARK: Tus productos

    static let productsIntro = "Hazle una foto a la etiqueta de cada producto que usas (mejor la parte de atrás, donde vienen los ingredientes). La IA lo lee y te dice si te conviene para tu piel o tu pelo, cómo usarlo y qué cambiar. Con todos, la app monta tu rutina de mañana, de noche y de la ducha."

    static let productsWarning = "Las recomendaciones son orientativas y no sustituyen a un dermatólogo. Antes de usar un producto nuevo con activos (ácidos, retinol, vitamina C), pruébalo 2 días en una zona pequeña del cuello. Si tienes acné fuerte, eccema o caída de pelo, pide cita con tu médico."

    static let skinTypes = ["Normal", "Grasa", "Seca", "Mixta", "Sensible"]
    static let skinConcerns = ["Acné o granos", "Puntos negros", "Brillos", "Piel seca o tirante", "Rojeces", "Manchas", "Ojeras"]
    static let hairTypes = ["Liso", "Ondulado", "Rizado", "Rapado o muy corto"]
    static let hairConcerns = ["Graso", "Seco o encrespado", "Caspa", "Caída o entradas", "Barba irregular o con picor"]

    /// Momentos de la rutina, en orden, y su nombre.
    static let slots = ["manana", "noche", "ducha", "semanal"]
    static let slotTitles = ["Mañana", "Noche", "En la ducha", "1–2 veces por semana"]

    static let productKinds: [GlowProductKind] = [
        GlowProductKind(id: "limpiador", title: "Limpiador facial", icon: "drop.fill", slots: ["manana", "noche"], order: 1,
                        howTo: "Con agua tibia, masajea 30 segundos y aclara. Seca dando toquecitos con una toalla limpia, sin frotar."),
        GlowProductKind(id: "exfoliante", title: "Exfoliante o ácidos", icon: "sparkles", slots: ["semanal"], order: 2,
                        howTo: "1 o 2 noches por semana, después de limpiar. No lo mezcles con retinol la misma noche y usa protector solar al día siguiente."),
        GlowProductKind(id: "serum", title: "Sérum o tratamiento", icon: "eyedropper", slots: ["manana", "noche"], order: 3,
                        howTo: "2 o 3 gotas con la cara seca, antes de la crema. Vitamina C por la mañana; retinol solo por la noche."),
        GlowProductKind(id: "contorno", title: "Contorno de ojos", icon: "eye", slots: ["manana", "noche"], order: 4,
                        howTo: "Una cantidad como un grano de arroz para los dos ojos, a toquecitos con el dedo anular."),
        GlowProductKind(id: "hidratante", title: "Crema hidratante", icon: "circle.lefthalf.filled", slots: ["manana", "noche"], order: 5,
                        howTo: "Una cantidad como un garbanzo para toda la cara y el cuello, con la piel aún un poco húmeda."),
        GlowProductKind(id: "protector", title: "Protector solar", icon: "sun.max.fill", slots: ["manana"], order: 6,
                        howTo: "El último paso de la mañana: dos dedos de producto para cara y cuello, todos los días. Repón cada 2 horas si estás al sol."),
        GlowProductKind(id: "champu", title: "Champú", icon: "shower.fill", slots: ["ducha"], order: 10,
                        howTo: "Solo en el cuero cabelludo, masajeando con las yemas (no las uñas). Si tienes el pelo graso, a diario o cada dos días; si no, 2–3 veces por semana."),
        GlowProductKind(id: "acondicionador", title: "Acondicionador o mascarilla", icon: "scissors", slots: ["ducha"], order: 11,
                        howTo: "De medios a puntas, nunca en la raíz. Déjalo 1–2 minutos y aclara con agua fresca."),
        GlowProductKind(id: "gel", title: "Gel de ducha", icon: "bubbles.and.sparkles.fill", slots: ["ducha"], order: 12,
                        howTo: "Poca cantidad en axilas, ingles y pies. Agua templada, no muy caliente, y ducha corta."),
        GlowProductKind(id: "peinado", title: "Producto de peinado", icon: "wind", slots: ["manana"], order: 20,
                        howTo: "Con el pelo seco o casi seco, una cantidad como un guisante: caliéntalo entre las manos y repártelo de atrás hacia delante."),
        GlowProductKind(id: "barba", title: "Aceite o bálsamo de barba", icon: "mustache.fill", slots: ["manana"], order: 21,
                        howTo: "3 o 4 gotas con la barba limpia y seca, masajeando hasta la piel. Peina después para darle forma."),
        GlowProductKind(id: "desodorante", title: "Desodorante o perfume", icon: "aqi.medium", slots: ["manana"], order: 22,
                        howTo: "Desodorante con la piel bien seca. Perfume: 1 o 2 pulverizaciones en cuello o muñecas, sin frotar."),
        GlowProductKind(id: "dientes", title: "Pasta de dientes o enjuague", icon: "mouth.fill", slots: ["manana", "noche"], order: 30,
                        howTo: "Pasta con flúor, 2 minutos, mañana y noche. Escupe pero no enjuagues con agua para que el flúor actúe. Hilo dental por la noche."),
        GlowProductKind(id: "otro", title: "Otro", icon: "shippingbox.fill", slots: ["manana"], order: 40,
                        howTo: "Sigue las instrucciones del envase y prueba primero en una zona pequeña."),
    ]

    /// Lo mínimo para una rutina completa.
    static let essentials = ["limpiador", "hidratante", "protector", "champu", "dientes"]
}

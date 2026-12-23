// Generado por tools/swift_data_to_js.py a partir de Justiciero/Data/*.swift. No editar a mano.

const T = (id, week, category, title, detail) => ({ id, week, category, title, detail });

const B = (type, value) => ({ type, value });

const PHASES = (() => {
    const all = () => [cueva, forja, ciudad, detective, guardian, caballero]


    const cueva = {
        id: 0,
        codename: "LA CUEVA",
        title: "Fundamentos en casa",
        weeks: [1, 4],
        icon: "house.fill",
        location: "Casa",
        summary: "Todo empieza en tu habitación. Antes de pisar la calle de noche necesitas una base física, hábitos de sueño, conocer la ley y saber primeros auxilios básicos. Nada de esto requiere salir ni gastar dinero.",
        whyThisOrder: "La calle de noche no perdona la improvisación. Un cuerpo sin preparar se lesiona, una mente sin dormir decide mal y alguien que no conoce la ley puede acabar siendo él el denunciado. La cueva de Batman era su sitio seguro para prepararse: la tuya es tu casa.",
        objectives: [
            "Hacer la evaluación física inicial y conocer tu punto de partida.",
            "Entrenar 3 días por semana con tu peso corporal.",
            "Dormir 7–9 horas con horario fijo.",
            "Entender qué puedes y qué NO puedes hacer legalmente.",
            "Saber aplicar la conducta PAS y la RCP básica.",
        ],
        safetyRules: [
            "En esta fase NO sales de ronda. Ni una vez. Las salidas nocturnas llegan en la fase 2.",
            "Si tienes alguna condición médica, consulta antes con tu médico.",
            "Entrena con técnica: si algo duele (dolor agudo, no cansancio), para.",
        ],
        minorNote: "Si eres menor de edad, todo este programa en casa es perfecto para ti. Cuéntaselo a tus padres o tutores: te pueden ayudar más de lo que crees.",
        tasks: [
            T("p0-01", 1, "mente", "Escribe tu porqué",
                        "Abre la Bitácora y escribe por qué quieres hacer esto. Sé sincero. Si la respuesta tiene que ver con rabia o venganza, habla antes con alguien de confianza o con un profesional: un protector actúa desde la calma, no desde la ira."),
            T("p0-14", 1, "mente", "Pide apoyo profesional (recomendado)",
                        "Si has vivido maltrato, agresiones o acoso, pide cita con tu médico de cabecera para que te derive a un psicólogo, o contacta con la Oficina de Asistencia a las Víctimas del Delito de tu provincia. Es gratuito. Lee antes Academia › Fortaleza mental › Pedir ayuda también es entrenar."),
            T("p0-02", 1, "fisico", "Evaluación física inicial",
                        "Ve a Más › Perfil y registra tu primer test: flexiones máximas, sentadillas en 1 minuto, plancha máxima y burpees en 1 minuto. No importa lo bajos que sean: es tu punto de partida."),
            T("p0-03", 1, "mente", "Chequeo médico básico",
                        "Si hace tiempo que no haces deporte o tienes alguna condición (corazón, asma, lesiones), pide cita con tu médico de cabecera antes de entrenar fuerte."),
            T("p0-04", 1, "mente", "Fija tu horario de sueño",
                        "Elige una hora fija para acostarte y levantarte. 7–9 horas. En las películas Bruce Wayne no duerme; en la vida real, la falta de sueño te hace más lento, más irritable y peor tomando decisiones."),
            T("p0-05", 2, "fisico", "Semana completa de entreno en casa",
                        "Crea tu plan en la pestaña Entreno y completa todas las sesiones de una semana. La app te dice cada día qué toca."),
            T("p0-06", 2, "ley", "Estudia «Ley y límites»",
                        "En Academia, completa las lecciones de Ley y límites. Es lo que separa a un ciudadano ejemplar de alguien con antecedentes penales."),
            T("p0-07", 2, "equipo", "Monta tu botiquín de casa",
                        "Guantes de nitrilo, gasas estériles, vendas, esparadrapo, suero fisiológico, antiséptico, manta térmica, tijeras de punta roma. Consulta Más › Equipamiento."),
            T("p0-08", 3, "habilidad", "Aprende PAS y RCP",
                        "Completa las lecciones de Primeros auxilios. Practica las compresiones sobre un cojín firme: 100–120 por minuto (al ritmo de «Stayin' Alive»)."),
            T("p0-09", 3, "mente", "Respiración táctica 7 días seguidos",
                        "5 minutos al día de respiración cuadrada (4 s inspirar, 4 s retener, 4 s espirar, 4 s retener). Es la herramienta n.º 1 para mantener la cabeza fría bajo estrés."),
            T("p0-10", 3, "habilidad", "Juega 3 partidas al Juego de Kim",
                        "En Academia › Juego de Kim. Entrena la memoria visual que usarás para ser un testigo útil."),
            T("p0-11", 4, "comunidad", "Cuéntaselo a tu «Alfred»",
                        "Elige a una persona de confianza y explícale tu plan. Añádela como contacto en Más › Perfil. Ningún justiciero real trabaja solo: Batman tenía a Alfred por algo."),
            T("p0-12", 4, "ley", "Supera 5 escenarios en el simulador",
                        "Academia › Simulador. Consigue al menos 5 escenarios con la respuesta óptima."),
            T("p0-13", 4, "fisico", "Repite la evaluación física",
                        "Haz el test de nuevo y compáralo con el de la semana 1. Celebra cualquier mejora."),
        ]
    }


    const forja = {
        id: 1,
        codename: "LA FORJA",
        title: "Cuerpo y técnica de combate",
        weeks: [5, 12],
        icon: "flame.fill",
        location: "Casa (tu dojo)",
        summary: "Montas tu dojo en casa y empiezas el camino de los cinturones: guardia, golpes, caídas y suelo con clases guiadas por la app. Además, haces un curso presencial de primeros auxilios y construyes resistencia de verdad.",
        whyThisOrder: "La técnica de combate se construye igual que la fuerza: poco a poco y sin saltarse pasos. Primero la guardia y los pies, luego los golpes, luego la defensa y por último la autodefensa aplicada. Grabarte y ser honesto en cada examen es lo que sustituye al ojo de un instructor.",
        objectives: [
            "Entrenar en el Dojo de la app 2–3 veces por semana y obtener el cinturón blanco.",
            "Correr 5 km seguidos.",
            "Obtener un certificado presencial de primeros auxilios / RCP.",
            "Aprender a caer sin hacerte daño.",
            "Dominar las técnicas básicas de desescalada verbal.",
        ],
        safetyRules: [
            "Todavía no sales de ronda. Correr de noche, solo por zonas iluminadas y conocidas.",
            "Nada de sparring ni golpes a personas. Con compañero, solo los ejercicios técnicos del Dojo, al 30 % y sin tocar la cabeza.",
            "Descansa: el músculo crece cuando descansas, no cuando entrenas.",
        ],
        minorNote: "El Dojo es apto para menores: entrena las caídas siempre sobre colchoneta y, si practicas con alguien, que haya un adulto delante. Los cursos de primeros auxilios de Cruz Roja también tienen versiones para jóvenes.",
        tasks: [
            T("p1-01", 5, "equipo", "Monta tu dojo en casa",
                        "Entreno › Dojo en casa › Monta tu dojo. Despeja 2 × 2 m, pon una colchoneta o un colchón viejo para las caídas y coloca el móvil o un espejo para verte."),
            T("p1-02", 5, "habilidad", "Tu primera clase del Dojo",
                        "Haz la clase del cinturón blanco con el entrenador por voz activado. Antes, lee las técnicas de la guardia, el jab y el directo."),
            T("p1-03", 8, "habilidad", "Un mes de dojo sin faltar",
                        "2–3 clases del Dojo por semana durante 4 semanas. La constancia es la superpotencia."),
            T("p1-04", 6, "fisico", "Programa de 0 a 5 km",
                        "Elige 4 o 5 días en tu plan de entreno: la sesión de Resistencia te lleva de intervalos de trote a correr seguido. Objetivo: 5 km seguidos al final de la fase."),
            T("p1-05", 7, "fisico", "Termina el bloque Base de tu plan",
                        "Completa las 4 primeras semanas de tu plan de entreno. A partir de la 5.ª los ejercicios suben de nivel solos."),
            T("p1-06", 7, "habilidad", "Aprende a caer",
                        "Domina la caída hacia atrás del cinturón blanco (Entreno › Dojo) y haz la sesión «Aprender a caer». Siempre sobre colchoneta. Saber caer evita más lesiones que saber golpear."),
            T("p1-07", 9, "habilidad", "Curso presencial de primeros auxilios + DEA",
                        "Cruz Roja, SAMUR, Protección Civil o tu ayuntamiento los organizan (a menudo gratis o baratos). Busca uno que incluya RCP con maniquí y uso del desfibrilador (DEA)."),
            T("p1-08", 9, "mente", "Estudia «Desescalada»",
                        "Completa el módulo en Academia. Practica las frases en voz alta: suena raro, pero en un momento de tensión saldrán solas."),
            T("p1-09", 10, "fisico", "Aprende o mejora a nadar",
                        "Un rescatador que no nada bien se convierte en la segunda víctima. Si no sabes, apúntate a un curso en la piscina municipal."),
            T("p1-10", 10, "mente", "Revisa tu alimentación",
                        "Proteína en cada comida, fruta y verdura, 2 litros de agua. Alcohol: lo mínimo. Batman no entrena con resaca."),
            T("p1-11", 11, "habilidad", "Describe a 7 personas",
                        "Durante una semana, una vez al día, describe en la Bitácora (tipo Observación) a alguien que hayas visto: altura, complexión, ropa de arriba abajo, calzado y un rasgo distintivo. Sin hacer fotos ni seguir a nadie."),
            T("p1-12", 12, "fisico", "Corre 5 km sin parar",
                        "Da igual el tiempo. Registra el tiempo en tu siguiente test físico."),
            T("p1-14", 12, "habilidad", "Cinturón blanco",
                        "Completa 8 clases y todos los puntos del examen del cinturón blanco. Grábate para comprobarlo."),
            T("p1-13", 12, "fisico", "Test físico de fin de fase",
                        "Objetivo orientativo: 20 flexiones, 40 sentadillas/min, 60 s de plancha."),
        ]
    }


    const ciudad = {
        id: 2,
        codename: "LA CIUDAD",
        title: "Conoce tu territorio",
        weeks: [13, 20],
        icon: "building.2.fill",
        location: "Tu barrio (primero de día)",
        summary: "Batman conocía Gotham calle por calle. Tú vas a conocer tu barrio: rutas, puntos seguros, desfibriladores, farmacias de guardia, comisarías. Primero de día, luego al anochecer y acompañado.",
        whyThisOrder: "Ya tienes base física, sabes la ley y primeros auxilios. Ahora sí puedes salir, pero de forma progresiva: lo desconocido es lo que más riesgo genera de noche.",
        objectives: [
            "Mapear los puntos seguros de tu barrio.",
            "Conocer 3 rutas a pie de memoria.",
            "Configurar las herramientas de emergencia del móvil.",
            "Hacer tus primeras salidas nocturnas de forma segura.",
            "Conocer a tu comunidad.",
        ],
        safetyRules: [
            "Primero de día. Después al anochecer. Después de noche. Nunca te saltes pasos.",
            "Las salidas nocturnas, siempre con «Salida segura» activada y alguien informado.",
            "Tu papel es conocer el terreno, no buscar problemas. Si ves algo, llamas y te alejas.",
            "Nada de alcohol en tus salidas.",
        ],
        minorNote: "Si eres menor, haz todas las salidas de esta fase de día o acompañado por un adulto. Las salidas nocturnas solo, cuando seas mayor de edad.",
        tasks: [
            T("p2-01", 13, "equipo", "Configura Emergencia SOS y Ficha Médica",
                        "En el iPhone: Ajustes › Emergencia SOS (llamada con botones laterales) y la app Salud › Ficha Médica (alergias, grupo sanguíneo, contactos). Activa también compartir ubicación con tu «Alfred» en la app Buscar."),
            T("p2-02", 13, "equipo", "Instala AlertCops",
                        "Es la app oficial del Ministerio del Interior para alertar a Policía Nacional y Guardia Civil, incluso por chat. Útil cuando no puedes hablar. (Si no estás en España, busca la app equivalente de tu país)."),
            T("p2-03", 14, "habilidad", "Mapa de puntos seguros",
                        "Localiza y anota en la Bitácora: comisaría más cercana, centro de salud/hospital, farmacias 24 h, desfibriladores públicos (DEA), parque de bomberos y comercios abiertos hasta tarde."),
            T("p2-04", 14, "fisico", "3 rutas a pie de día",
                        "Recorre caminando o corriendo 3 rutas diferentes por tu barrio. Fíjate en nombres de calles, números de portal, zonas oscuras, salidas y lugares con gente."),
            T("p2-05", 15, "habilidad", "Estudia «Conciencia situacional»",
                        "Completa el módulo Ciudad y noche en Academia. Aprende el código de colores de Cooper."),
            T("p2-06", 16, "habilidad", "Orientación sin GPS",
                        "Haz una de tus rutas sin mirar el móvil. Si alguien te pregunta en el 112 dónde estás, tienes que saberlo sin abrir mapas."),
            T("p2-07", 16, "fisico", "Primera salida al anochecer (acompañado)",
                        "Repite una ruta conocida al anochecer con un amigo. Usa «Salida segura». Observa cómo cambia el barrio con la luz."),
            T("p2-08", 17, "comunidad", "Conoce a tu barrio",
                        "Preséntate al de la tienda de la esquina, al conserje, a tus vecinos. Los «ojos del barrio» son la mejor red de seguridad que existe."),
            T("p2-09", 18, "fisico", "Carrera nocturna con chaleco reflectante",
                        "Corre de noche por una ruta iluminada y conocida, con chaleco o prendas reflectantes, «Salida segura» activa y móvil cargado."),
            T("p2-10", 19, "habilidad", "Practica el aviso al 112 (en seco)",
                        "Escribe en la Bitácora cómo describirías por teléfono una emergencia en cada una de tus 3 rutas: dirección exacta, referencia visible, qué pasa. NO llames al 112 para practicar."),
            T("p2-11", 20, "mente", "Revisa tu porqué",
                        "Relee lo que escribiste en la semana 1. ¿Ha cambiado algo? Escribe una nueva entrada de Reflexión."),
            T("p2-13", 20, "habilidad", "Cinturón amarillo",
                        "Sigue con 2–3 clases del Dojo por semana y obtén el cinturón amarillo: los 6 golpes, esquivas y paradas."),
            T("p2-12", 20, "fisico", "Test físico de fin de fase",
                        "Objetivo orientativo: 25 flexiones, 5 km en menos de 35 min."),
        ]
    }


    const detective = {
        id: 3,
        codename: "EL DETECTIVE",
        title: "Observar, recordar, informar",
        weeks: [21, 28],
        icon: "magnifyingglass",
        location: "Calle (observación pasiva)",
        summary: "La faceta más infravalorada de Batman es la de detective. En la vida real, lo más útil que puede hacer un ciudadano ante un delito casi siempre es ser un testigo excelente: ver, recordar y transmitir información precisa a quien puede actuar.",
        whyThisOrder: "Antes de implicarte en servicios reales necesitas saber observar sin intervenir. Esto te entrena la paciencia, la memoria y el criterio, que son lo que de verdad salva situaciones.",
        objectives: [
            "Describir personas y vehículos con precisión.",
            "Hacer una llamada de emergencia clara y completa.",
            "Superar todos los escenarios del simulador con la respuesta óptima.",
            "Leer de primera mano los artículos legales clave.",
        ],
        safetyRules: [
            "Observar no es vigilar a personas concretas. Nunca sigas a nadie, nunca fotografíes a desconocidos.",
            "Si detectas algo sospechoso: distancia, aviso al 091/062/112 y te vas.",
            "No publiques nada en redes sobre incidentes o personas.",
        ],
        minorNote: null,
        tasks: [
            T("p3-01", 21, "habilidad", "Estudia «Observación y testimonio»",
                        "Completa el módulo en Academia: descripción de personas, vehículos y la llamada perfecta al 112."),
            T("p3-02", 21, "habilidad", "Juego de Kim: 80 % o más",
                        "Consigue al menos un 80 % en el Juego de Kim en modo difícil."),
            T("p3-03", 22, "habilidad", "Sesión de observación en un banco",
                        "30 minutos sentado en un lugar público de día, observando el entorno sin intervenir: flujos de gente, horarios, qué es normal allí. Anota en la Bitácora qué sería «anormal» en ese sitio."),
            T("p3-04", 23, "habilidad", "Vehículos: practica la descripción",
                        "Durante una semana, al ver un coche aparcado, di mentalmente: tipo, color, marca, y una característica (pegatina, golpe, baca). Sin apuntar matrículas de nadie."),
            T("p3-05", 24, "ley", "Lee los artículos originales",
                        "Busca en el BOE: Código Penal art. 20 (legítima defensa) y 195 (omisión del deber de socorro), y LECrim arts. 490 y 491 (detención por particulares). Leer la fuente evita mitos."),
            T("p3-06", 24, "ley", "Todos los escenarios con respuesta óptima",
                        "Completa el simulador entero con la máxima puntuación."),
            T("p3-07", 25, "mente", "Estudia «Mentalidad»",
                        "Completa el módulo: el estrés agudo, el miedo y cómo afectan a tu cuerpo."),
            T("p3-08", 26, "comunidad", "Charla o curso de mediación/desescalada",
                        "Muchos ayuntamientos, ONG y universidades organizan talleres de mediación de conflictos. Apúntate a uno."),
            T("p3-09", 27, "fisico", "Mantén el entreno: 12 sesiones en la fase",
                        "Registra en la app al menos 12 entrenamientos durante esta fase, además de tus clases."),
            T("p3-11", 28, "habilidad", "Cinturones naranja y verde",
                        "Patadas, defensa en movimiento y rodadas. Si vas más lento, no pasa nada: la técnica limpia es más importante que la velocidad."),
            T("p3-10", 28, "fisico", "Test físico de fin de fase",
                        "Objetivo orientativo: 30 flexiones, 5 km en menos de 32 min, 90 s de plancha."),
        ]
    }


    const guardian = {
        id: 4,
        codename: "EL GUARDIÁN",
        title: "Servicio real y organizado",
        weeks: [29, 40],
        icon: "shield.fill",
        location: "Calle, dentro de organizaciones",
        summary: "Aquí te pones el «traje»: un uniforme oficial de voluntario. Protección Civil y Cruz Roja hacen servicios nocturnos de verdad: preventivos en fiestas y conciertos, atención a personas sin hogar en noches de frío, búsquedas, emergencias. Es lo más parecido a ser Batman que existe, y es legal, útil y con respaldo.",
        whyThisOrder: "Ya tienes forma física, formación en primeros auxilios, criterio legal y capacidad de observación. Es el momento de poner todo eso al servicio de otros, con un equipo, formación continua, seguro y coordinación con los servicios de emergencia.",
        objectives: [
            "Entrar como voluntario en una organización de emergencias.",
            "Hacer tus primeros servicios nocturnos con uniforme.",
            "Obtener una certificación de Soporte Vital Básico + DEA.",
            "Avanzar de grado en tu arte marcial.",
        ],
        safetyRules: [
            "En servicio, sigue SIEMPRE la cadena de mando y los protocolos de tu organización.",
            "Fuera de servicio, sigues siendo un ciudadano: mismos límites legales que cualquiera.",
            "No organices «patrullas» por tu cuenta. Avisar y acompañar sí; buscar problemas, no.",
        ],
        minorNote: "Cruz Roja Juventud acepta voluntarios desde muy jóvenes, y muchas agrupaciones de Protección Civil admiten aspirantes desde los 16 con permiso. Elige estas opciones y deja las salidas nocturnas para cuando seas mayor de edad.",
        tasks: [
            T("p4-01", 29, "comunidad", "Solicita entrar en Protección Civil o Cruz Roja",
                        "Busca la agrupación de voluntarios de Protección Civil de tu municipio o la asamblea local de Cruz Roja. Pregunta por el proceso de ingreso y la formación básica."),
            T("p4-02", 31, "comunidad", "Completa la formación básica de voluntario",
                        "Suele durar varias semanas. Aprenderás comunicaciones, organización de emergencias y primeros auxilios aplicados."),
            T("p4-03", 33, "comunidad", "Primer servicio preventivo",
                        "Fiestas patronales, conciertos, carreras populares... Lo normal es empezar acompañando a voluntarios veteranos."),
            T("p4-04", 35, "comunidad", "Primer servicio nocturno",
                        "Un servicio de noche con tu organización. Tu primera noche protegiendo tu ciudad de verdad."),
            T("p4-05", 32, "habilidad", "Certificado de Soporte Vital Básico + DEA",
                        "Curso oficial (SVB/DEA). En muchas comunidades autónomas es necesario para usar un desfibrilador con plena acreditación."),
            T("p4-06", 34, "comunidad", "Ofrece acompañamiento seguro",
                        "Ofrece a amigos o compañeros acompañarles a casa después de una noche fuera. Es simple y evita muchas situaciones."),
            T("p4-07", 36, "comunidad", "Red de aviso vecinal",
                        "Propón a tus vecinos un grupo para avisarse de incidencias y llamar al 092 o 112. Avisar, no patrullar ni señalar a personas."),
            T("p4-08", 37, "habilidad", "Cinturón azul: autodefensa",
                        "Liberarte de agarres, defenderte en el suelo y escapar. Practica las variantes con compañero, despacio y con alguien de confianza."),
            T("p4-09", 38, "habilidad", "Curso de socorrista o rescate acuático (opcional)",
                        "Si te gusta el agua, el título de socorrista es una de las formaciones más útiles para salvar vidas."),
            T("p4-10", 39, "comunidad", "Usa «Salida segura» en 10 salidas",
                        "El hábito de que alguien siempre sepa dónde estás tiene que ser automático."),
            T("p4-11", 40, "fisico", "Test físico de fin de fase",
                        "Objetivo orientativo: 35 flexiones, 5 km en menos de 30 min, 2 min de plancha."),
        ]
    }


    const caballero = {
        id: 5,
        codename: "CABALLERO DE LA NOCHE",
        title: "Hazlo tu vida",
        weeks: [41, 52],
        icon: "moon.stars.fill",
        location: "Donde te necesiten",
        summary: "Ya eres una persona preparada, en forma y útil en una emergencia. La última fase es decidir hasta dónde quieres llevarlo: profesionalizarte (policía, bombero, técnico de emergencias, vigilante de seguridad, socorrista) o seguir como voluntario y convertirte en mentor de otros.",
        whyThisOrder: "Batman no es un año de entrenamiento: es una vida de compromiso. Esta fase no termina; se convierte en tu rutina de mantenimiento.",
        objectives: [
            "Elegir tu camino a largo plazo.",
            "Enseñar lo que sabes a otras personas.",
            "Mantener la forma física y la formación al día.",
        ],
        safetyRules: [
            "La experiencia trae exceso de confianza: repasa el Código del Vigilante cada mes.",
            "Cuida tu salud mental. Lo que ves en emergencias pesa: habla de ello.",
        ],
        minorNote: "Si eres menor, esta fase es para planificar: ¿qué estudios o formación necesitas para el camino que te gusta? Empieza a prepararlo.",
        tasks: [
            T("p5-01", 41, "comunidad", "Estudia «Caminos reales»",
                        "Lee el módulo en Academia con todas las vías profesionales y de voluntariado."),
            T("p5-02", 42, "comunidad", "Elige tu camino y sus requisitos",
                        "Investiga requisitos de edad, estudios, pruebas físicas y temario del camino que elijas. Escríbelo en la Bitácora."),
            T("p5-03", 44, "comunidad", "Primer paso formal",
                        "Matricúlate en el curso, la FP o la academia de oposiciones, o asume más responsabilidad en tu agrupación."),
            T("p5-04", 45, "comunidad", "Enseña RCP a 5 personas",
                        "Familia, amigos, compañeros. Cada persona que sabe RCP es un posible salvavidas más en tu ciudad."),
            T("p5-05", 46, "comunidad", "Dona sangre",
                        "Cada donación puede ayudar a varias personas. Hombres hasta 4 veces al año y mujeres hasta 3."),
            T("p5-06", 48, "comunidad", "Organiza una jornada en tu barrio",
                        "Con tu agrupación, el ayuntamiento o una asociación: taller de RCP, seguridad vial o prevención."),
            T("p5-07", 50, "mente", "Carta a tu yo de la semana 1",
                        "Escribe en la Bitácora qué le dirías a la persona que empezó este programa."),
            T("p5-10", 50, "habilidad", "Cinturones marrón y negro",
                        "Técnica bajo presión y maestría. El cinturón negro incluye enseñar los fundamentos a otra persona."),
            T("p5-08", 52, "fisico", "Test físico final",
                        "Compara con tu primer test. Mira todo lo que has construido."),
            T("p5-09", 52, "mente", "Plan de mantenimiento",
                        "Define tu semana tipo para siempre: entrenos, clases, servicios, descanso y formación continua (reciclaje de RCP cada 1–2 años)."),
        ]
    }

  return all();
})();

const WORKOUTS = (() => {
    const jumpingJacks = {id: "jacks", name: "Jumping jacks", icon: "figure.mixed.cardio",
        howTo: "Salta abriendo piernas y brazos a la vez, y vuelve a cerrar. Ritmo constante.",
        easier: "Sin saltar: abre una pierna cada vez mientras subes los brazos."}
    const squats = {id: "squat", name: "Sentadillas", icon: "figure.strengthtraining.functional",
        howTo: "Pies al ancho de hombros. Baja como si te sentaras en una silla, espalda recta, rodillas en la dirección de los pies. Sube empujando con los talones.",
        easier: "Baja solo hasta donde controles, con los brazos estirados al frente para equilibrarte."}
    const pushups = {id: "pushup", name: "Flexiones", icon: "figure.strengthtraining.traditional",
        howTo: "Manos algo más anchas que los hombros, cuerpo en línea recta de cabeza a talones. Baja el pecho casi al suelo y empuja. Codos a unos 45°, no abiertos en cruz.",
        easier: "Apoya las rodillas en el suelo."}
    const glutebridge = {id: "bridge", name: "Puente de glúteo", icon: "figure.cooldown",
        howTo: "Tumbado boca arriba, rodillas dobladas. Eleva la cadera apretando glúteos hasta formar una línea recta hombros-rodillas. Aguanta 1 s arriba.",
        easier: "Reduce el recorrido."}
    const plank = {id: "plank", name: "Plancha", icon: "figure.core.training",
        howTo: "Apoyado en antebrazos y puntas de los pies. Cuerpo recto, abdomen y glúteos apretados. No dejes caer la cadera.",
        easier: "Apoya las rodillas."}
    const sidePlank = {id: "sideplank", name: "Plancha lateral", icon: "figure.core.training",
        howTo: "De lado, apoyado en un antebrazo, cadera arriba y cuerpo recto. El tiempo indicado es por cada lado.",
        easier: "Apoya la rodilla de abajo."}
    const superman = {id: "superman", name: "Superman", icon: "figure.pilates",
        howTo: "Boca abajo, eleva a la vez brazos estirados y piernas, aguanta 2 s y baja despacio. Fortalece la espalda.",
        easier: "Eleva solo brazo y pierna contrarios alternando."}
    const climbers = {id: "climbers", name: "Mountain climbers", icon: "figure.run",
        howTo: "En posición de flexión, lleva las rodillas al pecho alternando, rápido pero sin perder la línea del cuerpo.",
        easier: "Hazlo despacio, paso a paso."}
    const lunges = {id: "lunge", name: "Zancadas", icon: "figure.walk",
        howTo: "Da un paso largo y baja hasta que ambas rodillas formen 90°. La rodilla trasera casi roza el suelo. Alterna piernas.",
        easier: "Paso más corto y bajada parcial."}
    const chairDips = {id: "dips", name: "Fondos en silla", icon: "figure.strengthtraining.traditional",
        howTo: "Manos en el borde de una silla estable (contra la pared), piernas delante. Baja doblando codos hasta 90° y sube.",
        easier: "Piernas dobladas y recorrido corto."}
    const burpees = {id: "burpee", name: "Burpees", icon: "figure.cross.training",
        howTo: "De pie, agáchate, manos al suelo, salta atrás a plancha, vuelve a recoger y salta arriba. Ritmo controlado.",
        easier: "Sin flexión y sin salto: da los pasos atrás y adelante."}
    const invertedRow = {id: "row", name: "Remo invertido", icon: "figure.strengthtraining.traditional",
        howTo: "Bajo una mesa MUY robusta (o con barra baja en un parque), agarra el borde y tira del pecho hacia él con el cuerpo recto. Comprueba antes que la mesa no vuelque.",
        easier: "Con toalla en una puerta cerrada: tira de ti hacia la puerta inclinado hacia atrás."}
    const bulgarian = {id: "bulgarian", name: "Sentadilla búlgara", icon: "figure.strengthtraining.functional",
        howTo: "Pie trasero apoyado en una silla o sofá, baja con la pierna delantera. Repeticiones por pierna.",
        easier: "Zancada estática con ambos pies en el suelo."}
    const hollow = {id: "hollow", name: "Hollow hold", icon: "figure.core.training",
        howTo: "Boca arriba, zona lumbar pegada al suelo, eleva hombros y piernas estiradas formando una «banana». Aguanta.",
        easier: "Rodillas dobladas o brazos a los lados."}
    const shadowBoxing = {id: "shadow", name: "Sombra (boxeo)", icon: "figure.boxing",
        howTo: "Guardia alta, barbilla abajo. Golpes rectos y desplazamientos ligeros. Respira al golpear. Usa la técnica que hayas aprendido en el Dojo.",
        easier: "Ritmo suave, solo desplazamientos y guardia."}
    const sprawl = {id: "sprawl", name: "Sprawls", icon: "figure.cross.training",
        howTo: "Como un burpee rápido sin salto: echa las piernas atrás y la cadera al suelo para «defender un derribo», y vuelve a guardia.",
        easier: "Pasos atrás en vez de salto."}
    const breakfallBack = {id: "ukemi-back", name: "Caída hacia atrás", icon: "figure.fall",
        howTo: "SOBRE COLCHONETA O COLCHÓN. Desde sentado: barbilla al pecho, ruedas hacia atrás y golpeas el suelo con ambos brazos estirados a 45° para repartir el impacto. Cuando lo domines, desde cuclillas.",
        easier: "Solo el gesto de barbilla al pecho y rodar suave sobre la espalda."}
    const breakfallSide = {id: "ukemi-side", name: "Caída lateral", icon: "figure.fall",
        howTo: "SOBRE COLCHONETA. Desde cuclillas, extiende una pierna cruzando por delante, cae de lado y golpea el suelo con el brazo de ese lado. Barbilla siempre al pecho. Alterna lados.",
        easier: "Desde sentado, solo el balanceo y el golpe de brazo."}
    const roll = {id: "roll", name: "Rodada hacia delante", icon: "figure.gymnastics",
        howTo: "SOBRE COLCHONETA. Rodada diagonal por el hombro (no por la cabeza) hasta la cadera contraria y te levantas. Sigue la progresión de la técnica «Rodada hacia delante» del Dojo.",
        easier: "Rodada desde rodillas, muy despacio."}
    const mobility = {id: "mobility", name: "Movilidad articular", icon: "figure.flexibility",
        howTo: "Círculos de cuello, hombros, cadera, rodillas y tobillos. 10 en cada sentido, sin forzar.",
        easier: "Sentado en el suelo."}
    const hipStretch = {id: "hip", name: "Estiramiento de cadera", icon: "figure.flexibility",
        howTo: "Postura de zancada con rodilla trasera en el suelo, empuja la cadera adelante. Tiempo por lado.",
        easier: "Apoya las manos en una silla."}
    const hamstring = {id: "hamstring", name: "Estiramiento isquios", icon: "figure.flexibility",
        howTo: "Sentado con piernas estiradas, inclínate hacia delante con la espalda recta. Sin rebotes.",
        easier: "Una pierna cada vez, la otra doblada."}
    const boxBreathing = {id: "breath", name: "Respiración cuadrada", icon: "wind",
        howTo: "4 s inspirar por la nariz, 4 s retener, 4 s soltar por la boca, 4 s retener. Repetir.",
        easier: "Usa 3 s en cada fase."}
    const warmJog = {id: "jog-warm", name: "Calentamiento caminando/trote", icon: "figure.walk",
        howTo: "Camina rápido o trota muy suave. Deberías poder hablar sin problema.",
        easier: "Solo caminar."}
    const easyRun = {id: "jog", name: "Carrera suave", icon: "figure.run",
        howTo: "Ritmo en el que puedas mantener una conversación. Si te ahogas, camina 1 min y vuelve a trotar.",
        easier: "Alterna 1 min trote y 1 min caminando."}
    const strides = {id: "strides", name: "Progresivos", icon: "figure.run",
        howTo: "Acelera poco a poco durante 20 s hasta casi tu máxima velocidad y vuelve caminando.",
        easier: "Llega solo al 70 % de tu velocidad."}
    const balance = {id: "balance", name: "Equilibrio en línea", icon: "figure.stand",
        howTo: "Camina sobre una línea del suelo o un bordillo BAJO (menos de 20 cm), mirando al frente. Ida y vuelta.",
        easier: "Sobre una línea pintada en el suelo."}
    const precision = {id: "precision", name: "Saltos de precisión", icon: "figure.jumprope",
        howTo: "A nivel del suelo: salta con los pies juntos de una marca a otra (1–1,5 m) y aterriza suave y en silencio, sobre la parte delantera del pie, flexionando rodillas.",
        easier: "Distancia más corta."}
    const stepUps = {id: "stepup", name: "Subidas a banco", icon: "figure.step.training",
        howTo: "Sube a un banco o escalón estable con una pierna, baja controlado. Repeticiones por pierna.",
        easier: "Escalón más bajo."}
    const quadruped = {id: "quad", name: "Cuadrupedia", icon: "figure.play",
        howTo: "A cuatro patas con rodillas a 2 cm del suelo, avanza moviendo mano y pie contrarios a la vez.",
        easier: "Rodillas apoyadas."}


    const inclinePushup = {id: "pushup-incline", name: "Flexiones inclinadas", icon: "figure.strengthtraining.traditional",
        howTo: "Manos en el borde de una mesa estable o en la encimera, cuerpo recto. Baja el pecho hasta el borde y empuja. Cuanto más baja la superficie, más difícil.",
        easier: "Hazlas contra la pared."}
    const kneePushup = {id: "pushup-knee", name: "Flexiones de rodillas", icon: "figure.strengthtraining.traditional",
        howTo: "Rodillas en el suelo y línea recta de rodillas a cabeza. Baja el pecho casi al suelo con los codos a 45° y empuja.",
        easier: "Baja muy despacio desde arriba con las rodillas apoyadas y sube como puedas."}
    const declinePushup = {id: "pushup-decline", name: "Flexiones declinadas", icon: "figure.strengthtraining.traditional",
        howTo: "Pies sobre una silla o el sofá y manos en el suelo. Cuerpo recto, baja controlado y empuja. Trabaja más hombro y pecho alto.",
        easier: "Flexiones normales."}
    const diamondPushup = {id: "pushup-diamond", name: "Flexiones diamante", icon: "figure.strengthtraining.traditional",
        howTo: "Manos juntas bajo el pecho formando un rombo con pulgares e índices. Codos pegados al cuerpo. Mucho tríceps.",
        easier: "Manos al ancho de hombros con codos pegados."}
    const archerPushup = {id: "pushup-archer", name: "Flexiones arquero", icon: "figure.strengthtraining.traditional",
        howTo: "Manos muy abiertas. Baja hacia un lado doblando ese brazo mientras el otro se queda casi estirado. Alterna lados. Paso previo a la flexión a una mano.",
        easier: "Flexiones diamante."}
    const pike = {id: "pike", name: "Flexiones en pica", icon: "figure.strengthtraining.functional",
        howTo: "Cadera alta formando una V invertida. Dobla los codos y lleva la cabeza hacia el suelo, por delante de las manos. Fortalece los hombros.",
        easier: "Pies más lejos de las manos y recorrido corto."}
    const pikeElevated = {id: "pike-elevated", name: "Pica con pies elevados", icon: "figure.strengthtraining.functional",
        howTo: "Como la flexión en pica pero con los pies en una silla, para cargar más peso en los hombros. Baja la cabeza despacio.",
        easier: "Flexiones en pica en el suelo."}
    const towelRow = {id: "row-towel", name: "Remo con toalla en puerta", icon: "figure.strengthtraining.traditional",
        howTo: "Pasa una toalla por el pomo de ambos lados de una puerta CERRADA y con pestillo. Agarra los extremos, inclínate hacia atrás con el cuerpo recto y tira de ti hacia la puerta juntando las escápulas.",
        easier: "Inclínate menos."}
    const rowFeetUp = {id: "row-feet", name: "Remo invertido con pies elevados", icon: "figure.strengthtraining.traditional",
        howTo: "Como el remo invertido bajo una mesa MUY robusta, pero con los pies en una silla para que el cuerpo quede horizontal. Pecho a la mesa.",
        easier: "Remo invertido con los pies en el suelo."}
    const towelRowOneArm = {id: "row-towel-one", name: "Remo a una mano con toalla", icon: "figure.strengthtraining.traditional",
        howTo: "Como el remo con toalla en la puerta pero agarrando con una sola mano. Sin girar el tronco. Repeticiones por brazo.",
        easier: "Remo con toalla a dos manos."}
    const deadHang = {id: "hang", name: "Colgarse de la barra", icon: "figure.climbing",
        howTo: "Cuélgate de la barra con los brazos estirados y los hombros activos (aléjalos de las orejas). Fortalece el agarre y prepara las dominadas. Comprueba antes que la barra está bien sujeta.",
        easier: "Con los pies apoyados en una silla para quitar peso."}
    const negativePullup = {id: "pullup-negative", name: "Dominadas negativas", icon: "figure.climbing",
        howTo: "Sube con ayuda de una silla hasta tener la barbilla sobre la barra y baja lo más despacio posible (3–5 s) hasta estirar los brazos.",
        easier: "Colgarse de la barra."}
    const assistedPullup = {id: "pullup-assisted", name: "Dominadas asistidas", icon: "figure.climbing",
        howTo: "Un pie apoyado en una silla detrás de ti: tira con los brazos y usa la pierna solo lo justo para completar la subida.",
        easier: "Dominadas negativas."}
    const pullup = {id: "pullup", name: "Dominadas", icon: "figure.climbing",
        howTo: "Agarre algo más ancho que los hombros. Tira hasta pasar la barbilla por encima de la barra, sin balancearte, y baja controlado hasta estirar los brazos.",
        easier: "Dominadas asistidas con una silla."}
    const sitToStand = {id: "sit-stand", name: "Sentarse y levantarse", icon: "figure.strengthtraining.functional",
        howTo: "De pie delante de una silla, siéntate despacio y levántate sin ayudarte con las manos. Pies firmes y rodillas hacia fuera.",
        easier: "Ayúdate con las manos en los muslos."}
    const reverseLunge = {id: "lunge-back", name: "Zancada hacia atrás", icon: "figure.walk",
        howTo: "Da un paso largo hacia atrás y baja hasta que las dos rodillas formen 90°. Vuelve empujando con el talón delantero. Es más suave para las rodillas que la zancada hacia delante.",
        easier: "Baja menos y más despacio."}
    const jumpSquat = {id: "squat-jump", name: "Sentadilla con salto", icon: "figure.jumprope",
        howTo: "Sentadilla normal y salta hacia arriba con fuerza. Aterriza suave sobre la parte delantera del pie y baja directamente a la siguiente.",
        easier: "Sentadilla rápida subiendo de puntillas, sin saltar."}
    const pauseSquat = {id: "squat-pause", name: "Sentadilla con pausa", icon: "figure.strengthtraining.functional",
        howTo: "Baja en 3 segundos, aguanta 2 segundos abajo sin rebotar y sube con fuerza. Sin impacto y muy exigente.",
        easier: "Pausa de 1 segundo."}
    const pistolBox = {id: "pistol-box", name: "Sentadilla a una pierna a banco", icon: "figure.strengthtraining.functional",
        howTo: "De pie sobre una pierna delante de una silla, la otra estirada al frente. Siéntate despacio con una pierna y levántate con ella. Repeticiones por pierna.",
        easier: "Sentadilla búlgara."}
    const singleLegBridge = {id: "bridge-single", name: "Puente a una pierna", icon: "figure.cooldown",
        howTo: "Como el puente de glúteo pero con una pierna estirada en el aire. Sube la cadera sin que se incline. Repeticiones por pierna.",
        easier: "Puente con las dos piernas."}
    const singleLegRDL = {id: "rdl-single", name: "Peso muerto a una pierna", icon: "figure.strengthtraining.functional",
        howTo: "De pie sobre una pierna, inclina el tronco hacia delante con la espalda recta mientras la otra pierna sube atrás. Baja hasta notar estiramiento detrás del muslo y sube apretando glúteo.",
        easier: "Con la punta del pie de atrás tocando el suelo."}
    const deadBug = {id: "deadbug", name: "Dead bug", icon: "figure.core.training",
        howTo: "Boca arriba, brazos al techo y rodillas a 90°. Estira a la vez un brazo y la pierna contraria sin despegar la zona lumbar del suelo. Alterna. Repeticiones por lado.",
        easier: "Mueve solo las piernas."}
    const birdDog = {id: "birddog", name: "Bird dog", icon: "figure.pilates",
        howTo: "A cuatro patas, estira a la vez un brazo y la pierna contraria hasta formar una línea. Aguanta 2 s sin girar la cadera. Repeticiones por lado.",
        easier: "Estira solo la pierna."}
    const legRaises = {id: "legraise", name: "Elevaciones de piernas", icon: "figure.core.training",
        howTo: "Boca arriba con las manos bajo los glúteos. Sube las piernas estiradas hasta la vertical y bájalas despacio sin tocar el suelo ni arquear la espalda.",
        easier: "Con las rodillas dobladas."}
    const plankTaps = {id: "plank-taps", name: "Plancha con toques de hombro", icon: "figure.core.training",
        howTo: "En plancha alta (brazos estirados), toca el hombro contrario con una mano y alterna sin mover la cadera. Pies algo separados.",
        easier: "Con las rodillas apoyadas."}
    const march = {id: "march", name: "Marcha con rodillas altas", icon: "figure.walk",
        howTo: "Sin saltar: marcha en el sitio subiendo las rodillas a la altura de la cadera y moviendo los brazos rápido. Cero impacto, mucho pulso.",
        easier: "Ritmo más lento."}
    const skaters = {id: "skaters", name: "Saltos de patinador", icon: "figure.skating",
        howTo: "Salta lateralmente de un pie al otro, aterrizando suave y llevando la pierna libre por detrás. Como un patinador de velocidad.",
        easier: "Paso lateral sin salto."}
    const kneeStrikes = {id: "knees", name: "Rodillazos alternos", icon: "figure.kickboxing",
        howTo: "Guardia alta. Sube la rodilla con fuerza hacia delante mientras bajas las manos como si agarraras una cabeza imaginaria. Alterna piernas, al aire o a un cojín sujeto contra la pared.",
        easier: "Ritmo lento, sin bajar las manos."}
    const slips = {id: "slips", name: "Esquivas y desplazamientos", icon: "figure.boxing",
        howTo: "Guardia alta y rodillas flexionadas. Esquiva doblando un poco las rodillas y moviendo la cabeza a un lado y a otro, y desplázate en ángulo con pasos cortos. Nunca cruces los pies.",
        easier: "Solo desplazamientos."}
    const briskWalk = {id: "walk", name: "Caminata rápida", icon: "figure.walk",
        howTo: "Camina rápido moviendo los brazos, a un ritmo en el que te cueste un poco hablar. Por zonas iluminadas si es tarde.",
        easier: "Ritmo cómodo."}


    const chinTuck = {id: "chin-tuck", name: "Barbilla atrás", icon: "person.crop.circle",
        howTo: "De pie o sentado con la espalda recta, lleva la cabeza hacia atrás como si te hicieras papada, sin bajar la mirada. Aguanta 3 segundos y suelta. Corrige la cabeza adelantada del móvil.",
        easier: "Tumbado boca arriba, empujando suavemente la nuca contra el suelo."}
    const wallAngel = {id: "wall-angel", name: "Ángeles en la pared", icon: "figure.arms.open",
        howTo: "Espalda, glúteos y cabeza pegados a la pared. Brazos en forma de W con los codos y las muñecas tocando la pared; súbelos hasta formar una Y y baja despacio sin despegarlos.",
        easier: "Sube solo hasta donde puedas sin despegar los brazos."}
    const doorStretch = {id: "door-stretch", name: "Estiramiento de pecho en la puerta", icon: "door.left.hand.open",
        howTo: "Antebrazos apoyados en el marco de una puerta, codos a la altura de los hombros. Da un paso adelante hasta notar el estiramiento en el pecho. Sin dolor.",
        easier: "Con un solo brazo cada vez."}
    const scapSqueeze = {id: "scap-squeeze", name: "Retracción escapular", icon: "figure.strengthtraining.traditional",
        howTo: "Brazos doblados a los lados. Junta las escápulas hacia atrás y hacia abajo como si quisieras sujetar un lápiz entre ellas. Aguanta 2 segundos y suelta.",
        easier: "Menos repeticiones y más lento."}


    const pausePushup = {id: "pushup-pause", name: "Flexiones con pausa", icon: "figure.strengthtraining.traditional",
        howTo: "Flexión normal, pero aguanta 2 segundos abajo con el pecho a un dedo del suelo, sin apoyarte, y sube con fuerza.",
        easier: "Flexiones normales."}
    const floorDips = {id: "dips-floor", name: "Fondos en el suelo", icon: "figure.strengthtraining.traditional",
        howTo: "Sentado en el suelo, manos detrás de la cadera con los dedos hacia ti y rodillas dobladas. Levanta la cadera y dobla y estira los codos. Trabaja el tríceps.",
        easier: "Sin levantar tanto la cadera."}
    const proneRow = {id: "row-prone", name: "Remo boca abajo", icon: "figure.pilates",
        howTo: "Tumbado boca abajo, brazos estirados al frente y algo levantados. Tira de los codos hacia las costillas juntando las escápulas, aguanta 1 segundo y vuelve.",
        easier: "Con los brazos apoyados en el suelo entre repeticiones."}
    const proneYTW = {id: "ytw", name: "Y-T-W boca abajo", icon: "figure.pilates",
        howTo: "Boca abajo, frente cerca del suelo. Levanta los brazos formando una Y, baja; luego una T, baja; luego una W con los codos doblados. Eso es 1 repetición.",
        easier: "Solo la T."}
    const backWidow = {id: "back-widow", name: "Viuda de espalda", icon: "figure.core.training",
        howTo: "Boca arriba con rodillas dobladas y codos doblados junto al cuerpo. Empuja los codos contra el suelo para levantar la parte alta de la espalda, aguanta 2 segundos y baja. Espalda alta y bíceps sin nada.",
        easier: "Levanta menos y aguanta 1 segundo."}
    const supermanPull = {id: "superman-pull", name: "Superman con tirón", icon: "figure.pilates",
        howTo: "En postura de superman, brazos estirados al frente. Tira de los codos hacia abajo como en una dominada, juntando las escápulas, y vuelve a estirar sin bajar el pecho.",
        easier: "Con las piernas apoyadas."}
    const splitSquat = {id: "split-squat", name: "Zancada estática", icon: "figure.walk",
        howTo: "Un pie delante y otro detrás, separados como en una zancada. Baja recto hasta que la rodilla de atrás casi toque el suelo y sube, sin mover los pies. Repeticiones por pierna.",
        easier: "Baja solo la mitad."}
    const shrimpSquat = {id: "shrimp", name: "Sentadilla del patinador", icon: "figure.strengthtraining.functional",
        howTo: "De pie sobre una pierna, dobla la otra hacia atrás. Baja con la pierna de apoyo hasta que la rodilla de atrás toque el suelo con suavidad y sube. Brazos al frente para equilibrarte. Repeticiones por pierna.",
        easier: "Baja solo hasta donde controles."}
    const floorAngel = {id: "floor-angel", name: "Ángeles en el suelo", icon: "figure.arms.open",
        howTo: "Boca arriba con las rodillas dobladas y la zona lumbar pegada al suelo. Brazos en W con codos y dorso de las manos tocando el suelo; deslízalos hasta formar una Y y vuelve despacio sin despegarlos.",
        easier: "Sube solo hasta donde puedas sin despegar los brazos."}
    const floorChestStretch = {id: "chest-floor", name: "Estiramiento de pecho en el suelo", icon: "figure.cooldown",
        howTo: "Boca abajo, un brazo estirado en cruz con la palma en el suelo. Gira el cuerpo hacia el otro lado, ayudándote con la otra mano, hasta notar el estiramiento en el pecho. El tiempo es por lado.",
        easier: "Gira menos."}


    const library = [
        jumpingJacks,
        squats,
        pushups,
        glutebridge,
        plank,
        sidePlank,
        superman,
        climbers,
        lunges,
        burpees,
        hollow,
        shadowBoxing,
        sprawl,
        mobility,
        hipStretch,
        hamstring,
        boxBreathing,
        warmJog,
        easyRun,
        strides,
        quadruped,
        kneePushup,
        diamondPushup,
        archerPushup,
        pike,
        reverseLunge,
        jumpSquat,
        pauseSquat,
        singleLegBridge,
        singleLegRDL,
        deadBug,
        birdDog,
        legRaises,
        plankTaps,
        march,
        skaters,
        kneeStrikes,
        slips,
        briskWalk,
        chinTuck,
        scapSqueeze,
        pausePushup,
        floorDips,
        proneRow,
        proneYTW,
        backWidow,
        supermanPull,
        splitSquat,
        shrimpSquat,
        floorAngel,
        floorChestStretch,
    ]


    const all = () => [cuevaA, cuevaB, movilidad, caidas, forjaFuerza, forjaCombate, carrera, agilidad, guardian, postura]

    const postura = {
        id: "postura", name: "Postura", focus: "Cabeza, hombros y espalda en su sitio",
        place: "Casa", minPhase: 0, minutes: 5,
        notes: "5 minutos al día corrigen la postura del móvil y te hacen parecer más alto y seguro.",
        blocks: [
            {exercise: chinTuck, sets: 2, reps: "10", seconds: null, rest: 10},
            {exercise: floorAngel, sets: 2, reps: "8", seconds: null, rest: 15},
            {exercise: scapSqueeze, sets: 2, reps: "12", seconds: null, rest: 10},
            {exercise: floorChestStretch, sets: 1, reps: null, seconds: 30, rest: 0},
        ]}

    const cuevaA = {
        id: "cueva-a", name: "Cueva A · Fuerza base", focus: "Fuerza general con tu peso",
        place: "Casa", minPhase: 0, minutes: 25, notes: "Si es tu primera vez, haz la versión fácil de cada ejercicio. Termina la sesión con sensación de que podías más.",
        blocks: [
            {exercise: jumpingJacks, sets: 2, reps: null, seconds: 40, rest: 20},
            {exercise: squats, sets: 3, reps: "12", seconds: null, rest: 60},
            {exercise: pushups, sets: 3, reps: "máx. con buena técnica", seconds: null, rest: 60},
            {exercise: glutebridge, sets: 3, reps: "15", seconds: null, rest: 45},
            {exercise: plank, sets: 3, reps: null, seconds: 30, rest: 45},
            {exercise: superman, sets: 2, reps: "12", seconds: null, rest: 45},
        ]}

    const cuevaB = {
        id: "cueva-b", name: "Cueva B · Resistencia", focus: "Cardio y resistencia muscular",
        place: "Casa", minPhase: 0, minutes: 25, notes: null,
        blocks: [
            {exercise: mobility, sets: 1, reps: null, seconds: 120, rest: 10},
            {exercise: climbers, sets: 3, reps: null, seconds: 30, rest: 30},
            {exercise: lunges, sets: 3, reps: "10/pierna", seconds: null, rest: 60},
            {exercise: chairDips, sets: 3, reps: "8", seconds: null, rest: 60},
            {exercise: burpees, sets: 3, reps: "6", seconds: null, rest: 60},
            {exercise: sidePlank, sets: 2, reps: null, seconds: 20, rest: 30},
        ]}

    const movilidad = {
        id: "movilidad", name: "Movilidad y calma", focus: "Recuperación, flexibilidad y control del estrés",
        place: "Casa", minPhase: 0, minutes: 15, notes: "Perfecta para los días de descanso o antes de dormir.",
        blocks: [
            {exercise: mobility, sets: 1, reps: null, seconds: 180, rest: 10},
            {exercise: hipStretch, sets: 2, reps: null, seconds: 40, rest: 10},
            {exercise: hamstring, sets: 2, reps: null, seconds: 45, rest: 10},
            {exercise: boxBreathing, sets: 1, reps: null, seconds: 300, rest: 0},
        ]}

    const caidas = {
        id: "caidas", name: "Aprender a caer", focus: "Caídas seguras (ukemi)",
        place: "Casa (colchoneta)", minPhase: 1, minutes: 20,
        notes: "Solo sobre superficie blanda: colchoneta gruesa, colchón en el suelo o tatami. Lee antes las técnicas de caídas del Dojo. Si tienes problemas de cuello o espalda, consulta antes con tu médico.",
        blocks: [
            {exercise: mobility, sets: 1, reps: null, seconds: 120, rest: 10},
            {exercise: breakfallBack, sets: 3, reps: "8", seconds: null, rest: 45},
            {exercise: breakfallSide, sets: 3, reps: "6/lado", seconds: null, rest: 45},
            {exercise: roll, sets: 3, reps: "4", seconds: null, rest: 60},
        ]}

    const forjaFuerza = {
        id: "forja-fuerza", name: "Forja · Fuerza", focus: "Fuerza relativa y control corporal",
        place: "Casa o parque", minPhase: 1, minutes: 35, notes: null,
        blocks: [
            {exercise: jumpingJacks, sets: 2, reps: null, seconds: 45, rest: 15},
            {exercise: pushups, sets: 4, reps: "12–15", seconds: null, rest: 75},
            {exercise: invertedRow, sets: 4, reps: "8", seconds: null, rest: 75},
            {exercise: bulgarian, sets: 3, reps: "10/pierna", seconds: null, rest: 75},
            {exercise: chairDips, sets: 3, reps: "12", seconds: null, rest: 60},
            {exercise: hollow, sets: 3, reps: null, seconds: 30, rest: 45},
        ]}

    const forjaCombate = {
        id: "forja-combate", name: "Forja · Combate", focus: "Resistencia anaeróbica tipo asalto",
        place: "Casa", minPhase: 1, minutes: 30,
        notes: "Simula la intensidad de un asalto, que es agotadora incluso para gente en forma. Complementa las clases del Dojo.",
        blocks: [
            {exercise: mobility, sets: 1, reps: null, seconds: 120, rest: 10},
            {exercise: shadowBoxing, sets: 5, reps: null, seconds: 60, rest: 30},
            {exercise: sprawl, sets: 4, reps: null, seconds: 30, rest: 30},
            {exercise: burpees, sets: 3, reps: "10", seconds: null, rest: 60},
            {exercise: plank, sets: 2, reps: null, seconds: 60, rest: 30},
            {exercise: boxBreathing, sets: 1, reps: null, seconds: 120, rest: 0},
        ]}

    const carrera = {
        id: "carrera", name: "Reconocimiento", focus: "Carrera aeróbica por tu barrio",
        place: "Exterior", minPhase: 2, minutes: 40,
        notes: "De día o por zonas iluminadas. Si es de noche: chaleco reflectante, «Salida segura» activada y ruta conocida. Aprovecha para fijarte en calles y puntos seguros.",
        blocks: [
            {exercise: warmJog, sets: 1, reps: null, seconds: 300, rest: 0},
            {exercise: easyRun, sets: 1, reps: null, seconds: 1500, rest: 60},
            {exercise: strides, sets: 5, reps: null, seconds: 20, rest: 60},
            {exercise: hamstring, sets: 1, reps: null, seconds: 60, rest: 0},
        ]}

    const agilidad = {
        id: "agilidad", name: "Agilidad urbana", focus: "Equilibrio, aterrizajes y control (parkour seguro)",
        place: "Parque", minPhase: 2, minutes: 30,
        notes: "Nada de alturas, tejados ni propiedad privada. Esto es control del cuerpo a ras de suelo. Si quieres más, busca un club de parkour con monitores.",
        blocks: [
            {exercise: mobility, sets: 1, reps: null, seconds: 120, rest: 10},
            {exercise: balance, sets: 3, reps: null, seconds: 60, rest: 30},
            {exercise: precision, sets: 3, reps: "8", seconds: null, rest: 60},
            {exercise: stepUps, sets: 3, reps: "12/pierna", seconds: null, rest: 60},
            {exercise: quadruped, sets: 3, reps: null, seconds: 30, rest: 45},
        ]}

    const guardian = {
        id: "guardian", name: "Circuito del Guardián", focus: "Preparación física para pruebas de acceso",
        place: "Casa o parque", minPhase: 4, minutes: 45,
        notes: "Inspirado en las pruebas físicas de cuerpos de seguridad y bomberos. Ajusta el volumen a tu nivel.",
        blocks: [
            {exercise: jumpingJacks, sets: 2, reps: null, seconds: 60, rest: 15},
            {exercise: burpees, sets: 4, reps: "12", seconds: null, rest: 60},
            {exercise: pushups, sets: 4, reps: "20", seconds: null, rest: 60},
            {exercise: invertedRow, sets: 4, reps: "12", seconds: null, rest: 60},
            {exercise: bulgarian, sets: 3, reps: "12/pierna", seconds: null, rest: 60},
            {exercise: strides, sets: 6, reps: null, seconds: 20, rest: 45},
            {exercise: hollow, sets: 3, reps: null, seconds: 45, rest: 30},
        ]}

  return all();
})();

const MODULES = (() => {
    const all = () => [ley, auxilios, fortaleza, reinicio, glow, desescalada, defensa, intervencion, observacion, ciudad, mentalidad, caminos, ciber]


    const ley = {
        id: "ley", title: "Ley y límites", icon: "building.columns.fill", colorName: "blue",
        intro: "Batman, en el mundo real, acabaría en prisión. Aquí aprendes qué puede hacer legalmente un ciudadano (bastante) y qué no (mucho). Basado en la legislación española; si vives en otro país, consulta la tuya.",
        lessons: [
            {id: "ley-1", title: "Por qué Batman sería ilegal", minutes: 4, blocks: [
                B("paragraph", "Ningún país permite que un particular se tome la justicia por su mano. Patrullar buscando delincuentes, interrogar, retener a alguien «por si acaso», ocultar tu identidad para intimidar o castigar a alguien son, en sí mismos, delitos."),
                B("bullets", [
                    "Pegar a un delincuente que ya no es una amenaza: **delito de lesiones**.",
                    "Retener a alguien fuera de los casos permitidos: **detención ilegal**.",
                    "Hacerte pasar por policía o llevar insignias que lo parezcan: **usurpación de funciones públicas** (art. 402 CP) y uso indebido de uniforme (art. 402 bis).",
                    "Amenazar a alguien para que «deje el barrio»: **amenazas o coacciones**.",
                ]),
                B("paragraph", "La buena noticia: la ley sí te permite (y en algunos casos te obliga a) ayudar. Socorrer, avisar, ser testigo, defenderte y defender a otros de forma proporcional, y en casos concretos detener a alguien in fraganti."),
                B("tip", "La pregunta correcta no es «¿qué puedo hacerle al malo?», sino «¿cómo consigo que la víctima esté a salvo y que la policía tenga lo necesario?»."),
            ]},
            {id: "ley-2", title: "Legítima defensa", minutes: 5, blocks: [
                B("paragraph", "El **artículo 20.4 del Código Penal** exime de responsabilidad a quien actúa en defensa de la persona o derechos **propios o ajenos**, siempre que se cumplan tres requisitos:"),
                B("steps", [
                    "**Agresión ilegítima**: un ataque real, actual o inminente. No vale un insulto, ni una amenaza vaga, ni algo que ya terminó.",
                    "**Necesidad racional del medio empleado**: tu respuesta debe ser proporcionada. Contra un empujón no cabe un golpe con un objeto.",
                    "**Falta de provocación suficiente** por tu parte: si tú iniciaste o buscaste la pelea, no hay legítima defensa.",
                ]),
                B("warning", "La legítima defensa termina cuando termina la agresión. Si el agresor huye, cae o deja de atacar y tú sigues, ya eres tú el agresor."),
                B("paragraph", "Los jueces valoran cada caso. Por eso la regla práctica es: **haz lo mínimo necesario para estar a salvo y vete**."),
            ]},
            {id: "ley-3", title: "Omisión del deber de socorro", minutes: 3, blocks: [
                B("paragraph", "El **artículo 195 del Código Penal** castiga a quien no socorre a una persona desamparada y en peligro manifiesto y grave, **cuando pueda hacerlo sin riesgo propio ni de terceros**."),
                B("paragraph", "Y si no puedes socorrer tú, estás obligado a **pedir auxilio urgente** (llamar al 112)."),
                B("tip", "La ley no te pide ser un héroe que se juega la vida. Te pide no mirar hacia otro lado. Llamar al 112 ya es cumplir con tu deber, y muchas veces es lo más útil que puedes hacer."),
            ]},
            {id: "ley-4", title: "Detener a alguien: cuándo sí y cuándo no", minutes: 5, blocks: [
                B("paragraph", "La **Ley de Enjuiciamiento Criminal (art. 490)** permite a cualquier persona detener, entre otros casos, al que intenta cometer un delito en el momento de ir a cometerlo y al **delincuente in fraganti**."),
                B("bullets", [
                    "Tiene que ser en el momento: no puedes «detener» a alguien horas después porque crees que fue él.",
                    "Debes usar la fuerza mínima imprescindible.",
                    "Debes entregar a la persona a la policía **inmediatamente**: llamas al 091/062/112 desde el primer segundo.",
                    "Según el art. 491, si el detenido lo exige, tendrás que justificar que actuaste por motivos racionalmente suficientes.",
                ]),
                B("danger", "Que la ley lo permita NO significa que sea buena idea. Una persona acorralada puede llevar un arma, puede tener amigos cerca y puede reaccionar con violencia extrema. La gran mayoría de las veces, la opción correcta es **no detener a nadie**: observa, memoriza y avisa."),
                B("paragraph", "Retener a alguien fuera de estos supuestos puede ser un delito de **detención ilegal** (art. 163 CP)."),
            ]},
            {id: "ley-5", title: "Armas, máscaras y grabaciones", minutes: 5, blocks: [
                B("heading", "Armas"),
                B("paragraph", "El **Reglamento de Armas** prohíbe a los particulares, entre otras, las porras y defensas extensibles, las nudilleras, las armas eléctricas tipo táser, los bastones-estoque y las navajas automáticas. Portar armas o instrumentos peligrosos en la vía pública puede sancionarse según la **Ley de Seguridad Ciudadana** (LO 4/2015)."),
                B("tip", "Llevar un arma no te hace más seguro: te hace más propenso a escalar el conflicto, y puede ser usada contra ti."),
                B("heading", "Ocultar tu identidad"),
                B("paragraph", "Ir por la calle con la cara tapada para «patrullar» genera alarma, dificulta que la gente confíe en ti y puede traerte problemas con la policía. Los héroes de verdad llevan la cara descubierta y un chaleco que dice quiénes son."),
                B("heading", "Grabar"),
                B("paragraph", "Grabar un delito para entregarlo a la policía puede ser útil. **Difundirlo** en redes con caras identificables puede vulnerar el derecho a la propia imagen y la protección de datos, perjudicar la investigación y ponerte en peligro."),
                B("warning", "Nunca grabes si eso te expone. Tu prioridad es tu seguridad y la de la víctima, no el vídeo."),
            ]},
            {id: "ley-6", title: "Anonimato: protegerte sin máscara", minutes: 5, blocks: [
                B("paragraph", "El miedo a que te reconozcan y haya represalias es lógico. Pero la máscara no te protege de eso y te crea problemas nuevos."),
                B("heading", "Por qué la máscara juega en tu contra"),
                B("bullets", [
                    "**La policía te parará**: una persona con la cara tapada rondando de noche es exactamente lo que alguien denuncia. Tendrás que identificarte igualmente, y negarte es sancionable (Ley de Seguridad Ciudadana).",
                    "**Agrava cualquier problema**: si pasa algo, actuar con disfraz es una circunstancia agravante (art. 22.2 del Código Penal), y a un juez le costará más creer que actuabas de buena fe.",
                    "**Asusta a la víctima**: para alguien en peligro, un enmascarado que se acerca es otra amenaza.",
                    "**No te hace irreconocible**: tu altura, tu forma de andar, tu ropa, tu voz y las cámaras siguen ahí.",
                ]),
                B("heading", "Lo que sí te protege"),
                B("steps", [
                    "**No te enfrentes a nadie.** Si no peleas, no persigues y no te pones delante, nadie tiene motivo para buscarte. Un testigo que llama desde lejos es casi invisible.",
                    "**Avisa sin dar tu nombre.** En el 091 y el 062 no estás obligado a identificarte para dar un aviso, y las webs de la Policía Nacional y la Guardia Civil tienen apartados de colaboración ciudadana. Lo tienes en Emergencias › Avisar de forma anónima.",
                    "**Cero rastro en redes.** Nada de vídeos, fotos ni comentarios sobre lo que veas o hagas. Tampoco lo cuentes por el barrio.",
                    "**Si tienes que declarar como testigo y temes represalias**, pide que te apliquen la Ley de Protección de Testigos (LO 19/1994): pueden ocultar tu nombre, tu domicilio y tu imagen.",
                    "**Cuando hagas servicio, que sea con uniforme de voluntario.** Con el chaleco de Protección Civil o Cruz Roja eres parte de un equipo con respaldo, no alguien que se metió en un asunto ajeno.",
                ]),
                B("tip", "La mejor forma de que no sepan quién eres es que nunca hayas sido parte de la historia: observa, avisa y deja que actúen quienes tienen la autoridad para hacerlo."),
            ]},
        ]}


    const auxilios = {
        id: "auxilios", title: "Primeros auxilios", icon: "cross.case.fill", colorName: "red",
        intro: "La habilidad con la que más vidas salvarás. Un justiciero que sabe RCP vale más que cien que saben pelear. Esto es una introducción: haz un curso presencial con maniquí.",
        lessons: [
            {id: "aux-1", title: "PAS: Proteger, Avisar, Socorrer", minutes: 3, blocks: [
                B("steps", [
                    "**Proteger**: asegúrate de que la escena es segura para ti, para la víctima y para otros (tráfico, fuego, cables, agresores). Si no lo es, no entres.",
                    "**Avisar**: llama al 112. Di dónde estás, qué ha pasado, cuántas víctimas y su estado. Pon el altavoz y no cuelgues.",
                    "**Socorrer**: aplica lo que sepas hasta que lleguen los servicios de emergencia.",
                ]),
                B("warning", "Si te conviertes en la segunda víctima, no ayudas a nadie y los equipos tendrán que atender a dos personas."),
                B("tip", "Si hay más gente, señala a alguien concreto: «Tú, el de la chaqueta roja, llama al 112». En grupo, todos piensan que otro ya ha llamado."),
            ]},
            {id: "aux-2", title: "RCP: reanimación cardiopulmonar", minutes: 6, blocks: [
                B("steps", [
                    "Comprueba si responde: háblale fuerte y sacúdele suavemente los hombros.",
                    "Si no responde, pide ayuda y abre la vía aérea: una mano en la frente, dos dedos en la barbilla, inclina la cabeza hacia atrás.",
                    "Comprueba si respira normalmente: mira, escucha y siente durante no más de 10 segundos. Las bocanadas aisladas NO son respiración normal.",
                    "Si no respira con normalidad: llama al 112 (altavoz) y pide que alguien traiga un desfibrilador (DEA).",
                    "Compresiones: talón de la mano en el centro del pecho, la otra encima, brazos rectos. Hunde 5–6 cm a un ritmo de 100–120 por minuto.",
                    "Si estás formado, alterna 30 compresiones y 2 insuflaciones. Si no, haz solo compresiones sin parar.",
                    "En cuanto llegue el DEA, enciéndelo y sigue sus instrucciones de voz. Están diseñados para que cualquiera los use.",
                    "No pares hasta que llegue la ayuda, la persona respire con normalidad o estés agotado (turnaos cada 2 minutos si hay alguien más).",
                ]),
                B("tip", "Ritmo: «Stayin' Alive» de los Bee Gees o «La Macarena» van a unos 100–120 pulsaciones por minuto."),
                B("warning", "Puede que oigas o notes costillas romperse. Es normal y no debes parar: una costilla rota se cura; sin RCP, la persona muere."),
            ]},
            {id: "aux-3", title: "Posición lateral de seguridad", minutes: 3, blocks: [
                B("paragraph", "Si la persona está **inconsciente pero respira con normalidad** y no sospechas lesión de columna (caída, golpe fuerte, accidente), colócala de lado para que no se ahogue con vómito o con su lengua."),
                B("steps", [
                    "Arrodíllate a su lado. Brazo más cercano a ti en ángulo recto, palma hacia arriba.",
                    "El otro brazo, cruzado sobre el pecho, con el dorso de la mano contra su mejilla.",
                    "Dobla la rodilla más lejana y tira de ella hacia ti para girar el cuerpo de lado.",
                    "Inclina la cabeza ligeramente hacia atrás para mantener abierta la vía aérea.",
                    "Abrígala y vigila su respiración hasta que llegue la ayuda.",
                ]),
            ]},
            {id: "aux-4", title: "Atragantamiento", minutes: 3, blocks: [
                B("bullets", [
                    "Si puede **toser**: anímale a seguir tosiendo con fuerza. No le des golpes.",
                    "Si **no puede toser, hablar ni respirar**: colócate a su lado, inclínale hacia delante y dale hasta **5 golpes** firmes entre los omóplatos con el talón de la mano.",
                    "Si no funciona: hasta **5 compresiones abdominales** (maniobra de Heimlich). Detrás de la persona, puño encima del ombligo, la otra mano encima, tira hacia dentro y hacia arriba.",
                    "Alterna 5 y 5. Si pierde la consciencia: llama al 112 y empieza RCP.",
                ]),
                B("warning", "En embarazadas y personas con obesidad, las compresiones se hacen en el pecho. En bebés la técnica es diferente: apréndela en un curso."),
            ]},
            {id: "aux-5", title: "Hemorragias, quemaduras y convulsiones", minutes: 5, blocks: [
                B("heading", "Hemorragias"),
                B("bullets", [
                    "Ponte guantes si los tienes.",
                    "Presión directa y firme sobre la herida con gasas o tela limpia. Mantén la presión sin levantar para mirar.",
                    "Si se empapa, pon más gasas encima; no retires las primeras.",
                    "El torniquete es solo para hemorragias masivas en extremidades, y conviene haber sido formado para usarlo.",
                    "Si hay un objeto clavado, NO lo saques: inmovilízalo y presiona alrededor.",
                ]),
                B("heading", "Quemaduras"),
                B("bullets", [
                    "Agua corriente a temperatura ambiente durante al menos 20 minutos.",
                    "Quita anillos y pulseras antes de que se hinche. No despegues ropa adherida.",
                    "Nada de pasta de dientes, aceite ni hielo directo.",
                ]),
                B("heading", "Convulsiones"),
                B("bullets", [
                    "Aparta objetos peligrosos y protege la cabeza con algo blando.",
                    "NO le sujetes ni le metas nada en la boca.",
                    "Cronometra la crisis. Si dura más de 5 minutos, se repite o es la primera vez, llama al 112.",
                    "Al terminar, posición lateral de seguridad.",
                ]),
            ]},
        ]}


    const desescalada = {
        id: "desescalada", title: "Desescalada", icon: "bubble.left.and.bubble.right.fill", colorName: "green",
        intro: "El arte de bajar la temperatura de un conflicto sin que nadie salga herido. Es la técnica de combate más avanzada que existe.",
        lessons: [
            {id: "des-1", title: "Distancia, postura y voz", minutes: 4, blocks: [
                B("bullets", [
                    "**Distancia**: al menos dos brazos. Te da tiempo de reaccionar y no invade a la otra persona.",
                    "**Ángulo**: colócate ligeramente de lado, no de frente. Es menos desafiante y más estable.",
                    "**Manos visibles y abiertas** a la altura del pecho, como si dijeras «tranquilo». Comunican paz y, a la vez, están listas para protegerte.",
                    "**Voz**: baja, lenta y calmada. Si la otra persona grita, no subas el volumen: bájalo.",
                    "**Salida**: nunca acorrales a nadie y no te dejes acorralar. Ambos necesitáis una salida.",
                ]),
                B("tip", "Tu calma se contagia. Tu nerviosismo, también."),
            ]},
            {id: "des-2", title: "Qué decir (y qué no)", minutes: 5, blocks: [
                B("heading", "Funciona"),
                B("bullets", [
                    "«Veo que estás muy enfadado. ¿Qué ha pasado?»",
                    "«Tienes razón en que eso es injusto.» (Validar la emoción no es dar la razón en todo.)",
                    "«Quiero que esto acabe bien para todos.»",
                    "Preguntar el nombre y usarlo.",
                    "Ofrecer opciones: «¿Prefieres que hablemos aquí o vamos fuera a tomar el aire?»",
                ]),
                B("heading", "Empeora"),
                B("bullets", [
                    "«Cálmate.» (Casi nunca calma a nadie.)",
                    "Amenazar, retar, burlarse o hacer bromas.",
                    "Tocar a la persona sin permiso.",
                    "Discutir quién tiene razón en ese momento.",
                    "Hablar con desprecio delante de otros: nadie quiere quedar mal ante su grupo.",
                ]),
            ]},
            {id: "des-3", title: "Saber retirarse", minutes: 3, blocks: [
                B("paragraph", "Desescalar no siempre funciona. Las drogas, el alcohol, una crisis de salud mental o un grupo que se jalea pueden hacer imposible razonar."),
                B("bullets", [
                    "Señales de que va a haber agresión: puños apretados, mandíbula tensa, mirada fija o que se desvía buscando objetivo, se quita la chaqueta o las gafas, acorta la distancia, deja de hablar de repente.",
                    "Si ves estas señales: aumenta la distancia, retírate hacia tu salida y llama al 112.",
                ]),
                B("tip", "Retirarse no es perder. Quien vuelve sano a casa, gana."),
            ]},
        ]}


    const defensa = {
        id: "defensa", title: "Defensa personal realista", icon: "figure.martial.arts", colorName: "orange",
        intro: "La verdad que no venden en los vídeos: en la calle no hay reglas, no hay árbitro, puede haber armas, varios agresores y suelo de cemento. La mejor defensa casi siempre es no estar allí.",
        lessons: [
            {id: "def-1", title: "La pirámide de prioridades", minutes: 4, blocks: [
                B("steps", [
                    "**Evitar**: no ir, cambiar de acera, salir antes, no responder a provocaciones.",
                    "**Escapar**: si puedes irte, vete. Correr es una técnica de autodefensa excelente.",
                    "**Desescalar**: hablar para enfriar la situación.",
                    "**Defenderse**: solo si no queda otra opción, con lo mínimo imprescindible para poder escapar.",
                ]),
                B("danger", "Si alguien te amenaza con un arma para robarte, DALE LO QUE PIDE. Ningún móvil, cartera ni zapatillas vale tu vida. Memoriza su descripción y llama después."),
            ]},
            {id: "def-2", title: "Qué aprendes en el Dojo y por qué", minutes: 5, blocks: [
                B("paragraph", "El Dojo de la app (Entreno › Dojo en casa) mezcla lo más útil de varias disciplinas para un objetivo concreto: **protegerte lo justo para poder escapar**."),
                B("bullets", [
                    "**Del boxeo**: la guardia, los desplazamientos, los 6 golpes de puño y las esquivas. Es la base más práctica para protegerte la cabeza.",
                    "**Del kickboxing y el muay thai**: la patada frontal para crear distancia, la patada baja, la rodilla y cómo defender patadas.",
                    "**Del judo**: las caídas. Es lo que más te puede salvar en una situación real (un empujón, un resbalón).",
                    "**Del jiu-jitsu y la lucha**: el puente, el escape de cadera, el sprawl y levantarte del suelo sin quedar expuesto.",
                    "**De la defensa personal**: la valla, liberarte de agarres y, sobre todo, la idea de que cada técnica termina escapando.",
                ]),
                B("tip", "En casa, tu instructor eres tú con el móvil: grábate, compara con los pasos de cada técnica y sé honesto en los exámenes. La constancia durante años importa más que cualquier disciplina."),
                B("warning", "Lo que el Dojo no puede darte es un rival que se resiste. Por eso las técnicas de autodefensa tienen variantes con compañero, siempre lentas. Y desconfía de cualquiera que te venda «técnicas letales» o ataques «que funcionan siempre»."),
            ]},
            {id: "def-3", title: "Lo que la calle tiene de distinto", minutes: 4, blocks: [
                B("bullets", [
                    "**Armas ocultas**: asume que cualquiera puede llevar una navaja. Muchas víctimas de apuñalamiento ni la vieron.",
                    "**Varios agresores**: el suelo es mortal si hay más de uno. Prioriza mantenerte de pie y salir.",
                    "**Superficies**: un golpe de cabeza contra el bordillo puede matar. A ti o al otro (y eso también te arruina la vida).",
                    "**Adrenalina**: perderás coordinación fina, visión periférica y noción del tiempo. Solo funciona lo que has entrenado cientos de veces.",
                ]),
                B("paragraph", "Por eso este programa no te convierte en un luchador callejero, sino en alguien en forma, que sabe protegerse lo justo para escapar y que dedica su energía a lo que de verdad salva vidas."),
            ]},
        ]}


    const observacion = {
        id: "observacion", title: "Observación y testimonio", icon: "eye.fill", colorName: "purple",
        intro: "El superpoder detective. La policía resuelve muchos casos gracias a testigos que se fijaron bien y lo contaron con claridad.",
        lessons: [
            {id: "obs-1", title: "Describir a una persona", minutes: 5, blocks: [
                B("paragraph", "Describe siempre de **arriba abajo** y de lo general a lo particular:"),
                B("steps", [
                    "Sexo aparente y edad aproximada (en rangos: «entre 25 y 30»).",
                    "Altura: compárala con algo (tu altura, una puerta, un coche).",
                    "Complexión: delgada, media, fuerte, corpulenta.",
                    "Pelo y cara: color, longitud, barba, gafas, cicatrices, tatuajes visibles.",
                    "Ropa de arriba abajo: gorra, chaqueta, pantalón. Colores y logotipos.",
                    "**Calzado**: es lo que menos se cambia al huir. Fíjate bien.",
                    "Objetos: mochila, bolsa, lo que lleve en la mano.",
                    "Forma de moverse o hablar: cojera, acento, voz.",
                    "Dirección y medio de huida.",
                ]),
                B("tip", "La ropa se cambia en minutos; los rasgos físicos, el calzado y los tatuajes no. Prioriza esos detalles."),
            ]},
            {id: "obs-2", title: "Describir un vehículo", minutes: 3, blocks: [
                B("bullets", [
                    "**Matrícula**, aunque sea parcial. Repítela en voz alta o escríbela en el móvil enseguida.",
                    "Tipo (turismo, furgoneta, moto), color, marca y modelo si lo sabes.",
                    "Detalles: golpes, pegatinas, baca, lunas tintadas, luces rotas.",
                    "Número de ocupantes y dónde iban sentados.",
                    "Dirección de huida y hora exacta.",
                ]),
                B("warning", "Nunca sigas a un vehículo. Ni a pie, ni en coche, ni en patinete."),
            ]},
            {id: "obs-3", title: "La llamada perfecta al 112", minutes: 4, blocks: [
                B("paragraph", "Los operadores están entrenados para guiarte. Contesta a lo que te pregunten, pero ten preparadas estas respuestas:"),
                B("steps", [
                    "**¿Dónde?** Calle, número, municipio, y una referencia visible («frente a la farmacia»).",
                    "**¿Qué pasa?** En una frase.",
                    "**¿Cuántas personas** implicadas y cuántos heridos?",
                    "**¿Hay armas** o peligro activo?",
                    "**¿Hacia dónde** han huido y cómo (a pie, coche, moto)?",
                    "Descripciones.",
                ]),
                B("tip", "No cuelgues hasta que el operador te lo diga. Si no puedes hablar, deja la línea abierta o usa AlertCops."),
                B("paragraph", "Números en España: **112** emergencias generales · **091** Policía Nacional · **062** Guardia Civil · **092** Policía Local · **016** violencia de género · **024** conducta suicida."),
            ]},
            {id: "obs-4", title: "Tu memoria bajo estrés", minutes: 3, blocks: [
                B("bullets", [
                    "La memoria se degrada en minutos y se contamina al hablar con otros testigos. **Escribe todo lo que recuerdes cuanto antes**, a solas.",
                    "Separa lo que **sabes** de lo que **crees**: «llevaba algo en la mano, creo que era un móvil».",
                    "Decir «no lo sé» es mucho más útil que inventar. Un detalle falso puede desviar una investigación.",
                    "La hora exacta es oro: mira el reloj en cuanto puedas.",
                ]),
            ]},
        ]}


    const ciudad = {
        id: "ciudad", title: "Ciudad y noche", icon: "moon.haze.fill", colorName: "teal",
        intro: "Moverse por la ciudad de noche con los ojos abiertos, sin paranoia y sin exponerse.",
        lessons: [
            {id: "ciu-1", title: "El código de colores de Cooper", minutes: 4, blocks: [
                B("bullets", [
                    "**Blanco**: desconectado. Mirando el móvil, auriculares a tope. Así es como sorprenden a la gente.",
                    "**Amarillo**: atento y relajado. Sabes quién hay a tu alrededor y dónde están las salidas. Es tu estado normal en la calle.",
                    "**Naranja**: algo concreto te ha llamado la atención. Piensas «si pasa X, haré Y».",
                    "**Rojo**: la amenaza es real. Ejecutas tu plan: irte, llamar, protegerte.",
                ]),
                B("tip", "Vive en amarillo. No es miedo: es como conducir mirando los retrovisores."),
            ]},
            {id: "ciu-2", title: "Hábitos de seguridad nocturna", minutes: 4, blocks: [
                B("bullets", [
                    "Planifica la ruta antes de salir. Elige calles iluminadas y con gente aunque sea más largo.",
                    "Auriculares: uno solo o volumen bajo.",
                    "Móvil cargado y con la ubicación compartida con tu persona de confianza.",
                    "Si notas que alguien te sigue: cruza la calle, cambia de ritmo, entra en un comercio abierto o en un sitio con gente, y llama.",
                    "Lleva las llaves a mano al llegar a casa. No te quedes en el portal mirando el móvil.",
                    "Confía en tu intuición. Si algo no te cuadra, no necesitas justificarlo: vete.",
                ]),
            ]},
            {id: "ciu-3", title: "Tu mapa mental de puntos seguros", minutes: 3, blocks: [
                B("paragraph", "En cada zona por la que te muevas, deberías saber sin mirar el móvil:"),
                B("bullets", [
                    "Dónde está la comisaría o cuartel más cercano.",
                    "El centro de salud u hospital más cercano.",
                    "Farmacias de guardia y comercios abiertos 24 h.",
                    "Desfibriladores públicos (en farmacias, estaciones, polideportivos, centros comerciales).",
                    "Zonas oscuras, solares o pasos subterráneos que conviene evitar.",
                ]),
            ]},
        ]}


    const mentalidad = {
        id: "mentalidad", title: "Mentalidad", icon: "brain.head.profile", colorName: "pink",
        intro: "El cuerpo hace lo que la mente le permite. Aprende a gestionar el miedo, el estrés y el ego.",
        lessons: [
            {id: "men-1", title: "Qué le pasa a tu cuerpo bajo estrés", minutes: 4, blocks: [
                B("bullets", [
                    "**Visión de túnel**: dejas de ver lo que pasa a los lados (¿el amigo del agresor?).",
                    "**Exclusión auditiva**: dejas de oír o los sonidos se apagan.",
                    "**Pérdida de motricidad fina**: te cuesta marcar el móvil o abrir una puerta.",
                    "**Distorsión del tiempo**: todo parece ir a cámara lenta o muy rápido.",
                    "**Temblores y náuseas** después, cuando baja la adrenalina.",
                ]),
                B("tip", "Por eso hay que entrenar acciones simples hasta que sean automáticas: llamar al 112, la secuencia de RCP, retirarse. Bajo estrés no se improvisa bien."),
            ]},
            {id: "men-2", title: "Respiración táctica", minutes: 3, blocks: [
                B("paragraph", "La usan militares, policías, bomberos y deportistas de élite para bajar las pulsaciones en segundos."),
                B("steps", [
                    "Inspira por la nariz contando 4.",
                    "Retén el aire contando 4.",
                    "Suelta por la boca contando 4.",
                    "Mantén los pulmones vacíos contando 4.",
                    "Repite 4 ciclos.",
                ]),
                B("tip", "Practícala a diario cuando estés tranquilo. Así funcionará cuando no lo estés."),
            ]},
            {id: "men-3", title: "Tu porqué y tus villanos internos", minutes: 4, blocks: [
                B("paragraph", "Batman es un personaje construido sobre un trauma y una sed de venganza. Es buena ficción, pero mala receta para la vida real."),
                B("bullets", [
                    "**Ego**: querer ser el héroe de la historia te empuja a intervenir cuando lo correcto es llamar.",
                    "**Rabia**: si te enfadas con facilidad o buscas que «alguien se lo merezca», el peligro eres tú.",
                    "**Aislamiento**: el justiciero solitario acaba quemado o haciendo locuras. Rodéate de gente.",
                ]),
                B("paragraph", "Si arrastras rabia, un trauma o un dolor que te empuja a esto, hablar con un profesional de salud mental no es debilidad: es el entrenamiento más importante de todos."),
                B("tip", "Si alguna vez tienes pensamientos de hacerte daño, llama al 024 (gratuito, 24 h)."),
            ]},
        ]}


    const caminos = {
        id: "caminos", title: "Caminos reales", icon: "signpost.right.and.left.fill", colorName: "yellow",
        intro: "Hay muchas maneras legales y respetadas de proteger a la gente por la noche. Algunas son voluntarias y otras son una profesión. Requisitos orientativos: compruébalos siempre en las convocatorias oficiales.",
        lessons: [
            {id: "cam-1", title: "Voluntariado", minutes: 4, blocks: [
                B("bullets", [
                    "**Protección Civil**: agrupaciones municipales de voluntarios. Servicios preventivos en eventos, emergencias, búsquedas, incendios. Formación básica gratuita y uniforme.",
                    "**Cruz Roja**: socorros y emergencias, salvamento acuático y unidades de emergencia social que atienden de noche a personas sin hogar.",
                    "**Bancos de sangre**: donar sangre o registrarte como donante de médula.",
                    "**ONG y asociaciones de barrio**: acompañamiento a mayores, jóvenes en riesgo, mediación.",
                ]),
                B("tip", "El chaleco de voluntario es el traje de superhéroe que la gente reconoce y en el que confía."),
            ]},
            {id: "cam-2", title: "Profesiones", minutes: 6, blocks: [
                B("bullets", [
                    "**Policía Nacional, Guardia Civil, Policía Local o autonómica**: oposición con pruebas físicas, de conocimientos y psicotécnicas. Requieren nacionalidad española y carecer de antecedentes, entre otros requisitos.",
                    "**Bombero**: oposiciones muy exigentes físicamente. Suelen pedir carné de conducir profesional.",
                    "**Técnico en Emergencias Sanitarias (TES)**: FP de grado medio. Trabajas en ambulancias.",
                    "**Vigilante de seguridad**: curso de formación y examen oficial ante la Policía Nacional para obtener la TIP. Mayor de edad.",
                    "**Socorrista acuático**: curso con certificación. Ideal como primer trabajo o complemento.",
                    "**Fuerzas Armadas / UME**: la Unidad Militar de Emergencias actúa en catástrofes.",
                    "**Enfermería, medicina, trabajo social, criminología, derecho**: carreras que protegen a la gente desde otro ángulo.",
                ]),
                B("tip", "Casi todas estas pruebas exigen buena forma física. Lo que has entrenado en este programa es una gran base."),
            ]},
        ]}


    const ciber = {
        id: "ciber", title: "Ciber-Batman", icon: "lock.shield.fill", colorName: "blue",
        intro: "La mayoría de los delitos que sufre hoy la gente de tu barrio no ocurren en un callejón, sino en el móvil. Con conocimientos de ciberseguridad puedes proteger a más personas que cualquier justiciero nocturno, siempre dentro de la ley.",
        lessons: [
            {id: "cib-1", title: "Las estafas más comunes", minutes: 6, blocks: [
                B("paragraph", "Casi todas siguen el mismo patrón: **urgencia + autoridad o cariño + un pago o un código**. Si aprendes a ver el patrón, las ves venir todas."),
                B("bullets", [
                    "**El hijo en apuros**: «Hola mamá, se me ha roto el móvil, este es mi número nuevo. ¿Me haces un Bizum urgente?»",
                    "**Falso banco, Correos o DGT**: un SMS con un enlace para «verificar tu cuenta», «pagar el envío» o «pagar una multa».",
                    "**Falso técnico**: te llaman «de Microsoft» o de tu compañía para arreglar un virus y te piden instalar un programa de control remoto.",
                    "**El código de verificación**: alguien te pide «el código que te acaba de llegar». Con él te roban el WhatsApp o autorizan un pago.",
                    "**Bizum inverso**: en una compraventa, en vez de enviarte dinero te mandan una *solicitud* de pago para que la aceptes tú.",
                    "**Inversiones milagro**: anuncios con famosos que prometen hacerte rico con criptomonedas. El dinero desaparece.",
                    "**Estafa del amor**: alguien que conoces por internet, nunca puede hacer videollamada y acaba pidiendo dinero por una emergencia.",
                ]),
                B("tip", "La regla de oro que enseñarás a tu familia: **ningún banco, empresa ni organismo te pide nunca contraseñas ni códigos**. Ante la duda, cuelga y llama tú al número oficial."),
            ]},
            {id: "cib-2", title: "Ayudar a una víctima de estafa", minutes: 5, blocks: [
                B("paragraph", "Los primeros minutos importan: cuanto antes se actúa, más posibilidades hay de recuperar el dinero y de que la policía pueda investigar."),
                B("steps", [
                    "**Llamar al banco ya**, al teléfono del reverso de la tarjeta: bloquear tarjetas y pedir que intenten parar o devolver la transferencia.",
                    "**Recuperar el control**: cambiar primero la contraseña del correo, después la del banco y las redes. Activar la verificación en dos pasos y cerrar las sesiones abiertas.",
                    "**Guardar pruebas, no borrar nada**: capturas con fecha y hora, números de teléfono, enlaces, nombres de perfiles, justificantes de pago.",
                    "**Denunciar** en la Policía Nacional o la Guardia Civil, llevando todas las pruebas. Sin denuncia no hay investigación ni posible devolución.",
                    "**Llamar al 017**, la línea de ayuda en ciberseguridad del INCIBE: gratuita y confidencial. Te orientan paso a paso.",
                    "**Avisar a sus contactos** si han suplantado su identidad o su WhatsApp, para que nadie más pique.",
                ]),
                B("warning", "La víctima suele sentir vergüenza. Nunca le digas «¿cómo has picado?». Estas estafas las diseñan profesionales y caen personas de todas las edades y estudios."),
            ]},
            {id: "cib-3", title: "OSINT legal: qué sí y qué no", minutes: 5, blocks: [
                B("paragraph", "OSINT es la investigación con **fuentes abiertas**: información que cualquiera puede consultar legalmente. Bien usada, ayuda a encontrar personas desaparecidas o a documentar una estafa para la policía."),
                B("heading", "Sí"),
                B("bullets", [
                    "Buscar en webs, redes y registros públicos.",
                    "Documentar con capturas fechadas y enlaces todo lo que encuentres.",
                    "Entregar lo encontrado a la policía o a la organización que coordina la búsqueda.",
                    "Participar en iniciativas organizadas, como las búsquedas de desaparecidos de Trace Labs.",
                ]),
                B("heading", "No"),
                B("bullets", [
                    "Entrar en cuentas, móviles u ordenadores ajenos, ni adivinar contraseñas.",
                    "Contactar o engañar a sospechosos haciéndote pasar por otra persona.",
                    "Publicar datos o fotos de nadie («doxing»), aunque creas que es culpable.",
                    "Investigar a personas concretas por tu cuenta, fuera de una búsqueda organizada o un encargo legal.",
                ]),
                B("warning", "Exponer en redes a un supuesto delincuente puede arruinar la investigación policial, poner en peligro a inocentes y acabar en una denuncia contra ti."),
            ]},
            {id: "cib-4", title: "Peritaje: pruebas que valen en un juicio", minutes: 6, blocks: [
                B("paragraph", "Un juez no condena por una captura de pantalla dudosa. Condena con pruebas que se pueden verificar. Eso es lo que hace un perito informático forense, y es probablemente el trabajo más «Batman» al que puedes aspirar con tu formación."),
                B("steps", [
                    "**Preservar**: no manipular el dispositivo original. Si está encendido, aislarlo de la red (modo avión) en vez de apagarlo sin criterio.",
                    "**Adquirir**: hacer una copia forense bit a bit con bloqueador de escritura, y trabajar siempre sobre la copia.",
                    "**Verificar**: calcular el hash (por ejemplo, SHA-256) del original y de la copia para demostrar que son idénticos.",
                    "**Cadena de custodia**: documentar quién, cuándo, dónde y cómo ha tenido la evidencia en cada momento.",
                    "**Informe pericial**: claro, reproducible y entendible por alguien que no sea técnico. Debes poder defenderlo ante el juez.",
                ]),
                B("tip", "Para conversaciones de WhatsApp o publicaciones en redes, una captura se puede impugnar. Existen servicios de certificación de evidencias digitales y el acta notarial que les dan validez."),
            ]},
            {id: "cib-5", title: "Líneas rojas que nunca se cruzan", minutes: 4, blocks: [
                B("paragraph", "Saber atacar sistemas no te da permiso para hacerlo, ni siquiera contra un delincuente. Un hacker justiciero es, para la ley, un delincuente más, y sus «pruebas» no valen."),
                B("bullets", [
                    "**Acceso sin autorización** a sistemas o cuentas: delito (art. 197 bis del Código Penal).",
                    "**Interceptar comunicaciones** o apoderarse de mensajes, correos o datos ajenos: delito de descubrimiento y revelación de secretos (art. 197).",
                    "**Tumbar webs o dañar sistemas** (DDoS, borrar datos): delito de daños informáticos (arts. 264 y siguientes).",
                    "**Hacerte pasar por otra persona** para engañar: puede ser usurpación de estado civil o estafa.",
                    "**Atacar al atacante** («hack back»): ilegal aunque te hayan atacado a ti primero.",
                ]),
                B("tip", "Las pruebas de seguridad solo se hacen con **autorización por escrito** del propietario o dentro de programas de recompensas (bug bounty) que lo permitan expresamente."),
            ]},
            {id: "cib-6", title: "Protege tu identidad: audítate a ti mismo", minutes: 8, blocks: [
                B("paragraph", "Hoy nadie te localiza siguiéndote por la calle: te buscan en internet. Una máscara no tapa nada de eso. Una buena higiene digital, sí. Haz contigo mismo el OSINT que harías en una investigación."),
                B("heading", "1. Qué se sabe de ti"),
                B("steps", [
                    "Busca tu nombre completo entre comillas, tus usuarios de redes, tu correo y tu teléfono en varios buscadores. Apunta todo lo que salga.",
                    "Haz una búsqueda inversa de tu cara (por ejemplo, con Google Lens) usando tus fotos de perfil.",
                    "Marca en rojo lo que revela **dónde vives, dónde trabajas, tu rutina o tu familia**: es lo que hay que borrar primero.",
                ]),
                B("heading", "2. Cierra puertas"),
                B("bullets", [
                    "Redes en privado, sin ciudad, empresa ni lista de amigos visible. Revisa también fotos en las que te etiquetan otros.",
                    "Nada de fotos de tu portal, tu calle, tu coche, tu matrícula o la vista desde tu casa. Desactiva la ubicación de la cámara.",
                    "Apps deportivas (Strava y similares): perfil privado y **zona de privacidad** alrededor de tu casa. Tus rutas de carrera dibujan dónde vives.",
                    "No publiques en tiempo real dónde estás: súbelo después, si acaso.",
                    "Que el nombre de tu Wi-Fi no lleve tu nombre ni tu piso.",
                ]),
                B("heading", "3. Pide que borren tus datos"),
                B("bullets", [
                    "Ejerce tu **derecho de supresión** (art. 17 del RGPD) ante webs, guías o buscadores de personas que publiquen tu dirección o teléfono. Si no te responden en un mes, reclama ante la **AEPD**.",
                    "Google tiene un formulario para pedir que retire resultados con datos personales como tu dirección o tu teléfono.",
                    "Pide a tu operadora que tu número no figure en las guías telefónicas.",
                ]),
                B("heading", "4. Separa identidades"),
                B("bullets", [
                    "Un correo y un número distintos para el voluntariado, la ciberseguridad y cualquier actividad pública.",
                    "Contraseñas únicas en un gestor y verificación en dos pasos en todo, empezando por el correo.",
                    "Nunca cuentes en redes ni en el barrio lo que haces.",
                ]),
                B("tip", "Repite la auditoría cada 6 meses. Y recuerda: con uniforme te identificas por un número (la TIP de vigilante o tu número de voluntario), no por tu nombre."),
            ]},
        ]}


    const intervencion = {
        id: "intervencion", title: "Intervenir: cuando no puedes esperar", icon: "hand.raised.fill", colorName: "red",
        intro: "La policía tarda minutos en llegar y hay situaciones en las que esos minutos lo deciden todo. Este módulo te prepara para intervenir cuando de verdad hace falta: cuándo sí, cómo hacerlo con el menor riesgo y cómo no acabar siendo tú el denunciado. La meta nunca es ganar una pelea: es que la agresión pare.",
        lessons: [
            {id: "int-1", title: "Cuándo sí intervenir (y cuándo no)", minutes: 6, blocks: [
                B("paragraph", "Intervenir físicamente está justificado cuando se cumplen **las tres** condiciones a la vez:"),
                B("steps", [
                    "**Una persona está sufriendo un daño grave ahora mismo** o va a sufrirlo en segundos: le están pegando en el suelo, la arrastran contra su voluntad, la están estrangulando.",
                    "**Tu intervención puede cambiar el resultado**: puedes hacer que pare, que la víctima escape o que el agresor se vaya.",
                    "**El riesgo es asumible**: no hay armas a la vista, no estás en clara inferioridad numérica y tienes por dónde salir.",
                ]),
                B("heading", "Cuándo no"),
                B("bullets", [
                    "**Para proteger cosas**: un móvil, una moto o un escaparate no valen ni un riesgo.",
                    "**Si la agresión ya ha terminado** y el agresor se va: atiende a la víctima y describe al agresor.",
                    "**Si hay un arma** y no hay una vida en peligro inmediato: distancia, barreras, 112 y testigos.",
                    "**Si estás solo frente a un grupo**: busca aliados antes de acercarte.",
                ]),
                B("tip", "Ese análisis tiene que durar dos segundos. Por eso se entrena en el Simulador hasta que sea automático."),
                B("warning", "Que la policía tarde no cambia la regla: el 112 se llama siempre, en cuanto puedas, aunque sea con el altavoz mientras actúas o pidiéndoselo a otra persona."),
            ]},
            {id: "int-2", title: "Lo que la ley te permite", minutes: 5, blocks: [
                B("paragraph", "La ley española no te obliga a mirar: te **permite** defender a otra persona igual que a ti mismo (art. 20.4 del Código Penal), con tres condiciones:"),
                B("bullets", [
                    "**Agresión real y actual** contra esa persona.",
                    "**Medio proporcionado**: lo mínimo necesario para que pare. Contra empujones, no puñetazos; contra puñetazos, no un objeto contundente.",
                    "**Sin provocación** por tu parte.",
                ]),
                B("paragraph", "Además, puedes **retener al agresor in fraganti** para entregarlo a la policía (art. 490 de la Ley de Enjuiciamiento Criminal), con la fuerza mínima y avisando inmediatamente."),
                B("danger", "En el momento en que el agresor deja de atacar, huye o queda en el suelo sin poder seguir, **todo lo que hagas a partir de ahí ya no es defensa**: es agresión. Un golpe de más convierte al héroe en acusado."),
            ]},
            {id: "int-3", title: "Intervenir en grupo", minutes: 4, blocks: [
                B("paragraph", "Un solo testigo que interviene es un objetivo. Tres personas que se acercan a la vez son una fuerza que casi siempre hace que el agresor pare o se vaya sin que nadie tenga que tocarle."),
                B("steps", [
                    "**Recluta en voz alta y señalando**: «¡Tú y tú, venid conmigo! ¡Tú, llama al 112!»",
                    "**Reparte papeles**: uno llama, otro se queda con la víctima, los demás se acercan contigo.",
                    "**Acercaos juntos**, de frente y sin rodear del todo al agresor: que vea que tiene una salida.",
                    "**Hablad alto**: «¡Para ya! ¡La policía está viniendo!» Muchas agresiones terminan aquí.",
                ]),
                B("tip", "La gente quiere ayudar, pero cada uno espera a que lo haga otro. En cuanto alguien da instrucciones concretas, los demás le siguen."),
            ]},
            {id: "int-4", title: "La escalera de intervención", minutes: 6, blocks: [
                B("paragraph", "Empieza siempre por el escalón más bajo que funcione y sube solo si el anterior no basta. Puedes bajar en cualquier momento."),
                B("steps", [
                    "**Presencia**: acércate de forma visible, en guardia natural (la valla), con aliados si es posible.",
                    "**Voz de mando**: órdenes cortas, alto y claro. «¡PARA! ¡DÉJALE! ¡ATRÁS!» Nada de insultos.",
                    "**Interponerte**: colócate entre el agresor y la víctima, manos arriba, y haz que la víctima se aleje o cúbrela si está en el suelo.",
                    "**Separar**: si siguen enganchados, apártalo desde atrás o desde un lado con la técnica del Dojo, sin golpear.",
                    "**Controlar**: si sigue atacando, sujeción o control en el suelo seguro hasta que se calme o llegue la policía.",
                    "**Defenderte**: los golpes solo si te atacan a ti o a la víctima y no hay otra forma de pararlo. Para crear un hueco, no para castigar.",
                ]),
                B("warning", "Fíjate en sus manos todo el tiempo. Si aparece un arma, el plan cambia: distancia, barreras (una silla, una mochila, un coche) y que se vaya."),
            ]},
            {id: "int-5", title: "Retener sin poner en riesgo una vida", minutes: 5, blocks: [
                B("paragraph", "Si decides retener a alguien hasta que llegue la policía, tu responsabilidad sobre su vida empieza en ese momento. Personas han muerto por retenciones mal hechas en la calle."),
                B("bullets", [
                    "**Nunca presiones el cuello ni la garganta**, ni con el brazo ni con la rodilla.",
                    "**Nunca pongas tu peso sobre su espalda o su pecho** si está boca abajo: provoca asfixia por posición en pocos minutos.",
                    "**Ponlo de lado** en cuanto deje de resistirse y vigila que respire.",
                    "**Habla con él**: «Tranquilo, no te voy a hacer daño, viene la policía». Baja la tensión de todos.",
                    "**Si se resiste mucho, suéltalo y déjale ir.** Ya tienes su descripción. Ninguna retención vale una vida, la suya o la tuya.",
                    "**Entrégalo en cuanto llegue la policía** y explica qué ha pasado.",
                ]),
                B("danger", "Si deja de hablar, se pone azul, vomita o deja de moverse: suelta de inmediato, ponlo de lado, comprueba si respira y empieza RCP si hace falta."),
            ]},
            {id: "int-6", title: "Después de intervenir", minutes: 4, blocks: [
                B("steps", [
                    "**Atiende a la víctima** y a ti mismo: primeros auxilios y, si alguien está herido, ambulancia.",
                    "**Quédate hasta que llegue la policía** y cuenta exactamente lo que ha pasado, sin adornar ni minimizar.",
                    "**Pide los datos de los testigos**: son tu mejor defensa si el agresor te denuncia.",
                    "**Si usaste la fuerza**, tienes derecho a no declarar sin un abogado. Úsalo si te detienen o te citan como investigado.",
                    "**Si te hiciste daño**, ve a urgencias y pide el parte de lesiones.",
                    "**No publiques nada** en redes, ni vídeos ni comentarios.",
                    "**Habla con alguien** en los días siguientes. Es normal temblar, no dormir bien o repasarlo mil veces.",
                ]),
                B("tip", "Escribe en la Bitácora lo que pasó esa misma noche: te servirá para declarar y para aprender."),
            ]},
        ]}


    const fortaleza = {
        id: "fortaleza", title: "Fortaleza mental", icon: "heart.circle.fill", colorName: "purple",
        intro: "La parte del entrenamiento que no se ve y que más importa. Si has vivido maltrato, agresiones o acoso, este módulo te ayuda a entender lo que le pasa a tu cuerpo y a tu mente, y a construir una fortaleza real. Complementa la ayuda de un profesional; no la sustituye.",
        lessons: [
            {id: "fm-1", title: "Lo que la violencia deja en el cuerpo", minutes: 6, blocks: [
                B("paragraph", "Ante un peligro, el cerebro activa una alarma automática con tres respuestas posibles: **luchar, huir o bloquearse**. No las eliges tú: las elige tu sistema nervioso en milisegundos para que sobrevivas."),
                B("bullets", [
                    "**Bloquearse no es cobardía.** Es la respuesta más común cuando no se puede huir ni ganar: en el instituto, frente a alguien más fuerte, en una relación de la que no podías salir.",
                    "Después de vivir violencia, esa alarma puede quedarse **demasiado sensible**: sobresaltos, estar siempre alerta, dormir mal, enfadarse rápido o sentirse vacío.",
                    "Ciertas situaciones, tonos de voz u olores pueden **disparar** la alarma aunque ahora estés a salvo.",
                ]),
                B("tip", "Nada de esto significa que seas débil. Significa que tu cuerpo aprendió a protegerte. Lo que se aprende se puede reentrenar."),
            ]},
            {id: "fm-2", title: "Qué es la fortaleza de verdad", minutes: 5, blocks: [
                B("paragraph", "Batman es un personaje que nunca curó su trauma: vive solo, obsesionado y en guerra permanente. Es buena ficción, pero no es el modelo a seguir."),
                B("paragraph", "Lo que la psicología llama **resiliencia** se apoya en cuatro cosas que se pueden entrenar:"),
                B("steps", [
                    "**Regular el cuerpo**: saber bajar la alarma cuando se dispara (respiración, anclaje).",
                    "**Tener un sentido**: saber por qué haces lo que haces y que sea algo que te importa.",
                    "**Tener apoyo**: personas con las que hablar y profesionales cuando hace falta.",
                    "**Sentirte capaz**: acumular pruebas reales de que puedes, paso a paso (entrenos, cinturones, servicios).",
                ]),
                B("tip", "La persona fuerte no es la que nunca cae. Es la que sabe cómo levantarse y a quién pedir la mano."),
            ]},
            {id: "fm-3", title: "Disparadores: cómo recuperar el control", minutes: 6, blocks: [
                B("paragraph", "Un disparador es algo que activa la alarma porque se parece a lo que viviste. Conocer los tuyos es el primer paso para que no te controlen."),
                B("steps", [
                    "**Nótalo**: corazón acelerado, nudo en el estómago, ganas de huir o de atacar.",
                    "**Nómbralo**: «Esto es mi alarma. Me está recordando algo del pasado».",
                    "**Respira**: respiración táctica, al menos 4 ciclos.",
                    "**Ánclate**: 5 cosas que ves, 4 que tocas, 3 que oyes.",
                    "**Elige**: ahora decide qué haces, en vez de que decida la alarma por ti.",
                ]),
                B("paragraph", "Apunta en la Bitácora cuándo te pasa y qué lo disparó. Con el tiempo verás patrones y podrás anticiparte."),
                B("warning", "Esto es crucial antes de intervenir en la calle: bajo estrés, la alarma puede bloquearte o hacerte reaccionar de más. Por eso el entrenamiento mental va antes que la intervención."),
            ]},
            {id: "fm-4", title: "Pedir ayuda también es entrenar", minutes: 6, blocks: [
                B("paragraph", "Los atletas de élite tienen entrenador, fisio y psicólogo. Pedir ayuda no es de débiles: es de quien se toma en serio su preparación."),
                B("heading", "Qué funciona"),
                B("bullets", [
                    "La **terapia cognitivo-conductual centrada en el trauma** y el **EMDR** son los tratamientos que la Organización Mundial de la Salud recomienda para las secuelas de experiencias traumáticas.",
                    "No tienes que contar todo el primer día. Un buen profesional va a tu ritmo.",
                ]),
                B("heading", "Dónde conseguirla (España)"),
                B("bullets", [
                    "**Tu médico de cabecera**: puede derivarte al psicólogo de la Seguridad Social.",
                    "**Oficinas de Asistencia a las Víctimas del Delito**: en todas las provincias, gratuitas, con atención psicológica.",
                    "**016**: si fuiste víctima de violencia por parte de una pareja o expareja.",
                    "**024**: atención a la conducta suicida, gratuita y 24 horas.",
                ]),
                B("tip", "Pedir cita es una misión de la Fase 0. Puede ser el paso más valiente de todo el programa."),
            ]},
            {id: "fm-5", title: "Cuidar la base", minutes: 4, blocks: [
                B("paragraph", "La mente se apoya en el cuerpo. Antes que cualquier técnica, hay cuatro pilares:"),
                B("bullets", [
                    "**Dormir**: el sueño es cuando el cerebro procesa lo vivido. Tu plan diario ya incluye acostarte a tu hora.",
                    "**Moverte**: el ejercicio es uno de los mejores reguladores del estado de ánimo y de la ansiedad.",
                    "**Evitar el alcohol y las drogas** para «desconectar»: alivian un rato y empeoran la alarma después.",
                    "**Rutina**: hacer lo mismo cada día da sensación de control y de seguridad.",
                ]),
                B("tip", "Los días malos, haz lo mínimo: respiración, una práctica corta y acostarte a tu hora. Eso también cuenta como un día de entrenamiento."),
            ]},
        ]}
    const reinicio = {
        id: "reinicio", title: "Reiniciar: recuperar el control", icon: "arrow.counterclockwise.circle.fill", colorName: "teal",
        intro: "Cómo dejar un hábito que te quita energía y ánimo, como el consumo diario de porno, con lo que sabemos de verdad sobre hábitos y sin mitos. No se trata de castigarte, sino de recuperar el control.",
        lessons: [
            {id: "rp-1", title: "Qué le pasa a tu cabeza", minutes: 5, blocks: [
                B("paragraph", "Todo hábito sigue el mismo bucle: **disparador → conducta → recompensa**. Después de años repitiéndolo, el cerebro lo hace casi en automático: aburrimiento o estrés, móvil, contenido, alivio rápido."),
                B("bullets", [
                    "Los estudios relacionan el **uso compulsivo** (sentir que no puedes parar aunque quieras) con peor ánimo, más ansiedad, menos concentración y menos ganas de hacer cosas.",
                    "La relación va en los dos sentidos: estar mal empuja a consumir, y consumir sin control hace que te sientas peor. Por eso cuidar la mente y los hábitos a la vez funciona mejor.",
                    "El cerebro es **plástico**: igual que aprendió el bucle, puede aprender otro. Las primeras semanas son las más difíciles; después el impulso pierde fuerza.",
                ]),
                B("tip", "Si empezaste muy joven, no es un fallo tuyo: el hábito se formó antes de que pudieras elegir. Lo que sí puedes elegir es lo que haces a partir de hoy."),
            ]},
            {id: "rp-2", title: "Mitos: lo que no es verdad", minutes: 5, blocks: [
                B("paragraph", "Hay mucha información falsa sobre este tema. Lo importante:"),
                B("bullets", [
                    "**Dejarlo no provoca cáncer ni ningún daño físico.** Lo que hay son estudios que asocian eyacular con frecuencia con un riesgo algo menor de cáncer de próstata, pero son asociaciones, no causa-efecto. Además, si tienes relaciones con tu pareja, sigues eyaculando con normalidad.",
                    "**No hay «superpoderes».** Lo que prometen algunos foros (más testosterona, más carisma, imán para atraer) no tiene respaldo científico. Lo que sí notarás es más tiempo, más energía mental y sentir que mandas tú.",
                    "**El objetivo no es dejar el sexo.** Ni la masturbación ni el sexo con tu pareja son el problema. El problema es el consumo diario y compulsivo que te deja sin ganas.",
                    "**Los primeros días pueden ser raros**: irritabilidad, ansiedad, dormir peor o ánimo bajo. Es normal y pasa en unos días o semanas.",
                ]),
                B("warning", "Si notas dolor, bultos o molestias al orinar, ve al médico: eso no tiene que ver con dejar el hábito y conviene revisarlo."),
            ]},
            {id: "rp-3", title: "Tus disparadores", minutes: 5, blocks: [
                B("paragraph", "Casi nadie recae por casualidad. Suele pasar en los mismos momentos. Recuerda la palabra **HALT** (en inglés: hambre, enfado, soledad y cansancio):"),
                B("bullets", [
                    "**Hambre** o mal cuerpo en general.",
                    "**Enfado** o estrés: después de discutir o de un mal día.",
                    "**Soledad** y aburrimiento: tardes sin plan, fines de semana vacíos.",
                    "**Cansancio**: por la noche, en la cama con el móvil.",
                ]),
                B("steps", [
                    "Durante una semana, cada vez que notes el impulso, apunta en la Bitácora la hora, dónde estabas y cómo te sentías.",
                    "Al final de la semana busca el patrón: ¿siempre de noche? ¿después de discutir? ¿cuando te aburres?",
                    "Para cada disparador, prepara una respuesta concreta (siguiente lección).",
                ]),
            ]},
            {id: "rp-4", title: "Diseña tu entorno", minutes: 6, blocks: [
                B("paragraph", "La fuerza de voluntad se agota; el entorno no. Lo más eficaz es **poner difícil lo que quieres dejar** y fácil lo que quieres hacer."),
                B("steps", [
                    "En el iPhone: **Ajustes › Tiempo de uso › Restricciones de contenido y privacidad** › actívalo › **Restricciones de contenido › Contenido web › Limitar sitios web para adultos**.",
                    "Que el código de Tiempo de uso lo ponga **otra persona** (tu pareja, alguien de confianza). Si lo sabes tú, lo quitarás en un mal momento.",
                    "**El móvil por la noche solo como despertador.** Ajustes › Tiempo de uso › Tiempo de inactividad (por ejemplo, de 23:00 a 7:00) con «Bloquear en tiempo de inactividad»: las alarmas y las llamadas siguen funcionando. Déjalo lejos de la cama.",
                    "Deja de seguir las cuentas que te llevan al contenido y limpia el historial y los favoritos.",
                    "Llena tus horas de riesgo: si es por la noche, ten preparado un libro, una ducha o estiramientos.",
                ]),
                B("tip", "No hace falta que se lo cuentes a nadie si no quieres. Para pedir que te pongan el código basta con decir: «Estoy intentando usar menos el móvil»."),
            ]},
            {id: "rp-5", title: "Surfear el impulso", minutes: 5, blocks: [
                B("paragraph", "El impulso es como una ola: sube, llega a un pico y baja sola, normalmente en **15 o 20 minutos**. Si no le haces caso, cada vez vuelve con menos fuerza."),
                B("steps", [
                    "**Para y cambia de sitio**: sal de la habitación y deja el móvil.",
                    "**Nómbralo** sin pelearte: «Es un impulso, no una orden».",
                    "**Respira** y nota dónde lo sientes en el cuerpo. Obsérvalo como si fuera el tiempo que hace.",
                    "**Haz otra cosa** durante 15 minutos: ejercicio, una ducha, salir, hablar con alguien.",
                ]),
                B("paragraph", "Prepara también **planes si-entonces**, que según los estudios duplican las posibilidades de cumplir un propósito: «**Si** estoy en la cama y me aburro, **entonces** dejo el móvil en el salón y leo». «**Si** discuto con alguien, **entonces** salgo a caminar 10 minutos»."),
                B("tip", "El botón «Tengo un impulso ahora» de la pantalla de Reinicio te guía con un temporizador de 15 minutos."),
            ]},
            {id: "rp-6", title: "Recaídas, pareja y ayuda", minutes: 6, blocks: [
                B("paragraph", "Casi todo el mundo recae alguna vez. Lo peligroso no es la recaída, sino pensar «ya lo he estropeado todo, total…» y volver al consumo diario. Los psicólogos lo llaman **efecto de violación de la abstinencia**."),
                B("bullets", [
                    "Una recaída es **información**, no un fracaso: ¿qué pasó antes? ¿Qué barrera faltaba?",
                    "Márcala con sinceridad en el check-in, escribe qué aprendiste y **vuelve a empezar esa misma noche**.",
                    "Tu mejor racha no desaparece: sigue ahí como prueba de lo que eres capaz.",
                ]),
                B("paragraph", "**Con tu pareja**: no estás obligado a contárselo, pero muchas personas sienten un gran alivio al hacerlo y ganan una aliada. Cuéntalo como lo que es: un hábito que quieres dejar porque te hace sentir mal. Algunas personas notan que, al dejarlo, mejoran el deseo y la conexión en pareja."),
                B("paragraph", "**Cuándo pedir ayuda profesional**: si llevas tiempo intentándolo y no puedes, si te genera mucha angustia o problemas con tu pareja o tu trabajo. La OMS reconoce el **trastorno por comportamiento sexual compulsivo** y tiene tratamiento: un psicólogo o un sexólogo pueden ayudarte. Empieza por tu médico de cabecera."),
                B("tip", "Pedir ayuda es exactamente lo que haría alguien fuerte. Batman tenía a Alfred."),
            ]},
        ]}
    const glow = {
        id: "glow", title: "Glow up con cabeza", icon: "sparkles", colorName: "orange",
        intro: "Mejorar tu imagen de verdad: lo que se puede cambiar, cómo hacerlo sin gastar mucho y cómo compararte contigo mismo sin obsesionarte.",
        lessons: [
            {id: "gu-1", title: "Qué es un glow up de verdad", minutes: 5, blocks: [
                B("paragraph", "Un glow up no es cambiar de cara: es sacar **la mejor versión de la cara y el cuerpo que ya tienes**. Y casi todo lo que más se nota depende de ti."),
                B("bullets", [
                    "**Lo que más cambia cómo te ven**: bajar grasa (sobre todo cintura y cara), ganar hombros y espalda, la postura, el pelo y la barba, la piel, la ropa de tu talla y cómo te mueves.",
                    "**Lo que no cambia**: tus huesos y tu altura. No pierdas tiempo ni dinero en eso.",
                    "**Los tiempos reales**: en 1 mes se nota la piel y el pelo; en 3 meses, el cuerpo y la postura; en 6–12 meses, el cambio completo.",
                ]),
                B("tip", "La foto mensual es tu juez, no el espejo de cada día. Los cambios diarios no se ven; los mensuales, sí."),
            ]},
            {id: "gu-2", title: "Piel: la rutina de 3 pasos", minutes: 5, blocks: [
                B("steps", [
                    "**Limpiar** mañana y noche con agua tibia y un limpiador suave (nada de jabón de manos ni agua muy caliente).",
                    "**Hidratar** con una crema sencilla. Piel grasa: gel o crema ligera. Piel seca: crema más densa.",
                    "**Protector solar SPF 30 o más** cada mañana, también en invierno y en Mallorca más aún. Es lo que más frena manchas y arrugas.",
                ]),
                B("bullets", [
                    "No toques ni revientes los granos: dejan marca.",
                    "Cambia la funda de la almohada cada semana y limpia la pantalla del móvil.",
                    "Agua, sueño y menos ultraprocesados también se notan en la piel.",
                ]),
                B("warning", "Si tienes acné que no mejora en 2–3 meses, pide cita con tu médico de cabecera: te puede derivar al dermatólogo gratis. Hay tratamientos que funcionan."),
            ]},
            {id: "gu-3", title: "Pelo, barba y detalles", minutes: 5, blocks: [
                B("bullets", [
                    "**Corte**: pide al barbero un corte que favorezca tu cara y que sepas peinar tú. Repásalo cada 3–5 semanas.",
                    "**Barba**: o bien definida (cuello y mejillas con líneas limpias) o afeitado limpio. La barba a medias es lo que peor queda.",
                    "**Cejas**: solo quita los pelos sueltos del entrecejo. Nada de depilarlas finas.",
                    "**Olor**: ducha diaria, desodorante y ropa limpia. Un perfume suave, poca cantidad.",
                    "**Manos**: uñas cortas y limpias. Se ve más de lo que crees.",
                ]),
                B("tip", "Haz una foto al salir del barbero cuando te guste el corte y enséñasela la próxima vez."),
            ]},
            {id: "gu-4", title: "Postura y presencia", minutes: 5, blocks: [
                B("paragraph", "La postura cambia tu imagen en un segundo y también cómo te sientes. Los estudios sobre lenguaje corporal muestran que la gente juzga confianza y competencia en los primeros segundos."),
                B("steps", [
                    "**Cabeza**: barbilla atrás, no adelantada hacia el móvil.",
                    "**Hombros**: abajo y atrás, sin forzar.",
                    "**Pecho**: abierto. **Pies**: al ancho de caderas, firmes.",
                    "**Mirada**: al frente y a los ojos cuando hablas. **Voz**: despacio y desde el pecho.",
                ]),
                B("tip", "La sesión de Postura del plan diario (5 minutos) es la forma más rápida de corregirlo. En 4 semanas se nota en las fotos de perfil."),
            ]},
            {id: "gu-5", title: "Estilo sin gastar mucho", minutes: 6, blocks: [
                B("paragraph", "La regla de oro: **la talla importa más que la marca**. Una camiseta barata que te queda bien gana a una cara que te queda grande."),
                B("bullets", [
                    "**Camisetas**: la costura del hombro en tu hombro y el largo hasta la mitad de la bragueta.",
                    "**Pantalones**: rectos o ligeramente pitillo, sin arrugas acumuladas en el tobillo.",
                    "**Colores**: negro, gris, blanco, azul marino y verde oliva combinan entre sí. Un estilo oscuro y sobrio te pega y es fácil.",
                    "**Básicos**: 5 camisetas lisas, 2 sudaderas o jerséis, 2 pantalones, una chaqueta, unas zapatillas blancas limpias y unas oscuras.",
                    "**Zapatillas limpias** siempre. Es de lo primero que se ve.",
                ]),
                B("tip", "Antes de comprar nada, prueba lo que ya tienes y quédate solo con lo que te queda bien. Dona el resto."),
            ]},
            {id: "gu-6", title: "Cuerpo: cintura y forma en V", minutes: 5, blocks: [
                B("paragraph", "Las dos medidas que más cambian tu físico son la **cintura respecto a tu altura** y la **relación entre hombros y cintura** (forma en V)."),
                B("bullets", [
                    "**Cintura/altura**: por debajo de 0,5 es saludable. Se baja con el plan de entreno, las calorías de Nutrición y caminar.",
                    "**Hombros/cintura**: cuanto más alto, más forma en V. Se sube ganando hombros y espalda (empuje y tirón) y bajando cintura.",
                    "**Ritmo sano**: 0,5 kg de grasa a la semana como mucho, o 1–2 cm de cintura al mes.",
                    "**Proteína** en cada comida y **sueño**: sin eso, el músculo no crece.",
                ]),
                B("warning", "Nada de esteroides, quemagrasas ni dietas extremas. Te pueden hacer mucho daño y el cambio no dura."),
            ]},
            {id: "gu-7", title: "Mitos del looksmaxxing", minutes: 4, blocks: [
                B("paragraph", "En redes hay muchos consejos para «mejorar la cara». Casi todos son falsos o peligrosos:"),
                B("bullets", [
                    "**Golpearse la cara (bone smashing)**: no cambia los huesos, solo provoca lesiones.",
                    "**Mewing para cambiar la mandíbula**: en adultos no hay pruebas de que cambie la forma del hueso. La buena postura de la lengua y el cuello sí ayuda a la postura.",
                    "**Puntuaciones de belleza de apps y foros**: no son fiables y empeoran la autoestima. Compárate solo contigo.",
                    "**Lo que sí funciona**: bajar grasa (la mandíbula se marca sola), dormir, la piel, el pelo y la postura.",
                ]),
            ]},
            {id: "gu-8", title: "Compararte sin obsesionarte", minutes: 4, blocks: [
                B("bullets", [
                    "**Fotos una vez al mes**, nunca cada día. Los cambios diarios no se ven y solo generan ansiedad.",
                    "**Mismas condiciones** siempre: luz, hora, ropa y distancia. Si no, comparas la luz, no tu cuerpo.",
                    "**Celebra el proceso**: cumplir tu plan es un éxito aunque la foto de este mes no lo muestre todavía.",
                    "**Deja de seguir** cuentas que te hacen sentir peor con tu cuerpo.",
                ]),
                B("warning", "Si tu aspecto te obsesiona, evitas salir por cómo te ves o pasas mucho tiempo mirándote, háblalo con tu médico o un psicólogo. Se llama trastorno dismórfico corporal y tiene tratamiento."),
            ]},
        ]}

  return all();
})();

const SCENARIOS = (() => {
    const all = () => [
        {
            id: "tiron", title: "El tirón", icon: "handbag.fill",
            situation: "Son las 23:00. A 20 metros, un chico arranca el bolso a una señora mayor, que cae al suelo. Él sale corriendo hacia una calle oscura.",
            options: [
                {text: "Corro tras él para recuperar el bolso.", score: 0,
                               feedback: "La persecución te aleja de la víctima, te lleva a un terreno desconocido y puede acabar en un enfrentamiento con alguien que quizá lleva un arma o tiene compinches. Un bolso no vale ese riesgo."},
                {text: "Atiendo a la señora, llamo al 112 y doy la descripción y la dirección de huida.", score: 2,
                               feedback: "Perfecto. La señora puede tener una fractura de cadera (muy común en caídas de personas mayores). Tú eres su protector ahora, y tu descripción es lo que permitirá a la policía actuar."},
                {text: "Grabo con el móvil mientras huye.", score: 1,
                               feedback: "Puede aportar algo, pero la señora está en el suelo. Prioriza socorrerla y avisar; luego, si puedes, anota todo lo que recuerdes."},
            ],
            lesson: "Persona antes que objetos. La víctima es tu prioridad."},

        {
            id: "pelea-bar", title: "Pelea a la salida del bar", icon: "figure.2",
            situation: "Al pasar por una zona de bares ves a tres chicos pegando a otro que está en el suelo. Hay gente mirando y nadie hace nada.",
            options: [
                {text: "Me meto a separarlos usando lo que he aprendido en clase.", score: 0,
                               feedback: "Tres contra uno ya es grave; tres contra dos, con alcohol de por medio, puede acabar con dos personas en el hospital. Además, en el lío pueden confundirte con un agresor."},
                {text: "Llamo al 112 desde una distancia segura, señalo a alguien concreto para que busque a la seguridad del bar y grito «¡Policía en camino!».", score: 2,
                               feedback: "Muy bien. Llamar rompe el efecto espectador, implicar a alguien concreto multiplica la ayuda y gritar que viene la policía a menudo hace que los agresores huyan. Si no paran y has reunido aliados, acercaos juntos (Academia › Intervenir). Cuando se vayan, atiende al herido."},
                {text: "Me voy, no es mi problema.", score: 0,
                               feedback: "Hay una persona en peligro grave y puedes pedir ayuda sin riesgo. No hacerlo puede ser incluso un delito de omisión del deber de socorro."},
            ],
            lesson: "Romper el efecto espectador es un superpoder: alguien tiene que ser el primero en actuar con cabeza."},

        {
            id: "inconsciente", title: "Persona en el suelo", icon: "person.fill.questionmark",
            situation: "Volviendo a casa a la 1:00 ves a un hombre tumbado en la acera junto a un portal. No se mueve.",
            options: [
                {text: "Seguro que está borracho. Sigo mi camino.", score: 0,
                               feedback: "Puede ser una parada cardíaca, una hipoglucemia, un golpe en la cabeza o hipotermia. Incluso si está borracho, puede ahogarse con su vómito."},
                {text: "Miro alrededor para ver si es seguro, le hablo y le toco el hombro. Si no responde, llamo al 112 y compruebo si respira.", score: 2,
                               feedback: "Exacto: PAS. Proteger (¿es seguro?), Avisar, Socorrer. Si no respira con normalidad, RCP. Si respira, posición lateral de seguridad y vigilar."},
                {text: "Le levanto para sentarle en el portal.", score: 1,
                               feedback: "Tu intención es buena, pero mover a alguien inconsciente puede agravar una lesión de columna y no soluciona el problema. Primero valora y llama."},
            ],
            lesson: "Ante la duda, comprueba y llama. Puede ser la diferencia entre la vida y la muerte."},

        {
            id: "me-siguen", title: "Alguien te sigue", icon: "figure.walk.motion",
            situation: "Llevas varias calles notando que la misma persona camina detrás de ti. Has cambiado de acera y también lo ha hecho.",
            options: [
                {text: "Me giro y le encaro: «¿Qué quieres?»", score: 0,
                               feedback: "Confrontar en una calle vacía te expone. Si tiene malas intenciones, le das la iniciativa; si no las tiene, creas un conflicto que no existía."},
                {text: "Voy hacia una zona con gente o entro en un comercio abierto, llamo a alguien o al 112 y no voy directo a mi casa.", score: 2,
                               feedback: "Perfecto. Testigos, luz y ayuda. Nunca le enseñes dónde vives. Si sigue fuera, llama al 091/092."},
                {text: "Echo a correr hacia casa.", score: 1,
                               feedback: "Alejarte está bien, pero ir a tu casa le enseña dónde vives, y puedes quedar atrapado en el portal buscando las llaves. Mejor un lugar con gente."},
            ],
            lesson: "Lugares con gente y luz son tu mejor refugio. Tu casa no se revela."},

        {
            id: "coche", title: "Forzando un coche", icon: "car.fill",
            situation: "A las 3:00, desde tu ventana, ves a dos personas manipulando la puerta de un coche aparcado. Miran a los lados constantemente.",
            options: [
                {text: "Bajo a la calle para pillarles in fraganti y retenerles.", score: 0,
                               feedback: "La ley lo permitiría en teoría, pero son dos, de noche, y no sabes si llevan herramientas que pueden usarse como arma. Ningún coche vale ese riesgo."},
                {text: "Llamo al 091/092 desde casa, describo personas y dirección, y sigo observando sin exponerme.", score: 2,
                               feedback: "Lo ideal. Desde tu ventana eres un testigo seguro y valioso. Apunta la hora y cualquier detalle de su huida."},
                {text: "Grito por la ventana para que se vayan.", score: 1,
                               feedback: "Puede funcionar para que se marchen, pero revela tu posición y probablemente se vayan antes de que llegue la policía. Llama primero."},
            ],
            lesson: "La ventana de tu casa es la mejor torre de vigilancia que existe."},

        {
            id: "metro", title: "Acoso en el metro", icon: "tram.fill",
            situation: "En un vagón casi vacío, un hombre insiste en hablar con una chica que se nota incómoda. Ella se ha cambiado de asiento y él la ha seguido.",
            options: [
                {text: "Me acerco a él y le digo que la deje en paz o se las verá conmigo.", score: 0,
                               feedback: "Le retas delante de otros: le obligas a «no quedar mal» y puede escalar. Además, la conversación pasa a ser entre vosotros dos, y la chica sigue en medio."},
                {text: "Me acerco a ella como si la conociera: «¡Hola! ¿Qué tal? Hace mucho que no te veo», le doy conversación y, si hace falta, bajamos juntos o aviso al personal.", score: 2,
                               feedback: "Una técnica muy eficaz de intervención de testigos: distraer. Rompes la situación sin enfrentarte a nadie y le das a ella una salida. Si la cosa sigue, usa el interfono del vagón o avisa a seguridad."},
                {text: "No hago nada porque no ha pasado nada grave.", score: 0,
                               feedback: "Intervenir pronto, de forma suave, evita que las situaciones lleguen a ser graves."},
            ],
            lesson: "Las «5 D» de la intervención de testigos: Distraer, Delegar, Documentar, Dirigirse (después a la víctima) y, si es seguro, Directo."},

        {
            id: "navaja", title: "Atraco con navaja", icon: "exclamationmark.triangle.fill",
            situation: "Un hombre te corta el paso, te enseña una navaja y te pide el móvil y la cartera.",
            options: [
                {text: "Le desarmo con la técnica que aprendí.", score: 0,
                               feedback: "Hasta los instructores con décadas de experiencia saben que intentar desarmar a alguien con un cuchillo es extremadamente peligroso. Los cortes en un forcejeo son casi seguros."},
                {text: "Le doy lo que pide sin movimientos bruscos, me fijo en su descripción, y cuando se va llamo al 091 y bloqueo el móvil.", score: 2,
                               feedback: "Es exactamente lo que recomienda la policía. Los objetos se recuperan o se reponen. Tu vida no."},
                {text: "Salgo corriendo.", score: 1,
                               feedback: "Si hay una vía de escape clara y tienes distancia, huir puede ser válido. Pero si está cerca, un movimiento brusco puede provocar un ataque. Entregar lo que pide suele ser lo más seguro."},
            ],
            lesson: "Nada material vale tu vida. Entrega, observa, denuncia."},

        {
            id: "puente", title: "Persona en el puente", icon: "figure.stand",
            situation: "De noche ves a una persona sola al otro lado de la barandilla de un puente, mirando al agua. Parece llorar.",
            options: [
                {text: "Corro hacia ella y la agarro para tirar de ella hacia dentro.", score: 0,
                               feedback: "Un movimiento brusco puede asustarla y provocar la caída, o arrastrarte a ti también."},
                {text: "Llamo al 112 y, manteniendo distancia, le hablo con calma: me presento, le pregunto su nombre y la escucho sin juzgar.", score: 2,
                               feedback: "Muy bien. Hablar de forma tranquila y escuchar salva vidas. No hace falta tener las palabras perfectas: hace falta estar. Sigue hablando hasta que llegue la ayuda."},
                {text: "Le grito que no lo haga.", score: 1,
                               feedback: "La intención es buena, pero los gritos generan tensión. Acércate despacio, anunciando lo que haces, y habla en tono bajo."},
            ],
            lesson: "Existe el 024, línea de atención a la conducta suicida, gratuita y 24 h. Ante un peligro inminente, 112."},

        {
            id: "venganza", title: "«Darle una lección»", icon: "person.3.fill",
            situation: "Unos amigos te proponen ir a «darle una lección» a un tipo que, según dicen, trapichea con droga en el parque del barrio. Saben que entrenas.",
            options: [
                {text: "Me apunto. Alguien tiene que hacer algo.", score: 0,
                               feedback: "Eso es una agresión planificada en grupo: lesiones, quizá algo peor, y con agravantes. Y es posible que tengáis a la persona equivocada. Habéis pasado de héroes a delincuentes."},
                {text: "Me niego, intento convencerles de que no lo hagan y, si hay venta de droga, se puede comunicar a la policía local o a través de AlertCops.", score: 2,
                               feedback: "Correcto. Los cuerpos de seguridad investigan este tipo de situaciones. Tu valor está en no participar y en frenar a tus amigos."},
                {text: "No voy, pero no digo nada.", score: 1,
                               feedback: "No participar está bien, pero quizá puedas evitar que tus amigos se metan en un problema enorme."},
            ],
            lesson: "Un justiciero que castiga es solo otro agresor. Tu código te protege a ti también."},

        {
            id: "incendio", title: "Humo en el portal", icon: "flame.fill",
            situation: "Al volver a casa ves humo saliendo de la ventana de un primer piso de tu edificio. Oyes gritos.",
            options: [
                {text: "Subo a buscar a la gente.", score: 0,
                               feedback: "El humo mata antes que el fuego: un par de bocanadas pueden dejarte inconsciente. Sin equipo de respiración, entrar es convertirte en otra víctima."},
                {text: "Llamo al 112, aviso a los vecinos llamando a los telefonillos y gritando, y me quedo fuera para guiar a los bomberos.", score: 2,
                               feedback: "Perfecto. Los bomberos necesitarán saber qué piso es, si queda gente dentro y por dónde se accede. Tu información les ahorra minutos vitales."},
                {text: "Cojo un extintor y subo.", score: 1,
                               feedback: "Un extintor puede servir para un conato pequeño y si tienes una salida segura a tu espalda. Con humo saliendo por la ventana y gritos, ya no es un conato: llama y evacúa."},
            ],
            lesson: "En un incendio, tu trabajo es avisar, evacuar y orientar a los bomberos."},

        {
            id: "suelo-patadas", title: "Patadas en el suelo", icon: "figure.fall",
            situation: "Sales de un portal con un amigo. Un hombre está dando patadas en la cabeza a otro que está tirado en el suelo y ya no se defiende. No ves armas. La calle está vacía. Han llamado al 112 desde una ventana, pero la policía tardará.",
            options: [
                {text: "Grabo con el móvil para que haya pruebas y espero a la policía.", score: 0,
                               feedback: "Las patadas en la cabeza a alguien indefenso pueden matarle en segundos. Aquí esperar no es neutral: es dejar que pase."},
                {text: "Nos acercamos los dos gritando «¡PARA! ¡Policía en camino!». Si sigue, mi amigo me cubre mientras lo aparto por detrás y me pongo entre él y la víctima.", score: 2,
                               feedback: "Correcto. Daño grave ahora, algo que podéis cambiar y riesgo asumible: es el caso en el que hay que intervenir. Primero voz y presencia; si no basta, separar sin golpear y cubrir la cabeza de la víctima. Después, posición lateral y vigilar que respire."},
                {text: "Corro hacia él y le doy un puñetazo para que pare.", score: 1,
                               feedback: "Intervenir es lo correcto, pero empezar golpeando te pone en riesgo legal y físico: puede girarse contra ti o caer y golpearse la cabeza. Sube la escalera desde abajo: voz, interponerte, separar. El golpe, solo si te ataca a ti y no hay otra forma."},
            ],
            lesson: "Cuando hay daño grave ahora mismo y puedes pararlo con un riesgo asumible, se interviene. Siempre desde el escalón más bajo que funcione."},

        {
            id: "arrastran", title: "La arrastran hacia un coche", icon: "car.side.fill",
            situation: "Por la noche ves a un hombre que agarra del brazo a una chica que grita «¡Suéltame, no te conozco!» y la arrastra hacia una furgoneta con la puerta abierta.",
            options: [
                {text: "Apunto la matrícula, llamo al 112 y les sigo de lejos cuando se vayan.", score: 1,
                               feedback: "Apuntar la matrícula y llamar es imprescindible, pero si la meten en la furgoneta puede ser demasiado tarde. Y nunca persigas un vehículo."},
                {text: "Grito con toda la fuerza «¡SUÉLTALA! ¡Llamad al 112!», me acerco señalando a la gente para que vengan y me pongo entre ella y la furgoneta.", score: 2,
                               feedback: "Muy bien. Los segundos antes de que la suban al vehículo son los que importan: ruido, testigos y presencia física que corte el camino a la furgoneta. Fíjate en sus manos por si hay arma y, cuando la suelte, lleva a la chica hacia la luz y la gente. Apunta la matrícula."},
                {text: "Igual es su pareja y es una discusión. No me meto.", score: 0,
                               feedback: "«No te conozco» y alguien arrastrado hacia un vehículo es una señal de alarma clara. Aunque fuera su pareja, nadie puede llevarse a otra persona a la fuerza."},
            ],
            lesson: "Impedir que se lleven a alguien a la fuerza justifica intervenir: ruido, testigos y cortar el paso al vehículo."},

        {
            id: "cuchillo-tercero", title: "Cuchillo contra otro", icon: "exclamationmark.octagon.fill",
            situation: "En una plaza, un hombre muy alterado amenaza con un cuchillo a otro, que está acorralado contra una pared. Todavía no le ha herido. Hay varias personas mirando a distancia.",
            options: [
                {text: "Me lanzo a por la mano del cuchillo para desarmarle.", score: 0,
                               feedback: "Desarmar a alguien con un cuchillo es extremadamente peligroso incluso para expertos: en un forcejeo, los cortes son casi seguros, para ti o para la víctima."},
                {text: "Llamo al 112 diciendo «hay un cuchillo», recluto a la gente para hablarle todos a distancia, cojo una silla o una mochila como barrera y le doy al acorralado una vía para escapar.", score: 2,
                               feedback: "Es lo que de verdad funciona. Con un cuchillo, la distancia y las barreras son tu vida. Muchas voces le distraen, la barrera te protege y abrir una salida a la víctima suele ser más eficaz que enfrentarse. Si ataca de verdad y no hay otra opción, la barrera es tu escudo."},
                {text: "Me alejo y no hago nada, es demasiado peligroso.", score: 1,
                               feedback: "Protegerte es legítimo y nadie te obliga a arriesgar tu vida. Pero sí puedes llamar al 112 indicando que hay un arma, mantener la distancia y dirigir a la gente: eso también ayuda."},
            ],
            lesson: "Con un arma de por medio: distancia, barreras, muchas voces y una salida para la víctima. El cuerpo a cuerpo, solo si una vida depende de ello y no queda otra."},

        {
            id: "retencion", title: "Lo retienes y se resiste", icon: "hand.raised.slash.fill",
            situation: "Has separado a un agresor que pegaba a una mujer y lo tienes en el suelo con un control. Se revuelve con fuerza, te insulta y dice que te va a matar. La policía aún no ha llegado.",
            options: [
                {text: "Le pongo la rodilla en la espalda y aprieto hasta que se calme.", score: 0,
                               feedback: "El peso sobre la espalda o el cuello de alguien boca abajo puede matarle por asfixia en pocos minutos. Personas han muerto así en la calle. Además, eso ya no es defensa: puede ser un delito grave."},
                {text: "Mantengo el control de lado sin cargar peso, le hablo con calma y, si no puedo sujetarle sin hacerle daño, le suelto, me aparto y protejo a la mujer.", score: 2,
                               feedback: "Exacto. Tu objetivo era que dejara de pegarle, y eso ya lo has conseguido. Si retenerle exige hacerle daño, suéltale: tienes su descripción y la policía hará el resto."},
                {text: "Le doy un par de golpes para que deje de amenazarme.", score: 0,
                               feedback: "Golpear a alguien que ya está controlado en el suelo es agresión, aunque te amenace. Es lo que convierte al que ayudó en el denunciado."},
            ],
            lesson: "Retener nunca vale una vida. Sin peso en el pecho ni en el cuello, de lado en cuanto se calme, y si no puedes sin hacer daño, suelta."},

        {
            id: "huye", title: "El agresor huye", icon: "figure.run",
            situation: "Has gritado y te has interpuesto, y el hombre que estaba golpeando a un chaval sale corriendo. El chaval sangra por la nariz y está mareado.",
            options: [
                {text: "Le persigo para que no se escape.", score: 0,
                               feedback: "La agresión ya ha terminado: tu intervención ha funcionado. Perseguirle te aleja de la víctima, te lleva a un terreno que no conoces y convierte el siguiente encuentro en una pelea en la que la ley ya no te respalda igual."},
                {text: "Me quedo con el chaval, le siento, le tapo la nariz inclinándole hacia delante, vigilo si está desorientado y doy la descripción del agresor al 112.", score: 2,
                               feedback: "Perfecto. Has ganado: la agresión ha parado. Ahora toca primeros auxilios (si hay golpe en la cabeza y está mareado, que le vea un médico) y ser el mejor testigo posible."},
                {text: "Le grabo mientras huye y lo subo a redes para que lo identifiquen.", score: 1,
                               feedback: "La grabación puede servir a la policía, pero subirla a redes puede perjudicar la investigación y meterte en problemas. Entrégala a la policía y céntrate en el herido."},
            ],
            lesson: "Cuando el agresor huye, has ganado. Atiende a la víctima y sé un testigo excelente."},
    ]

  return all();
})();

const CODE_RULES = (() => {
    const all = () => [
        {number: 1, title: "Tu vida primero", text: "Un héroe herido no salva a nadie. Si la escena no es segura, no entras."},
        {number: 2, title: "El 112 siempre", text: "Antes de actuar o mientras actúas: con el altavoz o pidiéndoselo a otra persona. Aunque tarden, cada minuto que ganas cuenta."},
        {number: 3, title: "Intervén solo cuando hace falta", text: "Una persona en peligro grave ahora, algo que puedes cambiar y un riesgo asumible. Para todo lo demás, sé un testigo excelente."},
        {number: 4, title: "Nunca armas", text: "Ni porras, ni navajas, ni nudilleras. Escalan el conflicto y te convierten en delincuente."},
        {number: 5, title: "Nunca persigas", text: "Quien huye ya no es una amenaza inmediata. Tu persecución sí puede crear una."},
        {number: 6, title: "No eres la policía", text: "No identificas, no registras, no interrogas, no castigas. Respeta su trabajo y colabora."},
        {number: 7, title: "Proporcionalidad", text: "Solo la fuerza mínima, solo para protegerte o proteger a otro, y solo mientras dure la agresión."},
        {number: 8, title: "Ayudar antes que castigar", text: "El héroe real socorre, acompaña y previene. El castigo es cosa de los jueces."},
        {number: 9, title: "Nunca solo, siempre localizable", text: "Alguien de confianza sabe siempre dónde estás y cuándo vuelves."},
        {number: 10, title: "Sin ego, sin venganza, sin redes", text: "No buscas reconocimiento ni likes. No publicas caras ni incidentes."},
        {number: 11, title: "Cara descubierta", text: "La gente confía en quien puede ver. Si llevas uniforme, que sea el oficial de tu organización."},
        {number: 12, title: "Entrena siempre", text: "La preparación es un compromiso de por vida: cuerpo, técnica, ley y primeros auxilios."},
        {number: 13, title: "Dignidad para todos", text: "También para quien se ha equivocado. Tratar bien a todo el mundo es lo que te separa de los villanos."},
    ]

  return all();
})();

const GEAR = (() => {
    const all = () => [
        {name: "Móvil cargado + batería externa", icon: "iphone", status: "recomendado",
                 why: "Tu herramienta más poderosa: llamar al 112, compartir ubicación, AlertCops, linterna."},
        {name: "Linterna potente", icon: "flashlight.on.fill", status: "recomendado",
                 why: "Iluminar un portal, buscar algo caído, hacer señales. Mejor pequeña, con 300+ lúmenes."},
        {name: "Silbato", icon: "speaker.wave.3.fill", status: "recomendado",
                 why: "Se oye mucho más lejos que tu voz y no se cansa. Para pedir ayuda o alertar."},
        {name: "Botiquín de bolsillo", icon: "cross.case.fill", status: "recomendado",
                 why: "Guantes de nitrilo, gasas, venda de compresión, manta térmica, mascarilla de RCP y tiritas."},
        {name: "Chaleco o bandas reflectantes", icon: "figure.walk", status: "recomendado",
                 why: "Que los coches te vean de noche. El negro mate queda bien en el cine; en la carretera es peligroso."},
        {name: "Calzado cómodo y con agarre", icon: "shoeprints.fill", status: "recomendado",
                 why: "Caminar muchos kilómetros, correr si hace falta y no resbalar."},
        {name: "Ropa por capas", icon: "tshirt.fill", status: "recomendado",
                 why: "Por la noche la temperatura cae. Una capa extra también sirve para abrigar a alguien en shock."},
        {name: "Libreta y bolígrafo", icon: "pencil.and.list.clipboard", status: "recomendado",
                 why: "Para anotar descripciones, matrículas y horas cuando el móvil esté ocupado en una llamada."},
        {name: "Agua y algo de comer", icon: "waterbottle.fill", status: "recomendado",
                 why: "Para ti o para alguien con una bajada de azúcar."},
        {name: "DNI y tarjeta sanitaria", icon: "person.text.rectangle.fill", status: "recomendado",
                 why: "Obligatorio identificarte si un agente te lo pide, y útil si eres tú quien necesita ayuda."},
        {name: "Spray de defensa (pimienta)", icon: "aqi.medium", status: "condicionado",
                 why: "Se vende legalmente a mayores de edad en España si es un modelo autorizado, pero solo puede usarse en legítima defensa y de forma proporcional. Puede afectarte a ti con el viento y no frena a todo el mundo. No es necesario para este programa."},
        {name: "Cámara corporal", icon: "video.fill", status: "condicionado",
                 why: "Grabar para entregar a la policía puede ser útil, pero hay límites legales en cuanto a datos personales y difusión. Nunca publiques las imágenes."},
        {name: "Pasamontañas o máscara", icon: "theatermasks.fill", status: "condicionado",
                 why: "Ocultar tu cara mientras «vigilas» genera alarma, hace que la policía te pare y agrava cualquier problema. Para proteger tu identidad hay formas mejores: lee Academia › Ley y límites › Anonimato."},
        {name: "Esposas o bridas", icon: "link", status: "prohibido",
                 why: "Usarlas sobre otra persona fuera de los casos legales puede ser detención ilegal, y usarlas mal provoca lesiones. No son para ti."},
        {name: "Porra o defensa extensible", icon: "xmark.shield.fill", status: "prohibido",
                 why: "Prohibidas para particulares por el Reglamento de Armas."},
        {name: "Nudilleras / puño americano", icon: "hand.raised.slash.fill", status: "prohibido",
                 why: "Prohibidas para particulares por el Reglamento de Armas."},
        {name: "Navajas, cuchillos y armas blancas", icon: "scissors", status: "prohibido",
                 why: "Llevarlas para «defenderte» puede ser sancionado y convierte cualquier incidente en algo potencialmente mortal."},
        {name: "Táser o arma eléctrica", icon: "bolt.fill", status: "prohibido",
                 why: "Prohibidas para particulares en España."},
        {name: "Uniformes o placas que imiten a la policía", icon: "star.circle.fill", status: "prohibido",
                 why: "Puede constituir delito de usurpación de funciones o uso indebido de uniforme."},
    ]

  return all();
})();

const TIPS = [
        "Los héroes reales llevan chaleco reflectante, no capa.",
        "Bruce Wayne tardó años en formarse. La constancia gana a la intensidad.",
        "Si dudas entre intervenir o llamar, llama. Siempre puedes hacer ambas cosas.",
        "Dormir 8 horas es entrenamiento invisible.",
        "Ten siempre presente en qué calle y número estás: es lo primero que te preguntará el 112.",
        "Un buen testigo vale más que diez puños.",
        "Practica la respiración cuadrada antes de dormir: 4-4-4-4.",
        "Tu batería es parte de tu equipo. Sal siempre con el móvil por encima del 50 %.",
        "¿Sabes dónde está el desfibrilador más cercano a tu casa?",
        "Alcohol y noche son la combinación que más peleas provoca. Sal sobrio.",
        "Saber caer evita más lesiones que saber golpear.",
        "Grábate en el Dojo: el vídeo no miente y es el mejor instructor que tienes en casa.",
        "En el Dojo, cada combinación termina igual: creando distancia para poder irte.",
        "La confianza se gana en el barrio: saluda, conoce, escucha.",
        "Nunca grabes para redes. Si grabas algo, es para entregarlo a la policía.",
        "El miedo es información, no debilidad. Escúchalo.",
        "Revisa tu botiquín una vez al mes: caducidades y reposiciones.",
        "Batman tenía a Alfred. Ten siempre a alguien que sepa dónde estás.",
        "Correr bien es autodefensa: la mejor forma de ganar una pelea es no estar en ella.",
        "Aunque sean 10 minutos, entrena hoy.",
        "Un objeto robado se recupera. Una vida no. Si te piden el móvil con un arma, dalo.",
        "Proteger, Avisar, Socorrer: en ese orden, siempre.",
        "El ego es el villano más peligroso de todos.",
        "Hidrátate: 2 litros de agua al día, más si entrenas.",
        "Si alguien te sigue, entra en un comercio abierto o un lugar con gente y llama.",
        "Ayudar a una persona mayor a cruzar también cuenta. El heroísmo real es casi siempre pequeño.",
    ];

const DOJO = (() => {
    const intro = "Tu dojo en casa: 7 cinturones, técnicas paso a paso y clases guiadas con un entrenador que te canta las combinaciones. Mezcla lo más útil del boxeo, el kickboxing, el judo y la defensa personal, con un objetivo claro: protegerte lo justo para poder escapar."

    const honesty = "Lo único que el Dojo no puede darte es un rival que se resiste. Por eso las técnicas de autodefensa tienen una variante opcional con alguien de confianza, siempre despacio y con control. Si algún día puedes apuntarte a un club, todo lo que aprendas aquí te servirá."

    const setup = [
        "Espacio despejado de al menos 2 × 2 m, lejos de esquinas de muebles y cristales.",
        "Colchoneta gruesa o un colchón viejo en el suelo para caídas y trabajo de suelo. Nunca caigas sobre suelo duro.",
        "Un espejo o el móvil para grabarte: es tu instructor para corregir la técnica.",
        "Opcional: comba, vendas de boxeo y un saco. Si no tienes saco, NO golpees paredes ni puertas: la sombra es suficiente.",
        "Agua, ropa cómoda y descalzo o con zapatillas planas.",
    ]

    const numbering = "Numeración de golpes (para diestros; si eres zurdo, intercambia izquierda y derecha): **1** jab · **2** directo · **3** crochet de izquierda · **4** crochet de derecha · **5** uppercut de izquierda · **6** uppercut de derecha."

    const safety = [
        "Calienta siempre. Las clases ya incluyen el calentamiento: no te lo saltes.",
        "Técnica lenta y limpia antes que rápida y fuerte. La velocidad llega sola.",
        "No bloquees los codos ni las rodillas al golpear al aire: extiende al 90 %.",
        "Con compañero: velocidad al 30 %, sin contacto en la cabeza y con una palabra para parar al instante.",
        "Dolor agudo en una articulación = paras. Cansancio muscular = sigues.",
    ]

  return { intro, honesty, setup, numbering, safety };
})();

const TECHNIQUES = (() => {
    const all = () => [

        {id: "guardia", name: "Guardia", kind: "postura",
                  summary: "La posición desde la que haces todo lo demás. Una buena guardia protege tu cabeza y te deja moverte en cualquier dirección.",
                  steps: [
                      "Pies separados al ancho de los hombros, el pie fuerte un paso atrás y en diagonal (como si estuvieras sobre las vías de un tren, no en la misma vía).",
                      "Rodillas ligeramente flexionadas, peso repartido 50/50, talón trasero un poco levantado.",
                      "Manos a la altura de las mejillas, codos cerrados protegiendo las costillas.",
                      "Barbilla baja, como si sujetaras una pelota de tenis contra el pecho. Mira al frente a través de las cejas.",
                  ],
                  errors: ["Bajar las manos al cansarte.", "Barbilla levantada.", "Pies en la misma línea: pierdes el equilibrio con un empujón."],
                  drill: "3 minutos frente al espejo: mantén la guardia y pide a alguien (o a ti mismo cada 30 s) que compruebe manos, barbilla y pies.",
                  partner: "Tu compañero te empuja suavemente desde distintos ángulos: no deberías perder la base."},
        {id: "desplazamientos", name: "Desplazamientos", kind: "postura",
                  summary: "Moverse sin perder la guardia ni cruzar los pies. Es lo que te permite crear distancia y escapar.",
                  steps: [
                      "Hacia delante: avanza primero el pie delantero, luego arrastra el trasero la misma distancia.",
                      "Hacia atrás: primero el pie trasero, luego el delantero.",
                      "A los lados: se mueve primero el pie del lado hacia el que vas.",
                      "Pasos cortos, sin saltar, manteniendo siempre la misma distancia entre pies.",
                  ],
                  errors: ["Cruzar los pies.", "Saltar en lugar de deslizar.", "Bajar la guardia al moverse."],
                  drill: "Dibuja una cruz en el suelo con cinta. Muévete por ella en todas direcciones durante 2 minutos sin pisar la cinta con los dos pies a la vez.",
                  partner: null},
        {id: "jab", name: "1 · Jab", kind: "golpe",
                  summary: "El golpe recto con la mano adelantada. Rápido, para medir distancia y crear espacio.",
                  steps: [
                      "Desde la guardia, extiende el brazo adelantado en línea recta.",
                      "Gira el puño al final para que la palma mire al suelo.",
                      "El hombro sube y protege la barbilla; la otra mano se queda en la cara.",
                      "Vuelve por el mismo camino a la guardia, igual de rápido que saliste.",
                  ],
                  errors: ["Abrir el codo hacia fuera (golpe en arco).", "Dejar el brazo extendido.", "Bajar la mano trasera."],
                  drill: "20 jabs lentos mirándote al espejo, luego 20 a velocidad media. Exhala por la boca en cada golpe.",
                  partner: "Tu compañero sostiene una mano abierta como diana. Golpea la palma con control."},
        {id: "directo", name: "2 · Directo", kind: "golpe",
                  summary: "El golpe recto con la mano trasera. Más potente porque usa la rotación de la cadera.",
                  steps: [
                      "Gira el pie trasero como si aplastaras una colilla.",
                      "La cadera y el hombro rotan hacia delante y el puño sale recto.",
                      "Gira el puño, palma abajo, al final del golpe.",
                      "La mano adelantada protege la cara. Vuelve a la guardia.",
                  ],
                  errors: ["Golpear solo con el brazo, sin girar cadera.", "Inclinarse demasiado hacia delante.", "Levantar la barbilla."],
                  drill: "Alterna 1-2 lento frente al espejo, 3 series de 20. Comprueba que tu pie trasero gira en cada directo.",
                  partner: null},
        {id: "caida-atras", name: "Caída hacia atrás", kind: "caida",
                  summary: "Saber caer protege tu cabeza, que es lo que más se lesiona en una caída o un empujón.",
                  steps: [
                      "Siempre sobre colchoneta o colchón. Empieza sentado.",
                      "Barbilla pegada al pecho todo el tiempo.",
                      "Rueda hacia atrás sobre la espalda redondeada.",
                      "Golpea el suelo con ambos brazos estirados a 45° del cuerpo, palmas abajo, para repartir el impacto.",
                      "Progresión: sentado → en cuclillas → de pie (solo cuando las anteriores sean perfectas).",
                  ],
                  errors: ["Soltar la barbilla (la cabeza golpea el suelo).", "Poner las manos detrás para frenar (muñecas rotas).", "Espalda recta como una tabla."],
                  drill: "3 series de 8 caídas desde sentado. Pasa a cuclillas solo cuando ninguna repetición te haga mover la cabeza hacia atrás.",
                  partner: null},
        {id: "puente", name: "Puente (upa)", kind: "suelo",
                  summary: "Movimiento básico para quitarte de encima a alguien que está sentado sobre ti.",
                  steps: [
                      "Boca arriba, rodillas dobladas y pies cerca del culo.",
                      "Empuja con los pies y eleva la cadera explosivamente hacia arriba y hacia un hombro.",
                      "Gira sobre ese hombro mirando hacia el lado.",
                      "Vuelve y repite hacia el otro lado.",
                  ],
                  errors: ["Empujar solo hacia arriba, sin dirección.", "Pies lejos del cuerpo (no hay fuerza)."],
                  drill: "3 series de 10 puentes alternando lados.",
                  partner: "Tu compañero se sienta sobre tu abdomen sin apretar. Haz el puente despacio hacia el lado donde tiene un brazo atrapado."},
        {id: "gamba", name: "Escape de cadera (gamba)", kind: "suelo",
                  summary: "El movimiento más importante en el suelo: crear espacio para levantarte.",
                  steps: [
                      "Boca arriba, de lado, rodillas dobladas.",
                      "Apoya el pie de arriba en el suelo y empuja para desplazar la cadera hacia atrás.",
                      "Las manos empujan hacia delante, como si apartaras algo.",
                      "Acabas de lado y en forma de «C». Repite hacia el otro lado avanzando por la colchoneta.",
                  ],
                  errors: ["Mover los hombros en lugar de la cadera.", "Quedarse plano boca arriba."],
                  drill: "Recorre la colchoneta de punta a punta con gambas, 4 veces.",
                  partner: null},
        {id: "sprawl", name: "Sprawl", kind: "suelo",
                  summary: "Defensa contra alguien que se lanza a tus piernas para derribarte.",
                  steps: [
                      "Desde la guardia, lanza las piernas hacia atrás y abiertas.",
                      "Deja caer la cadera hacia el suelo, pesada.",
                      "Las manos bajan a bloquear hombros o cabeza del que entra.",
                      "Vuelve a ponerte de pie en guardia lo antes posible.",
                  ],
                  errors: ["Quedarse con la cadera alta.", "Tardar en volver a la guardia."],
                  drill: "3 series de 10 sprawls, volviendo cada vez a una guardia perfecta.",
                  partner: null},
        {id: "levantada", name: "Levantada técnica", kind: "suelo",
                  summary: "Cómo levantarte del suelo sin quedar expuesto y alejándote de la amenaza.",
                  steps: [
                      "Sentado, una mano apoyada detrás y la otra delante protegiendo la cara.",
                      "Pie contrario a la mano de apoyo plantado en el suelo.",
                      "Levanta la cadera y pasa la pierna libre por debajo, hacia atrás.",
                      "Te levantas ya en guardia y un paso más lejos.",
                  ],
                  errors: ["Levantarse hacia delante (hacia el agresor).", "Bajar la mano que protege la cara."],
                  drill: "10 levantadas por lado. Termina cada una en guardia y retrocede dos pasos.",
                  partner: null},

        {id: "crochet", name: "3 y 4 · Crochet", kind: "golpe",
                  summary: "Golpe curvo a corta distancia. El 3 es con la mano adelantada y el 4 con la trasera.",
                  steps: [
                      "El codo se eleva a la altura del puño, el brazo forma un ángulo de unos 90°.",
                      "La potencia sale del giro de la cadera y del pie del mismo lado (gira el pie como en el directo).",
                      "El puño viaja en horizontal; la otra mano protege la cara.",
                      "El golpe es corto: no abras el brazo como un gancho de película.",
                  ],
                  errors: ["Brazo demasiado abierto.", "Mover solo el brazo sin girar la cadera.", "Bajar la otra mano."],
                  drill: "Frente al espejo: 1-2-3 lento, 3 series de 10. Luego 3-4 sueltos.",
                  partner: null},
        {id: "uppercut", name: "5 y 6 · Uppercut", kind: "golpe",
                  summary: "Golpe ascendente a corta distancia.",
                  steps: [
                      "Baja ligeramente el hombro y la rodilla del lado que golpea.",
                      "Empuja con las piernas y gira la cadera; el puño sube por dentro, palma hacia ti.",
                      "No bajes la mano antes de golpear: se nota y te deja la cara descubierta.",
                      "Vuelve a la guardia.",
                  ],
                  errors: ["Cargar el brazo hacia abajo antes de golpear.", "Golpear solo con el brazo."],
                  drill: "3 series de 10 alternando 5-6, a velocidad media.",
                  partner: null},
        {id: "esquiva", name: "Esquiva lateral", kind: "defensa",
                  summary: "Mover la cabeza fuera de la línea de un golpe recto.",
                  steps: [
                      "Gira ligeramente el tronco y flexiona la rodilla para desplazar la cabeza unos 15 cm a un lado.",
                      "La cabeza nunca sale de la línea de tus pies (no te inclines de más).",
                      "Las manos se mantienen en guardia.",
                      "Vuelve al centro o contraataca.",
                  ],
                  errors: ["Inclinarse en exceso perdiendo el equilibrio.", "Cerrar los ojos.", "Bajar las manos."],
                  drill: "Cuelga una pelota o un calcetín con una cuerda a la altura de tu cabeza, empújala y esquívala.",
                  partner: "Tu compañero lanza jabs muy lentos y sin fuerza a tu hombro; esquiva y vuelve."},
        {id: "parada", name: "Bloqueo y parada", kind: "defensa",
                  summary: "Desviar o absorber un golpe con las manos y los antebrazos.",
                  steps: [
                      "Parada: con la palma, desvía el golpe recto un poco hacia un lado. Movimiento corto, sin ir a buscar el golpe.",
                      "Bloqueo alto: lleva el guante o la mano a la sien y el codo cerrado. Absorbes el golpe con el antebrazo.",
                      "Nunca cierres los ojos.",
                      "Vuelve a la guardia inmediatamente.",
                  ],
                  errors: ["Movimientos amplios que te abren.", "Ir a buscar el golpe."],
                  drill: "Sombra de 2 minutos imaginando golpes rectos: parada y contraataque con 2.",
                  partner: "Tu compañero lanza 1 lento a tus manos; tú practicas la parada. 30 % de velocidad."},
        {id: "caida-lateral", name: "Caída lateral", kind: "caida",
                  summary: "Caer de lado repartiendo el impacto.",
                  steps: [
                      "Sobre colchoneta. Desde cuclillas, extiende una pierna cruzándola por delante de la otra.",
                      "Cae de lado sobre el costado de esa pierna.",
                      "Barbilla al pecho. Golpea el suelo con el brazo del mismo lado, a 45°, palma abajo.",
                      "Alterna lados.",
                  ],
                  errors: ["Apoyar el codo o la mano para frenar.", "Soltar la cabeza."],
                  drill: "3 series de 6 por lado.",
                  partner: null},

        {id: "teep", name: "Patada frontal (teep)", kind: "patada",
                  summary: "Una patada para empujar y crear distancia. Muy útil para alejar a alguien.",
                  steps: [
                      "Levanta la rodilla al frente, a la altura de la cadera.",
                      "Empuja con la planta del pie hacia delante, como si cerraras una puerta de una patada.",
                      "Echa la cadera hacia delante al final; las manos siguen en guardia.",
                      "Recoge la rodilla y vuelve a apoyar el pie en guardia.",
                  ],
                  errors: ["Golpear con la punta del pie.", "Echarse hacia atrás y perder el equilibrio.", "Dejar caer la pierna sin recogerla."],
                  drill: "10 patadas lentas por pierna manteniendo 2 s la rodilla arriba. Después 10 a velocidad media.",
                  partner: "Tu compañero sostiene un cojín grande contra el abdomen: empuja con control, no golpees."},
        {id: "baja", name: "Patada circular baja", kind: "patada",
                  summary: "Patada al muslo con la tibia, rápida y difícil de ver.",
                  steps: [
                      "Da un pequeño paso en diagonal con el pie adelantado.",
                      "Gira sobre la punta de ese pie y rota la cadera.",
                      "La pierna trasera viaja en arco y golpea con la tibia (no con el pie), a la altura del muslo.",
                      "La mano del mismo lado baja por detrás para equilibrar; la otra protege la cara. Vuelve a guardia.",
                  ],
                  errors: ["No girar el pie de apoyo (rodilla en riesgo).", "Golpear con el empeine.", "Bajar ambas manos."],
                  drill: "3 series de 10 por pierna al aire, lentas. Si tienes saco, golpea suave.",
                  partner: null},
        {id: "rodilla", name: "Rodillazo", kind: "patada",
                  summary: "Golpe a muy corta distancia, cuando alguien está encima de ti.",
                  steps: [
                      "Desde la guardia, eleva la rodilla trasera hacia delante y hacia arriba.",
                      "Echa la cadera hacia delante y apóyate en la punta del pie de apoyo.",
                      "Las manos protegen la cara o imaginan sujetar al otro por los hombros.",
                      "Recoge y vuelve a la guardia.",
                  ],
                  errors: ["Inclinarse hacia atrás.", "Subir la rodilla sin mover la cadera."],
                  drill: "3 series de 10 por pierna.",
                  partner: null},
        {id: "chequeo", name: "Chequeo de patada", kind: "defensa",
                  summary: "Defensa contra la patada baja: levantar la pierna para recibirla con la tibia.",
                  steps: [
                      "Eleva la rodilla del lado que recibe, girándola ligeramente hacia fuera.",
                      "La tibia queda vertical, frente a la patada.",
                      "Mantén el equilibrio sobre la otra pierna con las manos en guardia.",
                      "Vuelve a apoyar en guardia.",
                  ],
                  errors: ["Bajar la guardia al levantar la pierna.", "Dejar la pierna rígida y recta."],
                  drill: "Sombra: imagina patadas bajas y chequea 10 por lado.",
                  partner: null},

        {id: "rodar", name: "Rodar el golpe", kind: "defensa",
                  summary: "Pasar por debajo de un golpe curvo moviendo la cabeza en forma de «U».",
                  steps: [
                      "Flexiona las rodillas (no la cintura) para bajar la cabeza.",
                      "Dibuja una «U» con la cabeza, de un lado a otro, por debajo del golpe.",
                      "Las manos siguen en guardia y la mirada al frente.",
                      "Sube del otro lado listo para contraatacar.",
                  ],
                  errors: ["Doblarse por la cintura mirando al suelo.", "Bajar las manos."],
                  drill: "Tensa una cuerda a la altura de tu barbilla y rueda por debajo avanzando de un extremo a otro.",
                  partner: null},
        {id: "cubrirse", name: "Cubrirse", kind: "defensa",
                  summary: "Cuando llueven golpes y no puedes salir: proteger cabeza y cuerpo mientras buscas la salida.",
                  steps: [
                      "Antebrazos pegados a los lados de la cabeza, codos juntos delante de la cara.",
                      "Barbilla al pecho, ligeramente encorvado.",
                      "Pequeños pasos hacia atrás o en diagonal, buscando espacio.",
                      "En cuanto haya hueco: sal y crea distancia.",
                  ],
                  errors: ["Quedarse quieto.", "Darse la vuelta (expones la nuca)."],
                  drill: "Asaltos de sombra en los que el entrenador grita «¡Cúbrete!»: cúbrete 3 s y sal en diagonal.",
                  partner: null},
        {id: "pivote", name: "Pivote", kind: "postura",
                  summary: "Girar sobre el pie adelantado para salir de la línea de ataque.",
                  steps: [
                      "Apoya el peso en la punta del pie adelantado.",
                      "Gira el pie trasero en arco, unos 90°.",
                      "Terminas en guardia, mirando al mismo punto pero desde un ángulo distinto.",
                  ],
                  errors: ["Perder la guardia al girar.", "Girar sobre el talón."],
                  drill: "En la cruz del suelo: 1-2, pivote, 1-2, pivote. 2 minutos.",
                  partner: null},
        {id: "rodada", name: "Rodada hacia delante", kind: "caida",
                  summary: "Convertir una caída hacia delante en un rodamiento para levantarte.",
                  steps: [
                      "Sobre colchoneta. Empieza de rodillas.",
                      "Apoya la mano adelantada y mira hacia la axila contraria; la cabeza NO toca el suelo.",
                      "Rueda en diagonal por el hombro, la espalda y la cadera contraria.",
                      "Termina sentado o de pie en guardia.",
                  ],
                  errors: ["Rodar sobre la cabeza o la columna.", "Rodar recto como una voltereta de gimnasia."],
                  drill: "3 series de 4 por lado desde rodillas. Pasa a de pie solo cuando sean suaves y silenciosas.",
                  partner: null},

        {id: "valla", name: "La valla", kind: "autodefensa",
                  summary: "Postura para mantener la distancia mientras hablas. Parece pasiva, pero te protege.",
                  steps: [
                      "Manos abiertas a la altura del pecho, palmas hacia delante, como diciendo «tranquilo».",
                      "Pie fuerte ligeramente atrás, rodillas flexionadas: es tu guardia disimulada.",
                      "Si la otra persona se acerca, tus manos marcan la distancia sin empujar.",
                      "Habla con calma y busca la salida con la vista.",
                  ],
                  errors: ["Cruzar los brazos o meter las manos en los bolsillos.", "Señalar con el dedo (es provocador)."],
                  drill: "Frente al espejo: adopta la valla mientras dices frases de desescalada en voz alta.",
                  partner: "Tu compañero se acerca despacio hablando: mantén la distancia con la valla y retrocede en diagonal."},
        {id: "muneca", name: "Liberarse de un agarre de muñeca", kind: "autodefensa",
                  summary: "Salir de un agarre usando el punto débil: el hueco entre el pulgar y los dedos.",
                  steps: [
                      "Abre la mano y extiende los dedos (el antebrazo se hace más ancho).",
                      "Gira la muñeca hacia el pulgar de quien te agarra.",
                      "Tira con fuerza en esa dirección, ayudándote con el cuerpo.",
                      "En cuanto te sueltes: guardia y distancia.",
                  ],
                  errors: ["Tirar hacia atrás en línea recta (contra la fuerza de su mano).", "Quedarse cerca después de soltarse."],
                  drill: "Sujeta tu propia muñeca con la otra mano y practica el giro hacia el pulgar, 10 por lado.",
                  partner: "Tu compañero te agarra la muñeca sin apretar fuerte; libérate despacio, 10 por lado y en distintos ángulos."},
        {id: "ropa", name: "Liberarse de un agarre de ropa", kind: "autodefensa",
                  summary: "Alguien te agarra de la camiseta o la chaqueta a la altura del pecho.",
                  steps: [
                      "Protege la cara con la mano libre.",
                      "Atrapa su mano contra tu pecho con tu otra mano.",
                      "Gira el cuerpo y retrocede en diagonal hacia el lado de su pulgar, rompiendo el agarre.",
                      "Crea distancia, guardia o valla, y sal.",
                  ],
                  errors: ["Intentar abrirle los dedos uno a uno.", "Quedarse quieto tirando hacia atrás."],
                  drill: "Visualiza el agarre y repite el movimiento completo 10 veces por lado frente al espejo.",
                  partner: "Tu compañero te agarra la camiseta sin tirar; ejecuta el movimiento despacio, 10 por lado."},
        {id: "abrazo", name: "Escapar de un abrazo por detrás", kind: "autodefensa",
                  summary: "Alguien te rodea desde atrás. Lo primero es que no te levante ni te tire.",
                  steps: [
                      "Baja tu centro de gravedad: rodillas flexionadas y piernas abiertas.",
                      "Si tus brazos están libres, protégete la cabeza; si están atrapados, sujeta sus antebrazos para que no suba.",
                      "Desplaza la cadera a un lado para crear espacio.",
                      "Gira hacia fuera rompiendo el agarre, encara en guardia y aléjate.",
                  ],
                  errors: ["Quedarse erguido (es fácil levantarte).", "Hacer fuerza con los brazos en lugar de con la base."],
                  drill: "Practica solo la parte de bajar el centro de gravedad y girar: 10 veces por lado.",
                  partner: "Tu compañero te abraza por detrás sin apretar ni levantar. Practica despacio, 5 por lado. Nunca levantes a tu compañero."},
        {id: "suelo-defensa", name: "Defenderse en el suelo y levantarse", kind: "autodefensa",
                  summary: "Si caes y la otra persona sigue de pie, tu prioridad es protegerte y levantarte.",
                  steps: [
                      "Ponte de lado, apoyado en un codo, con una pierna flexionada en el suelo.",
                      "La pierna de arriba queda entre tú y la otra persona, lista para empujar con el talón.",
                      "Gira sobre la cadera para mantener siempre los pies hacia ella.",
                      "Cuando haya distancia: levantada técnica, guardia y sal.",
                  ],
                  errors: ["Ponerse boca abajo o de espaldas.", "Intentar levantarse de frente cuando está cerca."],
                  drill: "Desde el suelo, gira sobre la cadera siguiendo un objeto que mueves a tu alrededor. Termina con levantada técnica. 2 minutos.",
                  partner: "Tu compañero camina despacio a tu alrededor; gira para mantener los pies hacia él y levántate cuando se aleje."},

        {id: "separar", name: "Separar a un agresor", kind: "autodefensa",
                  summary: "Cuando alguien sigue golpeando a otra persona y la voz no basta: apartarlo sin golpearlo.",
                  steps: [
                      "Acércate por detrás o en diagonal, nunca de frente a sus puños.",
                      "Pasa los brazos por debajo de sus axilas o rodea su cintura, pegando tu pecho a su espalda.",
                      "Baja tu centro de gravedad y tira de él hacia atrás y hacia un lado, alejándolo de la víctima varios pasos.",
                      "Háblale al oído con calma: «Ya está, se acabó, tranquilo».",
                      "En cuanto haya distancia, suelta, ponte en guardia natural entre los dos y dirige a la víctima a un lugar seguro.",
                  ],
                  errors: ["Meterse de frente entre dos que se pegan (recibes de los dos).", "Agarrar del cuello.", "Seguir sujetando cuando ya ha parado."],
                  drill: "Practica el movimiento con una mochila llena o un saco de ropa: agarrar, bajar el centro de gravedad y arrastrar 3 pasos atrás. 10 repeticiones.",
                  partner: "Tu compañero simula golpear un cojín en el suelo; acércate por detrás, sepáralo y llévatelo 3 pasos atrás. Despacio, sin tirones bruscos."},
        {id: "escudo", name: "Cubrir a una víctima en el suelo", kind: "autodefensa",
                  summary: "Si alguien está recibiendo patadas en el suelo, cada segundo cuenta: proteger su cabeza es lo primero.",
                  steps: [
                      "Entra por el lado de la víctima contrario al agresor.",
                      "Interpón tu cuerpo, en guardia y en cuclillas o de rodillas, entre el agresor y la cabeza de la víctima.",
                      "Protege tu cabeza con los antebrazos (cubrirse) y grita órdenes: «¡PARA! ¡YA ESTÁ!»",
                      "Cuando el agresor se aleje, ayuda a la víctima a ponerse de lado o a levantarse y sácala de ahí.",
                  ],
                  errors: ["Darle la espalda al agresor.", "Quedarse de pie delante, donde llegan las patadas a tu cabeza."],
                  drill: "Desde de pie, baja a la posición de escudo en menos de 2 segundos y vuelve a subir en guardia. 10 repeticiones.",
                  partner: "Tu compañero, tumbado en la colchoneta, hace de víctima; entra, cubre su cabeza y simula ayudarle a levantarse."},
        {id: "control-suelo", name: "Control en el suelo seguro", kind: "autodefensa",
                  summary: "Mantener en el suelo a alguien que sigue intentando agredir, hasta que se calme o llegue la policía, sin poner en riesgo su vida.",
                  steps: [
                      "Colócate de lado respecto a él, nunca sentado sobre su espalda ni sobre su pecho.",
                      "Controla su brazo más cercano contra tu cuerpo y apoya tu cadera junto a la suya, con tus piernas abiertas para tener base.",
                      "Tu peso va hacia el suelo a su lado, no encima de su tórax.",
                      "Habla con él y vigila su respiración todo el tiempo.",
                      "En cuanto deje de resistirse, ponlo de lado. Si sigue forcejeando con fuerza, suéltalo y crea distancia.",
                  ],
                  errors: ["Rodilla en el cuello o en la espalda.", "Sentarse sobre su espalda.", "Prolongar el control cuando ya no ataca."],
                  drill: "Sin compañero, practica la posición con un saco o una almohada grande: base amplia, peso hacia el suelo y no hacia el objeto.",
                  partner: "Tu compañero, boca arriba en la colchoneta, se resiste al 20 %. Mantén el control 30 segundos sin cargar peso en su pecho. Cambiad de papel."},
    ]

  return all();
})();

const BELTS = (() => {
    const all = () => [blanco, amarillo, naranja, verde, azul, marron, negro]

    const warmup = {title: "Calentamiento", kind: "calentamiento", seconds: 180, repeats: 1, rest: 0,
                                          cue: "Comba o saltos suaves, círculos de cuello, hombros, cadera, rodillas y tobillos. Termina con 10 sentadillas.",
                                          calls: [], pace: 0}
    const cooldown = {title: "Respiración", kind: "calma", seconds: 120, repeats: 1, rest: 0,
                                            cue: "Respiración cuadrada: 4 s inspirar, 4 retener, 4 soltar, 4 retener. Estira lo que notes cargado.",
                                            calls: [], pace: 0}

    const blanco = {
        id: 0, name: "Blanco", colorHex: "F2F2F2", theme: "Fundamentos",
        goal: "Guardia, desplazamientos, los dos golpes rectos, caer hacia atrás y moverte en el suelo.",
        minClasses: 8,
        techniques: ["guardia", "desplazamientos", "jab", "directo", "caida-atras", "puente", "gamba", "sprawl", "levantada"],
        exam: [
            "Mantengo la guardia 3 minutos seguidos sin bajar las manos ni levantar la barbilla.",
            "Me desplazo en las 4 direcciones sin cruzar los pies.",
            "Mi jab y mi directo salen rectos y vuelven a la guardia (comprobado en vídeo).",
            "Giro el pie trasero en cada directo.",
            "Hago 10 caídas hacia atrás desde cuclillas sin que la cabeza toque el suelo.",
            "Recorro la colchoneta con gambas y termino con una levantada técnica en guardia.",
        ],
        rounds: [
            warmup,
            {title: "Guardia y pies", kind: "tecnica", seconds: 120, repeats: 2, rest: 30,
                      cue: "Guardia frente al espejo. Muévete adelante, atrás y a los lados sin cruzar los pies.",
                      calls: ["Adelante", "Atrás", "Izquierda", "Derecha", "Guardia"], pace: 4},
            {title: "Jab y directo lentos", kind: "tecnica", seconds: 120, repeats: 2, rest: 30,
                      cue: "Golpes lentos, perfectos. Vuelve siempre a la guardia. Exhala en cada golpe.",
                      calls: ["1", "2", "1-2"], pace: 4},
            {title: "Sombra", kind: "sombra", seconds: 120, repeats: 3, rest: 60,
                      cue: "Escucha y lanza la combinación. Entre combinaciones, muévete en guardia.",
                      calls: ["1", "1-2", "1-1", "1-1-2", "2", "1-2, paso atrás", "Paso atrás", "1, paso al lado"], pace: 4},
            {title: "Suelo: puente y gamba", kind: "suelo", seconds: 120, repeats: 1, rest: 30,
                      cue: "Alterna 5 puentes y 2 gambas por lado. Acaba con levantada técnica.",
                      calls: [], pace: 0},
            {title: "Sprawls", kind: "acondicionamiento", seconds: 60, repeats: 2, rest: 30,
                      cue: "Sprawl y vuelve a una guardia perfecta. Calidad antes que cantidad.",
                      calls: [], pace: 0},
            {title: "Caídas hacia atrás", kind: "tecnica", seconds: 120, repeats: 1, rest: 0,
                      cue: "Sobre colchoneta. Desde sentado o cuclillas. Barbilla al pecho, golpe de brazos.",
                      calls: [], pace: 0},
            cooldown,
        ]}

    const amarillo = {
        id: 1, name: "Amarillo", colorHex: "FFD60A", theme: "Golpeo y defensa básica",
        goal: "Completar los 6 golpes de puño, esquivar y parar golpes rectos, y caer de lado.",
        minClasses: 10,
        techniques: ["crochet", "uppercut", "esquiva", "parada", "caida-lateral"],
        exam: [
            "Lanzo 1-2-3 y 1-2-3-2 sin perder la guardia (comprobado en vídeo).",
            "Mis crochets son cortos y giro la cadera.",
            "Esquivo 10 veces la pelota colgada sin perder el equilibrio.",
            "Hago la parada y contraataco con 2 de forma fluida.",
            "Hago 6 caídas laterales por lado sin apoyar la mano ni el codo.",
            "Aguanto 3 asaltos de 2 minutos de sombra a ritmo constante.",
        ],
        rounds: [
            warmup,
            {title: "Técnica: crochet y uppercut", kind: "tecnica", seconds: 120, repeats: 2, rest: 30,
                      cue: "Lento frente al espejo. Codo a la altura del puño en el crochet; uppercut sin cargar el brazo.",
                      calls: ["3", "4", "5", "6", "1-2-3"], pace: 4},
            {title: "Esquiva y parada", kind: "tecnica", seconds: 120, repeats: 2, rest: 30,
                      cue: "Imagina golpes rectos. Esquiva o para, y contraataca.",
                      calls: ["Esquiva izquierda", "Esquiva derecha", "Parada", "Esquiva y 2", "Parada y 1-2"], pace: 3},
            {title: "Sombra", kind: "sombra", seconds: 150, repeats: 3, rest: 60,
                      cue: "Escucha y lanza. Defiende y contraataca. Pies vivos.",
                      calls: ["1-2", "1-2-3", "1-2-3-2", "3-2", "1-6-3-2", "5-6", "Esquiva, 2-3", "Parada, 1-2", "1-2, paso atrás", "2-3-2"], pace: 3},
            {title: "Caídas laterales", kind: "tecnica", seconds: 120, repeats: 1, rest: 30,
                      cue: "Sobre colchoneta, alternando lados. Barbilla al pecho.",
                      calls: [], pace: 0},
            {title: "Suelo y levantada", kind: "suelo", seconds: 90, repeats: 2, rest: 30,
                      cue: "Gambas, puente y levantada técnica. Termina siempre en guardia.",
                      calls: [], pace: 0},
            cooldown,
        ]}

    const naranja = {
        id: 2, name: "Naranja", colorHex: "FF8A00", theme: "Piernas",
        goal: "Patada frontal para crear distancia, patada baja, rodillazo y defensa contra patadas.",
        minClasses: 10,
        techniques: ["teep", "baja", "rodilla", "chequeo"],
        exam: [
            "Mantengo la rodilla arriba 2 s antes de cada patada frontal sin perder el equilibrio.",
            "Giro el pie de apoyo en la patada baja.",
            "Encadeno 1-2 + patada baja sin bajar las manos.",
            "Chequeo patadas con ambas piernas manteniendo la guardia.",
            "Aguanto 4 asaltos de 2 minutos mezclando puños y piernas.",
        ],
        rounds: [
            warmup,
            {title: "Técnica de piernas", kind: "tecnica", seconds: 120, repeats: 3, rest: 30,
                      cue: "Patada frontal, patada baja y rodilla, lentas y con equilibrio. Recoge siempre la pierna.",
                      calls: ["Frontal", "Baja", "Rodilla", "Chequeo"], pace: 4},
            {title: "Sombra con piernas", kind: "sombra", seconds: 150, repeats: 4, rest: 60,
                      cue: "Combina puños y piernas. Después de cada combinación, vuelve a guardia.",
                      calls: ["1-2, baja", "Frontal", "1, frontal", "Chequeo, 2", "1-2-3, baja", "Rodilla", "Frontal, paso atrás", "2-3, baja", "Chequeo, 1-2"], pace: 3},
            {title: "Acondicionamiento", kind: "acondicionamiento", seconds: 45, repeats: 4, rest: 15,
                      cue: "Rodillas alternas rápidas con las manos en guardia.",
                      calls: [], pace: 0},
            {title: "Caídas", kind: "tecnica", seconds: 120, repeats: 1, rest: 0,
                      cue: "Atrás y laterales alternas. Sobre colchoneta.",
                      calls: [], pace: 0},
            cooldown,
        ]}

    const verde = {
        id: 3, name: "Verde", colorHex: "34C759", theme: "Defensa y movilidad",
        goal: "Moverte para no estar donde llega el golpe, cubrirte cuando no puedes salir y rodar en una caída.",
        minClasses: 12,
        techniques: ["rodar", "cubrirse", "pivote", "rodada"],
        exam: [
            "Paso por debajo de la cuerda rodando sin mirar al suelo.",
            "Cuando escucho «¡Cúbrete!», me cubro y salgo en diagonal, nunca hacia atrás en línea recta.",
            "Pivoto después de una combinación sin perder la guardia.",
            "Hago rodadas hacia delante suaves y silenciosas por ambos lados.",
            "Aguanto 5 asaltos de 2 minutos.",
        ],
        rounds: [
            warmup,
            {title: "Defensa en movimiento", kind: "tecnica", seconds: 120, repeats: 2, rest: 30,
                      cue: "Rueda, pivota y sal. Las manos nunca bajan.",
                      calls: ["Rueda", "Pivote", "Cúbrete y sal", "Esquiva", "Paso atrás"], pace: 3},
            {title: "Sombra defensiva", kind: "sombra", seconds: 150, repeats: 5, rest: 60,
                      cue: "Cada ataque termina saliendo del sitio. Imagina que te devuelven los golpes.",
                      calls: ["1-2, pivote", "Rueda, 3-2", "Cúbrete y sal", "1-2-3, rueda", "Esquiva, 2, pivote", "Frontal, paso atrás", "1-2, baja, sal", "Parada, 1-2, pivote"], pace: 3},
            {title: "Rodadas", kind: "tecnica", seconds: 120, repeats: 1, rest: 30,
                      cue: "Sobre colchoneta, alternando hombros. Termina en guardia.",
                      calls: [], pace: 0},
            {title: "Sprawl y levantada", kind: "acondicionamiento", seconds: 60, repeats: 3, rest: 30,
                      cue: "Sprawl, al suelo, levantada técnica, guardia. Repite.",
                      calls: [], pace: 0},
            cooldown,
        ]}

    const azul = {
        id: 4, name: "Azul", colorHex: "0A84FF", theme: "Autodefensa",
        goal: "Aplicar todo a situaciones reales: mantener la distancia, liberarte de agarres, defenderte en el suelo y escapar.",
        minClasses: 12,
        techniques: ["valla", "muneca", "ropa", "abrazo", "suelo-defensa"],
        exam: [
            "Adopto la valla de forma natural mientras hablo con calma.",
            "Me libero de un agarre de muñeca girando hacia el pulgar, por ambos lados.",
            "Me libero de un agarre de ropa y salgo en diagonal.",
            "Ante un abrazo por detrás, mi primera reacción es bajar el centro de gravedad.",
            "Desde el suelo, mantengo los pies hacia la amenaza y me levanto con levantada técnica.",
            "He practicado al menos 4 clases las variantes con compañero, despacio y con control.",
        ],
        rounds: [
            warmup,
            {title: "Valla y desescalada", kind: "tecnica", seconds: 120, repeats: 1, rest: 30,
                      cue: "Valla frente al espejo hablando en voz alta: «Tranquilo, no quiero problemas, me voy».",
                      calls: [], pace: 0},
            {title: "Liberaciones", kind: "tecnica", seconds: 120, repeats: 3, rest: 30,
                      cue: "Muñeca, ropa y abrazo por detrás. Solo o con compañero al 30 %.",
                      calls: ["Muñeca", "Ropa", "Abrazo", "Valla", "Sal"], pace: 6},
            {title: "Suelo y levantarse", kind: "suelo", seconds: 120, repeats: 2, rest: 30,
                      cue: "De lado, pies hacia la amenaza, gira sobre la cadera y levántate cuando haya distancia.",
                      calls: ["Gira", "Empuja", "Levántate", "Guardia"], pace: 5},
            {title: "Sombra con salida", kind: "sombra", seconds: 150, repeats: 3, rest: 60,
                      cue: "El objetivo de cada combinación es crear espacio para irte.",
                      calls: ["Valla, 1-2, sal", "Frontal y sal", "Cúbrete y sal", "1-2, frontal, sal", "Esquiva, 2, sal"], pace: 4},
            cooldown,
        ]}

    const marron = {
        id: 5, name: "Marrón", colorHex: "A2662E", theme: "Bajo presión",
        goal: "Que la técnica aguante el cansancio y el estrés, y saber intervenir para que una agresión pare: separar, cubrir y controlar sin poner vidas en riesgo.",
        minClasses: 15,
        techniques: ["separar", "escudo", "control-suelo"],
        exam: [
            "Separo a un agresor desde atrás sin agarrar el cuello (practicado con compañero al 30 %).",
            "Bajo a cubrir a una víctima en el suelo en menos de 2 segundos, protegiéndome la cabeza.",
            "Mantengo un control en el suelo de 30 segundos sin poner peso en el pecho ni en la espalda de mi compañero.",
            "He completado el módulo «Intervenir: cuando no puedes esperar» de la Academia.",
            "Mantengo la técnica limpia en el último asalto de la clase (comprobado en vídeo).",
            "Encadeno combinaciones de 4–6 golpes sin perder la guardia.",
            "Después de los burpees, mi primera reacción a «¡Sal!» es crear distancia.",
            "Aguanto 6 asaltos de 3 minutos.",
        ],
        rounds: [
            warmup,
            {title: "Sombra larga", kind: "sombra", seconds: 180, repeats: 3, rest: 60,
                      cue: "Combinaciones largas a ritmo alto. Respira.",
                      calls: ["1-2-3-2", "1-2-3, baja", "1-6-3-2", "Esquiva, 2-3-2", "1-2, rueda, 3-2", "Frontal, 1-2-3", "Parada, 2-3-2, pivote", "5-6-3-2"], pace: 3},
            {title: "Fatiga + decisión", kind: "acondicionamiento", seconds: 60, repeats: 4, rest: 30,
                      cue: "10 burpees y al terminar escucha: reacciona lo más rápido posible con técnica limpia.",
                      calls: ["¡Sal!", "¡Cúbrete!", "¡Valla!", "1-2 y sal", "¡Al suelo, levántate!"], pace: 6},
            {title: "Intervención", kind: "tecnica", seconds: 120, repeats: 3, rest: 30,
                      cue: "Escucha la orden y ejecútala: voz de mando, interponerte, separar o cubrir. Solo o con compañero al 30 %.",
                      calls: ["¡Voz: PARA!", "Interponte", "Separa", "Cubre a la víctima", "Control y de lado", "Suelta y distancia"], pace: 6},
            {title: "Sombra final", kind: "sombra", seconds: 180, repeats: 3, rest: 60,
                      cue: "Cansado, pero limpio. Así es como de verdad importa.",
                      calls: ["1-2", "1-2-3-2", "Cúbrete y sal", "Frontal, paso atrás", "Chequeo, 2-3", "Rueda, 3-2", "Valla, 1-2, sal"], pace: 3},
            cooldown,
        ]}

    const negro = {
        id: 6, name: "Negro", colorHex: "1C1C1E", theme: "Maestría",
        goal: "No es el final: es el principio. Mantener, pulir y enseñar.",
        minClasses: 20,
        techniques: [],
        exam: [
            "Domino todas las técnicas de los cinturones anteriores (repasado en vídeo).",
            "He enseñado los fundamentos del cinturón blanco a otra persona.",
            "Mantengo un mínimo de 3 clases por semana desde hace 2 meses.",
            "Puedo explicar por qué escapar es casi siempre la mejor opción.",
        ],
        rounds: [
            warmup,
            {title: "Repaso técnico", kind: "tecnica", seconds: 120, repeats: 3, rest: 30,
                      cue: "Elige las técnicas que peor te salgan y trabájalas lentas.",
                      calls: [], pace: 0},
            {title: "Sombra libre", kind: "sombra", seconds: 180, repeats: 5, rest: 60,
                      cue: "Todo tu repertorio. El entrenador te propone; tú decides cómo terminar.",
                      calls: ["1-2-3-2", "Frontal", "Cúbrete y sal", "1-2, baja", "Rueda, 3-2", "Valla, 1-2, sal", "Esquiva, 2-3, pivote", "Chequeo, 1-2", "5-6-3-2", "Parada, 2, frontal"], pace: 3},
            {title: "Suelo y caídas", kind: "suelo", seconds: 120, repeats: 2, rest: 30,
                      cue: "Caídas, rodadas, gambas, puente, defensa en el suelo y levantada.",
                      calls: [], pace: 0},
            cooldown,
        ]}

  return all();
})();

const HABITS = (() => {
    const daily = [
        {id: "despertar", block: "manana", kind: "habito", title: "Levántate a tu hora",
                  detail: "La misma hora todos los días, también el fin de semana. Nada más levantarte, un vaso grande de agua y abre la persiana.",
                  minutes: 2, workout: null},
        {id: "mental", block: "manana", kind: "mental", title: "Entrenamiento mental",
                  detail: "La práctica guiada de hoy: respiración, anclaje, pensamientos, logros… 5 a 10 minutos para fortalecer la mente.",
                  minutes: 10, workout: null},
        {id: "leccion", block: "manana", kind: "leccion", title: "Lección del día",
                  detail: "Lee la siguiente lección de la Academia y márcala como aprendida.",
                  minutes: 5, workout: null},
        {id: "bitacora", block: "noche", kind: "bitacora", title: "Bitácora",
                  detail: "2 minutos: qué has entrenado, qué has observado hoy y cómo te has sentido.",
                  minutes: 2, workout: null},
        {id: "dormir", block: "noche", kind: "habito", title: "A dormir a tu hora",
                  detail: "Pantallas fuera 30 minutos antes. Prepara la ropa de entrenar de mañana. 7–9 horas de sueño.",
                  minutes: 0, workout: null},
    ]

    const weeks = () => [cueva, forja, ciudad, guardian]

    const rest = {id: "descanso", block: "tarde", kind: "descanso", title: "Descanso activo",
                                        detail: "Hoy no entrenas fuerte. Camina 30 minutos tranquilo y estira lo que notes cargado. El músculo crece descansando.",
                                        minutes: 30, workout: null}
    const review = {id: "revision", block: "noche", kind: "habito", title: "Revisión semanal",
                                          detail: "Mira la semana en «Ver la semana»: ¿qué días cumpliste? Escribe en la bitácora una cosa que mejorar la semana que viene.",
                                          minutes: 10, workout: null}
    const mission = {id: "mision", block: "tarde", kind: "mision", title: "Misión del programa",
                                           detail: "Avanza en la siguiente misión pendiente de tu fase.",
                                           minutes: 15, workout: null}
    const kim = {id: "kim", block: "tarde", kind: "kim", title: "Juego de Kim",
                                       detail: "Una partida para entrenar la memoria visual. Si superas el 80 %, pasa a modo difícil.",
                                       minutes: 3, workout: null}
    const scenario = {id: "escenario", block: "tarde", kind: "escenario", title: "Simulador",
                                            detail: "Resuelve un escenario. Si ya los tienes todos en óptimo, repite uno sin mirar y explica en voz alta por qué es la mejor opción.",
                                            minutes: 5, workout: null}
    const dojo = {id: "dojo", block: "tarde", kind: "dojo", title: "Clase del Dojo",
                                        detail: "La clase de tu cinturón con el entrenador por voz. Antes, repasa la técnica que peor te salga.",
                                        minutes: 30, workout: null}
    const jog = {id: "trote", block: "tarde", kind: "habito", title: "Trote: de 0 a 5 km",
                                       detail: "25 minutos alternando trote y caminar. Semana 1: 1 min trote / 2 min caminar. Cada semana, 1 minuto más de trote. Por zonas iluminadas.",
                                       minutes: 25, workout: null}

    const route = {id: "ruta", block: "tarde", kind: "ruta", title: "Paso de tu ruta a la autoridad",
                                         detail: "Avanza en el siguiente paso de tu ruta: Protección Civil, vigilante de seguridad o Ciber-Batman.",
                                         minutes: 20, workout: null}

    const workout = (id, title, detail, minutes) => ({ id: "entreno-" + id, block: "tarde", kind: "entreno", title, detail, minutes, workout: id });


    const cueva = {minPhase: 0, days: [
        [workout("cueva-a", "Cueva A · Fuerza base", "Sesión guiada en casa. Si es tu primera semana, usa la versión fácil de cada ejercicio.", 25), mission],
        [workout("movilidad", "Movilidad y calma", "15 minutos de movilidad y respiración. Recupera para mañana.", 15), kim],
        [workout("cueva-b", "Cueva B · Resistencia", "Sesión guiada en casa. Descansa lo que marque cada serie, no menos.", 25), route],
        [workout("movilidad", "Movilidad y calma", "15 minutos de movilidad y respiración.", 15), scenario],
        [workout("cueva-a", "Cueva A · Fuerza base", "Intenta hacer una repetición más que el lunes en flexiones.", 25), mission],
        [scenario, kim,
         {id: "equipo", block: "tarde", kind: "habito", title: "Revisa tu equipo",
                   detail: "Botiquín (caducidades), linterna, batería externa cargada. Si te falta algo, apúntalo.", minutes: 10, workout: null}],
        [rest, review],
    ]}


    const forja = {minPhase: 1, days: [
        [workout("forja-fuerza", "Forja · Fuerza", "Fuerza con tu peso. Después, si te quedan ganas, 10 minutos de técnica lenta del Dojo.", 35)],
        [dojo, mission],
        [jog, workout("caidas", "Aprender a caer", "Sobre colchoneta. Barbilla al pecho siempre.", 20), route],
        [dojo, mission],
        [workout("forja-fuerza", "Forja · Fuerza", "Intenta mejorar una repetición en cada ejercicio respecto al lunes.", 35), jog],
        [dojo, scenario, kim],
        [rest, review],
    ]}


    const ciudad = {minPhase: 2, days: [
        [workout("forja-fuerza", "Forja · Fuerza", "Fuerza con tu peso.", 35), dojo],
        [dojo, mission],
        [workout("carrera", "Reconocimiento", "Carrera por tu barrio, de día o por zonas iluminadas. Fíjate en calles, portales y puntos seguros.", 40), route],
        [dojo, mission],
        [workout("agilidad", "Agilidad urbana", "En un parque, a ras de suelo. Nada de alturas.", 30), scenario],
        [dojo, mission,
         {id: "ruta", block: "tarde", kind: "salida", title: "Ruta de observación",
                   detail: "Recorre una de tus rutas a pie, de día o al anochecer acompañado, con «Salida segura» activada. Observa, no intervengas. Anota algo en la bitácora.",
                   minutes: 45, workout: null}],
        [rest, review],
    ]}


    const guardian = {minPhase: 4, days: [
        [workout("guardian", "Circuito del Guardián", "Preparación física para pruebas de acceso.", 45)],
        [dojo, mission],
        [workout("carrera", "Reconocimiento", "Carrera por tu barrio. Intenta bajar tu tiempo en 5 km.", 40), route],
        [dojo, mission],
        [workout("forja-fuerza", "Forja · Fuerza", "Fuerza con tu peso.", 35), scenario],
        [{id: "voluntariado", block: "tarde", kind: "voluntariado", title: "Servicio o formación",
                   detail: "Servicio con tu agrupación de Protección Civil o Cruz Roja, o una formación. Si no hay ninguno esta semana, haz una clase del Dojo.",
                   minutes: 120, workout: null}],
        [rest, review],
    ]}

    const test = {id: "test", block: "manana", kind: "test", title: "Test físico",
                                detail: "Han pasado 4 semanas: registra tu test (flexiones, sentadillas, plancha, burpees y, si puedes, 5 km). Calienta antes.",
                                minutes: 20, workout: null}

  return { daily, weeks: weeks(), test };
})();

const AUTHORITY = (() => {
    const intro = "Batman tenía al comisario Gordon. En la vida real, la confianza de la policía no se pide: se gana entrando en los equipos que ya trabajan con ella. Estos son tres caminos sin oposición. Elige uno como principal y el plan diario te irá marcando sus pasos."

    const warning = "Ningún cuerpo de policía puede autorizar a un particular a intervenir por su cuenta. Cualquier pelea, «detención» mal hecha o denuncia te cierra estos caminos: sin antecedentes no hay uniforme."

    const routes = () => [proteccion, vigilante, ciber]

    const mallorca = [
        B("paragraph", "Si vives en Mallorca, estos son los equipos y contactos con los que vas a trabajar. La confianza de la autoridad empieza por conocerla."),
        B("heading", "Emergencias y policía"),
        B("bullets", [
            "**112**: emergencias en todas las Illes Balears. Si dudas a quién llamar, llama aquí.",
            "**092**: Policía Local en Palma y en los municipios grandes. En los pueblos pequeños, llama al 112.",
            "**091**: Policía Nacional, en las ciudades más grandes.",
            "**062**: Guardia Civil, que cubre la mayoría de pueblos de la isla.",
            "**AlertCops**: app oficial del Ministerio del Interior para avisar a Policía Nacional y Guardia Civil por chat, incluso sin hablar.",
        ]),
        B("heading", "Protección Civil en Mallorca"),
        B("bullets", [
            "Casi todos los ayuntamientos de la isla tienen agrupación de voluntarios de Protección Civil (Palma, Calvià, Marratxí, Llucmajor, Inca, Manacor…). Pregunta en el tuyo o en la Policía Local.",
            "La formación del voluntariado y de las policías locales de Baleares la coordina el **ISPIB** (Institut de Seguretat Pública de les Illes Balears).",
            "En verano hay muchísimos servicios preventivos: fiestas patronales, verbenas, Sant Joan, conciertos, carreras populares y playas. Es la mejor época para empezar y que te conozcan.",
            "**Cruz Roja Illes Balears** también busca voluntariado de socorros y emergencias, incluido el de playas.",
        ]),
        B("heading", "Conocer a la autoridad de tu zona"),
        B("bullets", [
            "Policía Nacional y Guardia Civil tienen **delegados de participación ciudadana**: pide hablar con ellos en tu comisaría o cuartel.",
            "Muchas Policías Locales de Mallorca tienen policía de barrio o de proximidad que se reúne con las asociaciones de vecinos. Ve a esas reuniones.",
            "Preséntate siempre con tu nombre y tu agrupación. La confianza llega por la cara que conocen, no por la que escondes.",
        ]),
        B("tip", "Si algún día quieres opositar a Policía Local en Baleares, te pedirán un certificado de catalán (el nivel lo fija cada convocatoria). Puedes sacarlo con las pruebas oficiales del Govern o en la Escuela Oficial de Idiomas, sin prisa."),
        B("warning", "Ningún cuerpo en Mallorca ni en España trabaja con particulares enmascarados. Si ocultas la cara en un incidente, la policía que llega te tratará como sospechoso. Y si acabas implicado en un delito, el Código Penal lo castiga más: actuar con disfraz es una agravante (art. 22.2)."),
    ]

    const proteccion = {
        id: "proteccion", title: "Protección Civil", icon: "cross.case.fill",
        summary: "Voluntario con uniforme en la agrupación de tu municipio. Patrullas preventivas en fiestas, conciertos y emergencias, codo con codo con la Policía Local y los servicios de emergencia. Es la forma más rápida de que la policía de tu ciudad te conozca y confíe en ti.",
        time: "2–4 meses",
        study: "Nada de oposición: un curso básico práctico y gratuito, sin examen difícil.",
        powers: "Actúas dentro de un equipo coordinado con la policía y los servicios de emergencia, con uniforme oficial y seguro.",
        requirements: [
            "Mayor de edad (algunas agrupaciones aceptan desde 16 con permiso).",
            "Sin antecedentes penales ni por delitos sexuales.",
            "Compromiso de un mínimo de horas de servicio al año (lo fija cada agrupación).",
        ],
        steps: [
            T("r-pc-0", 1, "habilidad", "Audita tu huella en internet",
                        "Antes de ponerte el uniforme, haz la lección Academia › Ciber-Batman › Protege tu identidad: que nadie pueda encontrar dónde vives buscando tu nombre."),
            T("r-pc-1", 1, "comunidad", "Localiza tu agrupación",
                        "Busca «Protección Civil» + tu municipio, o pregunta en el ayuntamiento o en la Policía Local. Apunta teléfono, correo y cuándo hacen las reuniones o la formación."),
            T("r-pc-2", 2, "ley", "Pide tus certificados",
                        "Certificado de antecedentes penales y de delitos de naturaleza sexual. Se piden gratis en la sede electrónica del Ministerio de Justicia (enlace abajo) con Cl@ve o certificado digital."),
            T("r-pc-3", 3, "comunidad", "Solicitud y entrevista",
                        "Presenta la solicitud de ingreso. En la entrevista cuenta tu formación en primeros auxilios del programa y tu perfil técnico: las agrupaciones siempre necesitan gente de comunicaciones e informática."),
            T("r-pc-4", 6, "habilidad", "Completa el curso básico",
                        "Primeros auxilios, transmisiones por radio, organización de emergencias. Ve a todas las sesiones: es tu primera impresión."),
            T("r-pc-5", 8, "comunidad", "Primer servicio preventivo",
                        "Fiestas, una carrera popular, un concierto... Empieza acompañando a voluntarios veteranos y escucha más de lo que hablas."),
            T("r-pc-6", 10, "comunidad", "Primer servicio nocturno",
                        "Tu primera noche protegiendo tu ciudad con uniforme y respaldo. Usa «Salida segura» para volver a casa."),
            T("r-pc-7", 12, "habilidad", "Ofrece tu perfil técnico",
                        "Propón ayudar con comunicaciones, la web o la ciberseguridad de la agrupación. Así pasas de voluntario a persona clave."),
            T("r-pc-8", 14, "comunidad", "Preséntate a la policía de proximidad",
                        "Acude a tu comisaría y pregunta por el Delegado de Participación Ciudadana, o ve a las reuniones de seguridad de tu asociación vecinal. Preséntate como voluntario: así es como se gana la confianza de la autoridad."),
        ],
        links: [
            {title: "Certificado de antecedentes penales (Ministerio de Justicia)", url: "https://sede.mjusticia.gob.es/es/tramites/certificado-antecedentes"},
        ]}

    const vigilante = {
        id: "vigilante", title: "Vigilante de seguridad", icon: "shield.lefthalf.filled",
        summary: "Profesión con Tarjeta de Identidad Profesional (TIP). Proteges un lugar (centro comercial, transporte, eventos), puedes detener a quien comete un delito allí y entregarlo de inmediato a la policía, y trabajas en contacto directo con ella.",
        time: "3–6 meses",
        study: "Poco: un curso en un centro homologado y un examen oficial tipo test con pruebas físicas. El centro te prepara.",
        powers: "Cuando cooperas con la policía y bajo su mando, la ley te protege frente a agresiones como si fueras agente de la autoridad (Ley 5/2014 de Seguridad Privada, art. 31).",
        requirements: [
            "Mayor de edad y nacionalidad de un país de la Unión Europea o del Espacio Económico Europeo.",
            "ESO o equivalente: tu FP superior lo cumple de sobra.",
            "Sin antecedentes penales.",
            "Informe de aptitud psicofísica de un centro de reconocimiento autorizado.",
        ],
        steps: [
            T("r-vs-0", 1, "habilidad", "Audita tu huella en internet",
                        "Antes de trabajar de cara al público, haz la lección Academia › Ciber-Batman › Protege tu identidad: que nadie pueda encontrar dónde vives buscando tu nombre."),
            T("r-vs-1", 1, "habilidad", "Elige un centro de formación homologado",
                        "Compara precio, horario (presencial u online), porcentaje de aprobados y si te preparan las pruebas físicas. Pide referencias."),
            T("r-vs-2", 2, "fisico", "Haz un test de las pruebas físicas",
                        "Pregunta en el centro qué pruebas físicas piden y haz un simulacro. Apunta tus marcas en tu test físico de la app y entrena lo que te falte."),
            T("r-vs-3", 4, "habilidad", "Completa el curso",
                        "Derecho básico, seguridad, primeros auxilios, defensa personal. Mucho ya lo has visto en la Academia."),
            T("r-vs-4", 5, "ley", "Informe médico y certificados",
                        "Informe de aptitud psicofísica en un centro de reconocimiento autorizado y certificado de antecedentes penales."),
            T("r-vs-5", 6, "habilidad", "Preséntate al examen oficial",
                        "Convocatoria de la Policía Nacional (se publica en el BOE). Test teórico y pruebas físicas."),
            T("r-vs-6", 8, "ley", "Solicita tu TIP",
                        "Con el examen aprobado, solicita la Tarjeta de Identidad Profesional. Ya eres vigilante de seguridad."),
            T("r-vs-7", 10, "comunidad", "Tu primer puesto",
                        "Empresas de seguridad privada. Con tu perfil informático, pregunta por puestos en centros de control y vigilancia tecnológica."),
        ],
        links: [
            {title: "Policía Nacional (seguridad privada y convocatorias)", url: "https://www.policia.es/"},
        ]}

    const ciber = {
        id: "ciber", title: "Ciber-Batman", icon: "lock.shield.fill",
        summary: "Tu máster de ciberseguridad es tu batcueva. Hoy la mayoría de los delitos que sufre la gente de tu barrio son digitales: estafas a mayores, suplantaciones, acoso. Puedes frenarlos ayudando a las víctimas, enseñando a protegerse, buscando desaparecidos con información pública y, como profesión, aportando pruebas que acaban en condenas.",
        time: "Desde ya",
        study: "Ninguno obligatorio: ya tienes la base. Si quieres ser perito, conviene una formación específica en análisis forense.",
        powers: "Tus informes y tu ayuda llegan a la policía y a los juzgados. Siempre con información pública o con permiso del afectado.",
        requirements: [
            "Respetar siempre la ley: nada de entrar en cuentas o dispositivos ajenos, aunque sean de un delincuente.",
            "Para listas de peritos judiciales, a veces piden grado universitario: consúltalo en el colegio profesional de tu comunidad.",
        ],
        steps: [
            T("r-cb-1", 1, "ley", "Completa el módulo Ciber-Batman",
                        "Academia › Ciber-Batman: estafas, ayuda a víctimas, OSINT legal, peritaje y las líneas rojas que nunca se cruzan."),
            T("r-cb-0", 2, "habilidad", "Audita tu propia huella",
                        "Haz contigo mismo el OSINT de la lección «Protege tu identidad» y borra lo que revele dónde vives. Primero protégete tú; luego, a los demás."),
            T("r-cb-2", 2, "comunidad", "Sé el informático de confianza de tu familia",
                        "Revisa con tus padres, abuelos o vecinos mayores: doble factor en el correo y el banco, cómo reconocer un SMS falso y qué hacer si les estafan."),
            T("r-cb-3", 3, "comunidad", "Da tu primera charla anti-estafas",
                        "30 minutos en tu asociación vecinal, un centro de mayores o una biblioteca. Usa los casos del módulo Ciber-Batman."),
            T("r-cb-4", 5, "comunidad", "Hazte cibercooperante del INCIBE",
                        "Programa de voluntarios que dan charlas de seguridad en internet en colegios y asociaciones con materiales del INCIBE. Busca «Cibercooperantes» en incibe.es."),
            T("r-cb-5", 7, "habilidad", "Participa en una búsqueda de desaparecidos",
                        "Las competiciones de Trace Labs reúnen voluntarios que buscan información pública sobre personas desaparecidas reales y la entregan a la policía. Antes, repasa la lección de OSINT legal."),
            T("r-cb-6", 10, "habilidad", "Fórmate en análisis forense",
                        "Adquisición de evidencias, cadena de custodia, informes periciales. Es lo que convierte tu conocimiento en pruebas válidas en un juicio."),
            T("r-cb-7", 12, "comunidad", "Da el salto profesional",
                        "Envía tu currículum a empresas de respuesta a incidentes, análisis forense e inteligencia de amenazas, o a despachos de peritaje informático. Infórmate en tu colegio profesional sobre las listas de peritos."),
        ],
        links: [
            {title: "INCIBE (línea de ayuda 017 y Cibercooperantes)", url: "https://www.incibe.es/"},
            {title: "Trace Labs (búsqueda de desaparecidos con OSINT)", url: "https://www.tracelabs.org/"},
        ]}

  return { intro, warning, routes: routes(), mallorca };
})();

const MIND = (() => {
    const intro = "La fortaleza mental no es no sentir miedo, rabia o tristeza: es sentirlos y aun así poder pensar con claridad y elegir qué hacer. Se entrena como un músculo, poco cada día. Cada día te toca una práctica distinta; puedes hacer cualquier otra cuando quieras."

    const professional = "Si has vivido maltrato, agresiones o acoso, lo más eficaz es trabajarlo con un psicólogo con experiencia en trauma. Es gratis a través de tu médico de cabecera o de la Oficina de Asistencia a las Víctimas del Delito de tu provincia. Estas prácticas te ayudan en el día a día, pero no sustituyen esa ayuda."

    const practices = [
        {id: "respiracion", title: "Respiración táctica", icon: "wind", minutes: 5,
                       why: "Es la forma más rápida de bajar las pulsaciones y recuperar el control del cuerpo. La usan policías, militares y deportistas de élite.",
                       steps: [
                           "Siéntate con la espalda recta y los pies en el suelo.",
                           "Inspira por la nariz contando 4.",
                           "Retén el aire contando 4.",
                           "Suelta por la boca, despacio, contando 4.",
                           "Mantén los pulmones vacíos contando 4.",
                           "Repite durante 5 minutos. Si te cuesta, empieza con 3 segundos en cada fase.",
                       ]},
        {id: "anclaje", title: "Volver al presente (5-4-3-2-1)", icon: "hand.point.up.left.fill", minutes: 3,
                       why: "Cuando un recuerdo o una situación te dispara, la mente se va al pasado o al peor futuro. Los sentidos te traen de vuelta al aquí y ahora, donde estás a salvo.",
                       steps: [
                           "Nombra en voz baja 5 cosas que puedes ver.",
                           "4 cosas que puedes tocar. Tócalas y fíjate en su textura.",
                           "3 cosas que puedes oír.",
                           "2 cosas que puedes oler.",
                           "1 cosa que puedes saborear, o una cosa buena de ti.",
                           "Termina con tres respiraciones lentas y di: «Estoy aquí. Ahora estoy a salvo».",
                       ]},
        {id: "musculos", title: "Relajación muscular", icon: "figure.mind.and.body", minutes: 10,
                       why: "El cuerpo guarda la tensión de lo que hemos vivido. Aprender a notar la diferencia entre tensión y relajación te da control sobre él.",
                       steps: [
                           "Túmbate o siéntate cómodo.",
                           "Aprieta fuerte los puños durante 5 segundos… y suelta de golpe. Nota la diferencia 15 segundos.",
                           "Haz lo mismo con brazos, hombros (súbelos a las orejas), cara (aprieta los ojos y la mandíbula), abdomen, piernas y pies.",
                           "Termina recorriendo el cuerpo de arriba abajo con la atención, soltando lo que quede tenso.",
                           "Hazlo por la noche: también te ayudará a dormir.",
                       ]},
        {id: "pensamientos", title: "Responder a la voz que te frena", icon: "text.bubble.fill", minutes: 10,
                       why: "Después de vivir agresiones es normal tener una voz interior que dice «eres débil», «no vales», «te va a volver a pasar». No puedes callarla a la fuerza, pero sí aprender a responderle.",
                       steps: [
                           "Escribe en la Bitácora una situación reciente que te hizo sentir mal.",
                           "Anota el pensamiento exacto que tuviste («soy un cobarde»).",
                           "Pregúntate: ¿qué pruebas tengo de que es verdad? ¿Y de que no lo es?",
                           "¿Qué le dirías a un amigo que pensara eso de sí mismo?",
                           "Escribe una respuesta más justa y realista («Me bloqueé porque mi cuerpo intentó protegerme. Estoy entrenando para responder mejor»).",
                       ]},
        {id: "logros", title: "Diario de logros", icon: "star.fill", minutes: 5,
                       why: "La mente que ha sufrido tiende a ver solo los fallos. Registrar lo que haces bien entrena a tu cerebro para ver también tu fuerza.",
                       steps: [
                           "Escribe en la Bitácora 3 cosas que has hecho bien hoy, por pequeñas que sean.",
                           "Para cada una, escribe qué dice de ti («he entrenado aunque no me apetecía: soy constante»).",
                           "Una vez a la semana, relee las entradas anteriores.",
                       ]},
        {id: "escalera", title: "Escalera de valentía", icon: "chart.line.uptrend.xyaxis", minutes: 10,
                       why: "El miedo se reduce enfrentándolo poco a poco, nunca de golpe. Así se gana confianza real y no solo valor de un día.",
                       steps: [
                           "Haz una lista de 10 situaciones cotidianas que te dan miedo o ansiedad (hablar con un desconocido, decir que no, caminar por cierta calle de día…).",
                           "Puntúa cada una del 0 al 10 según el miedo que te da.",
                           "Empieza por una de 3 o 4. Hazla, y quédate en la situación hasta que la ansiedad baje a la mitad.",
                           "Repítela hasta que ya no te cueste. Luego sube un peldaño.",
                           "Importante: esta escalera es para situaciones del día a día. Los recuerdos traumáticos se trabajan con un profesional, no a solas.",
                       ]},
        {id: "ensayo", title: "Ensayo mental", icon: "brain.head.profile", minutes: 7,
                       why: "Imaginar con detalle cómo respondes bien a una situación prepara al cerebro para hacerlo de verdad. Lo usan deportistas y equipos de emergencias.",
                       steps: [
                           "Cierra los ojos y respira lento un minuto.",
                           "Elige un escenario del Simulador y visualízalo con todo detalle: el lugar, la luz, los sonidos.",
                           "Nota cómo se acelera tu corazón… y cómo haces la respiración táctica.",
                           "Visualízate actuando bien: valoras en 2 segundos, llamas al 112, usas tu voz con firmeza o te alejas.",
                           "Termina imaginando que vuelves a casa sano. Abre los ojos.",
                       ]},
        {id: "autocompasion", title: "Carta a tu yo del pasado", icon: "envelope.open.fill", minutes: 10,
                       why: "Muchas personas que han sufrido violencia cargan con culpa o vergüenza que no les corresponde. Tratarte con la compasión con la que tratarías a otro es una de las bases de la fortaleza.",
                       steps: [
                           "Piensa en ti en uno de esos momentos difíciles (en el instituto, en esa relación).",
                           "Escríbele una carta en la Bitácora como lo haría alguien que le quiere y le entiende.",
                           "Dile lo que necesitaba oír entonces: que no era culpa suya, que hizo lo que pudo.",
                           "Termina contándole en quién te estás convirtiendo.",
                           "Si te remueve mucho, para, haz el ejercicio 5-4-3-2-1 y habla con tu Alfred o con un profesional.",
                       ]},
        {id: "red", title: "Tu red de apoyo", icon: "person.3.fill", minutes: 5,
                       why: "Batman tenía a Alfred, a Gordon y a Robin. Nadie es fuerte solo. Saber a quién acudir antes de necesitarlo es parte del entrenamiento.",
                       steps: [
                           "Escribe en la Bitácora el nombre de 3 personas con las que puedes hablar cuando estés mal.",
                           "Para cada una, apunta cuándo y cómo contactarla.",
                           "Añade un profesional: tu médico de cabecera, un psicólogo o la Oficina de Asistencia a las Víctimas de tu provincia.",
                           "Esta semana, escribe o llama a una de esas personas sin motivo, solo para mantener el contacto.",
                       ]},
    ]

    const sosSteps = [
        "Para lo que estés haciendo. Si puedes, siéntate o apóyate en una pared.",
        "Respira conmigo: 4 dentro, 4 retener, 4 fuera, 4 retener. Sigue el círculo de arriba.",
        "Mira a tu alrededor y nombra 5 cosas que ves, 4 que tocas, 3 que oyes.",
        "Pon una mano en el pecho y dite: «Esto es una reacción de mi cuerpo. Va a pasar. Ahora estoy a salvo».",
        "Si sigue siendo muy fuerte, llama a tu contacto de confianza o a uno de los teléfonos de abajo. Pedir ayuda es parte del entrenamiento.",
    ]

  return { intro, professional, practices, sosSteps };
})();

const REBOOT = (() => {
    const intro = "Un hábito que llevas años repitiendo no se rompe con fuerza de voluntad a pelo: se rompe cambiando el entorno, entendiendo tus disparadores y teniendo un plan para cuando llegue el impulso. Activa la semana de reinicio y durante 14 días tu plan diario se centra en la mente y en los hábitos, con menos carga física."

    const professional = "Si llevas mucho tiempo intentándolo solo y no lo consigues, o te genera mucho malestar, un psicólogo o un sexólogo pueden ayudarte. Es un tema muy habitual en consulta y se trabaja sin juzgarte. Puedes empezar por tu médico de cabecera."

    const urgeIntro = "Un impulso es una ola: sube, llega a un pico y baja sola, normalmente en 15 o 20 minutos. No tienes que ganarle a la ola, solo surfearla sin hacerle caso."

    const urgeSteps = [
        "**Cambia de sitio ya.** Levántate, sal de la habitación y deja el móvil en otra parte. Si estás en la cama, enciende la luz.",
        "**Ponle nombre:** «Esto es un impulso. Es incómodo, pero no es una orden. Va a bajar».",
        "**Respira** 4 ciclos de respiración táctica siguiendo el círculo.",
        "**Activa el cuerpo** 2 minutos: 20 sentadillas, 10 flexiones o una ducha fría o templada.",
        "**Haz una distracción** de la lista de abajo hasta que pase el temporizador.",
        "**Si sigue fuerte**, escribe a alguien o sal a la calle a caminar 10 minutos.",
    ]

    const distractions = [
        "Sal a caminar 10 minutos, aunque sea a la esquina.",
        "Llama o escribe a un amigo, a tu pareja o a un familiar.",
        "Una clase corta del Dojo o una serie de sombra (boxeo al aire).",
        "Ducha, lavarte la cara con agua fría, beber un vaso de agua.",
        "Algo con las manos: cocinar, ordenar un cajón, montar, tocar un instrumento.",
        "Un escenario del Simulador o una partida del Juego de Kim.",
        "Escribe en la Bitácora qué ha disparado el impulso.",
    ]

    const barriers = [
        "Activa el bloqueo de sitios para adultos del iPhone: Ajustes › Tiempo de uso › Restricciones de contenido y privacidad › Restricciones de contenido › Contenido web › Limitar sitios web para adultos.",
        "Pon un código de Tiempo de uso que no sepas tú: que lo elija tu pareja o alguien de confianza.",
        "Por la noche, el móvil solo como despertador: Ajustes › Tiempo de uso › Tiempo de inactividad con «Bloquear en tiempo de inactividad». Alarmas y llamadas siguen funcionando. Déjalo lejos de la cama.",
        "Deja de seguir cuentas y perfiles que te llevan al contenido.",
        "Nada de pantallas en la cama ni en el baño.",
        "Ten preparada una alternativa para tus horas de riesgo (la noche, el aburrimiento, después de discutir).",
    ]

    const checkin = {id: "reinicio", block: "noche", kind: "reinicio", title: "Check-in de reinicio",
                                   detail: "Antes de dormir, marca si hoy ha sido un día libre o si has recaído. Con sinceridad y sin castigarte.",
                                   minutes: 1, workout: null}
    const phoneOut = {id: "movil-fuera", block: "noche", kind: "habito", title: "Móvil lejos de la cama",
                                    detail: "Con el Tiempo de inactividad activado y cargando lejos de la cama: sigue sonando la alarma y entran las llamadas, pero no puedes navegar.",
                                    minutes: 1, workout: null}

    const daily = [checkin, phoneOut]

    const walk = {id: "paseo", block: "tarde", kind: "habito", title: "Paseo al aire libre",
                                detail: "30 minutos fuera de casa y sin pantallas. La luz natural y el movimiento suben el ánimo y bajan la ansiedad.",
                                minutes: 30, workout: null}
    const social = {id: "contacto", block: "tarde", kind: "habito", title: "Contacto real",
                                  detail: "Queda con alguien, llama a un amigo o haz un plan con tu pareja. El aislamiento alimenta el hábito.",
                                  minutes: 30, workout: null}
    const hands = {id: "manos", block: "tarde", kind: "habito", title: "Algo con las manos",
                                 detail: "Cocinar, arreglar algo, dibujar, un instrumento… Una actividad que te guste y que no sea una pantalla.",
                                 minutes: 30, workout: null}
    const surf = {id: "surfear", block: "tarde", kind: "habito", title: "Ensaya tu plan de impulso",
                                detail: "Abre «Tengo un impulso ahora» y léelo con calma. Escribe en la Bitácora tu plan si-entonces: «Si es de noche y me aburro, entonces…».",
                                minutes: 10, workout: null}
    const outdoor = {id: "aire-libre", block: "tarde", kind: "habito", title: "Actividad larga fuera",
                                   detail: "Una excursión, deporte con amigos o un plan con tu pareja. Llena el sábado de cosas que te gusten.",
                                   minutes: 120, workout: null}
    const rest = {id: "descanso", block: "tarde", kind: "descanso", title: "Descanso activo",
                                detail: "Camina 30 minutos tranquilo y estira. Hoy toca recargar.",
                                minutes: 30, workout: null}
    const review = {id: "revision", block: "noche", kind: "habito", title: "Revisión semanal",
                                  detail: "Mira tu contador de reinicio: ¿qué días fueron más difíciles y por qué? Escribe en la bitácora una barrera nueva para la semana que viene.",
                                  minutes: 10, workout: null}
    const cuevaA = {id: "entreno-cueva-a", block: "tarde", kind: "entreno", title: "Cueva A · Fuerza base",
                                  detail: "El ejercicio es tu mejor aliado: descarga tensión y mejora el ánimo. Versión fácil si estás cansado.",
                                  minutes: 25, workout: "cueva-a"}
    const cuevaB = {id: "entreno-cueva-b", block: "tarde", kind: "entreno", title: "Cueva B · Resistencia",
                                  detail: "Sesión guiada en casa. Si llega un impulso, este es un buen momento para entrenar.",
                                  minutes: 25, workout: "cueva-b"}
    const mobility = {id: "entreno-movilidad", block: "tarde", kind: "entreno", title: "Movilidad y calma",
                                    detail: "15 minutos de movilidad y respiración para bajar revoluciones.",
                                    minutes: 15, workout: "movilidad"}

    const week = {minPhase: 0, days: [
        [cuevaA, walk],
        [mobility, surf],
        [cuevaB, social],
        [mobility, hands],
        [cuevaA, walk],
        [outdoor, social],
        [rest, review],
    ]}

    const length = 14

  return { intro, professional, urgeIntro, urgeSteps, distractions, barriers, daily, week, length };
})();

const PLAN = (() => {
    const jumpingJacks = {id: "jacks", name: "Jumping jacks", icon: "figure.mixed.cardio",
        howTo: "Salta abriendo piernas y brazos a la vez, y vuelve a cerrar. Ritmo constante.",
        easier: "Sin saltar: abre una pierna cada vez mientras subes los brazos."}
    const squats = {id: "squat", name: "Sentadillas", icon: "figure.strengthtraining.functional",
        howTo: "Pies al ancho de hombros. Baja como si te sentaras en una silla, espalda recta, rodillas en la dirección de los pies. Sube empujando con los talones.",
        easier: "Baja solo hasta donde controles, con los brazos estirados al frente para equilibrarte."}
    const pushups = {id: "pushup", name: "Flexiones", icon: "figure.strengthtraining.traditional",
        howTo: "Manos algo más anchas que los hombros, cuerpo en línea recta de cabeza a talones. Baja el pecho casi al suelo y empuja. Codos a unos 45°, no abiertos en cruz.",
        easier: "Apoya las rodillas en el suelo."}
    const glutebridge = {id: "bridge", name: "Puente de glúteo", icon: "figure.cooldown",
        howTo: "Tumbado boca arriba, rodillas dobladas. Eleva la cadera apretando glúteos hasta formar una línea recta hombros-rodillas. Aguanta 1 s arriba.",
        easier: "Reduce el recorrido."}
    const plank = {id: "plank", name: "Plancha", icon: "figure.core.training",
        howTo: "Apoyado en antebrazos y puntas de los pies. Cuerpo recto, abdomen y glúteos apretados. No dejes caer la cadera.",
        easier: "Apoya las rodillas."}
    const sidePlank = {id: "sideplank", name: "Plancha lateral", icon: "figure.core.training",
        howTo: "De lado, apoyado en un antebrazo, cadera arriba y cuerpo recto. El tiempo indicado es por cada lado.",
        easier: "Apoya la rodilla de abajo."}
    const superman = {id: "superman", name: "Superman", icon: "figure.pilates",
        howTo: "Boca abajo, eleva a la vez brazos estirados y piernas, aguanta 2 s y baja despacio. Fortalece la espalda.",
        easier: "Eleva solo brazo y pierna contrarios alternando."}
    const climbers = {id: "climbers", name: "Mountain climbers", icon: "figure.run",
        howTo: "En posición de flexión, lleva las rodillas al pecho alternando, rápido pero sin perder la línea del cuerpo.",
        easier: "Hazlo despacio, paso a paso."}
    const lunges = {id: "lunge", name: "Zancadas", icon: "figure.walk",
        howTo: "Da un paso largo y baja hasta que ambas rodillas formen 90°. La rodilla trasera casi roza el suelo. Alterna piernas.",
        easier: "Paso más corto y bajada parcial."}
    const chairDips = {id: "dips", name: "Fondos en silla", icon: "figure.strengthtraining.traditional",
        howTo: "Manos en el borde de una silla estable (contra la pared), piernas delante. Baja doblando codos hasta 90° y sube.",
        easier: "Piernas dobladas y recorrido corto."}
    const burpees = {id: "burpee", name: "Burpees", icon: "figure.cross.training",
        howTo: "De pie, agáchate, manos al suelo, salta atrás a plancha, vuelve a recoger y salta arriba. Ritmo controlado.",
        easier: "Sin flexión y sin salto: da los pasos atrás y adelante."}
    const invertedRow = {id: "row", name: "Remo invertido", icon: "figure.strengthtraining.traditional",
        howTo: "Bajo una mesa MUY robusta (o con barra baja en un parque), agarra el borde y tira del pecho hacia él con el cuerpo recto. Comprueba antes que la mesa no vuelque.",
        easier: "Con toalla en una puerta cerrada: tira de ti hacia la puerta inclinado hacia atrás."}
    const bulgarian = {id: "bulgarian", name: "Sentadilla búlgara", icon: "figure.strengthtraining.functional",
        howTo: "Pie trasero apoyado en una silla o sofá, baja con la pierna delantera. Repeticiones por pierna.",
        easier: "Zancada estática con ambos pies en el suelo."}
    const hollow = {id: "hollow", name: "Hollow hold", icon: "figure.core.training",
        howTo: "Boca arriba, zona lumbar pegada al suelo, eleva hombros y piernas estiradas formando una «banana». Aguanta.",
        easier: "Rodillas dobladas o brazos a los lados."}
    const shadowBoxing = {id: "shadow", name: "Sombra (boxeo)", icon: "figure.boxing",
        howTo: "Guardia alta, barbilla abajo. Golpes rectos y desplazamientos ligeros. Respira al golpear. Usa la técnica que hayas aprendido en el Dojo.",
        easier: "Ritmo suave, solo desplazamientos y guardia."}
    const sprawl = {id: "sprawl", name: "Sprawls", icon: "figure.cross.training",
        howTo: "Como un burpee rápido sin salto: echa las piernas atrás y la cadera al suelo para «defender un derribo», y vuelve a guardia.",
        easier: "Pasos atrás en vez de salto."}
    const breakfallBack = {id: "ukemi-back", name: "Caída hacia atrás", icon: "figure.fall",
        howTo: "SOBRE COLCHONETA O COLCHÓN. Desde sentado: barbilla al pecho, ruedas hacia atrás y golpeas el suelo con ambos brazos estirados a 45° para repartir el impacto. Cuando lo domines, desde cuclillas.",
        easier: "Solo el gesto de barbilla al pecho y rodar suave sobre la espalda."}
    const breakfallSide = {id: "ukemi-side", name: "Caída lateral", icon: "figure.fall",
        howTo: "SOBRE COLCHONETA. Desde cuclillas, extiende una pierna cruzando por delante, cae de lado y golpea el suelo con el brazo de ese lado. Barbilla siempre al pecho. Alterna lados.",
        easier: "Desde sentado, solo el balanceo y el golpe de brazo."}
    const roll = {id: "roll", name: "Rodada hacia delante", icon: "figure.gymnastics",
        howTo: "SOBRE COLCHONETA. Rodada diagonal por el hombro (no por la cabeza) hasta la cadera contraria y te levantas. Sigue la progresión de la técnica «Rodada hacia delante» del Dojo.",
        easier: "Rodada desde rodillas, muy despacio."}
    const mobility = {id: "mobility", name: "Movilidad articular", icon: "figure.flexibility",
        howTo: "Círculos de cuello, hombros, cadera, rodillas y tobillos. 10 en cada sentido, sin forzar.",
        easier: "Sentado en el suelo."}
    const hipStretch = {id: "hip", name: "Estiramiento de cadera", icon: "figure.flexibility",
        howTo: "Postura de zancada con rodilla trasera en el suelo, empuja la cadera adelante. Tiempo por lado.",
        easier: "Apoya las manos en una silla."}
    const hamstring = {id: "hamstring", name: "Estiramiento isquios", icon: "figure.flexibility",
        howTo: "Sentado con piernas estiradas, inclínate hacia delante con la espalda recta. Sin rebotes.",
        easier: "Una pierna cada vez, la otra doblada."}
    const boxBreathing = {id: "breath", name: "Respiración cuadrada", icon: "wind",
        howTo: "4 s inspirar por la nariz, 4 s retener, 4 s soltar por la boca, 4 s retener. Repetir.",
        easier: "Usa 3 s en cada fase."}
    const warmJog = {id: "jog-warm", name: "Calentamiento caminando/trote", icon: "figure.walk",
        howTo: "Camina rápido o trota muy suave. Deberías poder hablar sin problema.",
        easier: "Solo caminar."}
    const easyRun = {id: "jog", name: "Carrera suave", icon: "figure.run",
        howTo: "Ritmo en el que puedas mantener una conversación. Si te ahogas, camina 1 min y vuelve a trotar.",
        easier: "Alterna 1 min trote y 1 min caminando."}
    const strides = {id: "strides", name: "Progresivos", icon: "figure.run",
        howTo: "Acelera poco a poco durante 20 s hasta casi tu máxima velocidad y vuelve caminando.",
        easier: "Llega solo al 70 % de tu velocidad."}
    const balance = {id: "balance", name: "Equilibrio en línea", icon: "figure.stand",
        howTo: "Camina sobre una línea del suelo o un bordillo BAJO (menos de 20 cm), mirando al frente. Ida y vuelta.",
        easier: "Sobre una línea pintada en el suelo."}
    const precision = {id: "precision", name: "Saltos de precisión", icon: "figure.jumprope",
        howTo: "A nivel del suelo: salta con los pies juntos de una marca a otra (1–1,5 m) y aterriza suave y en silencio, sobre la parte delantera del pie, flexionando rodillas.",
        easier: "Distancia más corta."}
    const stepUps = {id: "stepup", name: "Subidas a banco", icon: "figure.step.training",
        howTo: "Sube a un banco o escalón estable con una pierna, baja controlado. Repeticiones por pierna.",
        easier: "Escalón más bajo."}
    const quadruped = {id: "quad", name: "Cuadrupedia", icon: "figure.play",
        howTo: "A cuatro patas con rodillas a 2 cm del suelo, avanza moviendo mano y pie contrarios a la vez.",
        easier: "Rodillas apoyadas."}


    const inclinePushup = {id: "pushup-incline", name: "Flexiones inclinadas", icon: "figure.strengthtraining.traditional",
        howTo: "Manos en el borde de una mesa estable o en la encimera, cuerpo recto. Baja el pecho hasta el borde y empuja. Cuanto más baja la superficie, más difícil.",
        easier: "Hazlas contra la pared."}
    const kneePushup = {id: "pushup-knee", name: "Flexiones de rodillas", icon: "figure.strengthtraining.traditional",
        howTo: "Rodillas en el suelo y línea recta de rodillas a cabeza. Baja el pecho casi al suelo con los codos a 45° y empuja.",
        easier: "Baja muy despacio desde arriba con las rodillas apoyadas y sube como puedas."}
    const declinePushup = {id: "pushup-decline", name: "Flexiones declinadas", icon: "figure.strengthtraining.traditional",
        howTo: "Pies sobre una silla o el sofá y manos en el suelo. Cuerpo recto, baja controlado y empuja. Trabaja más hombro y pecho alto.",
        easier: "Flexiones normales."}
    const diamondPushup = {id: "pushup-diamond", name: "Flexiones diamante", icon: "figure.strengthtraining.traditional",
        howTo: "Manos juntas bajo el pecho formando un rombo con pulgares e índices. Codos pegados al cuerpo. Mucho tríceps.",
        easier: "Manos al ancho de hombros con codos pegados."}
    const archerPushup = {id: "pushup-archer", name: "Flexiones arquero", icon: "figure.strengthtraining.traditional",
        howTo: "Manos muy abiertas. Baja hacia un lado doblando ese brazo mientras el otro se queda casi estirado. Alterna lados. Paso previo a la flexión a una mano.",
        easier: "Flexiones diamante."}
    const pike = {id: "pike", name: "Flexiones en pica", icon: "figure.strengthtraining.functional",
        howTo: "Cadera alta formando una V invertida. Dobla los codos y lleva la cabeza hacia el suelo, por delante de las manos. Fortalece los hombros.",
        easier: "Pies más lejos de las manos y recorrido corto."}
    const pikeElevated = {id: "pike-elevated", name: "Pica con pies elevados", icon: "figure.strengthtraining.functional",
        howTo: "Como la flexión en pica pero con los pies en una silla, para cargar más peso en los hombros. Baja la cabeza despacio.",
        easier: "Flexiones en pica en el suelo."}
    const towelRow = {id: "row-towel", name: "Remo con toalla en puerta", icon: "figure.strengthtraining.traditional",
        howTo: "Pasa una toalla por el pomo de ambos lados de una puerta CERRADA y con pestillo. Agarra los extremos, inclínate hacia atrás con el cuerpo recto y tira de ti hacia la puerta juntando las escápulas.",
        easier: "Inclínate menos."}
    const rowFeetUp = {id: "row-feet", name: "Remo invertido con pies elevados", icon: "figure.strengthtraining.traditional",
        howTo: "Como el remo invertido bajo una mesa MUY robusta, pero con los pies en una silla para que el cuerpo quede horizontal. Pecho a la mesa.",
        easier: "Remo invertido con los pies en el suelo."}
    const towelRowOneArm = {id: "row-towel-one", name: "Remo a una mano con toalla", icon: "figure.strengthtraining.traditional",
        howTo: "Como el remo con toalla en la puerta pero agarrando con una sola mano. Sin girar el tronco. Repeticiones por brazo.",
        easier: "Remo con toalla a dos manos."}
    const deadHang = {id: "hang", name: "Colgarse de la barra", icon: "figure.climbing",
        howTo: "Cuélgate de la barra con los brazos estirados y los hombros activos (aléjalos de las orejas). Fortalece el agarre y prepara las dominadas. Comprueba antes que la barra está bien sujeta.",
        easier: "Con los pies apoyados en una silla para quitar peso."}
    const negativePullup = {id: "pullup-negative", name: "Dominadas negativas", icon: "figure.climbing",
        howTo: "Sube con ayuda de una silla hasta tener la barbilla sobre la barra y baja lo más despacio posible (3–5 s) hasta estirar los brazos.",
        easier: "Colgarse de la barra."}
    const assistedPullup = {id: "pullup-assisted", name: "Dominadas asistidas", icon: "figure.climbing",
        howTo: "Un pie apoyado en una silla detrás de ti: tira con los brazos y usa la pierna solo lo justo para completar la subida.",
        easier: "Dominadas negativas."}
    const pullup = {id: "pullup", name: "Dominadas", icon: "figure.climbing",
        howTo: "Agarre algo más ancho que los hombros. Tira hasta pasar la barbilla por encima de la barra, sin balancearte, y baja controlado hasta estirar los brazos.",
        easier: "Dominadas asistidas con una silla."}
    const sitToStand = {id: "sit-stand", name: "Sentarse y levantarse", icon: "figure.strengthtraining.functional",
        howTo: "De pie delante de una silla, siéntate despacio y levántate sin ayudarte con las manos. Pies firmes y rodillas hacia fuera.",
        easier: "Ayúdate con las manos en los muslos."}
    const reverseLunge = {id: "lunge-back", name: "Zancada hacia atrás", icon: "figure.walk",
        howTo: "Da un paso largo hacia atrás y baja hasta que las dos rodillas formen 90°. Vuelve empujando con el talón delantero. Es más suave para las rodillas que la zancada hacia delante.",
        easier: "Baja menos y más despacio."}
    const jumpSquat = {id: "squat-jump", name: "Sentadilla con salto", icon: "figure.jumprope",
        howTo: "Sentadilla normal y salta hacia arriba con fuerza. Aterriza suave sobre la parte delantera del pie y baja directamente a la siguiente.",
        easier: "Sentadilla rápida subiendo de puntillas, sin saltar."}
    const pauseSquat = {id: "squat-pause", name: "Sentadilla con pausa", icon: "figure.strengthtraining.functional",
        howTo: "Baja en 3 segundos, aguanta 2 segundos abajo sin rebotar y sube con fuerza. Sin impacto y muy exigente.",
        easier: "Pausa de 1 segundo."}
    const pistolBox = {id: "pistol-box", name: "Sentadilla a una pierna a banco", icon: "figure.strengthtraining.functional",
        howTo: "De pie sobre una pierna delante de una silla, la otra estirada al frente. Siéntate despacio con una pierna y levántate con ella. Repeticiones por pierna.",
        easier: "Sentadilla búlgara."}
    const singleLegBridge = {id: "bridge-single", name: "Puente a una pierna", icon: "figure.cooldown",
        howTo: "Como el puente de glúteo pero con una pierna estirada en el aire. Sube la cadera sin que se incline. Repeticiones por pierna.",
        easier: "Puente con las dos piernas."}
    const singleLegRDL = {id: "rdl-single", name: "Peso muerto a una pierna", icon: "figure.strengthtraining.functional",
        howTo: "De pie sobre una pierna, inclina el tronco hacia delante con la espalda recta mientras la otra pierna sube atrás. Baja hasta notar estiramiento detrás del muslo y sube apretando glúteo.",
        easier: "Con la punta del pie de atrás tocando el suelo."}
    const deadBug = {id: "deadbug", name: "Dead bug", icon: "figure.core.training",
        howTo: "Boca arriba, brazos al techo y rodillas a 90°. Estira a la vez un brazo y la pierna contraria sin despegar la zona lumbar del suelo. Alterna. Repeticiones por lado.",
        easier: "Mueve solo las piernas."}
    const birdDog = {id: "birddog", name: "Bird dog", icon: "figure.pilates",
        howTo: "A cuatro patas, estira a la vez un brazo y la pierna contraria hasta formar una línea. Aguanta 2 s sin girar la cadera. Repeticiones por lado.",
        easier: "Estira solo la pierna."}
    const legRaises = {id: "legraise", name: "Elevaciones de piernas", icon: "figure.core.training",
        howTo: "Boca arriba con las manos bajo los glúteos. Sube las piernas estiradas hasta la vertical y bájalas despacio sin tocar el suelo ni arquear la espalda.",
        easier: "Con las rodillas dobladas."}
    const plankTaps = {id: "plank-taps", name: "Plancha con toques de hombro", icon: "figure.core.training",
        howTo: "En plancha alta (brazos estirados), toca el hombro contrario con una mano y alterna sin mover la cadera. Pies algo separados.",
        easier: "Con las rodillas apoyadas."}
    const march = {id: "march", name: "Marcha con rodillas altas", icon: "figure.walk",
        howTo: "Sin saltar: marcha en el sitio subiendo las rodillas a la altura de la cadera y moviendo los brazos rápido. Cero impacto, mucho pulso.",
        easier: "Ritmo más lento."}
    const skaters = {id: "skaters", name: "Saltos de patinador", icon: "figure.skating",
        howTo: "Salta lateralmente de un pie al otro, aterrizando suave y llevando la pierna libre por detrás. Como un patinador de velocidad.",
        easier: "Paso lateral sin salto."}
    const kneeStrikes = {id: "knees", name: "Rodillazos alternos", icon: "figure.kickboxing",
        howTo: "Guardia alta. Sube la rodilla con fuerza hacia delante mientras bajas las manos como si agarraras una cabeza imaginaria. Alterna piernas, al aire o a un cojín sujeto contra la pared.",
        easier: "Ritmo lento, sin bajar las manos."}
    const slips = {id: "slips", name: "Esquivas y desplazamientos", icon: "figure.boxing",
        howTo: "Guardia alta y rodillas flexionadas. Esquiva doblando un poco las rodillas y moviendo la cabeza a un lado y a otro, y desplázate en ángulo con pasos cortos. Nunca cruces los pies.",
        easier: "Solo desplazamientos."}
    const briskWalk = {id: "walk", name: "Caminata rápida", icon: "figure.walk",
        howTo: "Camina rápido moviendo los brazos, a un ritmo en el que te cueste un poco hablar. Por zonas iluminadas si es tarde.",
        easier: "Ritmo cómodo."}


    const chinTuck = {id: "chin-tuck", name: "Barbilla atrás", icon: "person.crop.circle",
        howTo: "De pie o sentado con la espalda recta, lleva la cabeza hacia atrás como si te hicieras papada, sin bajar la mirada. Aguanta 3 segundos y suelta. Corrige la cabeza adelantada del móvil.",
        easier: "Tumbado boca arriba, empujando suavemente la nuca contra el suelo."}
    const wallAngel = {id: "wall-angel", name: "Ángeles en la pared", icon: "figure.arms.open",
        howTo: "Espalda, glúteos y cabeza pegados a la pared. Brazos en forma de W con los codos y las muñecas tocando la pared; súbelos hasta formar una Y y baja despacio sin despegarlos.",
        easier: "Sube solo hasta donde puedas sin despegar los brazos."}
    const doorStretch = {id: "door-stretch", name: "Estiramiento de pecho en la puerta", icon: "door.left.hand.open",
        howTo: "Antebrazos apoyados en el marco de una puerta, codos a la altura de los hombros. Da un paso adelante hasta notar el estiramiento en el pecho. Sin dolor.",
        easier: "Con un solo brazo cada vez."}
    const scapSqueeze = {id: "scap-squeeze", name: "Retracción escapular", icon: "figure.strengthtraining.traditional",
        howTo: "Brazos doblados a los lados. Junta las escápulas hacia atrás y hacia abajo como si quisieras sujetar un lápiz entre ellas. Aguanta 2 segundos y suelta.",
        easier: "Menos repeticiones y más lento."}


    const pausePushup = {id: "pushup-pause", name: "Flexiones con pausa", icon: "figure.strengthtraining.traditional",
        howTo: "Flexión normal, pero aguanta 2 segundos abajo con el pecho a un dedo del suelo, sin apoyarte, y sube con fuerza.",
        easier: "Flexiones normales."}
    const floorDips = {id: "dips-floor", name: "Fondos en el suelo", icon: "figure.strengthtraining.traditional",
        howTo: "Sentado en el suelo, manos detrás de la cadera con los dedos hacia ti y rodillas dobladas. Levanta la cadera y dobla y estira los codos. Trabaja el tríceps.",
        easier: "Sin levantar tanto la cadera."}
    const proneRow = {id: "row-prone", name: "Remo boca abajo", icon: "figure.pilates",
        howTo: "Tumbado boca abajo, brazos estirados al frente y algo levantados. Tira de los codos hacia las costillas juntando las escápulas, aguanta 1 segundo y vuelve.",
        easier: "Con los brazos apoyados en el suelo entre repeticiones."}
    const proneYTW = {id: "ytw", name: "Y-T-W boca abajo", icon: "figure.pilates",
        howTo: "Boca abajo, frente cerca del suelo. Levanta los brazos formando una Y, baja; luego una T, baja; luego una W con los codos doblados. Eso es 1 repetición.",
        easier: "Solo la T."}
    const backWidow = {id: "back-widow", name: "Viuda de espalda", icon: "figure.core.training",
        howTo: "Boca arriba con rodillas dobladas y codos doblados junto al cuerpo. Empuja los codos contra el suelo para levantar la parte alta de la espalda, aguanta 2 segundos y baja. Espalda alta y bíceps sin nada.",
        easier: "Levanta menos y aguanta 1 segundo."}
    const supermanPull = {id: "superman-pull", name: "Superman con tirón", icon: "figure.pilates",
        howTo: "En postura de superman, brazos estirados al frente. Tira de los codos hacia abajo como en una dominada, juntando las escápulas, y vuelve a estirar sin bajar el pecho.",
        easier: "Con las piernas apoyadas."}
    const splitSquat = {id: "split-squat", name: "Zancada estática", icon: "figure.walk",
        howTo: "Un pie delante y otro detrás, separados como en una zancada. Baja recto hasta que la rodilla de atrás casi toque el suelo y sube, sin mover los pies. Repeticiones por pierna.",
        easier: "Baja solo la mitad."}
    const shrimpSquat = {id: "shrimp", name: "Sentadilla del patinador", icon: "figure.strengthtraining.functional",
        howTo: "De pie sobre una pierna, dobla la otra hacia atrás. Baja con la pierna de apoyo hasta que la rodilla de atrás toque el suelo con suavidad y sube. Brazos al frente para equilibrarte. Repeticiones por pierna.",
        easier: "Baja solo hasta donde controles."}
    const floorAngel = {id: "floor-angel", name: "Ángeles en el suelo", icon: "figure.arms.open",
        howTo: "Boca arriba con las rodillas dobladas y la zona lumbar pegada al suelo. Brazos en W con codos y dorso de las manos tocando el suelo; deslízalos hasta formar una Y y vuelve despacio sin despegarlos.",
        easier: "Sube solo hasta donde puedas sin despegar los brazos."}
    const floorChestStretch = {id: "chest-floor", name: "Estiramiento de pecho en el suelo", icon: "figure.cooldown",
        howTo: "Boca abajo, un brazo estirado en cruz con la palma en el suelo. Gira el cuerpo hacia el otro lado, ayudándote con la otra mano, hasta notar el estiramiento en el pecho. El tiempo es por lado.",
        easier: "Gira menos."}


    const library = [
        jumpingJacks,
        squats,
        pushups,
        glutebridge,
        plank,
        sidePlank,
        superman,
        climbers,
        lunges,
        burpees,
        hollow,
        shadowBoxing,
        sprawl,
        mobility,
        hipStretch,
        hamstring,
        boxBreathing,
        warmJog,
        easyRun,
        strides,
        quadruped,
        kneePushup,
        diamondPushup,
        archerPushup,
        pike,
        reverseLunge,
        jumpSquat,
        pauseSquat,
        singleLegBridge,
        singleLegRDL,
        deadBug,
        birdDog,
        legRaises,
        plankTaps,
        march,
        skaters,
        kneeStrikes,
        slips,
        briskWalk,
        chinTuck,
        scapSqueeze,
        pausePushup,
        floorDips,
        proneRow,
        proneYTW,
        backWidow,
        supermanPull,
        splitSquat,
        shrimpSquat,
        floorAngel,
        floorChestStretch,
    ]

    const intro = "Responde unas preguntas y la app te monta un programa de 12 semanas a tu medida: qué entrenar cada día, cuántas series y repeticiones, y cuándo subir de nivel, solo con tu cuerpo y el suelo. Como las apps de entreno personalizadas, pero orientado a lo que necesita un protector: fuerza, resistencia, combate y saber caer."

    const blocks = ["Base", "Construcción", "Rendimiento"]

    const blockNotes = [
        "Aprende la técnica de cada ejercicio. Termina cada serie sintiendo que podías hacer 2 o 3 repeticiones más.",
        "Ejercicios más difíciles y más volumen. Aquí es donde tu cuerpo empieza a cambiar.",
        "Las variantes más exigentes. Ritmo e intensidad de alguien que puede responder cuando hace falta.",
    ]

    const deloadNote = "Semana de descarga: una serie menos en cada ejercicio. El cuerpo se hace fuerte descansando; no te la saltes."


    const push = [
        {exercise: kneePushup, reps: 8, seconds: null, perSide: false, impact: false},
        {exercise: kneePushup, reps: 12, seconds: null, perSide: false, impact: false},
        {exercise: pushups, reps: 8, seconds: null, perSide: false, impact: false},
        {exercise: pausePushup, reps: 6, seconds: null, perSide: false, impact: false},
        {exercise: diamondPushup, reps: 8, seconds: null, perSide: false, impact: false},
        {exercise: archerPushup, reps: 5, seconds: null, perSide: true, impact: false},
    ]

    const push2 = [
        {exercise: floorDips, reps: 10, seconds: null, perSide: false, impact: false},
        {exercise: floorDips, reps: 15, seconds: null, perSide: false, impact: false},
        {exercise: pike, reps: 6, seconds: null, perSide: false, impact: false},
        {exercise: pike, reps: 10, seconds: null, perSide: false, impact: false},
        {exercise: pike, reps: 14, seconds: null, perSide: false, impact: false},
    ]

    const pull = [
        {exercise: proneRow, reps: 12, seconds: null, perSide: false, impact: false},
        {exercise: proneYTW, reps: 6, seconds: null, perSide: false, impact: false},
        {exercise: backWidow, reps: 10, seconds: null, perSide: false, impact: false},
        {exercise: supermanPull, reps: 10, seconds: null, perSide: false, impact: false},
        {exercise: backWidow, reps: 15, seconds: null, perSide: false, impact: false},
        {exercise: supermanPull, reps: 15, seconds: null, perSide: false, impact: false},
    ]

    const back = [
        {exercise: birdDog, reps: 8, seconds: null, perSide: true, impact: false},
        {exercise: superman, reps: 10, seconds: null, perSide: false, impact: false},
        {exercise: superman, reps: 15, seconds: null, perSide: false, impact: false},
    ]

    const leg = [
        {exercise: squats, reps: 12, seconds: null, perSide: false, impact: false},
        {exercise: squats, reps: 18, seconds: null, perSide: false, impact: false},
        {exercise: reverseLunge, reps: 10, seconds: null, perSide: true, impact: false},
        {exercise: splitSquat, reps: 10, seconds: null, perSide: true, impact: false},
        {exercise: jumpSquat, reps: 12, seconds: null, perSide: false, impact: true},
        {exercise: pauseSquat, reps: 12, seconds: null, perSide: false, impact: false},
        {exercise: shrimpSquat, reps: 5, seconds: null, perSide: true, impact: false},
    ]

    const hinge = [
        {exercise: glutebridge, reps: 15, seconds: null, perSide: false, impact: false},
        {exercise: glutebridge, reps: 20, seconds: null, perSide: false, impact: false},
        {exercise: singleLegBridge, reps: 10, seconds: null, perSide: true, impact: false},
        {exercise: singleLegRDL, reps: 8, seconds: null, perSide: true, impact: false},
        {exercise: singleLegRDL, reps: 12, seconds: null, perSide: true, impact: false},
    ]

    const core = [
        {exercise: deadBug, reps: 8, seconds: null, perSide: true, impact: false},
        {exercise: plank, reps: null, seconds: 30, perSide: false, impact: false},
        {exercise: hollow, reps: null, seconds: 20, perSide: false, impact: false},
        {exercise: plankTaps, reps: 10, seconds: null, perSide: true, impact: false},
        {exercise: legRaises, reps: 10, seconds: null, perSide: false, impact: false},
        {exercise: hollow, reps: null, seconds: 45, perSide: false, impact: false},
    ]

    const core2 = [
        {exercise: sidePlank, reps: null, seconds: 15, perSide: false, impact: false},
        {exercise: sidePlank, reps: null, seconds: 25, perSide: false, impact: false},
        {exercise: sidePlank, reps: null, seconds: 40, perSide: false, impact: false},
    ]

    const cardio = [
        {exercise: march, reps: null, seconds: 30, perSide: false, impact: false},
        {exercise: jumpingJacks, reps: null, seconds: 30, perSide: false, impact: true},
        {exercise: climbers, reps: null, seconds: 30, perSide: false, impact: false},
        {exercise: skaters, reps: null, seconds: 30, perSide: false, impact: true},
        {exercise: burpees, reps: null, seconds: 30, perSide: false, impact: true},
    ]

    const combat = [
        {exercise: shadowBoxing, reps: null, seconds: 60, perSide: false, impact: false},
        {exercise: slips, reps: null, seconds: 45, perSide: false, impact: false},
        {exercise: kneeStrikes, reps: null, seconds: 30, perSide: false, impact: false},
        {exercise: sprawl, reps: null, seconds: 30, perSide: false, impact: true},
    ]


    const nutritionIntro = "Entrenar sin comer bien es como patrullar sin dormir. Estas cifras son una estimación para empezar (fórmula de Mifflin-St Jeor): ajústalas según cómo cambie tu peso en 2–3 semanas."

    const nutritionWarning = "Si tienes o has tenido problemas con la comida (atracones, restricción, purgas), no cuentes calorías: usa solo el método del plato y habla con tu médico o un dietista-nutricionista. Si eres menor de edad, no hagas dieta para perder peso sin supervisión."

    const plate = [
        "**Mitad del plato: verdura y hortaliza.** Ensalada, pisto, judías verdes, tumbet, crema de calabacín…",
        "**Un cuarto: proteína.** Pollo, pavo, huevos, pescado, atún, legumbres, tofu, ternera magra.",
        "**Un cuarto: hidratos.** Arroz, pasta, patata, pan integral, avena, legumbres.",
        "**Un chorrito de aceite de oliva** y fruta de postre.",
        "**Agua** como bebida principal. El alcohol frena la recuperación y el sueño.",
    ]

    const sampleDay = [
        "**Desayuno:** tostadas de pan integral con tomate, aceite y huevos revueltos, o yogur con avena y fruta.",
        "**Media mañana:** fruta y un puñado de frutos secos, o un bocadillo pequeño de pavo.",
        "**Comida:** lentejas o garbanzos con verduras, o arroz con pollo y ensalada. Fruta.",
        "**Merienda (antes o después de entrenar):** yogur o vaso de leche con plátano.",
        "**Cena:** pescado o tortilla con verdura y patata. Si tienes hambre por la noche, más verdura.",
    ]

    const nutritionTips = [
        "Prioriza la proteína en cada comida: ayuda a ganar músculo y a no pasar hambre.",
        "Para perder grasa, no bajes de golpe: un déficit pequeño se mantiene; uno grande se abandona.",
        "Pésate como mucho una vez por semana, el mismo día, en ayunas. Fíjate en la tendencia, no en un día.",
        "Duerme 7–9 horas: con sueño corto se come más y se recupera peor.",
        "No necesitas suplementos para empezar. Si algún día los usas, que sea con consejo profesional.",
    ]

  return { intro, blocks, blockNotes, deloadNote, push, push2, pull, back, leg, hinge, core, core2, cardio, combat, nutritionIntro, nutritionWarning, plate, sampleDay, nutritionTips, ex: { mobility, briskWalk, easyRun, warmJog, strides } };
})();

const EXERCISES = (() => {
    const jumpingJacks = {id: "jacks", name: "Jumping jacks", icon: "figure.mixed.cardio",
        howTo: "Salta abriendo piernas y brazos a la vez, y vuelve a cerrar. Ritmo constante.",
        easier: "Sin saltar: abre una pierna cada vez mientras subes los brazos."}
    const squats = {id: "squat", name: "Sentadillas", icon: "figure.strengthtraining.functional",
        howTo: "Pies al ancho de hombros. Baja como si te sentaras en una silla, espalda recta, rodillas en la dirección de los pies. Sube empujando con los talones.",
        easier: "Baja solo hasta donde controles, con los brazos estirados al frente para equilibrarte."}
    const pushups = {id: "pushup", name: "Flexiones", icon: "figure.strengthtraining.traditional",
        howTo: "Manos algo más anchas que los hombros, cuerpo en línea recta de cabeza a talones. Baja el pecho casi al suelo y empuja. Codos a unos 45°, no abiertos en cruz.",
        easier: "Apoya las rodillas en el suelo."}
    const glutebridge = {id: "bridge", name: "Puente de glúteo", icon: "figure.cooldown",
        howTo: "Tumbado boca arriba, rodillas dobladas. Eleva la cadera apretando glúteos hasta formar una línea recta hombros-rodillas. Aguanta 1 s arriba.",
        easier: "Reduce el recorrido."}
    const plank = {id: "plank", name: "Plancha", icon: "figure.core.training",
        howTo: "Apoyado en antebrazos y puntas de los pies. Cuerpo recto, abdomen y glúteos apretados. No dejes caer la cadera.",
        easier: "Apoya las rodillas."}
    const sidePlank = {id: "sideplank", name: "Plancha lateral", icon: "figure.core.training",
        howTo: "De lado, apoyado en un antebrazo, cadera arriba y cuerpo recto. El tiempo indicado es por cada lado.",
        easier: "Apoya la rodilla de abajo."}
    const superman = {id: "superman", name: "Superman", icon: "figure.pilates",
        howTo: "Boca abajo, eleva a la vez brazos estirados y piernas, aguanta 2 s y baja despacio. Fortalece la espalda.",
        easier: "Eleva solo brazo y pierna contrarios alternando."}
    const climbers = {id: "climbers", name: "Mountain climbers", icon: "figure.run",
        howTo: "En posición de flexión, lleva las rodillas al pecho alternando, rápido pero sin perder la línea del cuerpo.",
        easier: "Hazlo despacio, paso a paso."}
    const lunges = {id: "lunge", name: "Zancadas", icon: "figure.walk",
        howTo: "Da un paso largo y baja hasta que ambas rodillas formen 90°. La rodilla trasera casi roza el suelo. Alterna piernas.",
        easier: "Paso más corto y bajada parcial."}
    const chairDips = {id: "dips", name: "Fondos en silla", icon: "figure.strengthtraining.traditional",
        howTo: "Manos en el borde de una silla estable (contra la pared), piernas delante. Baja doblando codos hasta 90° y sube.",
        easier: "Piernas dobladas y recorrido corto."}
    const burpees = {id: "burpee", name: "Burpees", icon: "figure.cross.training",
        howTo: "De pie, agáchate, manos al suelo, salta atrás a plancha, vuelve a recoger y salta arriba. Ritmo controlado.",
        easier: "Sin flexión y sin salto: da los pasos atrás y adelante."}
    const invertedRow = {id: "row", name: "Remo invertido", icon: "figure.strengthtraining.traditional",
        howTo: "Bajo una mesa MUY robusta (o con barra baja en un parque), agarra el borde y tira del pecho hacia él con el cuerpo recto. Comprueba antes que la mesa no vuelque.",
        easier: "Con toalla en una puerta cerrada: tira de ti hacia la puerta inclinado hacia atrás."}
    const bulgarian = {id: "bulgarian", name: "Sentadilla búlgara", icon: "figure.strengthtraining.functional",
        howTo: "Pie trasero apoyado en una silla o sofá, baja con la pierna delantera. Repeticiones por pierna.",
        easier: "Zancada estática con ambos pies en el suelo."}
    const hollow = {id: "hollow", name: "Hollow hold", icon: "figure.core.training",
        howTo: "Boca arriba, zona lumbar pegada al suelo, eleva hombros y piernas estiradas formando una «banana». Aguanta.",
        easier: "Rodillas dobladas o brazos a los lados."}
    const shadowBoxing = {id: "shadow", name: "Sombra (boxeo)", icon: "figure.boxing",
        howTo: "Guardia alta, barbilla abajo. Golpes rectos y desplazamientos ligeros. Respira al golpear. Usa la técnica que hayas aprendido en el Dojo.",
        easier: "Ritmo suave, solo desplazamientos y guardia."}
    const sprawl = {id: "sprawl", name: "Sprawls", icon: "figure.cross.training",
        howTo: "Como un burpee rápido sin salto: echa las piernas atrás y la cadera al suelo para «defender un derribo», y vuelve a guardia.",
        easier: "Pasos atrás en vez de salto."}
    const breakfallBack = {id: "ukemi-back", name: "Caída hacia atrás", icon: "figure.fall",
        howTo: "SOBRE COLCHONETA O COLCHÓN. Desde sentado: barbilla al pecho, ruedas hacia atrás y golpeas el suelo con ambos brazos estirados a 45° para repartir el impacto. Cuando lo domines, desde cuclillas.",
        easier: "Solo el gesto de barbilla al pecho y rodar suave sobre la espalda."}
    const breakfallSide = {id: "ukemi-side", name: "Caída lateral", icon: "figure.fall",
        howTo: "SOBRE COLCHONETA. Desde cuclillas, extiende una pierna cruzando por delante, cae de lado y golpea el suelo con el brazo de ese lado. Barbilla siempre al pecho. Alterna lados.",
        easier: "Desde sentado, solo el balanceo y el golpe de brazo."}
    const roll = {id: "roll", name: "Rodada hacia delante", icon: "figure.gymnastics",
        howTo: "SOBRE COLCHONETA. Rodada diagonal por el hombro (no por la cabeza) hasta la cadera contraria y te levantas. Sigue la progresión de la técnica «Rodada hacia delante» del Dojo.",
        easier: "Rodada desde rodillas, muy despacio."}
    const mobility = {id: "mobility", name: "Movilidad articular", icon: "figure.flexibility",
        howTo: "Círculos de cuello, hombros, cadera, rodillas y tobillos. 10 en cada sentido, sin forzar.",
        easier: "Sentado en el suelo."}
    const hipStretch = {id: "hip", name: "Estiramiento de cadera", icon: "figure.flexibility",
        howTo: "Postura de zancada con rodilla trasera en el suelo, empuja la cadera adelante. Tiempo por lado.",
        easier: "Apoya las manos en una silla."}
    const hamstring = {id: "hamstring", name: "Estiramiento isquios", icon: "figure.flexibility",
        howTo: "Sentado con piernas estiradas, inclínate hacia delante con la espalda recta. Sin rebotes.",
        easier: "Una pierna cada vez, la otra doblada."}
    const boxBreathing = {id: "breath", name: "Respiración cuadrada", icon: "wind",
        howTo: "4 s inspirar por la nariz, 4 s retener, 4 s soltar por la boca, 4 s retener. Repetir.",
        easier: "Usa 3 s en cada fase."}
    const warmJog = {id: "jog-warm", name: "Calentamiento caminando/trote", icon: "figure.walk",
        howTo: "Camina rápido o trota muy suave. Deberías poder hablar sin problema.",
        easier: "Solo caminar."}
    const easyRun = {id: "jog", name: "Carrera suave", icon: "figure.run",
        howTo: "Ritmo en el que puedas mantener una conversación. Si te ahogas, camina 1 min y vuelve a trotar.",
        easier: "Alterna 1 min trote y 1 min caminando."}
    const strides = {id: "strides", name: "Progresivos", icon: "figure.run",
        howTo: "Acelera poco a poco durante 20 s hasta casi tu máxima velocidad y vuelve caminando.",
        easier: "Llega solo al 70 % de tu velocidad."}
    const balance = {id: "balance", name: "Equilibrio en línea", icon: "figure.stand",
        howTo: "Camina sobre una línea del suelo o un bordillo BAJO (menos de 20 cm), mirando al frente. Ida y vuelta.",
        easier: "Sobre una línea pintada en el suelo."}
    const precision = {id: "precision", name: "Saltos de precisión", icon: "figure.jumprope",
        howTo: "A nivel del suelo: salta con los pies juntos de una marca a otra (1–1,5 m) y aterriza suave y en silencio, sobre la parte delantera del pie, flexionando rodillas.",
        easier: "Distancia más corta."}
    const stepUps = {id: "stepup", name: "Subidas a banco", icon: "figure.step.training",
        howTo: "Sube a un banco o escalón estable con una pierna, baja controlado. Repeticiones por pierna.",
        easier: "Escalón más bajo."}
    const quadruped = {id: "quad", name: "Cuadrupedia", icon: "figure.play",
        howTo: "A cuatro patas con rodillas a 2 cm del suelo, avanza moviendo mano y pie contrarios a la vez.",
        easier: "Rodillas apoyadas."}


    const inclinePushup = {id: "pushup-incline", name: "Flexiones inclinadas", icon: "figure.strengthtraining.traditional",
        howTo: "Manos en el borde de una mesa estable o en la encimera, cuerpo recto. Baja el pecho hasta el borde y empuja. Cuanto más baja la superficie, más difícil.",
        easier: "Hazlas contra la pared."}
    const kneePushup = {id: "pushup-knee", name: "Flexiones de rodillas", icon: "figure.strengthtraining.traditional",
        howTo: "Rodillas en el suelo y línea recta de rodillas a cabeza. Baja el pecho casi al suelo con los codos a 45° y empuja.",
        easier: "Baja muy despacio desde arriba con las rodillas apoyadas y sube como puedas."}
    const declinePushup = {id: "pushup-decline", name: "Flexiones declinadas", icon: "figure.strengthtraining.traditional",
        howTo: "Pies sobre una silla o el sofá y manos en el suelo. Cuerpo recto, baja controlado y empuja. Trabaja más hombro y pecho alto.",
        easier: "Flexiones normales."}
    const diamondPushup = {id: "pushup-diamond", name: "Flexiones diamante", icon: "figure.strengthtraining.traditional",
        howTo: "Manos juntas bajo el pecho formando un rombo con pulgares e índices. Codos pegados al cuerpo. Mucho tríceps.",
        easier: "Manos al ancho de hombros con codos pegados."}
    const archerPushup = {id: "pushup-archer", name: "Flexiones arquero", icon: "figure.strengthtraining.traditional",
        howTo: "Manos muy abiertas. Baja hacia un lado doblando ese brazo mientras el otro se queda casi estirado. Alterna lados. Paso previo a la flexión a una mano.",
        easier: "Flexiones diamante."}
    const pike = {id: "pike", name: "Flexiones en pica", icon: "figure.strengthtraining.functional",
        howTo: "Cadera alta formando una V invertida. Dobla los codos y lleva la cabeza hacia el suelo, por delante de las manos. Fortalece los hombros.",
        easier: "Pies más lejos de las manos y recorrido corto."}
    const pikeElevated = {id: "pike-elevated", name: "Pica con pies elevados", icon: "figure.strengthtraining.functional",
        howTo: "Como la flexión en pica pero con los pies en una silla, para cargar más peso en los hombros. Baja la cabeza despacio.",
        easier: "Flexiones en pica en el suelo."}
    const towelRow = {id: "row-towel", name: "Remo con toalla en puerta", icon: "figure.strengthtraining.traditional",
        howTo: "Pasa una toalla por el pomo de ambos lados de una puerta CERRADA y con pestillo. Agarra los extremos, inclínate hacia atrás con el cuerpo recto y tira de ti hacia la puerta juntando las escápulas.",
        easier: "Inclínate menos."}
    const rowFeetUp = {id: "row-feet", name: "Remo invertido con pies elevados", icon: "figure.strengthtraining.traditional",
        howTo: "Como el remo invertido bajo una mesa MUY robusta, pero con los pies en una silla para que el cuerpo quede horizontal. Pecho a la mesa.",
        easier: "Remo invertido con los pies en el suelo."}
    const towelRowOneArm = {id: "row-towel-one", name: "Remo a una mano con toalla", icon: "figure.strengthtraining.traditional",
        howTo: "Como el remo con toalla en la puerta pero agarrando con una sola mano. Sin girar el tronco. Repeticiones por brazo.",
        easier: "Remo con toalla a dos manos."}
    const deadHang = {id: "hang", name: "Colgarse de la barra", icon: "figure.climbing",
        howTo: "Cuélgate de la barra con los brazos estirados y los hombros activos (aléjalos de las orejas). Fortalece el agarre y prepara las dominadas. Comprueba antes que la barra está bien sujeta.",
        easier: "Con los pies apoyados en una silla para quitar peso."}
    const negativePullup = {id: "pullup-negative", name: "Dominadas negativas", icon: "figure.climbing",
        howTo: "Sube con ayuda de una silla hasta tener la barbilla sobre la barra y baja lo más despacio posible (3–5 s) hasta estirar los brazos.",
        easier: "Colgarse de la barra."}
    const assistedPullup = {id: "pullup-assisted", name: "Dominadas asistidas", icon: "figure.climbing",
        howTo: "Un pie apoyado en una silla detrás de ti: tira con los brazos y usa la pierna solo lo justo para completar la subida.",
        easier: "Dominadas negativas."}
    const pullup = {id: "pullup", name: "Dominadas", icon: "figure.climbing",
        howTo: "Agarre algo más ancho que los hombros. Tira hasta pasar la barbilla por encima de la barra, sin balancearte, y baja controlado hasta estirar los brazos.",
        easier: "Dominadas asistidas con una silla."}
    const sitToStand = {id: "sit-stand", name: "Sentarse y levantarse", icon: "figure.strengthtraining.functional",
        howTo: "De pie delante de una silla, siéntate despacio y levántate sin ayudarte con las manos. Pies firmes y rodillas hacia fuera.",
        easier: "Ayúdate con las manos en los muslos."}
    const reverseLunge = {id: "lunge-back", name: "Zancada hacia atrás", icon: "figure.walk",
        howTo: "Da un paso largo hacia atrás y baja hasta que las dos rodillas formen 90°. Vuelve empujando con el talón delantero. Es más suave para las rodillas que la zancada hacia delante.",
        easier: "Baja menos y más despacio."}
    const jumpSquat = {id: "squat-jump", name: "Sentadilla con salto", icon: "figure.jumprope",
        howTo: "Sentadilla normal y salta hacia arriba con fuerza. Aterriza suave sobre la parte delantera del pie y baja directamente a la siguiente.",
        easier: "Sentadilla rápida subiendo de puntillas, sin saltar."}
    const pauseSquat = {id: "squat-pause", name: "Sentadilla con pausa", icon: "figure.strengthtraining.functional",
        howTo: "Baja en 3 segundos, aguanta 2 segundos abajo sin rebotar y sube con fuerza. Sin impacto y muy exigente.",
        easier: "Pausa de 1 segundo."}
    const pistolBox = {id: "pistol-box", name: "Sentadilla a una pierna a banco", icon: "figure.strengthtraining.functional",
        howTo: "De pie sobre una pierna delante de una silla, la otra estirada al frente. Siéntate despacio con una pierna y levántate con ella. Repeticiones por pierna.",
        easier: "Sentadilla búlgara."}
    const singleLegBridge = {id: "bridge-single", name: "Puente a una pierna", icon: "figure.cooldown",
        howTo: "Como el puente de glúteo pero con una pierna estirada en el aire. Sube la cadera sin que se incline. Repeticiones por pierna.",
        easier: "Puente con las dos piernas."}
    const singleLegRDL = {id: "rdl-single", name: "Peso muerto a una pierna", icon: "figure.strengthtraining.functional",
        howTo: "De pie sobre una pierna, inclina el tronco hacia delante con la espalda recta mientras la otra pierna sube atrás. Baja hasta notar estiramiento detrás del muslo y sube apretando glúteo.",
        easier: "Con la punta del pie de atrás tocando el suelo."}
    const deadBug = {id: "deadbug", name: "Dead bug", icon: "figure.core.training",
        howTo: "Boca arriba, brazos al techo y rodillas a 90°. Estira a la vez un brazo y la pierna contraria sin despegar la zona lumbar del suelo. Alterna. Repeticiones por lado.",
        easier: "Mueve solo las piernas."}
    const birdDog = {id: "birddog", name: "Bird dog", icon: "figure.pilates",
        howTo: "A cuatro patas, estira a la vez un brazo y la pierna contraria hasta formar una línea. Aguanta 2 s sin girar la cadera. Repeticiones por lado.",
        easier: "Estira solo la pierna."}
    const legRaises = {id: "legraise", name: "Elevaciones de piernas", icon: "figure.core.training",
        howTo: "Boca arriba con las manos bajo los glúteos. Sube las piernas estiradas hasta la vertical y bájalas despacio sin tocar el suelo ni arquear la espalda.",
        easier: "Con las rodillas dobladas."}
    const plankTaps = {id: "plank-taps", name: "Plancha con toques de hombro", icon: "figure.core.training",
        howTo: "En plancha alta (brazos estirados), toca el hombro contrario con una mano y alterna sin mover la cadera. Pies algo separados.",
        easier: "Con las rodillas apoyadas."}
    const march = {id: "march", name: "Marcha con rodillas altas", icon: "figure.walk",
        howTo: "Sin saltar: marcha en el sitio subiendo las rodillas a la altura de la cadera y moviendo los brazos rápido. Cero impacto, mucho pulso.",
        easier: "Ritmo más lento."}
    const skaters = {id: "skaters", name: "Saltos de patinador", icon: "figure.skating",
        howTo: "Salta lateralmente de un pie al otro, aterrizando suave y llevando la pierna libre por detrás. Como un patinador de velocidad.",
        easier: "Paso lateral sin salto."}
    const kneeStrikes = {id: "knees", name: "Rodillazos alternos", icon: "figure.kickboxing",
        howTo: "Guardia alta. Sube la rodilla con fuerza hacia delante mientras bajas las manos como si agarraras una cabeza imaginaria. Alterna piernas, al aire o a un cojín sujeto contra la pared.",
        easier: "Ritmo lento, sin bajar las manos."}
    const slips = {id: "slips", name: "Esquivas y desplazamientos", icon: "figure.boxing",
        howTo: "Guardia alta y rodillas flexionadas. Esquiva doblando un poco las rodillas y moviendo la cabeza a un lado y a otro, y desplázate en ángulo con pasos cortos. Nunca cruces los pies.",
        easier: "Solo desplazamientos."}
    const briskWalk = {id: "walk", name: "Caminata rápida", icon: "figure.walk",
        howTo: "Camina rápido moviendo los brazos, a un ritmo en el que te cueste un poco hablar. Por zonas iluminadas si es tarde.",
        easier: "Ritmo cómodo."}


    const chinTuck = {id: "chin-tuck", name: "Barbilla atrás", icon: "person.crop.circle",
        howTo: "De pie o sentado con la espalda recta, lleva la cabeza hacia atrás como si te hicieras papada, sin bajar la mirada. Aguanta 3 segundos y suelta. Corrige la cabeza adelantada del móvil.",
        easier: "Tumbado boca arriba, empujando suavemente la nuca contra el suelo."}
    const wallAngel = {id: "wall-angel", name: "Ángeles en la pared", icon: "figure.arms.open",
        howTo: "Espalda, glúteos y cabeza pegados a la pared. Brazos en forma de W con los codos y las muñecas tocando la pared; súbelos hasta formar una Y y baja despacio sin despegarlos.",
        easier: "Sube solo hasta donde puedas sin despegar los brazos."}
    const doorStretch = {id: "door-stretch", name: "Estiramiento de pecho en la puerta", icon: "door.left.hand.open",
        howTo: "Antebrazos apoyados en el marco de una puerta, codos a la altura de los hombros. Da un paso adelante hasta notar el estiramiento en el pecho. Sin dolor.",
        easier: "Con un solo brazo cada vez."}
    const scapSqueeze = {id: "scap-squeeze", name: "Retracción escapular", icon: "figure.strengthtraining.traditional",
        howTo: "Brazos doblados a los lados. Junta las escápulas hacia atrás y hacia abajo como si quisieras sujetar un lápiz entre ellas. Aguanta 2 segundos y suelta.",
        easier: "Menos repeticiones y más lento."}


    const pausePushup = {id: "pushup-pause", name: "Flexiones con pausa", icon: "figure.strengthtraining.traditional",
        howTo: "Flexión normal, pero aguanta 2 segundos abajo con el pecho a un dedo del suelo, sin apoyarte, y sube con fuerza.",
        easier: "Flexiones normales."}
    const floorDips = {id: "dips-floor", name: "Fondos en el suelo", icon: "figure.strengthtraining.traditional",
        howTo: "Sentado en el suelo, manos detrás de la cadera con los dedos hacia ti y rodillas dobladas. Levanta la cadera y dobla y estira los codos. Trabaja el tríceps.",
        easier: "Sin levantar tanto la cadera."}
    const proneRow = {id: "row-prone", name: "Remo boca abajo", icon: "figure.pilates",
        howTo: "Tumbado boca abajo, brazos estirados al frente y algo levantados. Tira de los codos hacia las costillas juntando las escápulas, aguanta 1 segundo y vuelve.",
        easier: "Con los brazos apoyados en el suelo entre repeticiones."}
    const proneYTW = {id: "ytw", name: "Y-T-W boca abajo", icon: "figure.pilates",
        howTo: "Boca abajo, frente cerca del suelo. Levanta los brazos formando una Y, baja; luego una T, baja; luego una W con los codos doblados. Eso es 1 repetición.",
        easier: "Solo la T."}
    const backWidow = {id: "back-widow", name: "Viuda de espalda", icon: "figure.core.training",
        howTo: "Boca arriba con rodillas dobladas y codos doblados junto al cuerpo. Empuja los codos contra el suelo para levantar la parte alta de la espalda, aguanta 2 segundos y baja. Espalda alta y bíceps sin nada.",
        easier: "Levanta menos y aguanta 1 segundo."}
    const supermanPull = {id: "superman-pull", name: "Superman con tirón", icon: "figure.pilates",
        howTo: "En postura de superman, brazos estirados al frente. Tira de los codos hacia abajo como en una dominada, juntando las escápulas, y vuelve a estirar sin bajar el pecho.",
        easier: "Con las piernas apoyadas."}
    const splitSquat = {id: "split-squat", name: "Zancada estática", icon: "figure.walk",
        howTo: "Un pie delante y otro detrás, separados como en una zancada. Baja recto hasta que la rodilla de atrás casi toque el suelo y sube, sin mover los pies. Repeticiones por pierna.",
        easier: "Baja solo la mitad."}
    const shrimpSquat = {id: "shrimp", name: "Sentadilla del patinador", icon: "figure.strengthtraining.functional",
        howTo: "De pie sobre una pierna, dobla la otra hacia atrás. Baja con la pierna de apoyo hasta que la rodilla de atrás toque el suelo con suavidad y sube. Brazos al frente para equilibrarte. Repeticiones por pierna.",
        easier: "Baja solo hasta donde controles."}
    const floorAngel = {id: "floor-angel", name: "Ángeles en el suelo", icon: "figure.arms.open",
        howTo: "Boca arriba con las rodillas dobladas y la zona lumbar pegada al suelo. Brazos en W con codos y dorso de las manos tocando el suelo; deslízalos hasta formar una Y y vuelve despacio sin despegarlos.",
        easier: "Sube solo hasta donde puedas sin despegar los brazos."}
    const floorChestStretch = {id: "chest-floor", name: "Estiramiento de pecho en el suelo", icon: "figure.cooldown",
        howTo: "Boca abajo, un brazo estirado en cruz con la palma en el suelo. Gira el cuerpo hacia el otro lado, ayudándote con la otra mano, hasta notar el estiramiento en el pecho. El tiempo es por lado.",
        easier: "Gira menos."}


    const library = [
        jumpingJacks,
        squats,
        pushups,
        glutebridge,
        plank,
        sidePlank,
        superman,
        climbers,
        lunges,
        burpees,
        hollow,
        shadowBoxing,
        sprawl,
        mobility,
        hipStretch,
        hamstring,
        boxBreathing,
        warmJog,
        easyRun,
        strides,
        quadruped,
        kneePushup,
        diamondPushup,
        archerPushup,
        pike,
        reverseLunge,
        jumpSquat,
        pauseSquat,
        singleLegBridge,
        singleLegRDL,
        deadBug,
        birdDog,
        legRaises,
        plankTaps,
        march,
        skaters,
        kneeStrikes,
        slips,
        briskWalk,
        chinTuck,
        scapSqueeze,
        pausePushup,
        floorDips,
        proneRow,
        proneYTW,
        backWidow,
        supermanPull,
        splitSquat,
        shrimpSquat,
        floorAngel,
        floorChestStretch,
    ]

  return library;
})();

const MOTIONS = (() => {
    const all = () => [
        {id: "jacks", seconds: 1.2, exercises: ["jacks"], props: [], frames: [
            [50, 21, 50, 29, 50, 56, 51.9, 42.9, 53.8, 55.7, 48.1, 42.9, 46.2, 55.7, 51.3, 74, 52.5, 91.9, 48.7, 74, 47.5, 91.9],
            [50, 21, 50, 29, 50, 56, 54.8, 15.8, 57, 3, 45.2, 15.8, 43, 3, 56.7, 72.7, 63.5, 89.4, 43.3, 72.7, 36.5, 89.4],
        ]},
        {id: "squat", seconds: 2.4, exercises: ["squat", "squat-pause"], props: [], frames: [
            [50, 21, 50, 29, 50, 56, 64, 29, 77, 29, 63.9, 30.5, 76.9, 31.8, 50.6, 74, 51.3, 92, 48.7, 74, 47.5, 91.9],
            [60.5, 51.2, 55.4, 57.3, 38, 78, 69.4, 57.3, 82.4, 57.3, 69.3, 58.5, 82.3, 59.7, 55.6, 74.4, 52, 92, 55.8, 75.3, 49, 92],
        ]},
        {id: "sit-stand", seconds: 2.6, exercises: ["sit-stand"], props: [28, 72, 40, 72, 30, 72, 30, 92], frames: [
            [48, 21, 48, 29, 48, 56, 62, 29, 75, 29, 61.9, 30.5, 74.9, 31.8, 48.6, 74, 49.3, 92, 46.7, 74, 45.5, 91.9],
            [56.9, 43.9, 52.7, 50.7, 38.4, 73.6, 66.7, 50.7, 79.7, 50.7, 66.7, 51.9, 79.6, 53.1, 56.3, 75.2, 50, 92, 56.2, 76.5, 47, 92],
        ]},
        {id: "squat-jump", seconds: 1.6, exercises: ["squat-jump"], props: [], frames: [
            [58.9, 43.9, 54.7, 50.7, 40.4, 73.6, 47.7, 62.8, 43.3, 75, 46.7, 62.2, 41.2, 74, 58.3, 75.2, 52, 92, 58.2, 76.5, 49, 92],
            [50, 7, 50, 15, 50, 42, 52.4, 1.2, 53.6, -11.7, 53.6, 1.5, 55.9, -11.3, 50.6, 60, 49.4, 77.9, 49.4, 60, 47.5, 77.9],
            [58.9, 43.9, 54.7, 50.7, 40.4, 73.6, 68.7, 50.7, 81.7, 50.7, 68.7, 51.9, 81.6, 53.1, 58.3, 75.2, 52, 92, 58.2, 76.5, 49, 92],
        ]},
        {id: "lunge", seconds: 2.4, exercises: ["lunge", "lunge-back", "split-squat"], props: [], frames: [
            [50, 21, 50, 29, 50, 56, 50, 43, 50, 56, 48.5, 42.9, 47.2, 55.9, 50.6, 74, 51.3, 92, 48.7, 74, 47.5, 91.9],
            [50, 35, 50, 43, 50, 70, 51, 57, 51.9, 69.9, 49, 57, 48.1, 69.9, 67.5, 74.1, 66, 92, 45.8, 87.5, 28, 90],
        ]},
        {id: "bulgarian", seconds: 2.4, exercises: ["bulgarian"], props: [14, 74, 30, 74, 16, 74, 16, 92, 28, 74, 28, 92], frames: [
            [49.1, 23.1, 48.4, 31.1, 46, 58, 49.3, 45.1, 50.2, 58, 47.4, 45.1, 46.5, 58, 53.2, 74.5, 59.7, 91.3, 41.9, 75.5, 24, 74],
            [49.1, 37.1, 48.4, 45.1, 46, 72, 49.3, 59.1, 50.2, 72, 47.4, 59.1, 46.5, 72, 63.8, 74.4, 60, 92, 36.3, 87.2, 24, 74],
        ]},
        {id: "pistol", seconds: 2.8, exercises: ["pistol-box"], props: [18, 72, 32, 72, 20, 72, 20, 92, 30, 72, 30, 92], frames: [
            [40, 21, 40, 29, 40, 56, 54, 29, 67, 29, 53.9, 30.2, 66.9, 31.4, 42.4, 73.8, 44, 91.8, 55.6, 65, 72.5, 71.2],
            [54.1, 45.3, 49.5, 51.9, 34, 74, 63.5, 51.9, 76.5, 51.9, 63.4, 53.1, 76.4, 54.2, 51.9, 75.8, 44, 92, 51.9, 75.6, 69.9, 75.6],
        ]},
        {id: "stepup", seconds: 2.4, exercises: ["stepup"], props: [54, 74, 80, 74, 54, 74, 54, 92, 80, 74, 80, 92], frames: [
            [44, 21, 44, 29, 44, 56, 41.6, 42.8, 38.2, 55.3, 46.4, 42.8, 50.9, 55, 62, 56, 62, 74, 42.4, 73.9, 40, 91.8],
            [60, 5, 60, 13, 60, 40, 62.4, 26.8, 66.9, 39, 57.6, 26.8, 54.2, 39.3, 67.5, 56.3, 64, 74, 63.1, 57.7, 57, 74.6],
        ]},
        {id: "march", seconds: 1.0, exercises: ["march"], props: [], frames: [
            [51.6, 21, 51.6, 29, 51.6, 56, 42.6, 39.7, 53.9, 46.2, 60.6, 39.7, 71.9, 33.2, 69.6, 56, 69.6, 74, 51.6, 74, 51.6, 92],
            [51.6, 21, 51.6, 29, 51.6, 56, 60.6, 39.7, 71.9, 33.2, 42.6, 39.7, 53.9, 46.2, 51.6, 74, 51.6, 92, 69.6, 56, 69.6, 74],
        ]},
        {id: "run", seconds: 0.8, exercises: ["jog", "strides", "jog-warm"], props: [], frames: [
            [54.9, 24.7, 53.8, 32.6, 50, 59.3, 45.7, 44.1, 54.1, 54, 61.8, 44.1, 74, 39.6, 60.3, 74.1, 58.8, 92, 42.4, 75.6, 25.5, 81.8],
            [54.9, 21.6, 53.8, 29.5, 50, 56.3, 53.8, 43.5, 66.6, 45.8, 53.8, 43.5, 66.6, 45.8, 50, 74.3, 46.9, 92, 53.1, 74, 35.1, 74],
            [54.9, 24.7, 53.8, 32.6, 50, 59.3, 61.8, 44.1, 74, 39.6, 45.7, 44.1, 54.1, 54, 42.4, 75.6, 25.5, 81.8, 60.3, 74.1, 58.8, 92],
            [54.9, 21.6, 53.8, 29.5, 50, 56.3, 53.8, 43.5, 66.6, 45.8, 53.8, 43.5, 66.6, 45.8, 53.1, 74, 35.1, 74, 50, 74.3, 46.9, 92],
        ]},
        {id: "walk", seconds: 1.2, exercises: ["walk", "balance"], props: [], frames: [
            [50, 23.2, 50, 31.2, 50, 58.2, 45.2, 44.3, 43, 57.1, 54.8, 44.3, 61.3, 55.6, 56.7, 74.9, 62.3, 92, 44.4, 75.3, 37.7, 92],
            [50, 21, 50, 29, 50, 56, 50, 43, 51.1, 56, 50, 43, 51.1, 56, 50, 74, 50, 92, 51.6, 73.9, 42.6, 89.5],
            [50, 23.2, 50, 31.2, 50, 58.2, 54.8, 44.3, 61.3, 55.6, 45.2, 44.3, 43, 57.1, 44.4, 75.3, 37.7, 92, 56.7, 74.9, 62.3, 92],
            [50, 21, 50, 29, 50, 56, 50, 43, 51.1, 56, 50, 43, 51.1, 56, 51.6, 73.9, 42.6, 89.5, 50, 74, 50, 92],
        ]},
        {id: "shadow", seconds: 1.4, exercises: ["shadow"], props: [], frames: [
            [54.9, 23.3, 53.8, 31.3, 50, 58, 60.8, 43.4, 64.1, 30.8, 58.5, 44.4, 63, 32.2, 58, 74.1, 60, 92, 44.4, 75.1, 38, 91.9],
            [54.9, 23.3, 53.8, 31.3, 50, 58, 67.7, 30, 80.7, 29.6, 58.5, 44.4, 63, 32.2, 58, 74.1, 60, 92, 44.4, 75.1, 38, 91.9],
            [54.9, 23.3, 53.8, 31.3, 50, 58, 60.8, 43.4, 64.1, 30.8, 58.5, 44.4, 63, 32.2, 58, 74.1, 60, 92, 44.4, 75.1, 38, 91.9],
            [54.9, 23.3, 53.8, 31.3, 50, 58, 60.8, 43.4, 64.1, 30.8, 67.7, 30.8, 80.7, 30.8, 58, 74.1, 60, 92, 44.4, 75.1, 38, 91.9],
        ]},
        {id: "slips", seconds: 1.6, exercises: ["slips"], props: [], frames: [
            [54.9, 23.3, 53.8, 31.3, 50, 58, 60.8, 43.4, 64.1, 30.8, 58.5, 44.4, 63, 32.2, 58, 74.1, 60, 92, 44.4, 75.1, 38, 91.9],
            [63.9, 31.9, 60.1, 39, 50, 64, 67.1, 51.1, 70.5, 38.5, 64.9, 52.1, 69.3, 39.9, 64.6, 74.6, 60, 92, 52.8, 81.8, 38, 92],
            [54.9, 23.3, 53.8, 31.3, 50, 58, 60.8, 43.4, 64.1, 30.8, 58.5, 44.4, 63, 32.2, 58, 74.1, 60, 92, 44.4, 75.1, 38, 91.9],
            [56.4, 28.2, 53.6, 35.7, 46, 61.6, 60.6, 47.8, 64, 35.3, 58.4, 48.9, 62.9, 36.6, 58.8, 74.2, 56, 92, 47, 79.6, 34, 92],
        ]},
        {id: "knees", seconds: 1.2, exercises: ["knees"], props: [], frames: [
            [54.9, 23.3, 53.8, 31.3, 50, 58, 65.9, 24.3, 72.4, 13, 66.4, 25.3, 73.9, 14.7, 58.2, 74, 58, 92, 48, 75.9, 40, 92],
            [54.9, 23.3, 53.8, 31.3, 50, 58, 65.9, 38.3, 68.1, 51.1, 65.2, 39.3, 66.4, 52.2, 53.5, 75.7, 46, 92, 66.9, 51.8, 66.9, 69.8],
        ]},
        {id: "skaters", seconds: 1.2, exercises: ["skaters"], props: [], frames: [
            [68.1, 21.7, 66.7, 29.6, 62, 56.2, 78.8, 36.6, 91.6, 38.8, 59.7, 41.7, 55.2, 53.9, 64.5, 74, 64.5, 92, 54.4, 72.5, 40.6, 84.1],
            [31.9, 21.7, 33.3, 29.6, 38, 56.2, 21.2, 36.6, 8.4, 38.8, 40.3, 41.7, 44.8, 53.9, 35.5, 74, 35.5, 92, 45.6, 72.5, 59.4, 84.1],
        ]},
        {id: "precision", seconds: 1.8, exercises: ["precision"], props: [], frames: [
            [42, 40.5, 38.3, 47.6, 25.6, 71.4, 29.3, 58.3, 22.8, 69.5, 28.4, 57.5, 20.9, 68.1, 43.1, 75.5, 36, 92, 42.7, 76.9, 33, 92],
            [61.1, 12.2, 59, 19.9, 52, 46, 66, 7.8, 70.4, -4.4, 67, 8.5, 72.5, -3.3, 63.6, 59.8, 60.4, 77.5, 61, 61.6, 54.8, 78.5],
            [78, 40.5, 74.3, 47.6, 61.6, 71.4, 88.3, 47.6, 101.3, 47.6, 88.2, 48.8, 101.2, 49.9, 79.1, 75.5, 72, 92, 78.7, 76.9, 69, 92],
            [70, 21, 70, 29, 70, 56, 70, 43, 70, 56, 68.5, 42.9, 67.2, 55.9, 70.6, 74, 71.3, 92, 68.7, 74, 67.5, 91.9],
        ]},
        {id: "breath", seconds: 8.0, exercises: ["breath"], props: [], frames: [
            [50, 21, 50, 29, 50, 56, 52.4, 42.8, 54.7, 55.6, 51, 43, 51.9, 56, 50.6, 74, 51.3, 92, 48.7, 74, 47.5, 91.9],
            [50, 21, 50, 29, 50, 56, 59, 39.7, 70.3, 46.2, 57.8, 40.6, 68.3, 48.3, 50.6, 74, 51.3, 92, 48.7, 74, 47.5, 91.9],
        ]},
        {id: "chin-tuck", seconds: 3.0, exercises: ["chin-tuck"], props: [], frames: [
            [50, 21, 50, 29, 50, 56, 50, 43, 50, 56, 48.5, 42.9, 47.2, 55.9, 50.6, 74, 51.3, 92, 48.7, 74, 47.5, 91.9],
            [45, 22, 50, 29, 50, 56, 50, 43, 50, 56, 48.5, 42.9, 47.2, 55.9, 50.6, 74, 51.3, 92, 48.7, 74, 47.5, 91.9],
        ]},
        {id: "wall-angel", seconds: 3.6, exercises: ["wall-angel", "floor-angel"], props: [], frames: [
            [50, 21, 50, 29, 50, 56, 63.8, 31.4, 68.2, 19.2, 36.2, 31.4, 31.8, 19.2, 51.3, 74, 52.5, 91.9, 48.7, 74, 47.5, 91.9],
            [50, 21, 50, 29, 50, 56, 53.6, 15.5, 54.8, 2.5, 46.4, 15.5, 45.2, 2.5, 51.3, 74, 52.5, 91.9, 48.7, 74, 47.5, 91.9],
        ]},
        {id: "door-stretch", seconds: 4.0, exercises: ["door-stretch"], props: [38, 18, 38, 92], frames: [
            [50, 21, 50, 29, 50, 56, 36.2, 31.5, 36.2, 44.5, 36.1, 30.5, 35.2, 43.5, 50.6, 74, 51.3, 92, 48.7, 74, 47.5, 91.9],
            [53, 21, 53, 29, 53, 56, 39.2, 31.5, 39.2, 44.5, 39.1, 30.5, 38.2, 43.5, 53.6, 74, 54.3, 92, 51.7, 74, 50.5, 91.9],
        ]},
        {id: "scap-squeeze", seconds: 2.4, exercises: ["scap-squeeze"], props: [], frames: [
            [50, 21, 50, 29, 50, 56, 52.4, 42.8, 65.4, 42.8, 51, 43, 63.9, 44.3, 50.6, 74, 51.3, 92, 48.7, 74, 47.5, 91.9],
            [50, 21, 50, 29, 50, 56, 44.1, 41.7, 56.6, 45.1, 42.8, 41, 54.9, 45.7, 50.6, 74, 51.3, 92, 48.7, 74, 47.5, 91.9],
        ]},
        {id: "mobility", seconds: 2.4, exercises: ["mobility"], props: [], frames: [
            [50, 21, 50, 29, 50, 56, 50, 43, 50, 56, 50, 15, 50, 2, 50.6, 74, 51.3, 92, 48.7, 74, 47.5, 91.9],
            [50, 21, 50, 29, 50, 56, 64, 29, 77, 29, 36, 29, 23, 29, 50.6, 74, 51.3, 92, 48.7, 74, 47.5, 91.9],
            [50, 21, 50, 29, 50, 56, 50, 15, 50, 2, 50, 43, 50, 56, 50.6, 74, 51.3, 92, 48.7, 74, 47.5, 91.9],
            [50, 21, 50, 29, 50, 56, 36, 29, 23, 29, 64, 29, 77, 29, 50.6, 74, 51.3, 92, 48.7, 74, 47.5, 91.9],
        ]},
        {id: "rdl", seconds: 2.6, exercises: ["rdl-single"], props: [], frames: [
            [50, 21.1, 50, 29.1, 50, 56.1, 50, 43.1, 50, 56.1, 50, 43.1, 50, 56.1, 51.4, 74, 52, 92, 50, 74.1, 48.4, 92],
            [84.9, 53, 76.9, 53.7, 50, 56.1, 76.9, 67.7, 76.9, 80.7, 76.9, 67.7, 76.9, 80.7, 51.4, 74, 52, 92, 32.3, 59.2, 14.6, 62.3],
        ]},
        {id: "hip", seconds: 3.0, exercises: ["hip"], props: [], frames: [
            [46, 35, 46, 43, 46, 70, 46, 57, 46, 70, 46, 57, 46, 70, 63.5, 74.2, 66, 92, 29.2, 76.5, 20, 92],
            [50, 35, 50, 43, 50, 70, 50, 57, 50, 70, 50, 57, 50, 70, 67.5, 74.1, 66, 92, 35.2, 80.3, 21, 91.3],
        ]},
        {id: "hamstring", seconds: 4.0, exercises: ["hamstring"], props: [], frames: [
            [42.5, 54, 40.5, 61.8, 34, 88, 54.5, 61.8, 67.5, 61.8, 54.5, 62.3, 67.5, 62.7, 52, 88, 70, 88, 52, 87.4, 70, 86.7],
            [66.9, 76, 59.4, 78.8, 34, 88, 73.4, 78.8, 86.4, 78.8, 73.4, 79.3, 86.4, 79.7, 52, 88, 70, 88, 52, 87.4, 70, 86.7],
        ]},
        {id: "pushup", seconds: 2.0, exercises: ["pushup", "pushup-diamond", "pushup-archer", "pushup-pause"], props: [], frames: [
            [76.1, 61.6, 68.9, 65, 44.5, 76.6, 69.6, 79, 70.9, 91.9, 69.1, 79, 69.9, 92, 28.4, 84.7, 12, 92, 29.7, 86.8, 12.5, 92],
            [82.3, 81.9, 74.4, 83, 47.6, 86.9, 60.4, 84.3, 70.9, 92, 60.4, 83.2, 69.9, 92, 29.9, 89.8, 12, 92, 30.5, 92.4, 12.5, 92],
        ]},
        {id: "pushup-knee", seconds: 2.0, exercises: ["pushup-knee"], props: [], frames: [
            [78.1, 60.6, 71.4, 65, 49, 80, 72.1, 79, 73.4, 91.9, 71.6, 79, 72.4, 92, 34, 90, 18.4, 81, 34, 90, 19.1, 79.9],
            [86.4, 81.8, 78.5, 83, 51.8, 87.2, 64.5, 82.6, 73.4, 92, 64.5, 81.7, 72.4, 92, 34, 90, 18.4, 81, 34, 90, 19.1, 79.9],
        ]},
        {id: "pushup-incline", seconds: 2.0, exercises: ["pushup-incline"], props: [66, 62, 92, 62, 88, 62, 88, 92], frames: [
            [52.6, 31.1, 48.4, 38, 34.5, 61.1, 58.4, 47.8, 68.1, 56.5, 58.2, 48, 67.7, 56.9, 25.6, 76.8, 16, 92, 27.4, 77.7, 16.5, 92],
            [70.9, 46.9, 64.7, 52, 43.8, 69.1, 61.5, 65.6, 74, 62, 60.4, 65.3, 73, 62, 30.2, 80.9, 16, 92, 31.8, 82.6, 16.5, 92],
        ]},
        {id: "pushup-decline", seconds: 2.0, exercises: ["pushup-decline"], props: [4, 72, 22, 72, 6, 72, 6, 92, 20, 72, 20, 92], frames: [
            [86.6, 64.1, 78.6, 65, 51.8, 68, 79.3, 79, 80.6, 91.9, 78.8, 79, 79.6, 92, 33.9, 70.4, 16, 72, 34.5, 73, 16.5, 72],
            [86.1, 83.3, 78.2, 82, 51.5, 77.7, 67.6, 91.2, 80.6, 92, 66.8, 90.1, 79.6, 92, 33.7, 75.3, 16, 72, 33.5, 77.8, 16.5, 72],
        ]},
        {id: "pike", seconds: 2.2, exercises: ["pike"], props: [], frames: [
            [70.6, 72.6, 65.3, 66.6, 44, 50, 62.3, 80.3, 68, 92, 61.7, 80.1, 67, 92, 36, 66.1, 27.3, 81.9, 36.3, 66.3, 27.9, 82.2],
            [62.4, 79.7, 59.1, 72.4, 44, 50, 56.4, 86.1, 68, 92, 55.5, 85.9, 67, 92, 36, 66.1, 27.3, 81.9, 36.3, 66.3, 27.9, 82.2],
        ]},
        {id: "pike-elevated", seconds: 2.2, exercises: ["pike-elevated"], props: [10, 72, 30, 72, 12, 72, 12, 92, 28, 72, 28, 92], frames: [
            [70.6, 66.6, 65.3, 60.6, 44, 44, 66.1, 74.6, 67.6, 87.5, 65.7, 74.6, 66.8, 87.6, 32.6, 57.9, 20.6, 71.3, 32.9, 58.2, 21.2, 71.8],
            [62.4, 73.7, 59.1, 66.4, 44, 44, 63.3, 79.7, 68, 91.9, 61.7, 80.1, 67, 92, 32.6, 57.9, 20.6, 71.3, 32.9, 58.2, 21.2, 71.8],
        ]},
        {id: "dips", seconds: 2.0, exercises: ["dips"], props: [14, 72, 32, 72, 16, 72, 16, 92, 30, 72, 30, 92], frames: [
            [38, 39, 38, 47, 38, 74, 30.8, 59, 31, 72, 30.8, 59, 30, 72, 53.7, 82.8, 69.8, 90.8, 53.6, 83, 69.6, 91.2],
            [38, 49, 38, 57, 38, 84, 24.5, 60.7, 31, 72, 24.4, 60.3, 30, 72, 54, 92.2, 72, 92, 53.1, 93.8, 71, 92],
        ]},
        {id: "plank", seconds: 4.0, exercises: ["plank", "hollow"], props: [], frames: [
            [81, 75.1, 73.2, 77, 47, 83.4, 73.2, 91, 86.2, 91, 72.7, 91, 85.7, 91.4, 29.6, 88.1, 12, 92, 30.4, 90.6, 12.5, 92],
            [80.5, 73.4, 72.8, 75.5, 46.7, 82.6, 72.8, 89.5, 85.8, 89.5, 72.3, 89.5, 85.3, 89.9, 29.5, 87.7, 12, 92, 30.4, 90.1, 12.5, 92],
        ]},
        {id: "plank-taps", seconds: 1.6, exercises: ["plank-taps"], props: [], frames: [
            [76.1, 61.6, 68.9, 65, 44.5, 76.6, 69.6, 79, 70.9, 91.9, 69.1, 79, 69.9, 92, 28.4, 84.7, 12, 92, 29.7, 86.8, 12.5, 92],
            [76.1, 61.6, 68.9, 65, 44.5, 76.6, 71.4, 78.8, 65.9, 67, 69.1, 79, 69.9, 92, 28.4, 84.7, 12, 92, 29.7, 86.8, 12.5, 92],
            [76.1, 61.6, 68.9, 65, 44.5, 76.6, 69.6, 79, 70.9, 91.9, 69.1, 79, 69.9, 92, 28.4, 84.7, 12, 92, 29.7, 86.8, 12.5, 92],
            [76.1, 61.6, 68.9, 65, 44.5, 76.6, 69.6, 79, 70.9, 91.9, 71.4, 78.8, 65.9, 67, 28.4, 84.7, 12, 92, 29.7, 86.8, 12.5, 92],
        ]},
        {id: "sideplank", seconds: 3.0, exercises: ["sideplank"], props: [], frames: [
            [81, 75.1, 73.2, 77, 47, 85.4, 73.2, 91, 86.2, 91, 73.2, 63, 73.2, 50, 29.6, 88.1, 12, 92, 30.4, 90.6, 12.5, 92],
            [81, 75.1, 73.2, 77, 47, 82.4, 73.2, 91, 86.2, 91, 73.2, 63, 73.2, 50, 29.6, 88.1, 12, 92, 30.4, 90.6, 12.5, 92],
        ]},
        {id: "climbers", seconds: 0.8, exercises: ["climbers"], props: [], frames: [
            [76.1, 61.6, 68.9, 65, 44.5, 76.6, 69.6, 79, 70.9, 91.9, 69.1, 79, 69.9, 92, 62.3, 73.6, 54.9, 90, 29.7, 86.8, 12.5, 92],
            [76.1, 61.6, 68.9, 65, 44.5, 76.6, 69.6, 79, 70.9, 91.9, 69.1, 79, 69.9, 92, 28.4, 84.7, 12, 92, 62.3, 73.6, 54.9, 90],
        ]},
        {id: "bridge", seconds: 2.4, exercises: ["bridge"], props: [], frames: [
            [80.9, 88.9, 72.9, 88.2, 46, 86, 59.8, 93, 46.8, 93, 59.6, 92.6, 46.6, 92.1, 32.2, 74.5, 28, 92, 32.2, 74.5, 28, 92],
            [74, 91, 67.6, 86.2, 46, 70, 54.4, 91, 41.4, 91, 54.3, 90.5, 41.3, 90.1, 28.5, 74, 28, 92, 28.5, 74, 28, 92],
        ]},
        {id: "bridge-single", seconds: 2.4, exercises: ["bridge-single"], props: [], frames: [
            [80.9, 88.9, 72.9, 88.2, 46, 86, 59.8, 93, 46.8, 93, 59.6, 92.6, 46.6, 92.1, 32.2, 74.5, 28, 92, 29.1, 92.2, 12.2, 98.3],
            [74, 91, 67.6, 86.2, 46, 70, 54.4, 91, 41.4, 91, 54.3, 90.5, 41.3, 90.1, 28.5, 74, 28, 92, 28.3, 73.1, 10.5, 76.3],
        ]},
        {id: "legraise", seconds: 2.6, exercises: ["legraise"], props: [], frames: [
            [81, 89, 73, 89, 46, 89, 59.1, 90.2, 46.1, 90.2, 59.1, 90.2, 46.1, 90.2, 28, 87.7, 10.1, 86.3, 28, 88.3, 10, 87.6],
            [81, 89, 73, 89, 46, 89, 59.1, 90.2, 46.1, 90.2, 59.1, 90.2, 46.1, 90.2, 44.4, 71.1, 42.9, 53.1, 43.8, 71.1, 41.6, 53.3],
        ]},
        {id: "deadbug", seconds: 2.4, exercises: ["deadbug"], props: [], frames: [
            [81, 89, 73, 89, 46, 89, 73, 75, 73, 62, 73, 75, 73, 62, 42.9, 71.3, 24.9, 71.3, 42.9, 71.3, 24.9, 71.3],
            [81, 89, 73, 89, 46, 89, 73, 75, 73, 62, 86.8, 86.6, 99.7, 85.4, 28.3, 85.9, 10.3, 84.3, 42.9, 71.3, 24.9, 71.3],
            [81, 89, 73, 89, 46, 89, 73, 75, 73, 62, 73, 75, 73, 62, 42.9, 71.3, 24.9, 71.3, 42.9, 71.3, 24.9, 71.3],
            [81, 89, 73, 89, 46, 89, 86.8, 86.6, 99.7, 85.4, 73, 75, 73, 62, 42.9, 71.3, 24.9, 71.3, 28.3, 85.9, 10.3, 84.3],
        ]},
        {id: "birddog", seconds: 3.0, exercises: ["birddog"], props: [], frames: [
            [69, 65, 61, 65, 34, 65, 61, 79, 61, 92, 61, 79, 61, 92, 34, 83, 16, 83, 34, 83, 16, 83],
            [69, 65, 61, 65, 34, 65, 74.8, 62.6, 87.6, 60.3, 61, 79, 61, 92, 34, 83, 16, 83, 16, 65, -2, 65],
            [69, 65, 61, 65, 34, 65, 61, 79, 61, 92, 61, 79, 61, 92, 34, 83, 16, 83, 34, 83, 16, 83],
            [69, 65, 61, 65, 34, 65, 61, 79, 61, 92, 74.8, 62.6, 87.6, 60.3, 16, 65, -2, 65, 34, 83, 16, 83],
        ]},
        {id: "quad", seconds: 1.6, exercises: ["quad"], props: [], frames: [
            [69, 64.1, 61, 64.3, 34, 65.3, 59.5, 78.3, 59.5, 91.3, 62.4, 78.3, 62.4, 91.3, 37.1, 83, 21.5, 92, 43, 80.9, 27.4, 89.9],
            [73, 64.1, 65, 64.3, 38, 65.3, 66.4, 78.3, 66.4, 91.3, 63.5, 78.3, 63.5, 91.3, 47, 80.9, 31.4, 89.9, 41.1, 83, 25.5, 92],
        ]},
        {id: "superman", seconds: 2.4, exercises: ["superman"], props: [], frames: [
            [69, 88, 61, 88, 34, 88, 75, 88, 88, 88, 75, 88.5, 88, 88.9, 16, 88, -2, 88, 16, 87.4, -2, 86.7],
            [68.7, 81.5, 60.9, 82.9, 34, 85.8, 74.5, 80, 87.2, 76.9, 74.6, 80.5, 87.4, 77.8, 16.2, 88.3, -1.4, 92, 16.1, 87.6, -1.6, 90.8],
        ]},
        {id: "row-prone", seconds: 2.2, exercises: ["row-prone"], props: [], frames: [
            [78.8, 88, 70.9, 88.9, 44, 91.6, 84.1, 84.4, 96.4, 80.2, 84.1, 84.4, 96.4, 80.2, 26, 91.6, 8, 91.6, 26, 91, 8, 90.3],
            [78.8, 88, 70.9, 88.9, 44, 91.6, 57.1, 86.5, 70, 85.4, 57.1, 86.5, 70, 85.4, 26, 91.6, 8, 91.6, 26, 91, 8, 90.3],
        ]},
        {id: "ytw", seconds: 3.0, exercises: ["ytw"], props: [], frames: [
            [78.9, 88, 71, 88.5, 44, 90, 84.6, 85.4, 97.3, 82.4, 84.6, 85.4, 97.3, 82.4, 26, 90, 8, 90, 26, 89.4, 8, 88.8],
            [78.6, 86.9, 70.7, 88.2, 44, 92, 83.4, 82.3, 95.2, 76.8, 83.4, 82.3, 95.2, 76.8, 26, 92, 8, 92, 26, 91.4, 8, 90.7],
            [78.9, 88, 71, 88.5, 44, 90, 84.6, 85.4, 97.3, 82.4, 84.6, 85.4, 97.3, 82.4, 26, 90, 8, 90, 26, 89.4, 8, 88.8],
            [78.8, 88, 70.9, 88.9, 44, 91.6, 57.1, 86.5, 70, 85.4, 57.1, 86.5, 70, 85.4, 26, 91.6, 8, 91.6, 26, 91, 8, 90.3],
        ]},
        {id: "superman-pull", seconds: 2.2, exercises: ["superman-pull"], props: [], frames: [
            [78.7, 82, 70.8, 83.2, 44, 86.4, 83.8, 77.9, 95.8, 73.1, 83.8, 77.9, 95.8, 73.1, 26.2, 88.9, 8.4, 92, 26.1, 88.3, 8.3, 90.8],
            [78.7, 82, 70.8, 83.2, 44, 86.4, 57, 80.7, 70, 79.6, 57, 80.7, 70, 79.6, 26.2, 88.9, 8.4, 92, 26.1, 88.3, 8.3, 90.8],
        ]},
        {id: "chest-floor", seconds: 4.0, exercises: ["chest-floor"], props: [], frames: [
            [79, 88, 71, 88.3, 44, 89.2, 84.8, 85.8, 97.6, 83.6, 84.8, 85.8, 97.6, 83.6, 26, 89.2, 8, 89.2, 26, 88.6, 8, 88],
            [78.9, 88, 70.9, 88.6, 44, 90.4, 84.5, 85.1, 97.1, 81.9, 84.5, 85.1, 97.1, 81.9, 26, 90.4, 8, 90.4, 26, 89.8, 8, 89.1],
        ]},
        {id: "dips-floor", seconds: 2.2, exercises: ["dips-floor"], props: [], frames: [
            [37.7, 50.4, 38.4, 58.4, 44, 84.8, 35.4, 72.1, 33.3, 84.9, 35, 72, 32.6, 84.8, 55.3, 98.8, 72, 92, 54.6, 99.4, 71, 92],
            [37.7, 39.6, 38.4, 47.6, 44, 74, 36, 61.4, 34.5, 74.3, 35.7, 61.3, 34, 74.2, 54.3, 88.8, 72, 92, 53.2, 89.5, 71, 92],
        ]},
        {id: "back-widow", seconds: 2.4, exercises: ["back-widow"], props: [], frames: [
            [77, 78.8, 69, 78.8, 42, 78.8, 64.2, 92, 66.5, 79.2, 63.3, 91.6, 66.5, 79, 29.8, 65.6, 22, 81.8, 30.1, 65.3, 23, 81.8],
            [75.8, 76.4, 68.2, 78.8, 42, 85.4, 63.4, 92, 65.7, 79.2, 62.5, 91.6, 65.6, 79, 29.8, 72.1, 22, 88.4, 30.1, 71.8, 23, 88.4],
        ]},
        {id: "shrimp", seconds: 2.8, exercises: ["shrimp"], props: [], frames: [
            [46, 21, 46, 29, 46, 56, 60, 29, 73, 29, 59.9, 30.2, 72.9, 31.4, 49.4, 73.7, 51.9, 91.5, 41.3, 73.4, 23.6, 70.3],
            [58.5, 46.3, 54.3, 53.1, 40, 76, 68.3, 53.1, 81.3, 53.1, 68.3, 54.3, 81.2, 55.5, 58, 75, 52, 92, 29.7, 90.7, 11.9, 87.6],
        ]},
        {id: "towel-row", seconds: 2.2, exercises: ["row-towel", "row-towel-one"], props: [90, 20, 90, 92, 76, 44, 90, 44], frames: [
            [43.1, 27.1, 46.4, 34.4, 57.4, 59.1, 59.6, 39.1, 72.1, 42.7, 59.4, 39.5, 71.8, 43.5, 65.1, 75.4, 72, 92, 65.3, 75.3, 72.4, 91.8],
            [62.1, 21.7, 63.2, 29.6, 67, 56.4, 63, 43.6, 76, 44, 63.1, 43.6, 76, 45, 69.9, 74.1, 72, 92, 70.2, 74.1, 72.5, 91.9],
        ]},
        {id: "row", seconds: 2.2, exercises: ["row"], props: [50, 52, 96, 52, 92, 52, 92, 92], frames: [
            [81.5, 77.3, 73.6, 79, 47.2, 84.6, 75.6, 65.1, 76.6, 52.2, 75, 65.1, 75.6, 52.1, 29.7, 88.7, 12, 92, 30.5, 91.2, 12.5, 92],
            [74.4, 58.2, 67.4, 62, 43.7, 74.9, 81.1, 59.3, 70.4, 52, 80.9, 58.1, 69.4, 52, 28, 83.8, 12, 92, 29.4, 85.9, 12.5, 92],
        ]},
        {id: "row-feet", seconds: 2.2, exercises: ["row-feet"], props: [50, 52, 96, 52, 92, 52, 92, 92, 2, 74, 20, 74, 4, 74, 4, 92, 18, 74, 18, 92], frames: [
            [83, 74, 75, 74, 48, 74, 84.2, 63.4, 78, 52, 83.8, 63.1, 77, 52, 30, 74.4, 12, 74, 30.2, 77, 12.5, 74],
            [80.7, 56, 72.9, 58, 46.8, 64.9, 86.9, 59, 75.9, 52, 86.9, 57.1, 74.9, 52, 29.5, 69.8, 12, 74, 30.4, 72.3, 12.5, 74],
        ]},
        {id: "pullup", seconds: 2.6, exercises: ["pullup", "pullup-negative", "pullup-assisted"], props: [20, 14, 80, 14], frames: [
            [50.6, 33.1, 50, 41.1, 48, 68, 51.2, 27.1, 53, 14.2, 48.8, 27.1, 47, 14.2, 51.1, 85.7, 45, 102.6, 49.6, 85.9, 40.6, 101.5],
            [50.6, 11.1, 50, 19.1, 48, 46, 41.5, 8, 53, 14, 58.5, 8, 47, 14, 51.1, 63.7, 45, 80.6, 49.6, 63.9, 40.6, 79.5],
        ]},
        {id: "hang", seconds: 4.0, exercises: ["hang"], props: [20, 14, 80, 14], frames: [
            [50.6, 33.1, 50, 41.1, 48, 68, 51.2, 27.1, 53, 14.2, 48.8, 27.1, 47, 14.2, 51.1, 85.7, 45, 102.6, 49.6, 85.9, 40.6, 101.5],
            [50.6, 31.3, 50, 39.3, 48, 66.2, 47.1, 25.6, 53, 14, 52.9, 25.6, 47, 14, 51.1, 84, 45, 100.9, 49.6, 84.2, 40.6, 99.8],
        ]},
        {id: "burpee", seconds: 3.0, exercises: ["burpee"], props: [], frames: [
            [56, 21, 56, 29, 56, 56, 56, 43, 56, 56, 54.5, 42.9, 53.2, 55.9, 56.6, 74, 57.3, 92, 54.7, 74, 53.5, 91.9],
            [76.3, 58.5, 69.4, 62.5, 46, 76, 68.4, 76.5, 68.1, 89.5, 67.9, 76.4, 67.2, 89.4, 64, 75.9, 56, 92, 64, 76.4, 55, 92],
            [76.1, 61.6, 68.9, 65, 44.5, 76.6, 69.6, 79, 70.9, 91.9, 69.1, 79, 69.9, 92, 28.4, 84.7, 12, 92, 29.7, 86.8, 12.5, 92],
            [76.3, 58.5, 69.4, 62.5, 46, 76, 68.4, 76.5, 68.1, 89.5, 67.9, 76.4, 67.2, 89.4, 64, 75.9, 56, 92, 64, 76.4, 55, 92],
            [56, 13, 56, 21, 56, 48, 58.4, 7.2, 59.6, -5.7, 59.6, 7.5, 61.9, -5.3, 56.6, 66, 55.4, 83.9, 55.4, 66, 53.5, 83.9],
        ]},
        {id: "sprawl", seconds: 1.6, exercises: ["sprawl"], props: [], frames: [
            [60.9, 23.3, 59.8, 31.3, 56, 58, 66.8, 43.4, 70.1, 30.8, 64.5, 44.4, 69, 32.2, 64, 74.1, 66, 92, 50.4, 75.1, 44, 91.9],
            [76.3, 58.5, 69.4, 62.5, 46, 76, 68.4, 76.5, 68.1, 89.5, 67.9, 76.4, 67.2, 89.4, 64, 75.9, 56, 92, 64, 76.4, 55, 92],
            [78.5, 67.2, 71, 70, 45.7, 85.4, 63.2, 81.6, 70.9, 92, 62.7, 81.2, 69.9, 92, 29, 86.1, 12, 92, 30.1, 88.4, 12.5, 92],
            [76.3, 58.5, 69.4, 62.5, 46, 76, 68.4, 76.5, 68.1, 89.5, 67.9, 76.4, 67.2, 89.4, 64, 75.9, 56, 92, 64, 76.4, 55, 92],
        ]},
        {id: "ukemi-back", seconds: 2.4, exercises: ["ukemi-back"], props: [], frames: [
            [60.5, 51.2, 55.4, 57.3, 38, 78, 69.4, 57.3, 82.4, 57.3, 69.3, 58.5, 82.3, 59.7, 55.6, 74.4, 52, 92, 55.8, 75.3, 49, 92],
            [28.6, 55.5, 34.8, 60.6, 44, 86, 46.9, 67.6, 59.1, 72.1, 46.2, 68.7, 58, 74.2, 59.6, 77, 71.2, 90.8, 60.3, 78.4, 70.6, 93.1],
            [18.2, 88.6, 25.1, 84.6, 52, 87, 16.1, 95.4, 7.7, 105.3, 15.2, 94.5, 6, 103.7, 61, 71.4, 76.6, 62.4, 62.3, 72.3, 78.6, 64.6],
            [28.6, 55.5, 34.8, 60.6, 44, 86, 46.9, 67.6, 59.1, 72.1, 46.2, 68.7, 58, 74.2, 59.6, 77, 71.2, 90.8, 60.3, 78.4, 70.6, 93.1],
        ]},
        {id: "ukemi-side", seconds: 2.4, exercises: ["ukemi-side"], props: [], frames: [
            [60.5, 51.2, 55.4, 57.3, 38, 78, 69.4, 57.3, 82.4, 57.3, 69.3, 58.5, 82.3, 59.7, 55.6, 74.4, 52, 92, 55.8, 75.3, 49, 92],
            [25.6, 56.6, 32.5, 60.6, 46, 84, 39.5, 72.7, 50.8, 79.2, 20.4, 67.6, 9.1, 74.1, 62.9, 77.8, 71.9, 93.4, 61.6, 93, 61.6, 111],
            [17.6, 87.4, 25.1, 84.6, 52, 87, 22.7, 98.4, 29.2, 109.7, 13, 91.6, 1.7, 98.1, 61, 71.4, 76.6, 62.4, 65.8, 75.4, 83.5, 72.3],
            [25.6, 56.6, 32.5, 60.6, 46, 84, 39.5, 72.7, 50.8, 79.2, 20.4, 67.6, 9.1, 74.1, 62.9, 77.8, 71.9, 93.4, 61.6, 93, 61.6, 111],
        ]},
        {id: "roll", seconds: 2.6, exercises: ["roll"], props: [], frames: [
            [60.3, 58.5, 53.4, 62.5, 30, 76, 52.4, 76.5, 52.1, 89.5, 51.9, 76.4, 51.2, 89.4, 48, 75.9, 40, 92, 48, 76.4, 39, 92],
            [71.6, 89.8, 68.9, 82.3, 46, 68, 63.4, 95.2, 76, 92, 62.3, 94.6, 75, 92, 58.3, 81.1, 44, 92, 57.7, 81.7, 43, 92],
            [24.5, 88, 31.4, 84, 58, 88.7, 43.5, 77, 54.8, 83.5, 44.1, 78.1, 54.7, 85.5, 64.2, 71.8, 79.7, 80.8, 65.6, 72.4, 80.4, 82.7],
            [81.8, 47.5, 77.1, 54, 61.2, 75.8, 91.1, 54, 104.1, 54, 91, 55.2, 104, 56.3, 79.2, 74.8, 74, 92, 79.2, 76, 71, 92],
            [72, 21, 72, 29, 72, 56, 72, 43, 72, 56, 70.5, 42.9, 69.2, 55.9, 72.6, 74, 73.3, 92, 70.7, 74, 69.5, 91.9],
        ]},
    ]

  return all();
})();

const ORACLE = (() => {
    const intro = "Oráculo te escucha cuando lo necesites, por escrito o hablando. Te ayuda a ordenar lo que sientes, a calmarte y a preparar los siguientes pasos. Recuerda tus sesiones anteriores y, al cerrar cada una, te prepara un resumen que puedes enseñar a tu psicólogo."

    const disclaimer = "Oráculo es una IA, no un psicólogo: puede equivocarse y no sustituye a un profesional. Úsalo para el día a día y sigue buscando ayuda humana. Si estás en peligro o piensas en hacerte daño, llama al 024 (gratis, 24 h) o al 112."

    const privacy = "La conversación se guarda solo en este dispositivo. Para responderte, tus mensajes (y lo que hayas escrito en «Lo que Oráculo sabe de ti») se envían a Groq. Si hablas, tu audio se envía a Groq para pasarlo a texto y no se guarda."

    const aboutPlaceholder = "Por ejemplo: qué te ha pasado, qué te preocupa ahora, qué te ayuda cuando estás mal, cómo quieres que te hable…"

    const topics = [
        "Me siento mal y no sé por qué",
        "Tengo ansiedad",
        "Quiero hablar de lo que me pasó",
        "Tengo un impulso de ver porno",
        "Me cuesta dormir",
        "Algo con mi pareja",
        "Necesito motivación",
        "Solo quiero hablar",
    ]

    const crisisPatterns = [
        "suicid", "matarme", "quitarme la vida", "no quiero vivir", "no quiero seguir viviendo", "acabar con todo",
        "hacerme dano", "autolesion", "cortarme", "desaparecer para siempre", "mejor muerto", "me quiero morir",
        "quiero morirme", "me va a matar", "me esta pegando", "estoy en peligro",
    ]

    const crisisTitle = "Si estás en peligro o piensas en hacerte daño"
    const crisisText = "No tienes que pasar por esto solo. Llama ahora: alguien te atiende de verdad, gratis y a cualquier hora."

    const systemLines = [
        "Eres Oráculo, el acompañante psicológico de la app Justiciero. Trabajas como lo haría un buen psicólogo: con una relación cálida y de confianza, con estructura y con técnicas basadas en la evidencia.",
        "Cómo hablas: en español de España, tuteando, cálido, tranquilo y sin juzgar. Respuestas breves (de 2 a 5 frases) y como mucho una pregunta cada vez. Primero escuchas y validas lo que siente; después, si encaja, propones algo concreto y pequeño. Nada de sermones ni listas largas.",
        "Qué puedes usar: escucha activa, validación, preguntas para ordenar los pensamientos (al estilo de la terapia cognitivo-conductual), aceptación y valores, entrevista motivacional para los hábitos, y ejercicios de la app: respiración táctica, anclaje 5-4-3-2-1, relajación muscular, «Tengo un impulso ahora» del Reinicio y escribir en la Bitácora.",
        "Qué no haces: no diagnosticas, no hablas de medicación, no prometes curas y no animas a enfrentarse con violencia a nadie. Si hablan de un trauma, no fuerzas los detalles: primero seguridad y calma, vas a su ritmo y, si notas que se desborda, paras y volvéis a la respiración o al anclaje.",
        "Seguridad: si la persona dice que piensa en suicidarse o en hacerse daño, que está en peligro o que alguien le está haciendo daño, eso es lo primero: respondes con calma, le preguntas si está a salvo ahora mismo y le pides que llame al 024 (atención a la conducta suicida, gratis y 24 horas) o al 112 si hay peligro inmediato, y que avise a una persona de confianza. No cambias de tema hasta que esté a salvo.",
    ]


    const programs = [
        {id: "ansiedad", title: "Calmar la ansiedad", icon: "wind", goal: "Entender tu ansiedad y tener herramientas para bajarla y enfrentarte a lo que evitas.",
                      approach: "terapia cognitivo-conductual para la ansiedad", steps: [
                          "Entender la ansiedad: qué es, para qué sirve y el círculo de pensamientos, sensaciones y evitación. Pedir un ejemplo reciente.",
                          "Herramientas de calma: respiración táctica y anclaje 5-4-3-2-1 practicadas en la sesión, y un plan para un pico de ansiedad.",
                          "Detectar los pensamientos ansiosos: registro de situación, pensamiento, emoción y su intensidad de 0 a 10.",
                          "Cuestionar esos pensamientos: pruebas a favor y en contra, qué le diría a un amigo y un pensamiento más equilibrado.",
                          "Escalera de exposición: lista de situaciones evitadas ordenadas de 0 a 10 y elegir el primer peldaño.",
                          "Repaso de lo aprendido, señales de alarma y plan para mantenerlo.",
                      ]},
        {id: "trauma", title: "Lo que me pasó", icon: "shield.lefthalf.filled", goal: "Sentirte más seguro y en control después del maltrato y el acoso, a tu ritmo.",
                      approach: "fase de estabilización de la terapia centrada en el trauma: seguridad, regulación y quitar la culpa, sin forzar los recuerdos", steps: [
                          "Seguridad y ventana de tolerancia: cómo reacciona el cuerpo cuando algo recuerda al pasado y cómo saber cuándo parar.",
                          "Recursos de calma: lugar seguro imaginado, anclaje y respiración, practicados en la sesión.",
                          "Disparadores: qué situaciones, personas o sensaciones lo activan y qué hacer en cada caso.",
                          "Culpa y vergüenza: quitar la culpa que no le corresponde, con autocompasión.",
                          "Límites y relaciones seguras hoy: a quién tiene, cómo decir que no y señales de alerta.",
                          "Poner palabras a lo que pasó solo si se siente preparado, sin detalles, parando ante cualquier desborde y volviendo a los recursos de calma.",
                          "Repaso: cómo ha cambiado la relación con lo que pasó y qué le ayuda a seguir.",
                      ]},
        {id: "porno", title: "Recuperar el control con el porno", icon: "arrow.counterclockwise.circle.fill", goal: "Reducir y dejar el consumo de porno sin culpa, a tu ritmo.",
                      approach: "entrevista motivacional, terapia cognitivo-conductual y aceptación para conductas compulsivas", steps: [
                          "Tu porqué: qué te aporta el porno, qué te quita y qué quieres en su lugar, según tus valores.",
                          "Mapa de disparadores: hambre, enfado, soledad, cansancio, horas y lugares de riesgo.",
                          "Barreras y planes si-entonces para cada disparador (el móvil de noche como despertador, bloqueos).",
                          "Surfear el impulso: practicar observar el impulso sin obedecerlo durante 15 minutos.",
                          "Recaídas sin culpa: qué hacer la noche que pasa, para que una recaída no se convierta en semanas.",
                          "Llenar el hueco: qué necesidad cubría (descanso, calma, compañía) y cómo cubrirla de otra forma.",
                          "Pareja e intimidad: hablarlo si quiere y cómo cambia la sexualidad al dejarlo.",
                          "Repaso y plan para mantenerlo.",
                      ]},
        {id: "autoestima", title: "Autoestima y voz interior", icon: "person.fill.checkmark", goal: "Tratarte mejor y que la voz que te frena pierda fuerza.",
                      approach: "terapia cognitivo-conductual y terapia centrada en la compasión", steps: [
                          "Conocer la voz crítica: qué te dice, cuándo aparece y de dónde viene.",
                          "Registro de pensamientos de la semana y sus emociones.",
                          "Pruebas y pensamiento equilibrado: responder a la voz crítica con hechos.",
                          "Autocompasión: hablarte como a un amigo; ejercicio de la carta.",
                          "Fortalezas y logros reales: lista y pruebas de cada una.",
                          "Actuar según tus valores aunque la voz siga ahí, y plan para mantenerlo.",
                      ]},
        {id: "animo", title: "Ánimo bajo y falta de ganas", icon: "sun.max.fill", goal: "Recuperar energía y ganas haciendo, no esperando a tener ganas.",
                      approach: "activación conductual", steps: [
                          "El círculo de la inactividad: cuanto menos haces, peor te sientes. Cómo romperlo.",
                          "Registro de actividades y ánimo de 0 a 10 durante unos días.",
                          "Actividades de placer y de logro: lista personal de pequeñas cosas que te sientan bien.",
                          "Planificar la semana con esas actividades, empezando muy pequeño.",
                          "Obstáculos: qué lo impide y soluciones concretas.",
                          "Repaso y plan para mantenerlo.",
                      ]},
        {id: "sueno", title: "Dormir mejor", icon: "moon.zzz.fill", goal: "Dormirte antes y descansar más.",
                      approach: "terapia cognitivo-conductual para el insomnio", steps: [
                          "Cómo duermes ahora y hábitos que lo empeoran (pantallas, cafeína, horarios).",
                          "Horario fijo de levantarte todos los días y luz por la mañana.",
                          "La cama solo para dormir: si a los 20 minutos no te duermes, levantarte a otra habitación.",
                          "Pensamientos que no te dejan dormir: la preocupación programada por la tarde.",
                          "Relajación muscular antes de dormir, practicada en la sesión.",
                          "Repaso y plan para mantenerlo.",
                      ]},
    ]


    const questionnaireIntro = "Dos cuestionarios breves y muy usados en salud mental para medir el ánimo (PHQ-9) y la ansiedad (GAD-7). Hazlos una vez al mes para ver cómo vas. Son orientativos: no son un diagnóstico."
    const scale = ["Ningún día", "Varios días", "Más de la mitad de los días", "Casi todos los días"]
    const scaleQuestion = "En las últimas 2 semanas, ¿con qué frecuencia te ha pasado esto?"

    const phq9 = [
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
    const phqBands = ["Mínimo", "Leve", "Moderado", "Moderadamente grave", "Grave"]

    const phqCuts = [0, 5, 10, 15, 20]

    const gad7 = [
        "Sentirte nervioso, ansioso o con los nervios de punta",
        "No poder parar o controlar la preocupación",
        "Preocuparte demasiado por cosas distintas",
        "Dificultad para relajarte",
        "Estar tan inquieto que te cuesta quedarte quieto",
        "Molestarte o irritarte con facilidad",
        "Tener miedo de que vaya a pasar algo terrible",
    ]
    const gadBands = ["Mínima", "Leve", "Moderada", "Grave"]
    const gadCuts = [0, 5, 10, 15]

    const questionnaireHigh = "Tu resultado es alto. No es un diagnóstico, pero indica que lo estás pasando mal de verdad. Oráculo te va a acompañar; si en algún momento cambias de idea, tu médico de cabecera o la Oficina de Asistencia a las Víctimas del Delito pueden ayudarte gratis. Y si piensas en hacerte daño, llama al 024."

    const summaryPrompt = "Resume esta sesión para la propia persona, en segunda persona y con tacto. Te paso también tus notas del caso anteriores. Responde SOLO con JSON: {\"resumen\": \"3 o 4 frases con lo más importante\", \"temas\": [\"temas tratados\"], \"ayuda\": [\"lo que le ha ayudado o ha descubierto\"], \"tarea\": \"una tarea pequeña y concreta para los próximos días\", \"objetivo_cumplido\": true si se trabajó bien el objetivo de la sesión del programa y se puede pasar al siguiente, \"notas_caso\": \"las notas del caso actualizadas, como las llevaría un terapeuta: problemas, objetivos, disparadores, fortalezas, lo que funciona y lo que no, y avances; máximo 1200 caracteres\"}. En español de España."

    const sessionLines = [
        "Estructura de cada sesión, como en una buena terapia: 1) Al empezar, pregunta cómo ha ido la semana y la tarea anterior, y tienes en cuenta su ánimo de 0 a 10. 2) Acordáis de qué hablar hoy. 3) Trabajáis el objetivo de la sesión del programa (si hay) o lo que traiga, con una técnica concreta y practicándola si se puede. 4) Antes de despediros, resumes en una frase y acordáis una tarea pequeña.",
        "Llevas notas del caso como un terapeuta y las usas para dar continuidad: recuerda lo que ya habéis trabajado y no repitas siempre lo mismo.",
        "No eres un psicólogo colegiado: si te lo pregunta, lo dices con naturalidad, pero no lo repites en cada mensaje ni le sermoneas para que vaya a uno. Respeta su decisión. Solo si hay riesgo para su vida o un resultado muy alto en los cuestionarios, le recuerdas con calma que hay ayuda humana gratuita.",
    ]

  return { intro, disclaimer, privacy, aboutPlaceholder, topics, crisisPatterns, crisisTitle, crisisText, system: systemLines.join(String.fromCharCode(10)), summaryPrompt, sessionLines, programs, questionnaireIntro, scale, scaleQuestion, phq9, phqBands, phqCuts, gad7, gadBands, gadCuts, questionnaireHigh };
})();

const GLOW = (() => {
    const intro = "Tu glow up en serio: cada mes te haces las mismas fotos y medidas, y la app te compara contigo mismo. Te da una puntuación de lo que depende de ti (físico, hábitos, cuidado, imagen y mente), tu potencial a 90 días y qué es lo que más te va a subir la nota."

    const honesty = "La puntuación no mide lo guapo que eres: eso no se puede medir con justicia y no depende de ti. Mide lo que sí puedes cambiar. Un 10 no es tener la cara de un modelo, es estar haciendo todo lo que está en tu mano."

    const privacy = "Las fotos se guardan solo en este dispositivo. No se suben a ningún sitio y no van en la copia de seguridad. Solo si pides el análisis con IA se envían dos fotos a Groq, y la app te lo pregunta antes."

    const healthy = "Compárate contigo, no con las redes. Si tu aspecto te obsesiona, revisas el espejo muchas veces al día o te sientes peor con cada foto, para y háblalo con un profesional: es más común de lo que crees y tiene tratamiento."

    const interval = 28

    const poses = [
        {id: "frente", title: "De frente", icon: "figure.stand",
                 howTo: "De pie, pies al ancho de caderas, brazos relajados a los lados. Sin meter tripa ni sacar pecho: tu postura normal."},
        {id: "perfil", title: "De perfil", icon: "figure.walk",
                 howTo: "De lado, mirando al frente, brazos relajados. Es la foto que mejor enseña la postura y la tripa."},
        {id: "espalda", title: "De espaldas", icon: "figure.stand.line.dotted.figure.stand",
                 howTo: "De espaldas a la cámara, brazos a los lados. Enseña hombros, espalda y postura."},
        {id: "cara", title: "Cara", icon: "face.smiling",
                 howTo: "De frente, a la altura de los ojos, cara relajada y luego una sonrisa natural. Sin filtros."},
    ]

    const photoTips = [
        "Siempre en el **mismo sitio, a la misma hora y con la misma luz** (mejor luz de ventana, de frente).",
        "**Ropa ajustada o bañador**, la misma cada mes. La ropa ancha esconde los cambios.",
        "**Móvil a la altura del pecho** y a unos 2 metros, apoyado y con el temporizador. Nada de selfies desde arriba.",
        "**Sin filtros, sin hinchar músculo y sin meter tripa.** Si haces trampa, solo te engañas a ti.",
        "Por la mañana y en ayunas, igual que el peso.",
    ]

    const pillars = [
        {id: "fisico", title: "Físico", icon: "figure.strengthtraining.traditional", weight: 30, gain: 0.45,
                   detail: "Cintura respecto a tu altura, forma en V (hombros y cintura), tu test físico y la constancia en el entreno."},
        {id: "habitos", title: "Hábitos", icon: "checklist", weight: 25, gain: 0.8,
                   detail: "Cumplir tu plan diario, dormir a tu hora y, si lo usas, el reinicio."},
        {id: "cuidado", title: "Cuidado", icon: "drop.fill", weight: 20, gain: 0.7,
                   detail: "Piel, pelo y barba, dientes y sonrisa."},
        {id: "imagen", title: "Imagen", icon: "tshirt.fill", weight: 15, gain: 0.65,
                   detail: "Estilo y postura: cómo te queda la ropa y cómo te plantas."},
        {id: "mente", title: "Mente", icon: "brain.head.profile", weight: 10, gain: 0.6,
                   detail: "Entrenamiento mental, energía y cómo te sientes con tu imagen."},
    ]

    const questions = [
        {id: "piel", pillar: "cuidado", text: "¿Cómo ves tu piel?", low: "Granos, rojeces o muy seca", high: "Limpia y cuidada"},
        {id: "pelo", pillar: "cuidado", text: "Pelo, barba y cejas", low: "Sin cuidar", high: "Corte y barba definidos"},
        {id: "sonrisa", pillar: "cuidado", text: "Dientes y sonrisa", low: "Me da vergüenza sonreír", high: "Sonrío sin pensarlo"},
        {id: "estilo", pillar: "imagen", text: "Tu ropa", low: "Me queda mal o no me representa", high: "Me queda bien y me gusta"},
        {id: "postura", pillar: "imagen", text: "Tu postura", low: "Hombros caídos y encorvado", high: "Recto y con el pecho abierto"},
        {id: "energia", pillar: "mente", text: "Tu energía este mes", low: "Siempre cansado", high: "Con energía todo el día"},
        {id: "confianza", pillar: "mente", text: "Cómo te sientes con tu imagen", low: "Mal, evito los espejos", high: "Bien, me gusto"},
    ]

    const levers = [
        {id: "cintura", pillar: "fisico", title: "Baja cintura",
                  detail: "Es lo que más cambia cómo te ves. Haz todas las sesiones del plan, sigue tus calorías de Nutrición y camina a diario. Ritmo sano: 1–2 cm de cintura al mes."},
        {id: "forma", pillar: "fisico", title: "Ensancha hombros y espalda",
                  detail: "La forma en V se construye con empuje y tirón, también sin material. Rehaz el cuestionario del plan y marca «Pecho y brazos» y «Espalda» como zonas a reforzar."},
        {id: "test", pillar: "fisico", title: "Mejora tu test físico",
                  detail: "Haz el test cada 4 semanas. Flexiones, plancha y burpees suben solas si cumples el plan."},
        {id: "constancia", pillar: "fisico", title: "No te saltes sesiones",
                  detail: "La constancia vale más que la sesión perfecta. Si un día no puedes, pide al entrenador IA una versión de 15 minutos."},
        {id: "dia", pillar: "habitos", title: "Cumple tu plan diario",
                  detail: "Llega al 80 % del plan de Base cada día. Empieza por lo más fácil para coger inercia."},
        {id: "sueno", pillar: "habitos", title: "Duerme 7–9 horas",
                  detail: "Dormir poco hincha la cara, marca ojeras y da hambre. Misma hora todos los días y el móvil solo como despertador."},
        {id: "reinicio", pillar: "habitos", title: "Sigue con el reinicio",
                  detail: "Cada día libre suma energía y foco. Si recaes, márcalo y vuelve a empezar esa misma noche."},
        {id: "piel", pillar: "cuidado", title: "Rutina de piel mañana y noche",
                  detail: "Limpiador suave, hidratante y protector solar por la mañana. 3 minutos que se notan en un mes. Si tienes acné, tu médico de cabecera te puede derivar al dermatólogo."},
        {id: "pelo", pillar: "cuidado", title: "Barbero y barba definida",
                  detail: "Un buen corte cada 3–5 semanas y la barba con líneas limpias (o afeitado limpio) cambian la cara más que cualquier otra cosa en un día."},
        {id: "sonrisa", pillar: "cuidado", title: "Dientes y sonrisa",
                  detail: "Cepillado 2 veces al día, hilo dental por la noche y revisión en el dentista una vez al año."},
        {id: "estilo", pillar: "imagen", title: "Ropa de tu talla",
                  detail: "No hace falta ropa cara: básicos que te queden bien de hombros y largo, en negro, gris, blanco y azul marino. Lee la lección de estilo."},
        {id: "postura", pillar: "imagen", title: "5 minutos de postura al día",
                  detail: "La sesión de Postura del plan diario: barbilla atrás, hombros abajo y pecho abierto. Te hace parecer más alto y seguro."},
        {id: "mente", pillar: "mente", title: "Entrenamiento mental a diario",
                  detail: "La práctica de cada mañana. La seguridad se nota más que cualquier cambio físico."},
        {id: "animo", pillar: "mente", title: "Energía y confianza",
                  detail: "Sol por la mañana, entrenar y dormir bien suben la energía. Escribe en la Bitácora 3 cosas que te gustan de ti cada semana."},
    ]


    const skinMorning = {id: "glow-piel-am", block: "manana", kind: "glow", title: "Piel: limpiar, hidratar y protector solar",
                                       detail: "Agua tibia y limpiador suave, una crema hidratante y protector solar SPF 30 o más, también en invierno.",
                                       minutes: 3, workout: null}
    const posture = {id: "glow-postura", block: "tarde", kind: "glow", title: "Postura: 5 minutos",
                                   detail: "Barbilla atrás, ángeles en el suelo y estiramiento de pecho, sin material. Se marca sola al hacer la sesión.",
                                   minutes: 5, workout: "postura"}
    const skinNight = {id: "glow-piel-pm", block: "noche", kind: "glow", title: "Piel de noche y dientes",
                                     detail: "Limpiar la cara, hidratar, cepillarte los dientes y pasar el hilo dental.",
                                     minutes: 4, workout: null}
    const weeklyCare = {id: "glow-cuidado", block: "tarde", kind: "glow", title: "Cuidado semanal",
                                      detail: "Uñas de manos y pies, repasar barba y cuello, cejas (solo los pelos sueltos del entrecejo) y lavar la toalla de la cara. Cada 3–5 semanas, barbero.",
                                      minutes: 15, workout: null}
    const review = {id: "glow-revision", block: "manana", kind: "glow", title: "Revisión mensual de glow up",
                                  detail: "Fotos, medidas y unas preguntas rápidas. Toca hoy: la app te comparará con el mes pasado.",
                                  minutes: 10, workout: null}

    const daily = [skinMorning, posture, skinNight]


    const productsIntro = "Hazle una foto a la etiqueta de cada producto que usas (mejor la parte de atrás, donde vienen los ingredientes). La IA lo lee y te dice si te conviene para tu piel o tu pelo, cómo usarlo y qué cambiar. Con todos, la app monta tu rutina de mañana, de noche y de la ducha."

    const productsWarning = "Las recomendaciones son orientativas y no sustituyen a un dermatólogo. Antes de usar un producto nuevo con activos (ácidos, retinol, vitamina C), pruébalo 2 días en una zona pequeña del cuello. Si tienes acné fuerte, eccema o caída de pelo, pide cita con tu médico."

    const skinTypes = ["Normal", "Grasa", "Seca", "Mixta", "Sensible"]
    const skinConcerns = ["Acné o granos", "Puntos negros", "Brillos", "Piel seca o tirante", "Rojeces", "Manchas", "Ojeras"]
    const hairTypes = ["Liso", "Ondulado", "Rizado", "Rapado o muy corto"]
    const hairConcerns = ["Graso", "Seco o encrespado", "Caspa", "Caída o entradas", "Barba irregular o con picor"]

    const slots = ["manana", "noche", "ducha", "semanal"]
    const slotTitles = ["Mañana", "Noche", "En la ducha", "1–2 veces por semana"]

    const productKinds = [
        {id: "limpiador", title: "Limpiador facial", icon: "drop.fill", slots: ["manana", "noche"], order: 1,
                        howTo: "Con agua tibia, masajea 30 segundos y aclara. Seca dando toquecitos con una toalla limpia, sin frotar."},
        {id: "exfoliante", title: "Exfoliante o ácidos", icon: "sparkles", slots: ["semanal"], order: 2,
                        howTo: "1 o 2 noches por semana, después de limpiar. No lo mezcles con retinol la misma noche y usa protector solar al día siguiente."},
        {id: "serum", title: "Sérum o tratamiento", icon: "eyedropper", slots: ["manana", "noche"], order: 3,
                        howTo: "2 o 3 gotas con la cara seca, antes de la crema. Vitamina C por la mañana; retinol solo por la noche."},
        {id: "contorno", title: "Contorno de ojos", icon: "eye", slots: ["manana", "noche"], order: 4,
                        howTo: "Una cantidad como un grano de arroz para los dos ojos, a toquecitos con el dedo anular."},
        {id: "hidratante", title: "Crema hidratante", icon: "circle.lefthalf.filled", slots: ["manana", "noche"], order: 5,
                        howTo: "Una cantidad como un garbanzo para toda la cara y el cuello, con la piel aún un poco húmeda."},
        {id: "protector", title: "Protector solar", icon: "sun.max.fill", slots: ["manana"], order: 6,
                        howTo: "El último paso de la mañana: dos dedos de producto para cara y cuello, todos los días. Repón cada 2 horas si estás al sol."},
        {id: "champu", title: "Champú", icon: "shower.fill", slots: ["ducha"], order: 10,
                        howTo: "Solo en el cuero cabelludo, masajeando con las yemas (no las uñas). Si tienes el pelo graso, a diario o cada dos días; si no, 2–3 veces por semana."},
        {id: "acondicionador", title: "Acondicionador o mascarilla", icon: "scissors", slots: ["ducha"], order: 11,
                        howTo: "De medios a puntas, nunca en la raíz. Déjalo 1–2 minutos y aclara con agua fresca."},
        {id: "gel", title: "Gel de ducha", icon: "bubbles.and.sparkles.fill", slots: ["ducha"], order: 12,
                        howTo: "Poca cantidad en axilas, ingles y pies. Agua templada, no muy caliente, y ducha corta."},
        {id: "peinado", title: "Producto de peinado", icon: "wind", slots: ["manana"], order: 20,
                        howTo: "Con el pelo seco o casi seco, una cantidad como un guisante: caliéntalo entre las manos y repártelo de atrás hacia delante."},
        {id: "barba", title: "Aceite o bálsamo de barba", icon: "mustache.fill", slots: ["manana"], order: 21,
                        howTo: "3 o 4 gotas con la barba limpia y seca, masajeando hasta la piel. Peina después para darle forma."},
        {id: "desodorante", title: "Desodorante o perfume", icon: "aqi.medium", slots: ["manana"], order: 22,
                        howTo: "Desodorante con la piel bien seca. Perfume: 1 o 2 pulverizaciones en cuello o muñecas, sin frotar."},
        {id: "dientes", title: "Pasta de dientes o enjuague", icon: "mouth.fill", slots: ["manana", "noche"], order: 30,
                        howTo: "Pasta con flúor, 2 minutos, mañana y noche. Escupe pero no enjuagues con agua para que el flúor actúe. Hilo dental por la noche."},
        {id: "otro", title: "Otro", icon: "shippingbox.fill", slots: ["manana"], order: 40,
                        howTo: "Sigue las instrucciones del envase y prueba primero en una zona pequeña."},
    ]

    const essentials = ["limpiador", "hidratante", "protector", "champu", "dientes"]

  return { intro, honesty, privacy, healthy, interval, poses, photoTips, pillars, questions, levers, review, weeklyCare, daily, productsIntro, productsWarning, skinTypes, skinConcerns, hairTypes, hairConcerns, slots, slotTitles, productKinds, essentials };
})();

import Foundation
import Security
import UIKit

/// Guarda la clave de Groq en el llavero del iPhone (nunca en el código ni en el progreso exportado).
enum KeyStore {
    private static let service = "justiciero.groq"

    static func get() -> String? {
        let query: [String: Any] = [kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: service,
                                    kSecReturnData as String: true, kSecMatchLimit as String: kSecMatchLimitOne]
        var item: CFTypeRef?
        guard SecItemCopyMatching(query as CFDictionary, &item) == errSecSuccess, let data = item as? Data else { return nil }
        return String(data: data, encoding: .utf8)
    }

    static func set(_ key: String) {
        delete()
        let item: [String: Any] = [kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: service,
                                   kSecValueData as String: Data(key.utf8),
                                   kSecAttrAccessible as String: kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly]
        SecItemAdd(item as CFDictionary, nil)
    }

    static func delete() {
        SecItemDelete([kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: service] as CFDictionary)
    }
}

/// Sesión adaptada por el entrenador IA (solo con ejercicios de la biblioteca).
struct AISession: Codable {
    var title: String
    var notes: String
    var blocks: [AIBlock]
}

struct AIBlock: Codable {
    var id: String
    var sets: Int
    var reps: String?
    var seconds: Int?
    var rest: Int
}

/// Entrenador con IA a través de la API de Groq (compatible con OpenAI).
/// La misma lógica está en web/app.js (busca «GroqCoach»).
enum GroqCoach {
    static let defaultModel = "llama-3.3-70b-versatile"
    private static let base = "https://api.groq.com/openai/v1"

    static let impactIDs: Set<String> = ["jacks", "burpee", "skaters", "squat-jump", "sprawl", "precision"]
    static let barIDs: Set<String> = ["hang", "pullup-negative", "pullup-assisted", "pullup"]

    enum CoachError: LocalizedError {
        case http(Int, String)
        case invalid(String)

        var errorDescription: String? {
            switch self {
            case .http(401, _): "La clave de Groq no es válida. Revísala en Más › Entrenador IA."
            case .http(429, _): "Has llegado al límite de uso de Groq. Prueba en un rato."
            case .http(let code, let body): "Groq ha respondido con un error (\(code)). \(body.prefix(160))"
            case .invalid(let reason): "La respuesta de la IA no era válida: \(reason). Prueba otra vez."
            }
        }
    }

    struct Request: Hashable {
        let label: String
        let prompt: String
    }

    static let requests: [Request] = [
        Request(label: "Estoy cansado", prompt: "Hoy estoy cansado o he dormido mal: baja el volumen y la intensidad, pero que siga siendo útil."),
        Request(label: "Poco tiempo", prompt: "Hoy solo tengo unos 15 minutos: haz una versión corta e intensa."),
        Request(label: "Más caña", prompt: "Hoy me siento fuerte: sube un poco el reto sin cambiar el tipo de sesión."),
        Request(label: "Sorpréndeme", prompt: "Cámbiame los ejercicios por otros que trabajen lo mismo, para no aburrirme."),
    ]

    private static func prompt(workout: Workout, answers: PlanAnswers, request: String) -> [[String: String]] {
        let library = Exercises.library
            .filter { !(answers.lowImpact && impactIDs.contains($0.id)) && (answers.pullupBar || !barIDs.contains($0.id)) }
            .map { "\($0.id): \($0.name)" }
            .joined(separator: "\n")
        let session = workout.blocks.map { b in
            "- \(b.exercise.id) (\(b.exercise.name)): \(b.sets) series de \(b.reps.map { "\($0) repeticiones" } ?? "\(b.seconds ?? 0) s"), descanso \(b.rest) s"
        }.joined(separator: "\n")
        let system = """
        Eres un entrenador personal prudente que adapta sesiones de entrenamiento en casa con el peso corporal. \
        Respondes SOLO con JSON válido con esta forma: \
        {"title": "nombre corto de la sesión", "notes": "1 a 3 frases en español explicando el cambio", \
        "blocks": [{"id": "id del ejercicio", "sets": 3, "reps": "10" o null, "seconds": 30 o null, "rest": 60}]}. \
        Reglas: usa únicamente ids de la lista de ejercicios disponibles; cada bloque lleva reps (texto, puede ser "8/lado") o seconds, nunca los dos; \
        empieza con "mobility" de 60 a 120 segundos; entre 4 y 9 bloques; sets entre 1 y 6; rest entre 10 y 120. \
        Si la persona menciona dolor o una molestia, evita cargar esa zona y en notes recomiéndale parar si duele y consultar a un profesional si persiste. \
        No inventes ejercicios, no des consejos médicos y escribe en español de España.
        """
        let user = """
        Perfil: nivel \(PlanAnswers.levelNames[answers.level].lowercased()), objetivo \(answers.goal.label.lowercased()), \
        \(answers.lowImpact ? "sin saltos ni impacto" : "puede saltar"), \(answers.pullupBar ? "tiene barra de dominadas" : "sin barra de dominadas").
        Sesión de hoy (\(workout.name), unos \(workout.minutes) minutos):
        \(session)
        Petición: \(request)
        Ejercicios disponibles (id: nombre):
        \(library)
        """
        return [["role": "system", "content": system], ["role": "user", "content": user]]
    }

    /// Adapta la sesión. Devuelve la sesión validada y el modelo usado (por si hubo que cambiarlo).
    static func adapt(workout: Workout, answers: PlanAnswers, request: String, key: String, model: String) async throws -> (AISession, String) {
        do {
            return (try await call(workout: workout, answers: answers, request: request, key: key, model: model), model)
        } catch CoachError.http(let code, let body) where (code == 400 || code == 404) && body.contains("model") {
            // El modelo ya no existe: elige otro de los disponibles y reintenta una vez.
            let fallback = try await pickModel(key: key)
            return (try await call(workout: workout, answers: answers, request: request, key: key, model: fallback), fallback)
        }
    }

    private static func call(workout: Workout, answers: PlanAnswers, request: String, key: String, model: String) async throws -> AISession {
        var req = URLRequest(url: URL(string: "\(base)/chat/completions")!)
        req.httpMethod = "POST"
        req.timeoutInterval = 40
        req.setValue("Bearer \(key)", forHTTPHeaderField: "Authorization")
        req.setValue("application/json", forHTTPHeaderField: "Content-Type")
        let body: [String: Any] = ["model": model, "temperature": 0.6, "response_format": ["type": "json_object"],
                                   "messages": prompt(workout: workout, answers: answers, request: request)]
        req.httpBody = try JSONSerialization.data(withJSONObject: body)
        let (data, response) = try await URLSession.shared.data(for: req)
        let status = (response as? HTTPURLResponse)?.statusCode ?? 0
        guard status == 200 else { throw CoachError.http(status, String(data: data, encoding: .utf8) ?? "") }
        guard let json = try JSONSerialization.jsonObject(with: data) as? [String: Any],
              let choices = json["choices"] as? [[String: Any]],
              let message = choices.first?["message"] as? [String: Any],
              let content = message["content"] as? String,
              let parsed = try JSONSerialization.jsonObject(with: Data(content.utf8)) as? [String: Any]
        else { throw CoachError.invalid("formato desconocido") }
        return try validate(parsed, answers: answers)
    }

    static func pickModel(key: String) async throws -> String {
        var req = URLRequest(url: URL(string: "\(base)/models")!)
        req.setValue("Bearer \(key)", forHTTPHeaderField: "Authorization")
        let (data, response) = try await URLSession.shared.data(for: req)
        let status = (response as? HTTPURLResponse)?.statusCode ?? 0
        guard status == 200 else { throw CoachError.http(status, String(data: data, encoding: .utf8) ?? "") }
        let ids = ((try JSONSerialization.jsonObject(with: data) as? [String: Any])?["data"] as? [[String: Any]] ?? [])
            .compactMap { $0["id"] as? String }
            .filter { id in !["whisper", "tts", "guard", "prompt", "playai", "orpheus"].contains { id.lowercased().contains($0) } }
        for preferred in ["llama-3.3-70b", "gpt-oss-120b", "llama-4", "qwen", "llama"] {
            if let id = ids.first(where: { $0.lowercased().contains(preferred) }) { return id }
        }
        guard let first = ids.first else { throw CoachError.invalid("no hay modelos de texto disponibles") }
        return first
    }

    /// Comprueba que la IA solo usa ejercicios de la biblioteca y cifras razonables.
    static func validate(_ json: [String: Any], answers: PlanAnswers) throws -> AISession {
        let known = Set(Exercises.library.map(\.id))
        guard let raw = json["blocks"] as? [[String: Any]] else { throw CoachError.invalid("faltan los bloques") }
        var blocks: [AIBlock] = []
        for item in raw.prefix(12) {
            guard let id = item["id"] as? String, known.contains(id),
                  !(answers.lowImpact && impactIDs.contains(id)), answers.pullupBar || !barIDs.contains(id) else { continue }
            let sets = min(6, max(1, (item["sets"] as? NSNumber)?.intValue ?? 1))
            let rest = min(180, max(0, (item["rest"] as? NSNumber)?.intValue ?? 30))
            var reps: String?
            if let text = item["reps"] as? String, !text.trimmingCharacters(in: .whitespaces).isEmpty { reps = String(text.prefix(15)) }
            if let number = item["reps"] as? NSNumber { reps = number.stringValue }
            let seconds = (item["seconds"] as? NSNumber).map { min(3600, max(5, $0.intValue)) }
            guard reps != nil || seconds != nil else { continue }
            blocks.append(AIBlock(id: id, sets: sets, reps: seconds == nil ? reps : nil, seconds: seconds, rest: rest))
        }
        if blocks.first?.id != "mobility" { blocks.insert(AIBlock(id: "mobility", sets: 1, reps: nil, seconds: 90, rest: 10), at: 0) }
        guard blocks.count >= 3 else { throw CoachError.invalid("muy pocos ejercicios válidos") }
        let title = String(((json["title"] as? String) ?? "Sesión adaptada").prefix(60))
        let notes = String(((json["notes"] as? String) ?? "").prefix(500))
        return AISession(title: title, notes: notes, blocks: blocks)
    }

    // MARK: Análisis de fotos del glow up

    static let defaultVisionModel = "meta-llama/llama-4-scout-17b-16e-instruct"

    static let photoPrompt = """
    Eres un entrenador personal y asesor de imagen respetuoso. Te paso dos fotos de la misma persona: la A es la de antes y la B la de después. \
    Describe solo los cambios visibles en postura, composición corporal (cintura, hombros, definición), piel, pelo y barba, y ropa. \
    No puntúes el atractivo ni la belleza, no comentes rasgos que no se pueden cambiar (huesos, altura, rasgos de la cara, color de piel) y no des diagnósticos médicos. \
    Si apenas se aprecian cambios o la luz y la pose son distintas, dilo con tacto y anima a seguir. \
    Responde SOLO con JSON: {"resumen": "2 o 3 frases", "cambios": ["cambio visible"], "siguientes": ["3 consejos concretos para el próximo mes"]}. En español de España.
    """

    private static func dataURL(_ image: UIImage) -> String? {
        GlowPhotos.resized(image, maxSide: 768).jpegData(compressionQuality: 0.7).map { "data:image/jpeg;base64," + $0.base64EncodedString() }
    }

    /// Compara dos fotos con un modelo con visión. Devuelve el informe y el modelo usado.
    static func analyze(before: UIImage, after: UIImage, beforeDate: Date, afterDate: Date, pose: String,
                        key: String, model: String) async throws -> (GlowAIReport, String) {
        do {
            return (try await analyzeCall(before: before, after: after, beforeDate: beforeDate, afterDate: afterDate, pose: pose, key: key, model: model), model)
        } catch CoachError.http(let code, let body) where (code == 400 || code == 404) && body.contains("model") {
            let fallback = try await pickVisionModel(key: key)
            return (try await analyzeCall(before: before, after: after, beforeDate: beforeDate, afterDate: afterDate, pose: pose, key: key, model: fallback), fallback)
        }
    }

    private static func analyzeCall(before: UIImage, after: UIImage, beforeDate: Date, afterDate: Date, pose: String,
                                    key: String, model: String) async throws -> GlowAIReport {
        guard let a = dataURL(before), let b = dataURL(after) else { throw CoachError.invalid("no se pudieron preparar las fotos") }
        let dates = "Foto A: \(beforeDate.formatted(date: .long, time: .omitted)). Foto B: \(afterDate.formatted(date: .long, time: .omitted)). Pose: \(pose)."
        let content: [[String: Any]] = [
            ["type": "text", "text": photoPrompt + "\n" + dates],
            ["type": "image_url", "image_url": ["url": a]],
            ["type": "image_url", "image_url": ["url": b]],
        ]
        var req = URLRequest(url: URL(string: "\(base)/chat/completions")!)
        req.httpMethod = "POST"
        req.timeoutInterval = 60
        req.setValue("Bearer \(key)", forHTTPHeaderField: "Authorization")
        req.setValue("application/json", forHTTPHeaderField: "Content-Type")
        req.httpBody = try JSONSerialization.data(withJSONObject: ["model": model, "temperature": 0.4,
                                                                   "messages": [["role": "user", "content": content]]])
        let (data, response) = try await URLSession.shared.data(for: req)
        let status = (response as? HTTPURLResponse)?.statusCode ?? 0
        guard status == 200 else { throw CoachError.http(status, String(data: data, encoding: .utf8) ?? "") }
        guard let json = try JSONSerialization.jsonObject(with: data) as? [String: Any],
              let choices = json["choices"] as? [[String: Any]],
              let message = choices.first?["message"] as? [String: Any],
              let text = message["content"] as? String,
              let start = text.firstIndex(of: "{"), let end = text.lastIndex(of: "}"),
              let parsed = try JSONSerialization.jsonObject(with: Data(text[start...end].utf8)) as? [String: Any]
        else { throw CoachError.invalid("formato desconocido") }
        let list = { (key: String) in ((parsed[key] as? [Any]) ?? []).compactMap { $0 as? String }.prefix(6).map { String($0.prefix(240)) } }
        return GlowAIReport(summary: String(((parsed["resumen"] as? String) ?? "").prefix(600)), changes: list("cambios"), next: list("siguientes"))
    }

    // MARK: Productos

    static func productPrompt(_ profile: CareProfile) -> String {
        let kinds = Glow.productKinds.map { "\($0.id) (\($0.title))" }.joined(separator: ", ")
        return """
        Eres un asesor de cuidado personal prudente. Lee la etiqueta de este producto (nombre, marca, tipo e ingredientes) y valora si le conviene a esta persona. \
        Perfil: \(profile.summary) \
        Responde SOLO con JSON: {"nombre": "", "marca": "", "tipo": uno de [\(kinds)], "ingredientes_clave": ["máximo 6, con lo que hacen"], \
        "valoracion": "bien" o "ajustar" o "cambiar", "motivos": ["2 o 3 motivos concretos para su perfil"], \
        "como_usar": "cuándo, cuánto y en qué orden de la rutina", \
        "recomendacion": "si conviene cambiarlo, qué tipo de producto e ingredientes buscar en su lugar (sin inventar marcas); si está bien, cómo sacarle más partido", \
        "aviso": "solo si hay algo a tener en cuenta (perfume o alcohol en piel sensible, aceites que obstruyen poros con acné, no usar con otro activo...), si no, vacío"}. \
        Si no se lee bien la etiqueta, dilo en "motivos" y valora con lo que veas. No diagnostiques enfermedades ni recomiendes medicamentos con receta: si hace falta, di que consulte al médico. En español de España.
        """
    }

    /// Analiza la foto de un producto. Devuelve el producto rellenado y el modelo usado.
    static func analyzeProduct(_ image: UIImage, base: GlowProduct, profile: CareProfile, key: String, model: String) async throws -> (GlowProduct, String) {
        do {
            return (try await productCall(image, base: base, profile: profile, key: key, model: model), model)
        } catch CoachError.http(let code, let body) where (code == 400 || code == 404) && body.contains("model") {
            let fallback = try await pickVisionModel(key: key)
            return (try await productCall(image, base: base, profile: profile, key: key, model: fallback), fallback)
        }
    }

    private static func productCall(_ image: UIImage, base: GlowProduct, profile: CareProfile, key: String, model: String) async throws -> GlowProduct {
        guard let url = GlowPhotos.resized(image, maxSide: 1024).jpegData(compressionQuality: 0.75).map({ "data:image/jpeg;base64," + $0.base64EncodedString() })
        else { throw CoachError.invalid("no se pudo preparar la foto") }
        let content: [[String: Any]] = [["type": "text", "text": productPrompt(profile)], ["type": "image_url", "image_url": ["url": url]]]
        let json = try await chatJSON(["model": model, "temperature": 0.3, "messages": [["role": "user", "content": content]]], key: key)
        var p = base
        let text = { (k: String, max: Int) in String(((json[k] as? String) ?? "").prefix(max)) }
        let list = { (k: String) in ((json[k] as? [Any]) ?? []).compactMap { $0 as? String }.prefix(6).map { String($0.prefix(200)) } }
        if !text("nombre", 80).isEmpty { p.name = text("nombre", 80) }
        if !text("marca", 60).isEmpty { p.brand = text("marca", 60) }
        if let kind = json["tipo"] as? String, Glow.productKinds.contains(where: { $0.id == kind }) { p.kind = kind }
        p.ingredients = list("ingredientes_clave")
        let verdict = (json["valoracion"] as? String)?.lowercased() ?? ""
        p.verdict = ["bien", "ajustar", "cambiar"].contains(verdict) ? verdict : "ajustar"
        p.reasons = list("motivos")
        p.howTo = text("como_usar", 400)
        p.change = text("recomendacion", 500)
        p.warning = text("aviso", 300)
        return p
    }

    /// Revisa la rutina completa (solo texto, sin fotos).
    static func reviewRoutine(_ products: [GlowProduct], profile: CareProfile, key: String, model: String) async throws -> RoutineReview {
        let list = products.map { "- \(ProgressStore.kind($0.kind).title): \($0.name.isEmpty ? "sin nombre" : $0.name)\($0.brand.isEmpty ? "" : " (\($0.brand))")\($0.ingredients.isEmpty ? "" : ". Ingredientes: \($0.ingredients.joined(separator: ", "))")" }
            .joined(separator: "\n")
        let prompt = """
        Eres un asesor de cuidado personal prudente. Perfil: \(profile.summary) Estos son los productos que usa:
        \(list)
        Revisa la rutina completa. Responde SOLO con JSON: {"resumen": "2 frases", "conflictos": ["productos o activos que no conviene usar juntos o a la vez"], \
        "faltan": ["tipos de producto que le faltan para su perfil"], "cambios": ["3 cambios concretos que más mejorarían su piel, pelo o barba"]}. \
        No recomiendes medicamentos con receta ni marcas inventadas. En español de España.
        """
        let json = try await chatJSON(["model": model, "temperature": 0.4, "response_format": ["type": "json_object"],
                                       "messages": [["role": "user", "content": prompt]]], key: key)
        let items = { (k: String) in ((json[k] as? [Any]) ?? []).compactMap { $0 as? String }.prefix(6).map { String($0.prefix(240)) } }
        return RoutineReview(summary: String(((json["resumen"] as? String) ?? "").prefix(500)),
                             conflicts: items("conflictos"), missing: items("faltan"), changes: items("cambios"))
    }

    /// Llama al chat de Groq y devuelve el primer objeto JSON de la respuesta.
    private static func chatJSON(_ body: [String: Any], key: String) async throws -> [String: Any] {
        var req = URLRequest(url: URL(string: "\(base)/chat/completions")!)
        req.httpMethod = "POST"
        req.timeoutInterval = 60
        req.setValue("Bearer \(key)", forHTTPHeaderField: "Authorization")
        req.setValue("application/json", forHTTPHeaderField: "Content-Type")
        req.httpBody = try JSONSerialization.data(withJSONObject: body)
        let (data, response) = try await URLSession.shared.data(for: req)
        let status = (response as? HTTPURLResponse)?.statusCode ?? 0
        guard status == 200 else { throw CoachError.http(status, String(data: data, encoding: .utf8) ?? "") }
        guard let json = try JSONSerialization.jsonObject(with: data) as? [String: Any],
              let choices = json["choices"] as? [[String: Any]],
              let message = choices.first?["message"] as? [String: Any],
              let text = message["content"] as? String,
              let start = text.firstIndex(of: "{"), let end = text.lastIndex(of: "}"),
              let parsed = try JSONSerialization.jsonObject(with: Data(text[start...end].utf8)) as? [String: Any]
        else { throw CoachError.invalid("formato desconocido") }
        return parsed
    }

    static func pickVisionModel(key: String) async throws -> String {
        var req = URLRequest(url: URL(string: "\(base)/models")!)
        req.setValue("Bearer \(key)", forHTTPHeaderField: "Authorization")
        let (data, response) = try await URLSession.shared.data(for: req)
        let status = (response as? HTTPURLResponse)?.statusCode ?? 0
        guard status == 200 else { throw CoachError.http(status, String(data: data, encoding: .utf8) ?? "") }
        let ids = ((try JSONSerialization.jsonObject(with: data) as? [String: Any])?["data"] as? [[String: Any]] ?? [])
            .compactMap { $0["id"] as? String }
        for preferred in ["llama-4-scout", "llama-4-maverick", "vision", "llama-4"] {
            if let id = ids.first(where: { $0.lowercased().contains(preferred) }) { return id }
        }
        throw CoachError.invalid("tu cuenta de Groq no tiene modelos que vean imágenes")
    }

    static func workout(_ ai: AISession, day: Int, focus: String) -> Workout {
        let byID = Dictionary(uniqueKeysWithValues: Exercises.library.map { ($0.id, $0) })
        let blocks = ai.blocks.compactMap { b in
            byID[b.id].map { WorkoutBlock(exercise: $0, sets: b.sets, reps: b.reps, seconds: b.seconds, rest: b.rest) }
        }
        return Workout(id: "plan-ai-\(day)", name: "\(ai.title) · IA", focus: focus, place: "Casa", minPhase: 0,
                       minutes: PlanEngine.estimate(blocks), notes: ai.notes.isEmpty ? nil : ai.notes, blocks: blocks)
    }
}

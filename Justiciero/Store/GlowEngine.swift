import Foundation
import UIKit

/// Revisión mensual de glow up: fotos, medidas, autoevaluación y la puntuación de ese momento.
struct GlowCheckin: Codable, Identifiable {
    var id = UUID()
    var date = Date.now
    /// Foto de cada pose (id de la pose → nombre del fichero en el dispositivo).
    var photos: [String: String] = [:]
    var heightCm: Double?
    var weightKg: Double?
    var waistCm: Double?
    var shouldersCm: Double?
    var chestCm: Double?
    var armCm: Double?
    /// Autoevaluación del 1 al 5 (id de la pregunta → nota).
    var ratings: [String: Int] = [:]
    var note = ""
    var score: GlowScore?
    var aiReport: GlowAIReport?
}

struct GlowScore: Codable, Equatable {
    var total: Int
    var pillars: [String: Int]
    var components: [String: Int]
}

struct GlowAIReport: Codable {
    var date = Date.now
    var summary: String
    var changes: [String]
    var next: [String]
}

/// Tu tipo de piel y de pelo, para que las recomendaciones de productos se ajusten a ti.
struct CareProfile: Codable, Equatable {
    var skin = "Normal"
    var skinConcerns: [String] = []
    var hair = "Liso"
    var hairConcerns: [String] = []

    var summary: String {
        "Piel \(skin.lowercased())\(skinConcerns.isEmpty ? "" : " (\(skinConcerns.joined(separator: ", ").lowercased()))"). "
            + "Pelo \(hair.lowercased())\(hairConcerns.isEmpty ? "" : " (\(hairConcerns.joined(separator: ", ").lowercased()))")."
    }
}

/// Producto de cuidado que usas, con el análisis de la IA si lo pediste.
struct GlowProduct: Codable, Identifiable {
    var id = UUID()
    var date = Date.now
    var kind = "otro"
    var name = ""
    var brand = ""
    var photo: String?
    var ingredients: [String] = []
    /// "bien", "ajustar" o "cambiar" (nil si no se ha analizado).
    var verdict: String?
    var reasons: [String] = []
    var howTo = ""
    var change = ""
    var warning = ""
}

struct RoutineReview: Codable {
    var date = Date.now
    var summary: String
    var conflicts: [String]
    var missing: [String]
    var changes: [String]
}

/// Puntuación de glow up: 0–100 por pilares de lo que depende de ti.
/// La misma lógica está en web/app.js (busca «GlowEngine»).
enum GlowEngine {
    static func rating(_ value: Int?) -> Int? {
        value.map { ($0 - 1) * 25 }
    }

    static func average(_ values: [Int?]) -> Int? {
        let known = values.compactMap { $0 }
        guard !known.isEmpty else { return nil }
        return Int((Double(known.reduce(0, +)) / Double(known.count)).rounded())
    }

    static func clamp(_ value: Double) -> Int {
        Int(min(100, max(0, value)).rounded())
    }

    /// Puntuación total ponderada de los pilares que se pueden calcular.
    static func total(_ pillars: [String: Int]) -> Int {
        var sum = 0.0, weights = 0.0
        for pillar in Glow.pillars {
            guard let value = pillars[pillar.id] else { continue }
            sum += Double(value * pillar.weight)
            weights += Double(pillar.weight)
        }
        return weights > 0 ? Int((sum / weights).rounded()) : 0
    }

    /// Hasta dónde puedes llegar en 90 días haciendo el plan.
    static func potential(_ score: GlowScore) -> Int {
        var pillars: [String: Int] = [:]
        for pillar in Glow.pillars {
            let value = Double(score.pillars[pillar.id] ?? 50)
            pillars[pillar.id] = Int((value + (100 - value) * pillar.gain).rounded())
        }
        return total(pillars)
    }

    /// Las palancas que más subirían la puntuación.
    static func levers(_ score: GlowScore, count: Int = 3) -> [GlowLever] {
        let pillarSize = Dictionary(grouping: Glow.levers, by: \.pillar).mapValues(\.count)
        let weight = Dictionary(uniqueKeysWithValues: Glow.pillars.map { ($0.id, $0.weight) })
        return Glow.levers
            .compactMap { lever -> (GlowLever, Double)? in
                guard let value = score.components[lever.id] else { return nil }
                let impact = Double(100 - value) * Double(weight[lever.pillar] ?? 0) / Double(pillarSize[lever.pillar] ?? 1)
                return impact > 0 ? (lever, impact) : nil
            }
            .sorted { $0.1 > $1.1 }
            .prefix(count)
            .map(\.0)
    }

    static func label(_ total: Int) -> String {
        switch total {
        case ..<40: "Arrancando"
        case ..<60: "En marcha"
        case ..<75: "Buen nivel"
        case ..<90: "Glow up avanzado"
        default: "Versión élite"
        }
    }
}

extension ProgressStore {
    var glowActive: Bool { state.glowStart != nil }

    /// Última revisión hasta esa fecha.
    func lastCheckin(before date: Date = .now) -> GlowCheckin? {
        state.glowCheckins.filter { $0.date <= date }.max { $0.date < $1.date }
    }

    /// Día en que toca la próxima revisión.
    var nextGlowReview: Date? {
        guard glowActive else { return nil }
        guard let last = lastCheckin() else { return Calendar.current.startOfDay(for: .now) }
        return Calendar.current.date(byAdding: .day, value: Glow.interval, to: Calendar.current.startOfDay(for: last.date))
    }

    func glowReviewDue(on date: Date = .now) -> Bool {
        guard let next = nextGlowReview else { return false }
        let day = Calendar.current.startOfDay(for: date)
        return day >= next && !state.glowCheckins.contains { Calendar.current.isDate($0.date, inSameDayAs: date) }
    }

    func startGlow() {
        if state.glowStart == nil { state.glowStart = .now }
    }

    /// Días del periodo de 28 días que acaba en `date`, sin contar los anteriores a `from`.
    private func window(ending date: Date, from start: Date?) -> [Date] {
        let calendar = Calendar.current
        let first = start.map { calendar.startOfDay(for: $0) }
        return (0..<28).compactMap { calendar.date(byAdding: .day, value: -$0, to: date) }
            .filter { first == nil || calendar.startOfDay(for: $0) >= first! }
    }

    private func ratio(_ days: [Date], minimum: Int, _ done: (Date) -> Bool) -> Int? {
        guard days.count >= minimum else { return nil }
        return GlowEngine.clamp(Double(days.filter(done).count) / Double(days.count) * 100)
    }

    private func logged(_ id: String, on date: Date) -> Bool {
        (state.habitLog[Self.dayKey(date)] ?? []).contains(id)
    }

    /// Calcula la puntuación con los datos hasta esa fecha y la revisión indicada (o la última).
    func glowScore(at date: Date = .now, checkin: GlowCheckin? = nil) -> GlowScore {
        let c = checkin ?? lastCheckin(before: date)
        let r = c?.ratings ?? [:]
        var comp: [String: Int] = [:]

        // Físico
        let height = c?.heightCm ?? state.trainingPlan.map { Double($0.heightCm) }
        if let waist = c?.waistCm, let height, height > 0 {
            let whtr = waist / height
            comp["cintura"] = whtr < 0.4 ? 85 : GlowEngine.clamp(100 - max(0, whtr - 0.45) * 400)
        }
        if let shoulders = c?.shouldersCm, let waist = c?.waistCm, waist > 0 {
            comp["forma"] = GlowEngine.clamp((shoulders / waist - 1.1) / 0.5 * 100)
        }
        if let test = state.tests.filter({ $0.date <= date }).last {
            let parts = [Double(test.pushups) / 40, Double(test.plankSeconds) / 120, Double(test.burpees) / 20, Double(test.squats) / 50]
            comp["test"] = GlowEngine.clamp(parts.map { min(1, $0) }.reduce(0, +) / Double(parts.count) * 100)
        }
        if let plan = state.trainingPlan {
            let days = window(ending: date, from: plan.start).filter { PlanEngine.session(plan, on: $0) != nil }
            if window(ending: date, from: plan.start).count >= 7, !days.isEmpty {
                comp["constancia"] = GlowEngine.clamp(Double(days.filter { planDone(on: $0) }.count) / Double(days.count) * 100)
            }
        } else {
            let since = Calendar.current.date(byAdding: .day, value: -27, to: date) ?? date
            let count = state.workouts.filter { $0.date >= since && $0.date <= date }.count
            if count > 0 { comp["constancia"] = GlowEngine.clamp(Double(count) / 12 * 100) }
        }

        // Hábitos
        let habitDays = window(ending: date, from: state.profile.startDate)
        if habitDays.count >= 3 {
            let progress = habitDays.map { day -> Double in
                let p = habitProgress(on: day)
                return p.total > 0 ? min(1, Double(p.done) / Double(p.total)) : 0
            }
            comp["dia"] = GlowEngine.clamp(progress.reduce(0, +) / Double(progress.count) * 100)
            comp["sueno"] = ratio(habitDays, minimum: 3) { logged("dormir", on: $0) }
            comp["mente"] = ratio(habitDays, minimum: 3) { logged("kind:mental", on: $0) }
        }
        let rebootDays = habitDays.compactMap { rebootStatus(on: $0) }
        if !rebootDays.isEmpty {
            comp["reinicio"] = GlowEngine.clamp(Double(rebootDays.filter { $0 }.count) / Double(rebootDays.count) * 100)
        }

        // Cuidado, imagen y mente: autoevaluación y rutinas desde que empezaste el glow up
        let glowDays = window(ending: date, from: state.glowStart)
        let skin = ratio(glowDays, minimum: 7) { logged("glow-piel-am", on: $0) && logged("glow-piel-pm", on: $0) }
        let night = ratio(glowDays, minimum: 7) { logged("glow-piel-pm", on: $0) }
        let posture = ratio(glowDays, minimum: 7) { logged("glow-postura", on: $0) }
        let sundays = glowDays.filter { Calendar.current.component(.weekday, from: $0) == 1 }
        let weekly = sundays.isEmpty || glowDays.count < 7 ? nil : ratio(sundays, minimum: 1) { logged("glow-cuidado", on: $0) }
        comp["piel"] = GlowEngine.average([GlowEngine.rating(r["piel"]), skin])
        comp["pelo"] = GlowEngine.average([GlowEngine.rating(r["pelo"]), weekly])
        comp["sonrisa"] = GlowEngine.average([GlowEngine.rating(r["sonrisa"]), night])
        comp["estilo"] = GlowEngine.rating(r["estilo"])
        comp["postura"] = GlowEngine.average([GlowEngine.rating(r["postura"]), posture])
        comp["animo"] = GlowEngine.average([GlowEngine.rating(r["energia"]), GlowEngine.rating(r["confianza"])])

        var pillars: [String: Int] = [:]
        for pillar in Glow.pillars {
            let ids = Glow.levers.filter { $0.pillar == pillar.id }.map(\.id)
            if let value = GlowEngine.average(ids.map { comp[$0] }) { pillars[pillar.id] = value }
        }
        return GlowScore(total: GlowEngine.total(pillars), pillars: pillars, components: comp)
    }

    func saveCheckin(_ checkin: GlowCheckin) {
        var checkin = checkin
        startGlow()
        checkin.score = glowScore(at: checkin.date, checkin: checkin)
        state.glowCheckins.removeAll { $0.id == checkin.id }
        state.glowCheckins.append(checkin)
        state.glowCheckins.sort { $0.date < $1.date }
        if let kg = checkin.weightKg { addWeight(kg) }
        state.habitLog[Self.dayKey(checkin.date), default: []].insert("glow-revision")
        markActive()
    }

    func deleteCheckin(_ checkin: GlowCheckin) {
        checkin.photos.values.forEach(GlowPhotos.delete)
        state.glowCheckins.removeAll { $0.id == checkin.id }
    }

    // MARK: Productos

    func saveProduct(_ product: GlowProduct) {
        if let i = state.products.firstIndex(where: { $0.id == product.id }) {
            if let old = state.products[i].photo, old != product.photo { GlowPhotos.delete(old) }
            state.products[i] = product
        } else {
            state.products.append(product)
        }
        state.routineReview = nil
    }

    func deleteProduct(_ product: GlowProduct) {
        if let photo = product.photo { GlowPhotos.delete(photo) }
        state.products.removeAll { $0.id == product.id }
        state.routineReview = nil
    }

    static func kind(_ id: String) -> GlowProductKind {
        Glow.productKinds.first { $0.id == id } ?? Glow.productKinds[Glow.productKinds.count - 1]
    }

    /// Productos de un momento de la rutina, en el orden en que se aplican.
    func routine(_ slot: String) -> [GlowProduct] {
        state.products.filter { Self.kind($0.kind).slots.contains(slot) }.sorted { Self.kind($0.kind).order < Self.kind($1.kind).order }
    }

    /// Tipos básicos que todavía no tienes.
    var missingEssentials: [GlowProductKind] {
        Glow.essentials.filter { id in !state.products.contains { $0.kind == id } }.map(Self.kind)
    }

    func setAIReport(_ report: GlowAIReport, for id: UUID) {
        guard let i = state.glowCheckins.firstIndex(where: { $0.id == id }) else { return }
        state.glowCheckins[i].aiReport = report
    }
}

/// Fotos del glow up, guardadas solo en el dispositivo (carpeta Documentos/glow).
enum GlowPhotos {
    private static var folder: URL {
        let url = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0].appendingPathComponent("glow")
        try? FileManager.default.createDirectory(at: url, withIntermediateDirectories: true)
        return url
    }

    /// Guarda la foto reducida a 1600 px y devuelve su nombre.
    static func save(_ image: UIImage) -> String? {
        let name = UUID().uuidString + ".jpg"
        guard let data = resized(image, maxSide: 1600).jpegData(compressionQuality: 0.82) else { return nil }
        do {
            try data.write(to: folder.appendingPathComponent(name), options: [.atomic, .completeFileProtection])
            return name
        } catch {
            return nil
        }
    }

    static func load(_ name: String) -> UIImage? {
        UIImage(contentsOfFile: folder.appendingPathComponent(name).path)
    }

    static func delete(_ name: String) {
        try? FileManager.default.removeItem(at: folder.appendingPathComponent(name))
    }

    static func deleteAll() {
        try? FileManager.default.removeItem(at: folder)
    }

    static func resized(_ image: UIImage, maxSide: CGFloat) -> UIImage {
        let side = max(image.size.width, image.size.height)
        guard side > maxSide else { return image }
        let scale = maxSide / side
        let size = CGSize(width: image.size.width * scale, height: image.size.height * scale)
        return UIGraphicsImageRenderer(size: size).image { _ in image.draw(in: CGRect(origin: .zero, size: size)) }
    }
}

import Foundation
import SwiftUI

struct Profile: Codable {
    var alias: String = ""
    var isAdult: Bool = true
    var onboarded: Bool = false
    var startDate: Date = .now
    var contactName: String = ""
    var contactPhone: String = ""
}

struct FitnessTest: Codable, Identifiable {
    var id = UUID()
    var date: Date = .now
    var pushups: Int
    var squats: Int
    var plankSeconds: Int
    var burpees: Int
    /// Minutos para correr 5 km (nil si aún no puedes o no lo has medido).
    var run5kMinutes: Int?
}

struct WorkoutLog: Codable, Identifiable {
    var id = UUID()
    var date: Date = .now
    var workoutID: String
    var name: String
    var minutes: Int
    /// Cómo te resultó: 1 fácil, 2 bien, 3 muy duro (nil si no lo dijiste).
    var feel: Int?
}

enum JournalKind: String, Codable, CaseIterable, Identifiable {
    case entrenamiento, salida, observacion, estudio, voluntariado, reflexion

    var id: String { rawValue }

    var label: String {
        switch self {
        case .entrenamiento: "Entrenamiento"
        case .salida: "Salida nocturna"
        case .observacion: "Observación"
        case .estudio: "Estudio"
        case .voluntariado: "Voluntariado"
        case .reflexion: "Reflexión"
        }
    }

    var icon: String {
        switch self {
        case .entrenamiento: "figure.run"
        case .salida: "moon.fill"
        case .observacion: "eye.fill"
        case .estudio: "book.fill"
        case .voluntariado: "heart.fill"
        case .reflexion: "pencil.and.outline"
        }
    }
}

struct JournalEntry: Codable, Identifiable {
    var id = UUID()
    var date: Date = .now
    var kind: JournalKind
    var title: String
    var notes: String
    var mood: Int = 3
}

struct AppState: Codable {
    var profile = Profile()
    var xp = 0
    var completedTasks: Set<String> = []
    var completedLessons: Set<String> = []
    var scenarioBest: [String: Int] = [:]
    var kimBest = 0
    var kimGames = 0
    var workouts: [WorkoutLog] = []
    var tests: [FitnessTest] = []
    var journal: [JournalEntry] = []
    var activeDays: Set<String> = []
    /// Clases completadas por cinturón (clave: id del cinturón).
    var dojoClasses: [String: Int] = [:]
    /// Puntos del examen marcados ("idCinturón-índice").
    var dojoExam: Set<String> = []
    /// Cinturones obtenidos.
    var dojoBelts: Set<Int> = []
    /// Tareas del plan diario hechas cada día ("yyyy-MM-dd" → ids y "kind:<tipo>").
    var habitLog: [String: Set<String>] = [:]
    /// Check-in de reinicio de cada día ("yyyy-MM-dd" → true si fue un día libre, false si hubo recaída).
    var rebootLog: [String: Bool] = [:]
    /// Fin de la semana de reinicio activa (nil si no está activa).
    var rebootUntil: Date?
    /// Respuestas del cuestionario del plan personalizado (nil si aún no lo has creado).
    var trainingPlan: PlanAnswers?
    var weights: [WeightEntry] = []
    /// Sesiones adaptadas por el entrenador IA (clave: día "20261110").
    var aiSessions: [String: AISession] = [:]
    /// Inicio del glow up (nil si no lo has empezado) y revisiones mensuales.
    var glowStart: Date?
    var glowCheckins: [GlowCheckin] = []
    /// Último entreno con el que se mostró (o descartó) la sugerencia de cambiar de nivel.
    var levelSuggestionSeen: String?
    /// Tipo de piel y pelo, productos que usas y la última revisión de tu rutina.
    var careProfile: CareProfile?
    var products: [GlowProduct] = []
    var routineReview: RoutineReview?
    /// Conversación con Oráculo, resúmenes de sesiones y lo que quieres que sepa de ti.
    var oracleMessages: [OracleMessage] = []
    var oracleNotes: [OracleNote] = []
    var oracleAbout = ""
    /// Programa de Oráculo, sesión del programa, notas del caso, ánimo por sesión y cuestionarios.
    var oracleProgram: String?
    var oracleStep = 0
    var oracleCase = ""
    var oracleMoods: [OracleMood] = []
    var oracleTests: [OracleTest] = []
    var oracleSessionMood: Int?

    init() {}

    // Decodificación tolerante: si en una versión nueva se añaden campos,
    // el progreso guardado con la versión anterior se sigue cargando.
    init(from decoder: Decoder) throws {
        let c = try decoder.container(keyedBy: CodingKeys.self)
        profile = try c.decodeIfPresent(Profile.self, forKey: .profile) ?? Profile()
        xp = try c.decodeIfPresent(Int.self, forKey: .xp) ?? 0
        completedTasks = try c.decodeIfPresent(Set<String>.self, forKey: .completedTasks) ?? []
        completedLessons = try c.decodeIfPresent(Set<String>.self, forKey: .completedLessons) ?? []
        scenarioBest = try c.decodeIfPresent([String: Int].self, forKey: .scenarioBest) ?? [:]
        kimBest = try c.decodeIfPresent(Int.self, forKey: .kimBest) ?? 0
        kimGames = try c.decodeIfPresent(Int.self, forKey: .kimGames) ?? 0
        workouts = try c.decodeIfPresent([WorkoutLog].self, forKey: .workouts) ?? []
        tests = try c.decodeIfPresent([FitnessTest].self, forKey: .tests) ?? []
        journal = try c.decodeIfPresent([JournalEntry].self, forKey: .journal) ?? []
        activeDays = try c.decodeIfPresent(Set<String>.self, forKey: .activeDays) ?? []
        dojoClasses = try c.decodeIfPresent([String: Int].self, forKey: .dojoClasses) ?? [:]
        dojoExam = try c.decodeIfPresent(Set<String>.self, forKey: .dojoExam) ?? []
        dojoBelts = try c.decodeIfPresent(Set<Int>.self, forKey: .dojoBelts) ?? []
        habitLog = try c.decodeIfPresent([String: Set<String>].self, forKey: .habitLog) ?? [:]
        rebootLog = try c.decodeIfPresent([String: Bool].self, forKey: .rebootLog) ?? [:]
        rebootUntil = try c.decodeIfPresent(Date.self, forKey: .rebootUntil)
        trainingPlan = try? c.decodeIfPresent(PlanAnswers.self, forKey: .trainingPlan)
        weights = try c.decodeIfPresent([WeightEntry].self, forKey: .weights) ?? []
        aiSessions = (try? c.decodeIfPresent([String: AISession].self, forKey: .aiSessions)) ?? [:]
        glowStart = try c.decodeIfPresent(Date.self, forKey: .glowStart)
        glowCheckins = (try? c.decodeIfPresent([GlowCheckin].self, forKey: .glowCheckins)) ?? []
        levelSuggestionSeen = try c.decodeIfPresent(String.self, forKey: .levelSuggestionSeen)
        careProfile = try? c.decodeIfPresent(CareProfile.self, forKey: .careProfile)
        products = (try? c.decodeIfPresent([GlowProduct].self, forKey: .products)) ?? []
        routineReview = try? c.decodeIfPresent(RoutineReview.self, forKey: .routineReview)
        oracleMessages = (try? c.decodeIfPresent([OracleMessage].self, forKey: .oracleMessages)) ?? []
        oracleNotes = (try? c.decodeIfPresent([OracleNote].self, forKey: .oracleNotes)) ?? []
        oracleAbout = (try? c.decodeIfPresent(String.self, forKey: .oracleAbout)) ?? ""
        oracleProgram = try? c.decodeIfPresent(String.self, forKey: .oracleProgram)
        oracleStep = (try? c.decodeIfPresent(Int.self, forKey: .oracleStep)) ?? 0
        oracleCase = (try? c.decodeIfPresent(String.self, forKey: .oracleCase)) ?? ""
        oracleMoods = (try? c.decodeIfPresent([OracleMood].self, forKey: .oracleMoods)) ?? []
        oracleTests = (try? c.decodeIfPresent([OracleTest].self, forKey: .oracleTests)) ?? []
        oracleSessionMood = try? c.decodeIfPresent(Int.self, forKey: .oracleSessionMood)
    }
}

enum XP {
    static let task = 20
    static let lesson = 15
    static let workout = 30
    static let scenarioPerPoint = 10
    static let test = 25
    static let journal = 5
    static let dojoClass = 40
    static let mental = 15
    static let belt = 150
}

final class ProgressStore: ObservableObject {
    @Published var state: AppState {
        didSet { save() }
    }

    private static var fileURL: URL {
        FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]
            .appendingPathComponent("justiciero.json")
    }

    init() {
        if let data = try? Data(contentsOf: Self.fileURL),
           let decoded = try? JSONDecoder().decode(AppState.self, from: data) {
            state = decoded
        } else {
            state = AppState()
        }
    }

    private func save() {
        do {
            let data = try JSONEncoder().encode(state)
            try data.write(to: Self.fileURL, options: .atomic)
        } catch {
            print("No se pudo guardar el progreso: \(error)")
        }
    }

    func reset() {
        GlowPhotos.deleteAll()
        state = AppState()
        UserDefaults.standard.removeObject(forKey: "plan.prompted")
    }

    // MARK: Actividad y racha

    private static let dayFormatter: DateFormatter = {
        let f = DateFormatter()
        f.dateFormat = "yyyy-MM-dd"
        return f
    }()

    func markActive(_ date: Date = .now) {
        state.activeDays.insert(Self.dayFormatter.string(from: date))
    }

    var streak: Int {
        let calendar = Calendar.current
        var day = Date.now
        // Si hoy aún no has hecho nada, la racha cuenta hasta ayer.
        if !state.activeDays.contains(Self.dayFormatter.string(from: day)) {
            day = calendar.date(byAdding: .day, value: -1, to: day) ?? day
        }
        var count = 0
        while state.activeDays.contains(Self.dayFormatter.string(from: day)) {
            count += 1
            guard let previous = calendar.date(byAdding: .day, value: -1, to: day) else { break }
            day = previous
        }
        return count
    }

    var daysSinceStart: Int {
        let start = Calendar.current.startOfDay(for: state.profile.startDate)
        let today = Calendar.current.startOfDay(for: .now)
        return max(0, Calendar.current.dateComponents([.day], from: start, to: today).day ?? 0)
    }

    var programWeek: Int { daysSinceStart / 7 + 1 }

    // MARK: Rango

    var rank: Rank { Rank.forXP(state.xp) }

    var rankProgress: Double {
        guard let next = Rank.next(after: rank) else { return 1 }
        return Double(state.xp - rank.minXP) / Double(next.minXP - rank.minXP)
    }

    // MARK: Programa

    func isDone(_ task: ProgramTask) -> Bool {
        state.completedTasks.contains(task.id)
    }

    func toggle(_ task: ProgramTask) {
        if state.completedTasks.contains(task.id) {
            state.completedTasks.remove(task.id)
            state.xp = max(0, state.xp - XP.task)
        } else {
            state.completedTasks.insert(task.id)
            state.xp += XP.task
            markActive()
            markHabit(task.id.hasPrefix("r-") ? .ruta : .mision)
        }
    }

    func completion(of phase: Phase) -> Double {
        guard !phase.tasks.isEmpty else { return 0 }
        let done = phase.tasks.filter { state.completedTasks.contains($0.id) }.count
        return Double(done) / Double(phase.tasks.count)
    }

    /// Una fase se desbloquea al completar el 80 % de la anterior.
    func isUnlocked(_ phase: Phase) -> Bool {
        guard phase.id > 0, let previous = Phase.all.first(where: { $0.id == phase.id - 1 }) else { return true }
        return isUnlocked(previous) && completion(of: previous) >= 0.8
    }

    var currentPhase: Phase {
        Phase.all.last(where: { isUnlocked($0) }) ?? Phase.all[0]
    }

    /// Siguientes tareas pendientes de la fase actual, priorizando las de semanas anteriores.
    func nextTasks(limit: Int = 3) -> [ProgramTask] {
        Array(currentPhase.tasks.filter { !isDone($0) }.sorted { $0.week < $1.week }.prefix(limit))
    }

    // MARK: Academia

    func isLearned(_ lesson: Lesson) -> Bool {
        state.completedLessons.contains(lesson.id)
    }

    func completeLesson(_ lesson: Lesson) {
        guard !state.completedLessons.contains(lesson.id) else { return }
        state.completedLessons.insert(lesson.id)
        state.xp += XP.lesson
        markActive()
        markHabit(.leccion)
    }

    func learnedCount(in module: SkillModule) -> Int {
        module.lessons.filter { state.completedLessons.contains($0.id) }.count
    }

    /// Registra la puntuación de un escenario. Solo da XP por mejorar tu mejor marca.
    @discardableResult
    func recordScenario(_ scenario: Scenario, score: Int) -> Int {
        let best = state.scenarioBest[scenario.id] ?? 0
        markActive()
        markHabit(.escenario)
        guard score > best else {
            if state.scenarioBest[scenario.id] == nil { state.scenarioBest[scenario.id] = score }
            return 0
        }
        state.scenarioBest[scenario.id] = score
        let gained = (score - best) * XP.scenarioPerPoint
        state.xp += gained
        return gained
    }

    var optimalScenarios: Int {
        state.scenarioBest.values.filter { $0 == 2 }.count
    }

    @discardableResult
    func recordKim(percent: Int) -> Int {
        state.kimGames += 1
        state.kimBest = max(state.kimBest, percent)
        let gained = percent / 5
        state.xp += gained
        markActive()
        markHabit(.kim)
        return gained
    }

    // MARK: Entreno

    func logWorkout(_ workout: Workout, minutes: Int, feel: Int? = nil) {
        state.workouts.insert(WorkoutLog(workoutID: workout.id, name: workout.name, minutes: minutes, feel: feel), at: 0)
        state.xp += XP.workout
        markActive()
        // Solo las sesiones del plan cuentan como el entreno del día; la postura marca su rutina.
        if workout.id.hasPrefix("plan-") { markHabit(.entreno) }
        if workout.id == Workout.postura.id { state.habitLog[Self.dayKey(.now), default: []].insert(Glow.posture.id) }
    }

    /// Guarda cómo te resultó el último registro de ese entreno.
    func setFeel(_ feel: Int, for workout: Workout) {
        guard let i = state.workouts.firstIndex(where: { $0.workoutID == workout.id }) else { return }
        state.workouts[i].feel = feel
    }

    enum LevelSuggestion { case up, down }

    /// Sugiere subir de nivel tras 3 sesiones del plan fáciles seguidas, o bajar tras 2 muy duras.
    var levelSuggestion: LevelSuggestion? {
        guard let plan = state.trainingPlan else { return nil }
        let rated = state.workouts.filter { $0.workoutID.hasPrefix("plan-") && $0.feel != nil }
        guard let newest = rated.first, newest.id.uuidString != state.levelSuggestionSeen else { return nil }
        if plan.level < 3, rated.count >= 3, rated.prefix(3).allSatisfy({ $0.feel == 1 }) { return .up }
        if plan.level > 0, rated.count >= 2, rated.prefix(2).allSatisfy({ $0.feel == 3 }) { return .down }
        return nil
    }

    func dismissLevelSuggestion(apply: Bool) {
        if apply, let suggestion = levelSuggestion { adjustLevel(suggestion == .up ? 1 : -1) }
        state.levelSuggestionSeen = state.workouts.first { $0.workoutID.hasPrefix("plan-") && $0.feel != nil }?.id.uuidString
    }

    /// Entrenos registrados en cada una de las últimas semanas (de la más antigua a la actual).
    struct WeekStat: Identifiable {
        let start: Date
        let count: Int
        let minutes: Int
        var id: Date { start }
    }

    func weeklyWorkouts(weeks: Int = 8) -> [WeekStat] {
        let calendar = Calendar.current
        guard let thisWeek = currentWeekDays.first else { return [] }
        return (0..<weeks).reversed().compactMap { back in
            guard let start = calendar.date(byAdding: .day, value: -7 * back, to: thisWeek),
                  let end = calendar.date(byAdding: .day, value: 7, to: start) else { return nil }
            let logs = state.workouts.filter { $0.date >= start && $0.date < end }
            return WeekStat(start: start, count: logs.count, minutes: logs.reduce(0) { $0 + $1.minutes })
        }
    }

    func doneToday(_ workout: Workout) -> Bool {
        state.workouts.contains { $0.workoutID == workout.id && Calendar.current.isDateInToday($0.date) }
    }

    var workoutsThisWeek: Int {
        guard let weekStart = Calendar.current.dateInterval(of: .weekOfYear, for: .now)?.start else { return 0 }
        return state.workouts.filter { $0.date >= weekStart }.count
    }

    func addTest(_ test: FitnessTest) {
        state.tests.append(test)
        state.tests.sort { $0.date < $1.date }
        state.xp += XP.test
        markActive()
        markHabit(.test)
    }

    // MARK: Dojo

    func classesDone(_ belt: Belt) -> Int {
        state.dojoClasses[String(belt.id)] ?? 0
    }

    func hasBelt(_ belt: Belt) -> Bool {
        state.dojoBelts.contains(belt.id)
    }

    /// Un cinturón se desbloquea al obtener el anterior.
    func isUnlocked(_ belt: Belt) -> Bool {
        belt.id == 0 || state.dojoBelts.contains(belt.id - 1)
    }

    /// Cinturón en el que estás entrenando ahora.
    var currentBelt: Belt {
        Belt.all.first(where: { !hasBelt($0) }) ?? Belt.all[Belt.all.count - 1]
    }

    func logDojoClass(_ belt: Belt) {
        state.dojoClasses[String(belt.id), default: 0] += 1
        state.xp += XP.dojoClass
        markActive()
        markHabit(.dojo)
    }

    func isExamChecked(_ belt: Belt, _ index: Int) -> Bool {
        state.dojoExam.contains("\(belt.id)-\(index)")
    }

    func toggleExam(_ belt: Belt, _ index: Int) {
        let key = "\(belt.id)-\(index)"
        if state.dojoExam.contains(key) { state.dojoExam.remove(key) } else { state.dojoExam.insert(key) }
    }

    func canEarn(_ belt: Belt) -> Bool {
        !hasBelt(belt) && isUnlocked(belt) && classesDone(belt) >= belt.minClasses
            && belt.exam.indices.allSatisfy { isExamChecked(belt, $0) }
    }

    func earn(_ belt: Belt) {
        guard canEarn(belt) else { return }
        state.dojoBelts.insert(belt.id)
        state.xp += XP.belt
        markActive()
    }

    // MARK: Entrenamiento mental

    /// Práctica guiada que toca hoy (rota cada día).
    var practiceOfTheDay: MentalPractice {
        let day = Calendar.current.ordinality(of: .day, in: .era, for: .now) ?? 0
        return Mind.practices[day % Mind.practices.count]
    }

    func completePractice(_ practice: MentalPractice) {
        state.xp += XP.mental
        markActive()
        markHabit(.mental)
    }

    // MARK: Plan personalizado

    func setPlan(_ answers: PlanAnswers) {
        var answers = answers
        answers.start = .now
        state.trainingPlan = answers
        if state.weights.last.map({ abs($0.kg - answers.weightKg) > 0.05 }) ?? true {
            state.weights.append(WeightEntry(kg: answers.weightKg))
        }
    }

    /// Sube o baja el nivel del plan sin reiniciar las semanas.
    func adjustLevel(_ delta: Int) {
        guard var answers = state.trainingPlan else { return }
        answers.level = min(3, max(0, answers.level + delta))
        state.trainingPlan = answers
    }

    /// Empieza un ciclo nuevo de 12 semanas un nivel más arriba.
    func startNextCycle() {
        guard var answers = state.trainingPlan else { return }
        answers.level = min(3, answers.level + 1)
        answers.start = .now
        state.trainingPlan = answers
    }

    func deletePlan() {
        state.trainingPlan = nil
    }

    /// Sesión del plan para ese día (la adaptada por la IA si la hay), o nil si toca descanso.
    func planSession(on date: Date = .now) -> Workout? {
        guard let answers = state.trainingPlan, let session = PlanEngine.session(answers, on: date) else { return nil }
        let day = PlanEngine.dayNumber(date)
        if let ai = state.aiSessions[String(day)] { return GroqCoach.workout(ai, day: day, focus: session.focus) }
        return session
    }

    /// Sesión original del plan (sin la adaptación de la IA).
    func originalPlanSession(on date: Date = .now) -> Workout? {
        state.trainingPlan.flatMap { PlanEngine.session($0, on: date) }
    }

    func setAISession(_ session: AISession, on date: Date = .now) {
        state.aiSessions[String(PlanEngine.dayNumber(date))] = session
    }

    func clearAISession(on date: Date = .now) {
        state.aiSessions[String(PlanEngine.dayNumber(date))] = nil
    }

    /// Busca un entreno por id, incluidas las sesiones generadas del plan.
    func workout(id: String?) -> Workout? {
        guard let id else { return nil }
        if let workout = Workout.all.first(where: { $0.id == id }) { return workout }
        guard let answers = state.trainingPlan else { return nil }
        if id.hasPrefix("plan-ai-"), let day = Int(id.dropFirst(8)), let ai = state.aiSessions[String(day)] {
            return GroqCoach.workout(ai, day: day, focus: "Adaptada por tu entrenador IA")
        }
        return PlanEngine.workout(id: id, answers: answers)
    }

    var planWeek: Int {
        state.trainingPlan.map { PlanEngine.week($0, on: .now) } ?? 0
    }

    func isLogged(_ workout: Workout) -> Bool {
        state.workouts.contains { $0.workoutID == workout.id }
    }

    /// Día del plan al que pertenece un entreno registrado ("plan-d20261110-A" o "plan-ai-20261110").
    private static func planDay(_ id: String) -> String? {
        if id.hasPrefix("plan-ai-") { return String(id.dropFirst(8)) }
        let parts = id.split(separator: "-")
        guard parts.count == 3, parts[0] == "plan", parts[1].hasPrefix("d") else { return nil }
        return String(parts[1].dropFirst())
    }

    /// Días de entreno del plan completados.
    var planSessionsDone: Int {
        Set(state.workouts.compactMap { Self.planDay($0.workoutID) }).count
    }

    func planDone(on date: Date) -> Bool {
        let day = String(PlanEngine.dayNumber(date))
        return state.workouts.contains { Self.planDay($0.workoutID) == day }
    }

    var currentWeight: Double? {
        state.weights.last?.kg ?? state.trainingPlan?.weightKg
    }

    func addWeight(_ kg: Double) {
        state.weights.append(WeightEntry(kg: kg))
        state.weights.sort { $0.date < $1.date }
        markActive()
    }

    // MARK: Reinicio

    /// Lección que toca: durante la semana de reinicio, primero las del módulo de reinicio.
    var nextLesson: (SkillModule, Lesson)? {
        let modules = isRebootActive()
            ? SkillModule.all.filter { $0.id == "reinicio" } + SkillModule.all.filter { $0.id != "reinicio" }
            : SkillModule.all
        for module in modules {
            if let lesson = module.lessons.first(where: { !isLearned($0) }) { return (module, lesson) }
        }
        return nil
    }

    func isRebootActive(on date: Date = .now) -> Bool {
        guard let until = state.rebootUntil else { return false }
        let start = Calendar.current.date(byAdding: .day, value: -Reboot.length, to: until) ?? until
        return date >= Calendar.current.startOfDay(for: start) && date < until
    }

    /// Días que quedan de la semana de reinicio (contando hoy).
    var rebootDaysLeft: Int {
        guard let until = state.rebootUntil, isRebootActive() else { return 0 }
        return max(1, Calendar.current.dateComponents([.day], from: Calendar.current.startOfDay(for: .now), to: until).day ?? 0)
    }

    func startReboot() {
        let today = Calendar.current.startOfDay(for: .now)
        state.rebootUntil = Calendar.current.date(byAdding: .day, value: Reboot.length, to: today)
    }

    func stopReboot() {
        state.rebootUntil = nil
    }

    func rebootStatus(on date: Date = .now) -> Bool? {
        state.rebootLog[Self.dayKey(date)]
    }

    /// Registra el check-in de hoy: día libre o recaída. Las dos respuestas cuentan como hábito cumplido:
    /// lo que se entrena es la sinceridad y volver a empezar.
    func checkInReboot(clean: Bool) {
        let first = state.rebootLog[Self.dayKey(.now)] == nil
        state.rebootLog[Self.dayKey(.now)] = clean
        if first { state.xp += XP.mental }
        markActive()
        markHabit(.reinicio)
    }

    /// Días libres seguidos hasta hoy (si hoy aún no has hecho el check-in, cuenta hasta ayer).
    var rebootStreak: Int {
        let calendar = Calendar.current
        var day = Date.now
        if rebootStatus(on: day) == nil { day = calendar.date(byAdding: .day, value: -1, to: day) ?? day }
        var count = 0
        while rebootStatus(on: day) == true {
            count += 1
            guard let previous = calendar.date(byAdding: .day, value: -1, to: day) else { break }
            day = previous
        }
        return count
    }

    var bestRebootStreak: Int {
        let calendar = Calendar.current
        let days = state.rebootLog.filter { $0.value }.keys.compactMap { Self.dayFormatter.date(from: $0) }.sorted()
        var best = 0, run = 0
        var previous: Date?
        for day in days {
            if let previous, calendar.dateComponents([.day], from: previous, to: day).day == 1 { run += 1 } else { run = 1 }
            best = max(best, run)
            previous = day
        }
        return best
    }

    /// Últimos 28 días, del más antiguo a hoy.
    var rebootCalendar: [Date] {
        let today = Calendar.current.startOfDay(for: .now)
        return (0..<28).reversed().compactMap { Calendar.current.date(byAdding: .day, value: -$0, to: today) }
    }

    // MARK: Plan diario

    static func dayKey(_ date: Date) -> String { dayFormatter.string(from: date) }

    /// Tareas del día según la fase actual y el día de la semana (lunes = 0).
    func plan(for date: Date = .now) -> [HabitItem] {
        let weekday = Calendar.current.component(.weekday, from: date) // 1 = domingo
        let index = (weekday + 5) % 7
        let phase = currentPhase.id
        var items: [HabitItem]
        if isRebootActive(on: date) {
            items = Habits.daily + Reboot.daily + Reboot.week.days[index]
        } else {
            let template = Habits.weeks.last(where: { $0.minPhase <= phase }) ?? Habits.weeks[0]
            items = Habits.daily + template.days[index]
        }
        // El entreno físico del día siempre sale del plan personalizado.
        items.removeAll { $0.kind == .entreno || $0.id == "trote" }
        if state.trainingPlan == nil {
            items.append(HabitItem(id: "plan", block: .tarde, kind: .entreno, title: "Crea tu plan de entreno",
                                   detail: "8 preguntas y la app te dirá qué entrenar cada día, con progresión semana a semana.",
                                   minutes: 5, workout: nil))
        } else if let session = planSession(on: date) {
            items.append(HabitItem(id: "plan", block: .tarde, kind: .entreno, title: session.name,
                                   detail: session.focus, minutes: session.minutes, workout: session.id))
        }
        if let start = state.glowStart, date >= Calendar.current.startOfDay(for: start) {
            items += Glow.daily
            if index == 6 { items.append(Glow.weeklyCare) }
            if glowReviewDue(on: date) || state.glowCheckins.contains(where: { Calendar.current.isDate($0.date, inSameDayAs: date) }) {
                items.append(Glow.review)
            }
        }
        if index == 6 && testDue(at: date) { items.append(Habits.test) }
        let order = DayBlock.allCases
        return items.enumerated()
            .sorted { a, b in
                let ia = order.firstIndex(of: a.element.block) ?? 0
                let ib = order.firstIndex(of: b.element.block) ?? 0
                return ia == ib ? a.offset < b.offset : ia < ib
            }
            .map(\.element)
    }

    private func testDue(at date: Date) -> Bool {
        guard let last = state.tests.last else { return true }
        return date.timeIntervalSince(last.date) >= 25 * 86_400
    }

    func isDone(_ item: HabitItem, on date: Date = .now) -> Bool {
        let log = state.habitLog[Self.dayKey(date)] ?? []
        return log.contains(item.id) || (item.kind.isAutomatic && log.contains("kind:" + item.kind.rawValue))
    }

    func toggleHabit(_ item: HabitItem) {
        let key = Self.dayKey(.now)
        var log = state.habitLog[key] ?? []
        if isDone(item) {
            log.remove(item.id)
            log.remove("kind:" + item.kind.rawValue)
        } else {
            log.insert(item.id)
            markActive()
        }
        state.habitLog[key] = log
    }

    private func markHabit(_ kind: HabitKind) {
        state.habitLog[Self.dayKey(.now), default: []].insert("kind:" + kind.rawValue)
    }

    /// Siguiente paso pendiente de una ruta a la autoridad.
    func nextStep(in route: AuthorityRoute) -> ProgramTask? {
        route.steps.first { !isDone($0) }
    }

    func completion(of route: AuthorityRoute) -> Double {
        Double(route.steps.filter { isDone($0) }.count) / Double(max(route.steps.count, 1))
    }

    func habitProgress(on date: Date = .now) -> (done: Int, total: Int) {
        let items = plan(for: date)
        return (items.filter { isDone($0, on: date) }.count, items.count)
    }

    /// Días seguidos cumpliendo al menos el 80 % del plan (hoy cuenta si ya lo has alcanzado).
    var habitStreak: Int {
        let calendar = Calendar.current
        var day = Date.now
        func met(_ date: Date) -> Bool {
            let p = habitProgress(on: date)
            return p.total > 0 && Double(p.done) / Double(p.total) >= 0.8
        }
        if !met(day) { day = calendar.date(byAdding: .day, value: -1, to: day) ?? day }
        var count = 0
        while met(day) {
            count += 1
            guard let previous = calendar.date(byAdding: .day, value: -1, to: day) else { break }
            day = previous
        }
        return count
    }

    /// Lunes a domingo de la semana actual.
    var currentWeekDays: [Date] {
        let calendar = Calendar.current
        let today = calendar.startOfDay(for: .now)
        let offset = (calendar.component(.weekday, from: today) + 5) % 7
        let monday = calendar.date(byAdding: .day, value: -offset, to: today) ?? today
        return (0..<7).compactMap { calendar.date(byAdding: .day, value: $0, to: monday) }
    }

    // MARK: Bitácora

    func addJournal(_ entry: JournalEntry) {
        state.journal.insert(entry, at: 0)
        state.xp += XP.journal
        markActive()
        markHabit(.bitacora)
    }

    func deleteJournal(at offsets: IndexSet) {
        state.journal.remove(atOffsets: offsets)
    }
}

// MARK: - Oráculo

extension ProgressStore {
    var oracleProgram: OracleProgram? {
        state.oracleProgram.flatMap { id in Oracle.programs.first { $0.id == id } }
    }

    var oracleContext: OracleContext {
        OracleContext(about: state.oracleAbout, caseNotes: state.oracleCase, notes: state.oracleNotes, program: oracleProgram,
                      step: state.oracleStep, moodNow: state.oracleSessionMood, tests: state.oracleTests)
    }

    func chooseOracleProgram(_ id: String?) {
        guard id != state.oracleProgram else { return }
        state.oracleProgram = id
        state.oracleStep = 0
    }

    /// Guarda el cierre de una sesión: resumen, ánimo, notas del caso y avance del programa.
    func closeOracleSession(_ summary: OracleCoach.Summary, moodAfter: Int?) {
        state.oracleNotes.append(summary.note)
        state.oracleCase = summary.caseNotes
        if let before = state.oracleSessionMood { state.oracleMoods.append(OracleMood(before: before, after: moodAfter)) }
        if summary.completed, let program = oracleProgram, state.oracleStep < program.steps.count { state.oracleStep += 1 }
        state.oracleMessages = []
        state.oracleSessionMood = nil
        markActive()
    }

    /// Toca hacer los cuestionarios: nunca hechos o hace más de 28 días.
    var oracleTestsDue: Bool {
        guard let last = state.oracleTests.map(\.date).max() else { return true }
        return Date.now.timeIntervalSince(last) > 28 * 86_400
    }
}

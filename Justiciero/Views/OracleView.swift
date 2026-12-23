import SwiftUI
import Charts

// MARK: - Oráculo

struct OracleView: View {
    @EnvironmentObject private var store: ProgressStore
    @Environment(\.openURL) private var openURL
    @AppStorage("groq.model") private var model = GroqCoach.defaultModel
    @AppStorage("oracle.voice") private var speak = true
    @AppStorage("oracle.accepted") private var accepted = false
    @StateObject private var recorder = VoiceRecorder()
    @State private var coach = Coach()
    @State private var text = ""
    @State private var thinking = false
    @State private var error: String?
    @State private var crisis = false
    @State private var showingAbout = false
    @State private var showingNotes = false
    @State private var confirmClear = false
    @State private var savedNote: OracleNote?
    @State private var showingPrograms = false
    @State private var showingProgress = false
    @State private var askingMoodAfter = false

    private var messages: [OracleMessage] { store.state.oracleMessages }
    private var hasKey: Bool { KeyStore.get() != nil }

    var body: some View {
        VStack(spacing: 0) {
            if !accepted {
                welcome
            } else {
                chat
                if hasKey { inputBar }
            }
        }
        .screenBackground()
        .navigationTitle("Oráculo")
        .navigationBarTitleDisplayMode(.inline)
        .toolbar {
            ToolbarItem(placement: .primaryAction) {
                Menu {
                    Button { speak.toggle(); coach.enabled = speak } label: {
                        Label(speak ? "No leer las respuestas" : "Leer las respuestas en voz alta", systemImage: speak ? "speaker.slash" : "speaker.wave.2")
                    }
                    Button { showingAbout = true } label: { Label("Lo que Oráculo sabe de ti", systemImage: "person.text.rectangle") }
                    Button { showingPrograms = true } label: { Label("Elegir programa", systemImage: "list.number") }
                    Button { showingProgress = true } label: { Label("Tu progreso y cuestionarios", systemImage: "chart.line.uptrend.xyaxis") }
                    Button { showingNotes = true } label: { Label("Notas de tus sesiones", systemImage: "note.text") }
                    Button { askingMoodAfter = true } label: { Label("Cerrar la sesión y resumirla", systemImage: "checkmark.circle") }
                        .disabled(messages.filter { $0.role == "user" }.count < 2)
                    Button(role: .destructive) { confirmClear = true } label: { Label("Borrar la conversación", systemImage: "trash") }
                } label: { Image(systemName: "ellipsis.circle") }
            }
        }
        .sheet(isPresented: $showingAbout) { OracleAboutForm() }
        .sheet(isPresented: $showingNotes) { NavigationStack { OracleNotesView() } }
        .sheet(item: $savedNote) { note in NavigationStack { OracleNoteView(note: note) } }
        .sheet(isPresented: $showingPrograms) { NavigationStack { OracleProgramsView() } }
        .sheet(isPresented: $showingProgress) { NavigationStack { OracleProgressView() } }
        .sheet(isPresented: $askingMoodAfter) {
            MoodSheet(title: "¿Cómo estás ahora, de 0 a 10?", subtitle: "Así ves si las sesiones te ayudan.") { mood in
                askingMoodAfter = false
                closeSession(moodAfter: mood)
            }
            .presentationDetents([.medium])
        }
        .confirmationDialog("¿Borrar la conversación?", isPresented: $confirmClear, titleVisibility: .visible) {
            Button("Borrar", role: .destructive) { store.state.oracleMessages = [] }
        } message: {
            Text("Las notas de tus sesiones se mantienen.")
        }
        .onAppear { coach.enabled = speak }
        .onDisappear { if recorder.recording { _ = recorder.stop(); recorder.discard() } }
    }

    private var welcome: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                Image(systemName: "bubble.left.and.text.bubble.right.fill").font(.system(size: 48)).foregroundStyle(Color.purple)
                Text(Oracle.intro).foregroundStyle(Theme.muted)
                Callout(kind: .warning, text: Oracle.disclaimer)
                Callout(kind: .info, text: Oracle.privacy)
                Button {
                    accepted = true
                } label: {
                    Label("Entendido, empezar", systemImage: "checkmark").frame(maxWidth: .infinity)
                }
                .buttonStyle(PrimaryButtonStyle(color: Color.purple))
            }
            .padding()
        }
    }

    private var chat: some View {
        ScrollViewReader { proxy in
            ScrollView {
                VStack(alignment: .leading, spacing: 12) {
                    if !hasKey {
                        Callout(kind: .info, text: "Oráculo funciona con tu clave de Groq.")
                        NavigationLink { CoachSettingsView() } label: {
                            Label("Configurar la clave", systemImage: "key.fill").frame(maxWidth: .infinity)
                        }
                        .buttonStyle(PrimaryButtonStyle(color: Theme.cardHighlight))
                    }
                    if crisis { crisisCard }
                    programChip
                    if messages.isEmpty && store.oracleTestsDue {
                        Button { showingProgress = true } label: {
                            Label("Toca tu cuestionario mensual (2 minutos)", systemImage: "list.clipboard").font(.subheadline.bold()).frame(maxWidth: .infinity)
                        }
                        .buttonStyle(PrimaryButtonStyle(color: Theme.cardHighlight))
                    }
                    if messages.isEmpty && store.state.oracleSessionMood == nil && hasKey {
                        VStack(alignment: .leading, spacing: 8) {
                            Text("Antes de empezar: ¿cómo estás ahora, de 0 a 10?").font(.subheadline.bold())
                            MoodPicker { store.state.oracleSessionMood = $0 }
                        }
                        .card()
                    } else if messages.isEmpty {
                        if let program = store.oracleProgram, store.state.oracleStep < program.steps.count {
                            Button { send("Empecemos la sesión de hoy del programa.") } label: {
                                Label("Empezar la sesión \(store.state.oracleStep + 1) de «\(program.title)»", systemImage: "play.fill").frame(maxWidth: .infinity)
                            }
                            .buttonStyle(PrimaryButtonStyle(color: Color.purple))
                            .disabled(!hasKey || thinking)
                        }
                        Text("¿De qué quieres hablar? Puedes escribir, pulsar el micro o elegir un tema.")
                            .font(.subheadline)
                            .foregroundStyle(Theme.muted)
                        if let last = store.state.oracleNotes.last, !last.task.isEmpty {
                            Callout(kind: .tip, text: "**Tu tarea de la última sesión:** \(last.task)")
                        }
                        FlowTopics { send($0) }.disabled(!hasKey || thinking)
                    }
                    ForEach(messages) { message in
                        bubble(message).id(message.id)
                    }
                    if thinking {
                        HStack(spacing: 6) { ProgressView(); Text("Oráculo está pensando…").font(.caption).foregroundStyle(Theme.muted) }
                            .id("thinking")
                    }
                    if let error { Text(error).font(.caption).foregroundStyle(Theme.danger) }
                    Text("Oráculo es una IA y no sustituye a un psicólogo. En una emergencia, 024 o 112.")
                        .font(.caption2)
                        .foregroundStyle(Theme.muted)
                        .frame(maxWidth: .infinity)
                        .padding(.top, 8)
                }
                .padding()
            }
            .onChange(of: messages.count) { _, _ in
                if let id = messages.last?.id { withAnimation { proxy.scrollTo(id, anchor: .bottom) } }
            }
            .onChange(of: thinking) { _, value in
                if value { withAnimation { proxy.scrollTo("thinking", anchor: .bottom) } }
            }
        }
    }

    private func bubble(_ message: OracleMessage) -> some View {
        let mine = message.role == "user"
        return HStack {
            if mine { Spacer(minLength: 40) }
            Text(message.text)
                .font(.body)
                .padding(12)
                .background(mine ? Color.purple.opacity(0.35) : Theme.card, in: RoundedRectangle(cornerRadius: 16))
                .foregroundStyle(.white)
                .textSelection(.enabled)
            if !mine { Spacer(minLength: 40) }
        }
    }

    private var crisisCard: some View {
        VStack(alignment: .leading, spacing: 8) {
            Text(Oracle.crisisTitle).font(.headline).foregroundStyle(Theme.danger)
            Text(Oracle.crisisText).font(.subheadline)
            HStack(spacing: 8) {
                call("024", label: "Llamar al 024")
                call("112", label: "112")
                if !store.state.profile.contactPhone.isEmpty {
                    call(store.state.profile.contactPhone, label: store.state.profile.contactName.isEmpty ? "Mi contacto" : store.state.profile.contactName)
                }
            }
        }
        .card(Theme.danger.opacity(0.18))
    }

    private func call(_ number: String, label: String) -> some View {
        Button {
            let digits = number.filter { $0.isNumber || $0 == "+" }
            if let url = URL(string: "tel://\(digits)") { openURL(url) }
        } label: {
            Label(label, systemImage: "phone.fill").font(.subheadline.bold()).frame(maxWidth: .infinity)
        }
        .buttonStyle(PrimaryButtonStyle(color: Theme.danger))
    }

    private var inputBar: some View {
        HStack(spacing: 10) {
            Button { toggleRecording() } label: {
                Image(systemName: recorder.recording ? "stop.circle.fill" : "mic.circle.fill")
                    .font(.system(size: 34))
                    .foregroundStyle(recorder.recording ? Theme.danger : Color.purple)
            }
            .disabled(thinking)
            if recorder.recording {
                Text("Te escucho… pulsa para terminar").font(.subheadline).foregroundStyle(Theme.muted)
                Spacer()
            } else {
                TextField("Escribe lo que quieras…", text: $text, axis: .vertical)
                    .lineLimit(1...5)
                    .textFieldStyle(.roundedBorder)
                Button { send(text) } label: {
                    Image(systemName: "arrow.up.circle.fill").font(.system(size: 30)).foregroundStyle(Color.purple)
                }
                .disabled(text.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty || thinking)
            }
        }
        .padding(.horizontal)
        .padding(.vertical, 10)
        .background(Theme.card)
    }

    private func toggleRecording() {
        if recorder.recording {
            guard let file = recorder.stop(), let key = KeyStore.get() else { return }
            thinking = true
            error = nil
            Task {
                do {
                    let heard = try await OracleCoach.transcribe(file, key: key)
                    recorder.discard()
                    await MainActor.run {
                        thinking = false
                        if heard.isEmpty { error = "No te he entendido. Prueba otra vez o escríbelo." } else { send(heard) }
                    }
                } catch {
                    recorder.discard()
                    await MainActor.run { self.error = error.localizedDescription; thinking = false }
                }
            }
        } else {
            Task {
                guard await recorder.requestPermission() else {
                    await MainActor.run { error = "Activa el micrófono en Ajustes › Justiciero para hablar con Oráculo." }
                    return
                }
                await MainActor.run {
                    do { try recorder.start() } catch { self.error = "No se pudo usar el micrófono." }
                }
            }
        }
    }

    private func send(_ raw: String) {
        let message = raw.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !message.isEmpty, let key = KeyStore.get() else { return }
        text = ""
        error = nil
        if OracleCoach.isCrisis(message) { crisis = true }
        store.state.oracleMessages.append(OracleMessage(role: "user", text: String(message.prefix(4000))))
        thinking = true
        let history = store.state.oracleMessages
        let context = store.oracleContext
        Task {
            do {
                let (answer, used) = try await OracleCoach.reply(history, context: context, key: key, model: model)
                await MainActor.run {
                    store.state.oracleMessages.append(OracleMessage(role: "assistant", text: answer))
                    model = used
                    thinking = false
                    coach.sayPlain(answer)
                }
            } catch {
                await MainActor.run { self.error = error.localizedDescription; thinking = false }
            }
        }
    }

    private func closeSession(moodAfter: Int?) {
        guard let key = KeyStore.get() else { return }
        thinking = true
        error = nil
        let history = store.state.oracleMessages
        let context = store.oracleContext
        Task {
            do {
                let summary = try await OracleCoach.summarize(history, context: context, key: key, model: model)
                await MainActor.run {
                    store.closeOracleSession(summary, moodAfter: moodAfter)
                    crisis = false
                    thinking = false
                    savedNote = summary.note
                }
            } catch {
                await MainActor.run { self.error = error.localizedDescription; thinking = false }
            }
        }
    }

    @ViewBuilder
    private var programChip: some View {
        if let program = store.oracleProgram {
            Button { showingPrograms = true } label: {
                HStack(spacing: 10) {
                    Image(systemName: program.icon).foregroundStyle(Color.purple)
                    VStack(alignment: .leading, spacing: 2) {
                        Text(program.title).font(.subheadline.bold())
                        Text(store.state.oracleStep < program.steps.count ? "Sesión \(store.state.oracleStep + 1) de \(program.steps.count)" : "Programa completado")
                            .font(.caption)
                            .foregroundStyle(Theme.muted)
                    }
                    Spacer()
                    ProgressBar(value: Double(store.state.oracleStep) / Double(program.steps.count), color: Color.purple, height: 6).frame(width: 70)
                }
                .foregroundStyle(.white)
                .card()
            }
            .buttonStyle(.plain)
        } else if messages.isEmpty {
            Button { showingPrograms = true } label: {
                Label("Elegir un programa (ansiedad, trauma, porno, autoestima…)", systemImage: "list.number").font(.subheadline).frame(maxWidth: .infinity)
            }
            .buttonStyle(PrimaryButtonStyle(color: Theme.cardHighlight))
        }
    }
}

/// Botones del 0 al 10.
struct MoodPicker: View {
    let onPick: (Int) -> Void

    var body: some View {
        HStack(spacing: 4) {
            ForEach(0...10, id: \.self) { value in
                Button { onPick(value) } label: {
                    Text("\(value)")
                        .font(.caption.bold().monospacedDigit())
                        .frame(maxWidth: .infinity, minHeight: 34)
                        .background(Color.purple.opacity(0.15 + Double(value) * 0.06), in: RoundedRectangle(cornerRadius: 8))
                        .foregroundStyle(.white)
                }
                .buttonStyle(.plain)
            }
        }
    }
}

struct MoodSheet: View {
    let title: String
    let subtitle: String
    let onPick: (Int?) -> Void

    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            Text(title).font(.title3.bold())
            Text(subtitle).foregroundStyle(Theme.muted)
            MoodPicker { onPick($0) }
            Button("Prefiero no decirlo") { onPick(nil) }.foregroundStyle(Theme.muted)
        }
        .padding()
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .top)
        .screenBackground()
    }
}

struct OracleProgramsView: View {
    @EnvironmentObject private var store: ProgressStore
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 12) {
                Text("Cada programa es un tema trabajado en varias sesiones, cada una con su objetivo, como en una terapia. Oráculo lo sigue y pasa a la siguiente sesión cuando habéis trabajado la actual.")
                    .foregroundStyle(Theme.muted)
                ForEach(Oracle.programs) { program in
                    let current = store.state.oracleProgram == program.id
                    Button {
                        store.chooseOracleProgram(program.id)
                        dismiss()
                    } label: {
                        VStack(alignment: .leading, spacing: 6) {
                            HStack {
                                Label(program.title, systemImage: program.icon).font(.headline)
                                Spacer()
                                if current { Pill(text: "EN CURSO", icon: "play.fill", color: Color.purple) }
                            }
                            Text(program.goal).font(.subheadline).foregroundStyle(Theme.muted)
                            Text("\(program.steps.count) sesiones · \(program.approach)").font(.caption).foregroundStyle(Theme.muted)
                        }
                        .foregroundStyle(.white)
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .card(current ? Theme.cardHighlight : Theme.card)
                    }
                    .buttonStyle(.plain)
                }
                if store.state.oracleProgram != nil {
                    Button("Hablar sin programa") { store.chooseOracleProgram(nil); dismiss() }
                        .frame(maxWidth: .infinity)
                        .foregroundStyle(Theme.muted)
                }
                Text("Cambiar de programa empieza el nuevo desde la sesión 1. Tus notas y resúmenes se mantienen.")
                    .font(.caption)
                    .foregroundStyle(Theme.muted)
            }
            .padding()
        }
        .screenBackground()
        .navigationTitle("Programas")
        .toolbar { ToolbarItem(placement: .confirmationAction) { Button("Cerrar") { dismiss() } } }
    }
}

struct OracleProgressView: View {
    @EnvironmentObject private var store: ProgressStore
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                SectionHeader(title: "Ánimo en tus sesiones", icon: "face.smiling")
                if store.state.oracleMoods.isEmpty {
                    Text("Aquí verás tu ánimo antes y después de cada sesión.").font(.subheadline).foregroundStyle(Theme.muted)
                } else {
                    Chart {
                        ForEach(Array(store.state.oracleMoods.enumerated()), id: \.offset) { i, mood in
                            LineMark(x: .value("Sesión", i + 1), y: .value("Ánimo", mood.before), series: .value("Momento", "Antes"))
                                .foregroundStyle(Theme.muted)
                            if let after = mood.after {
                                LineMark(x: .value("Sesión", i + 1), y: .value("Ánimo", after), series: .value("Momento", "Después"))
                                    .foregroundStyle(Color.purple)
                            }
                        }
                    }
                    .chartYScale(domain: 0...10)
                    .frame(height: 160)
                    .card()
                    Text("Gris: al empezar. Morado: al terminar.").font(.caption).foregroundStyle(Theme.muted)
                }

                SectionHeader(title: "Cuestionarios", icon: "list.clipboard")
                Text(Oracle.questionnaireIntro).font(.subheadline).foregroundStyle(Theme.muted)
                HStack(spacing: 10) {
                    NavigationLink { QuestionnaireView(kind: "phq9") } label: {
                        Label("Ánimo (PHQ-9)", systemImage: "cloud.sun.fill").frame(maxWidth: .infinity)
                    }
                    .buttonStyle(PrimaryButtonStyle(color: Color.purple))
                    NavigationLink { QuestionnaireView(kind: "gad7") } label: {
                        Label("Ansiedad (GAD-7)", systemImage: "wind").frame(maxWidth: .infinity)
                    }
                    .buttonStyle(PrimaryButtonStyle(color: Color.purple))
                }
                ForEach(store.state.oracleTests.reversed()) { test in
                    HStack {
                        VStack(alignment: .leading, spacing: 2) {
                            Text(test.kind == "phq9" ? "Ánimo (PHQ-9)" : "Ansiedad (GAD-7)").font(.subheadline.bold())
                            Text(test.date.formatted(date: .abbreviated, time: .omitted)).font(.caption).foregroundStyle(Theme.muted)
                        }
                        Spacer()
                        Text("\(test.score) · \(test.band)").font(.subheadline.bold()).foregroundStyle(test.isHigh ? Theme.danger : Color.purple)
                    }
                    .card()
                }
            }
            .padding()
        }
        .screenBackground()
        .navigationTitle("Tu progreso")
        .toolbar { ToolbarItem(placement: .confirmationAction) { Button("Cerrar") { dismiss() } } }
    }
}

struct QuestionnaireView: View {
    @EnvironmentObject private var store: ProgressStore
    @Environment(\.openURL) private var openURL
    let kind: String
    @State private var answers: [Int?] = []
    @State private var result: OracleTest?

    private var items: [String] { kind == "phq9" ? Oracle.phq9 : Oracle.gad7 }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 14) {
                if let result {
                    VStack(alignment: .leading, spacing: 8) {
                        Text("\(result.score) puntos").font(.system(size: 40, weight: .bold, design: .rounded))
                        Text("Nivel: \(result.band.lowercased())").font(.headline).foregroundStyle(result.isHigh ? Theme.danger : Color.purple)
                        Text("Repítelo dentro de un mes para ver cómo cambia. Oráculo lo tendrá en cuenta en vuestras sesiones.")
                            .font(.subheadline)
                            .foregroundStyle(Theme.muted)
                    }
                    .card()
                    if result.isHigh {
                        Callout(kind: .danger, text: Oracle.questionnaireHigh)
                        Button {
                            if let url = URL(string: "tel://024") { openURL(url) }
                        } label: {
                            Label("Llamar al 024", systemImage: "phone.fill").frame(maxWidth: .infinity)
                        }
                        .buttonStyle(PrimaryButtonStyle(color: Theme.danger))
                    }
                } else {
                    Text(Oracle.scaleQuestion).font(.headline)
                    ForEach(items.indices, id: \.self) { i in
                        VStack(alignment: .leading, spacing: 8) {
                            Text("\(i + 1). \(items[i])").font(.subheadline)
                            ForEach(Oracle.scale.indices, id: \.self) { v in
                                Button {
                                    answers[i] = v
                                } label: {
                                    HStack {
                                        Image(systemName: answers[i] == v ? "largecircle.fill.circle" : "circle")
                                        Text(Oracle.scale[v])
                                        Spacer()
                                    }
                                    .font(.subheadline)
                                    .foregroundStyle(answers[i] == v ? Color.purple : Theme.muted)
                                }
                                .buttonStyle(.plain)
                            }
                        }
                        .card()
                    }
                    Button {
                        let values = answers.map { $0 ?? 0 }
                        let test = OracleTest(kind: kind, answers: values, score: values.reduce(0, +))
                        store.state.oracleTests.append(test)
                        result = test
                    } label: {
                        Label("Ver resultado", systemImage: "checkmark").frame(maxWidth: .infinity)
                    }
                    .buttonStyle(PrimaryButtonStyle(color: Color.purple))
                    .disabled(answers.contains { $0 == nil })
                    Text("Cuestionario orientativo, no es un diagnóstico.").font(.caption).foregroundStyle(Theme.muted)
                }
            }
            .padding()
        }
        .screenBackground()
        .navigationTitle(kind == "phq9" ? "Ánimo (PHQ-9)" : "Ansiedad (GAD-7)")
        .navigationBarTitleDisplayMode(.inline)
        .onAppear { if answers.isEmpty { answers = Array(repeating: nil, count: items.count) } }
    }
}

/// Temas para empezar a hablar.
struct FlowTopics: View {
    let onPick: (String) -> Void

    var body: some View {
        LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 8) {
            ForEach(Oracle.topics, id: \.self) { topic in
                Button { onPick(topic) } label: {
                    Text(topic)
                        .font(.subheadline)
                        .multilineTextAlignment(.leading)
                        .frame(maxWidth: .infinity, minHeight: 44, alignment: .leading)
                        .padding(10)
                        .background(Theme.card, in: RoundedRectangle(cornerRadius: 12))
                        .foregroundStyle(.white)
                }
                .buttonStyle(.plain)
            }
        }
    }
}

struct OracleAboutForm: View {
    @EnvironmentObject private var store: ProgressStore
    @Environment(\.dismiss) private var dismiss
    @State private var about = ""

    var body: some View {
        NavigationStack {
            Form {
                Section {
                    TextField(Oracle.aboutPlaceholder, text: $about, axis: .vertical)
                        .lineLimit(6...14)
                } footer: {
                    Text("Solo lo que tú quieras contar. Se guarda en este dispositivo y se envía a Groq junto a tus mensajes para que Oráculo te entienda mejor.")
                }
            }
            .navigationTitle("Lo que sabe de ti")
            .toolbar {
                ToolbarItem(placement: .cancellationAction) { Button("Cancelar") { dismiss() } }
                ToolbarItem(placement: .confirmationAction) {
                    Button("Guardar") { store.state.oracleAbout = String(about.prefix(1500)); dismiss() }
                }
            }
            .onAppear { about = store.state.oracleAbout }
        }
    }
}

struct OracleNotesView: View {
    @EnvironmentObject private var store: ProgressStore
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        List {
            if store.state.oracleNotes.isEmpty {
                Text("Cuando cierres una sesión, aquí aparecerá su resumen.").foregroundStyle(Theme.muted)
            }
            ForEach(store.state.oracleNotes.reversed()) { note in
                NavigationLink { OracleNoteView(note: note) } label: {
                    VStack(alignment: .leading, spacing: 4) {
                        Text(note.date.formatted(date: .long, time: .omitted)).font(.headline)
                        Text(note.summary).font(.caption).foregroundStyle(Theme.muted).lineLimit(2)
                    }
                }
            }
            .onDelete { offsets in
                let newestFirst = Array(store.state.oracleNotes.reversed())
                let ids = offsets.map { newestFirst[$0].id }
                store.state.oracleNotes.removeAll { ids.contains($0.id) }
            }
        }
        .navigationTitle("Notas de tus sesiones")
        .toolbar { ToolbarItem(placement: .confirmationAction) { Button("Cerrar") { dismiss() } } }
    }
}

struct OracleNoteView: View {
    let note: OracleNote

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 14) {
                Text(note.date.formatted(date: .long, time: .omitted)).font(.caption.bold()).foregroundStyle(Theme.muted)
                Text(note.summary)
                if !note.topics.isEmpty {
                    SectionHeader(title: "Temas", icon: "tag.fill")
                    LessonBlockView(block: .bullets(note.topics), color: Color.purple)
                }
                if !note.helped.isEmpty {
                    SectionHeader(title: "Lo que te ha ayudado", icon: "heart.fill")
                    LessonBlockView(block: .bullets(note.helped), color: Theme.success)
                }
                if !note.task.isEmpty {
                    Callout(kind: .tip, text: "**Tu tarea:** \(note.task)")
                }
                ShareLink(item: note.shareText) {
                    Label("Compartir con mi psicólogo", systemImage: "square.and.arrow.up").frame(maxWidth: .infinity)
                }
                .buttonStyle(PrimaryButtonStyle(color: Color.purple))
            }
            .padding()
        }
        .screenBackground()
        .navigationTitle("Resumen de la sesión")
        .navigationBarTitleDisplayMode(.inline)
    }
}

import SwiftUI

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
                    Button { showingNotes = true } label: { Label("Notas de tus sesiones", systemImage: "note.text") }
                    Button { closeSession() } label: { Label("Cerrar la sesión y resumirla", systemImage: "checkmark.circle") }
                        .disabled(messages.filter { $0.role == "user" }.count < 2)
                    Button(role: .destructive) { confirmClear = true } label: { Label("Borrar la conversación", systemImage: "trash") }
                } label: { Image(systemName: "ellipsis.circle") }
            }
        }
        .sheet(isPresented: $showingAbout) { OracleAboutForm() }
        .sheet(isPresented: $showingNotes) { NavigationStack { OracleNotesView() } }
        .sheet(item: $savedNote) { note in NavigationStack { OracleNoteView(note: note) } }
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
                    if messages.isEmpty {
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
        let about = store.state.oracleAbout
        let notes = store.state.oracleNotes
        Task {
            do {
                let (answer, used) = try await OracleCoach.reply(history, about: about, notes: notes, key: key, model: model)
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

    private func closeSession() {
        guard let key = KeyStore.get() else { return }
        thinking = true
        error = nil
        let history = store.state.oracleMessages
        Task {
            do {
                let note = try await OracleCoach.summarize(history, key: key, model: model)
                await MainActor.run {
                    store.state.oracleNotes.append(note)
                    store.state.oracleMessages = []
                    crisis = false
                    thinking = false
                    savedNote = note
                }
            } catch {
                await MainActor.run { self.error = error.localizedDescription; thinking = false }
            }
        }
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

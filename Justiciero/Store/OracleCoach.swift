import Foundation
import AVFoundation

struct OracleMessage: Codable, Identifiable, Equatable {
    var id = UUID()
    var date = Date.now
    /// "user" o "assistant".
    var role: String
    var text: String
}

/// Resumen de una sesión con Oráculo.
struct OracleNote: Codable, Identifiable {
    var id = UUID()
    var date = Date.now
    var summary: String
    var topics: [String]
    var helped: [String]
    var task: String

    /// Texto para copiar y enseñárselo a un psicólogo.
    var shareText: String {
        var lines = ["Sesión con Oráculo · \(date.formatted(date: .long, time: .omitted))", summary]
        if !topics.isEmpty { lines.append("Temas: " + topics.joined(separator: ", ")) }
        if !helped.isEmpty { lines.append("Me ha ayudado: " + helped.joined(separator: "; ")) }
        if !task.isEmpty { lines.append("Tarea: " + task) }
        return lines.joined(separator: "\n")
    }
}

/// Acompañante de apoyo emocional con Groq. La misma lógica está en web/app.js (busca «Oráculo»).
enum OracleCoach {
    static let transcriptionModel = "whisper-large-v3-turbo"
    private static let base = "https://api.groq.com/openai/v1"

    /// ¿El texto habla de una crisis? (sin tildes y en minúsculas)
    static func isCrisis(_ text: String) -> Bool {
        let plain = text.folding(options: [.diacriticInsensitive, .caseInsensitive], locale: Locale(identifier: "es_ES"))
        return Oracle.crisisPatterns.contains { plain.contains($0) }
    }

    private static func messages(_ history: [OracleMessage], about: String, notes: [OracleNote]) -> [[String: String]] {
        var system = Oracle.systemLines.joined(separator: "\n")
        let aboutText = about.trimmingCharacters(in: .whitespacesAndNewlines)
        if !aboutText.isEmpty { system += "\nLo que la persona quiere que sepas de ella: \(aboutText.prefix(1500))" }
        let recent = notes.suffix(3)
        if !recent.isEmpty {
            system += "\nResumen de sus sesiones anteriores (de la más antigua a la más reciente):\n"
                + recent.map { "- \($0.date.formatted(date: .abbreviated, time: .omitted)): \($0.summary) Tarea: \($0.task)" }.joined(separator: "\n")
        }
        return [["role": "system", "content": system]]
            + history.suffix(30).map { ["role": $0.role == "user" ? "user" : "assistant", "content": String($0.text.prefix(4000))] }
    }

    private static func post(_ path: String, key: String, body: [String: Any]) async throws -> [String: Any] {
        var req = URLRequest(url: URL(string: base + path)!)
        req.httpMethod = "POST"
        req.timeoutInterval = 60
        req.setValue("Bearer \(key)", forHTTPHeaderField: "Authorization")
        req.setValue("application/json", forHTTPHeaderField: "Content-Type")
        req.httpBody = try JSONSerialization.data(withJSONObject: body)
        let (data, response) = try await URLSession.shared.data(for: req)
        let status = (response as? HTTPURLResponse)?.statusCode ?? 0
        guard status == 200 else { throw GroqCoach.CoachError.http(status, String(data: data, encoding: .utf8) ?? "") }
        guard let json = try JSONSerialization.jsonObject(with: data) as? [String: Any] else { throw GroqCoach.CoachError.invalid("formato desconocido") }
        return json
    }

    private static func content(_ json: [String: Any]) throws -> String {
        guard let choices = json["choices"] as? [[String: Any]], let message = choices.first?["message"] as? [String: Any],
              let text = message["content"] as? String else { throw GroqCoach.CoachError.invalid("respuesta vacía") }
        return text.trimmingCharacters(in: .whitespacesAndNewlines)
    }

    /// Respuesta de Oráculo al último mensaje. Devuelve el texto y el modelo usado.
    static func reply(_ history: [OracleMessage], about: String, notes: [OracleNote], key: String, model: String) async throws -> (String, String) {
        let call = { (model: String) in
            try content(try await post("/chat/completions", key: key, body: ["model": model, "temperature": 0.7, "max_tokens": 600,
                                                                              "messages": messages(history, about: about, notes: notes)]))
        }
        do {
            return (try await call(model), model)
        } catch GroqCoach.CoachError.http(let code, let body) where (code == 400 || code == 404) && body.contains("model") {
            let fallback = try await GroqCoach.pickModel(key: key)
            return (try await call(fallback), fallback)
        }
    }

    /// Resumen de la sesión para guardarlo en tus notas.
    static func summarize(_ history: [OracleMessage], key: String, model: String) async throws -> OracleNote {
        let transcript = history.suffix(40).map { "\($0.role == "user" ? "Persona" : "Oráculo"): \($0.text.prefix(1500))" }.joined(separator: "\n")
        let json = try await post("/chat/completions", key: key, body: [
            "model": model, "temperature": 0.3, "response_format": ["type": "json_object"],
            "messages": [["role": "system", "content": Oracle.summaryPrompt], ["role": "user", "content": transcript]],
        ])
        let text = try content(json)
        guard let start = text.firstIndex(of: "{"), let end = text.lastIndex(of: "}"),
              let parsed = try JSONSerialization.jsonObject(with: Data(text[start...end].utf8)) as? [String: Any]
        else { throw GroqCoach.CoachError.invalid("formato desconocido") }
        let list = { (k: String) in ((parsed[k] as? [Any]) ?? []).compactMap { $0 as? String }.prefix(6).map { String($0.prefix(200)) } }
        return OracleNote(summary: String(((parsed["resumen"] as? String) ?? "").prefix(800)), topics: list("temas"), helped: list("ayuda"),
                          task: String(((parsed["tarea"] as? String) ?? "").prefix(300)))
    }

    /// Pasa un audio a texto con Whisper en Groq.
    static func transcribe(_ file: URL, key: String) async throws -> String {
        let boundary = "Boundary-\(UUID().uuidString)"
        var body = Data()
        func field(_ name: String, _ value: String) {
            body.append("--\(boundary)\r\nContent-Disposition: form-data; name=\"\(name)\"\r\n\r\n\(value)\r\n".data(using: .utf8)!)
        }
        field("model", transcriptionModel)
        field("language", "es")
        field("response_format", "json")
        body.append("--\(boundary)\r\nContent-Disposition: form-data; name=\"file\"; filename=\"voz.m4a\"\r\nContent-Type: audio/m4a\r\n\r\n".data(using: .utf8)!)
        body.append(try Data(contentsOf: file))
        body.append("\r\n--\(boundary)--\r\n".data(using: .utf8)!)
        var req = URLRequest(url: URL(string: base + "/audio/transcriptions")!)
        req.httpMethod = "POST"
        req.timeoutInterval = 60
        req.setValue("Bearer \(key)", forHTTPHeaderField: "Authorization")
        req.setValue("multipart/form-data; boundary=\(boundary)", forHTTPHeaderField: "Content-Type")
        req.httpBody = body
        let (data, response) = try await URLSession.shared.data(for: req)
        let status = (response as? HTTPURLResponse)?.statusCode ?? 0
        guard status == 200 else { throw GroqCoach.CoachError.http(status, String(data: data, encoding: .utf8) ?? "") }
        let text = ((try JSONSerialization.jsonObject(with: data) as? [String: Any])?["text"] as? String) ?? ""
        return text.trimmingCharacters(in: .whitespacesAndNewlines)
    }
}

/// Graba la voz en un fichero temporal para transcribirla.
final class VoiceRecorder: NSObject, ObservableObject {
    @Published var recording = false
    private var recorder: AVAudioRecorder?
    private let url = FileManager.default.temporaryDirectory.appendingPathComponent("oraculo.m4a")

    func requestPermission() async -> Bool {
        await AVAudioApplication.requestRecordPermission()
    }

    func start() throws {
        let session = AVAudioSession.sharedInstance()
        try session.setCategory(.playAndRecord, mode: .spokenAudio, options: [.defaultToSpeaker, .allowBluetooth])
        try session.setActive(true)
        let settings: [String: Any] = [AVFormatIDKey: kAudioFormatMPEG4AAC, AVSampleRateKey: 16000, AVNumberOfChannelsKey: 1,
                                       AVEncoderAudioQualityKey: AVAudioQuality.medium.rawValue]
        recorder = try AVAudioRecorder(url: url, settings: settings)
        recorder?.record()
        recording = true
    }

    /// Para la grabación y devuelve el fichero (nil si fue demasiado corta).
    func stop() -> URL? {
        let duration = recorder?.currentTime ?? 0
        recorder?.stop()
        recorder = nil
        recording = false
        try? AVAudioSession.sharedInstance().setCategory(.playback, options: [.duckOthers])
        return duration > 0.6 ? url : nil
    }

    func discard() {
        try? FileManager.default.removeItem(at: url)
    }
}

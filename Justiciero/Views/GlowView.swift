import SwiftUI
import Charts
import PhotosUI

// MARK: - Glow up

struct GlowView: View {
    @EnvironmentObject private var store: ProgressStore
    @State private var checkingIn = false
    @State private var confirmDelete = false

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                if store.glowActive {
                    active
                } else {
                    intro
                }
            }
            .padding()
        }
        .screenBackground()
        .navigationTitle("Glow up")
        .fullScreenCover(isPresented: $checkingIn) {
            NavigationStack { GlowCheckinView() }
        }
        .confirmationDialog("¿Borrar tu glow up?", isPresented: $confirmDelete, titleVisibility: .visible) {
            Button("Borrar fotos y revisiones", role: .destructive) {
                store.state.glowCheckins.forEach(store.deleteCheckin)
                store.state.glowStart = nil
            }
        } message: {
            Text("Se borran todas tus fotos y revisiones de este dispositivo. No se puede deshacer.")
        }
    }

    private var intro: some View {
        VStack(alignment: .leading, spacing: 16) {
            Text(Glow.intro).foregroundStyle(Theme.muted)
            Callout(kind: .info, text: Glow.honesty)
            SectionHeader(title: "Qué incluye", icon: "sparkles")
            VStack(alignment: .leading, spacing: 10) {
                feature("camera.fill", "Fotos cada mes (frente, perfil, espalda y cara) y comparación lado a lado")
                feature("ruler.fill", "Medidas: peso, cintura, hombros, pecho y brazo")
                feature("gauge.with.dots.needle.67percent", "Puntuación de 0 a 100 en 5 pilares y tu potencial a 90 días")
                feature("arrow.up.right.circle.fill", "Las 3 cosas que más te suben la nota, cada mes")
                feature("drop.fill", "Rutinas de piel, postura y cuidado en tu plan diario")
                feature("wand.and.stars", "Análisis opcional de tus fotos con IA")
                feature("camera.viewfinder", "Escáner de tus productos: si te convienen, cómo usarlos y qué cambiar")
            }
            .card()
            NavigationLink { GlowProductsView() } label: { ProductsCard() }
                .buttonStyle(.plain)
            Callout(kind: .tip, text: Glow.privacy)
            Button {
                checkingIn = true
            } label: {
                Label("Empezar mi glow up", systemImage: "camera.fill").frame(maxWidth: .infinity)
            }
            .buttonStyle(PrimaryButtonStyle())
        }
    }

    private func feature(_ icon: String, _ text: String) -> some View {
        Label { Text(text).font(.subheadline) } icon: { Image(systemName: icon).foregroundStyle(Theme.accent) }
    }

    @ViewBuilder
    private var active: some View {
        let today = store.glowScore()
        let checkins = store.state.glowCheckins
        let last = checkins.last
        let previous = checkins.count >= 2 ? checkins[checkins.count - 2] : nil

        GlowScoreCard(score: today, previous: last?.score, title: "Tu puntuación hoy")

        if store.glowReviewDue() {
            Button {
                checkingIn = true
            } label: {
                Label("Hacer la revisión de este mes", systemImage: "camera.fill").frame(maxWidth: .infinity)
            }
            .buttonStyle(PrimaryButtonStyle())
        } else if let next = store.nextGlowReview {
            Label("Próxima revisión: \(next.formatted(date: .long, time: .omitted))", systemImage: "calendar")
                .font(.subheadline)
                .foregroundStyle(Theme.muted)
        }

        let potential = GlowEngine.potential(today)
        VStack(alignment: .leading, spacing: 6) {
            Label("Tu potencial a 90 días", systemImage: "arrow.up.forward.circle.fill").font(.headline).foregroundStyle(Theme.success)
            HStack(alignment: .firstTextBaseline) {
                Text("\(potential)").font(.system(size: 40, weight: .bold, design: .rounded))
                Text("/100 · \(GlowEngine.label(potential))").foregroundStyle(Theme.muted)
                Spacer()
                Text("+\(potential - today.total)").font(.title2.bold()).foregroundStyle(Theme.success)
            }
            Text("Lo que puedes conseguir en 3 meses cumpliendo el plan. La parte física es la más lenta; los hábitos y el cuidado, los más rápidos.")
                .font(.caption)
                .foregroundStyle(Theme.muted)
        }
        .card()

        SectionHeader(title: "Lo que más te sube la nota", icon: "arrow.up.right.circle.fill")
        ForEach(GlowEngine.levers(today)) { lever in
            VStack(alignment: .leading, spacing: 4) {
                Text(lever.title).font(.headline)
                Text(lever.detail).font(.subheadline).foregroundStyle(Theme.muted)
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .card()
        }

        SectionHeader(title: "Pilares", icon: "square.grid.2x2.fill")
        GlowPillarsCard(score: today, previous: last?.score)

        if let last {
            SectionHeader(title: "Tu evolución", icon: "chart.line.uptrend.xyaxis")
            if checkins.count >= 2 {
                Chart(checkins) { c in
                    LineMark(x: .value("Mes", c.date), y: .value("Puntuación", c.score?.total ?? 0)).foregroundStyle(Theme.accent)
                    PointMark(x: .value("Mes", c.date), y: .value("Puntuación", c.score?.total ?? 0)).foregroundStyle(Theme.accent)
                }
                .chartYScale(domain: 0...100)
                .frame(height: 160)
                .card()
            }
            GlowMeasuresCard(first: checkins.first ?? last, last: last, previous: previous)
            NavigationLink {
                GlowCompareView()
            } label: {
                Label(checkins.count >= 2 ? "Comparar fotos" : "Ver tus fotos", systemImage: "rectangle.split.2x1.fill").frame(maxWidth: .infinity)
            }
            .buttonStyle(PrimaryButtonStyle(color: Theme.cardHighlight))
            if checkins.count < 2 {
                Text("En tu próxima revisión podrás comparar las fotos lado a lado y pedir el análisis con IA.")
                    .font(.caption)
                    .foregroundStyle(Theme.muted)
            }
        }

        NavigationLink { GlowProductsView() } label: { ProductsCard() }
            .buttonStyle(.plain)

        SectionHeader(title: "Tu plan de glow up", icon: "list.bullet.rectangle.fill")
        VStack(alignment: .leading, spacing: 10) {
            ForEach(Glow.daily + [Glow.weeklyCare]) { item in
                VStack(alignment: .leading, spacing: 2) {
                    Text(item.title).font(.subheadline.bold())
                    Text(item.detail).font(.caption).foregroundStyle(Theme.muted)
                }
            }
            Text("Están en tu plan diario de Base y cuentan para la puntuación.")
                .font(.caption)
                .foregroundStyle(Theme.accent)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .card()
        NavigationLink {
            WorkoutDetailView(workout: Workout.postura)
        } label: {
            Label("Sesión de postura (5 min)", systemImage: "figure.stand").frame(maxWidth: .infinity)
        }
        .buttonStyle(PrimaryButtonStyle(color: Theme.cardHighlight))
        if let module = SkillModule.all.first(where: { $0.id == "glow" }) {
            NavigationLink {
                ModuleView(module: module)
            } label: {
                ModuleRow(module: module, learned: store.learnedCount(in: module))
            }
            .buttonStyle(.plain)
        }

        Callout(kind: .info, text: Glow.healthy)
        Text(Glow.privacy).font(.caption).foregroundStyle(Theme.muted)
        Button("Borrar mi glow up", role: .destructive) { confirmDelete = true }
            .frame(maxWidth: .infinity)
    }
}

/// Puntuación grande con anillo y comparación con la revisión anterior.
struct GlowScoreCard: View {
    let score: GlowScore
    let previous: GlowScore?
    let title: String

    var body: some View {
        HStack(spacing: 18) {
            ZStack {
                Circle().stroke(Theme.cardHighlight, lineWidth: 12)
                Circle()
                    .trim(from: 0, to: Double(score.total) / 100)
                    .stroke(Theme.accent, style: StrokeStyle(lineWidth: 12, lineCap: .round))
                    .rotationEffect(.degrees(-90))
                VStack(spacing: 0) {
                    Text("\(score.total)").font(.system(size: 36, weight: .bold, design: .rounded))
                    Text("/100").font(.caption).foregroundStyle(Theme.muted)
                }
            }
            .frame(width: 110, height: 110)
            VStack(alignment: .leading, spacing: 6) {
                Text(title).font(.caption.bold()).foregroundStyle(Theme.muted)
                Text(GlowEngine.label(score.total)).font(.title3.bold())
                Text(String(format: "%.1f / 10", Double(score.total) / 10).replacingOccurrences(of: ".", with: ","))
                    .font(.headline)
                    .foregroundStyle(Theme.accent)
                if let previous {
                    let delta = score.total - previous.total
                    Label("\(delta >= 0 ? "+" : "")\(delta) desde la última revisión", systemImage: delta >= 0 ? "arrow.up.right" : "arrow.down.right")
                        .font(.caption.bold())
                        .foregroundStyle(delta >= 0 ? Theme.success : Theme.danger)
                }
            }
            Spacer(minLength: 0)
        }
        .card(Theme.cardHighlight)
    }
}

struct GlowPillarsCard: View {
    let score: GlowScore
    let previous: GlowScore?

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            ForEach(Glow.pillars) { pillar in
                VStack(alignment: .leading, spacing: 4) {
                    HStack {
                        Label(pillar.title, systemImage: pillar.icon).font(.subheadline.bold())
                        Spacer()
                        if let value = score.pillars[pillar.id] {
                            if let before = previous?.pillars[pillar.id], before != value {
                                Text("\(value - before > 0 ? "+" : "")\(value - before)")
                                    .font(.caption.bold())
                                    .foregroundStyle(value > before ? Theme.success : Theme.danger)
                            }
                            Text("\(value)").font(.subheadline.bold().monospacedDigit())
                        } else {
                            Text("Sin datos").font(.caption).foregroundStyle(Theme.muted)
                        }
                    }
                    ProgressBar(value: Double(score.pillars[pillar.id] ?? 0) / 100, height: 6)
                    Text(pillar.detail).font(.caption2).foregroundStyle(Theme.muted)
                }
            }
        }
        .card()
    }
}

struct GlowMeasuresCard: View {
    let first: GlowCheckin
    let last: GlowCheckin
    let previous: GlowCheckin?

    private struct Row: Identifiable {
        let id: String
        let label: String
        let value: Double?
        let start: Double?
        let unit: String
        /// true si bajar es mejorar.
        let lowerIsBetter: Bool
    }

    private func ratio(_ a: Double?, _ b: Double?) -> Double? {
        guard let a, let b, b > 0 else { return nil }
        return a / b
    }

    var body: some View {
        let rows = [
            Row(id: "peso", label: "Peso", value: last.weightKg, start: first.weightKg, unit: "kg", lowerIsBetter: true),
            Row(id: "cintura", label: "Cintura", value: last.waistCm, start: first.waistCm, unit: "cm", lowerIsBetter: true),
            Row(id: "hombros", label: "Hombros", value: last.shouldersCm, start: first.shouldersCm, unit: "cm", lowerIsBetter: false),
            Row(id: "pecho", label: "Pecho", value: last.chestCm, start: first.chestCm, unit: "cm", lowerIsBetter: false),
            Row(id: "brazo", label: "Brazo", value: last.armCm, start: first.armCm, unit: "cm", lowerIsBetter: false),
            Row(id: "whtr", label: "Cintura / altura", value: ratio(last.waistCm, last.heightCm), start: ratio(first.waistCm, first.heightCm), unit: "", lowerIsBetter: true),
            Row(id: "v", label: "Hombros / cintura", value: ratio(last.shouldersCm, last.waistCm), start: ratio(first.shouldersCm, first.waistCm), unit: "", lowerIsBetter: false),
        ].filter { $0.value != nil }
        VStack(alignment: .leading, spacing: 8) {
            Text(first.id == last.id ? "Tus medidas" : "Desde tu primera revisión").font(.headline)
            ForEach(rows) { row in
                HStack {
                    Text(row.label).font(.subheadline)
                    Spacer()
                    let format = row.unit.isEmpty ? "%.2f" : "%.1f"
                    Text(String(format: format, row.value ?? 0) + (row.unit.isEmpty ? "" : " \(row.unit)"))
                        .font(.subheadline.bold().monospacedDigit())
                    if let start = row.start, let value = row.value, first.id != last.id, abs(value - start) > 0.001 {
                        let better = row.lowerIsBetter ? value < start : value > start
                        Text((value > start ? "+" : "") + String(format: format, value - start))
                            .font(.caption.bold().monospacedDigit())
                            .foregroundStyle(better ? Theme.success : Theme.danger)
                    }
                }
            }
            if rows.isEmpty {
                Text("Añade tus medidas en la próxima revisión para ver aquí cómo cambian.")
                    .font(.caption)
                    .foregroundStyle(Theme.muted)
            }
            Text("Cintura/altura: por debajo de 0,50 es saludable. Hombros/cintura: cuanto más alto, más forma en V (1,6 es el ideal clásico).")
                .font(.caption2)
                .foregroundStyle(Theme.muted)
        }
        .card()
    }
}

// MARK: - Revisión mensual

struct GlowCheckinView: View {
    @EnvironmentObject private var store: ProgressStore
    @Environment(\.dismiss) private var dismiss
    @State private var checkin = GlowCheckin()
    @State private var newPhotos: Set<String> = []
    @State private var saved = false

    private var previous: GlowCheckin? { store.state.glowCheckins.last }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                Text("Hazlo en 10 minutos: fotos, medidas y unas preguntas. Siempre en las mismas condiciones para que la comparación sea justa.")
                    .foregroundStyle(Theme.muted)

                SectionHeader(title: "Fotos", icon: "camera.fill")
                LessonBlockView(block: .bullets(Glow.photoTips), color: Theme.accent)
                ForEach(Glow.poses) { pose in
                    PosePhotoRow(pose: pose, current: checkin.photos[pose.id], reference: previous?.photos[pose.id]) { image in
                        if let old = checkin.photos[pose.id], newPhotos.contains(old) { GlowPhotos.delete(old); newPhotos.remove(old) }
                        if let name = GlowPhotos.save(image) {
                            checkin.photos[pose.id] = name
                            newPhotos.insert(name)
                        }
                    }
                }

                SectionHeader(title: "Medidas", icon: "ruler.fill")
                VStack(spacing: 12) {
                    measure("Altura (cm)", value: $checkin.heightCm, step: 1, range: 140...215)
                    measure("Peso (kg)", value: $checkin.weightKg, step: 0.1, range: 35...200)
                    measure("Cintura, a la altura del ombligo (cm)", value: $checkin.waistCm, step: 0.5, range: 50...170)
                    measure("Hombros, por la parte más ancha (cm)", value: $checkin.shouldersCm, step: 0.5, range: 70...170)
                    measure("Pecho (cm)", value: $checkin.chestCm, step: 0.5, range: 60...160)
                    measure("Brazo flexionado (cm)", value: $checkin.armCm, step: 0.5, range: 20...60)
                }
                .card()
                Text("Con una cinta de costura, sin apretar, después de soltar el aire. Siempre en el mismo sitio. Las medidas que no tengas, déjalas vacías.")
                    .font(.caption)
                    .foregroundStyle(Theme.muted)

                SectionHeader(title: "Cómo te ves", icon: "person.fill.questionmark")
                ForEach(Glow.questions) { q in
                    VStack(alignment: .leading, spacing: 6) {
                        Text(q.text).font(.subheadline.bold())
                        Picker(q.text, selection: Binding(get: { checkin.ratings[q.id] ?? 3 }, set: { checkin.ratings[q.id] = $0 })) {
                            ForEach(1...5, id: \.self) { Text("\($0)").tag($0) }
                        }
                        .pickerStyle(.segmented)
                        HStack {
                            Text(q.low)
                            Spacer()
                            Text(q.high)
                        }
                        .font(.caption2)
                        .foregroundStyle(Theme.muted)
                    }
                    .card()
                }
                TextField("Una nota para ti (opcional)", text: $checkin.note, axis: .vertical)
                    .textFieldStyle(.roundedBorder)

                Button {
                    for q in Glow.questions where checkin.ratings[q.id] == nil { checkin.ratings[q.id] = 3 }
                    store.saveCheckin(checkin)
                    saved = true
                    dismiss()
                } label: {
                    Label("Guardar revisión", systemImage: "checkmark").frame(maxWidth: .infinity)
                }
                .buttonStyle(PrimaryButtonStyle())
                Text(Glow.privacy).font(.caption).foregroundStyle(Theme.muted)
            }
            .padding()
        }
        .screenBackground()
        .navigationTitle("Revisión de glow up")
        .navigationBarTitleDisplayMode(.inline)
        .toolbar {
            ToolbarItem(placement: .cancellationAction) { Button("Cancelar") { dismiss() } }
        }
        .onAppear {
            guard checkin.heightCm == nil else { return }
            checkin.heightCm = previous?.heightCm ?? store.state.trainingPlan.map { Double($0.heightCm) }
            checkin.weightKg = store.currentWeight
            checkin.waistCm = previous?.waistCm
            checkin.shouldersCm = previous?.shouldersCm
            checkin.chestCm = previous?.chestCm
            checkin.armCm = previous?.armCm
        }
        .onDisappear {
            // Si cancelas, se borran las fotos que habías hecho.
            if !saved { newPhotos.forEach(GlowPhotos.delete) }
        }
    }

    private func measure(_ label: String, value: Binding<Double?>, step: Double, range: ClosedRange<Double>) -> some View {
        HStack {
            Text(label).font(.subheadline)
            Spacer()
            if let current = value.wrappedValue {
                Stepper(String(format: step < 1 ? "%.1f" : "%.0f", current), value: Binding(get: { current }, set: { value.wrappedValue = $0 }), in: range, step: step)
                    .fixedSize()
                Button { value.wrappedValue = nil } label: { Image(systemName: "xmark.circle.fill").foregroundStyle(Theme.muted) }
                    .buttonStyle(.plain)
            } else {
                Button("Añadir") { value.wrappedValue = (range.lowerBound + range.upperBound) / 2 }
                    .font(.subheadline.bold())
            }
        }
    }
}

struct PosePhotoRow: View {
    let pose: GlowPose
    let current: String?
    let reference: String?
    let onImage: (UIImage) -> Void

    @State private var item: PhotosPickerItem?
    @State private var showingCamera = false

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            Label(pose.title, systemImage: pose.icon).font(.headline)
            Text(pose.howTo).font(.caption).foregroundStyle(Theme.muted)
            HStack(spacing: 10) {
                thumb(current, placeholder: "Sin foto")
                if let reference {
                    VStack(spacing: 4) {
                        thumb(reference, placeholder: "")
                        Text("El mes pasado").font(.caption2).foregroundStyle(Theme.muted)
                    }
                }
                Spacer()
                VStack(spacing: 8) {
                    if UIImagePickerController.isSourceTypeAvailable(.camera) {
                        Button { showingCamera = true } label: { Label("Cámara", systemImage: "camera.fill") }
                            .buttonStyle(.bordered)
                    }
                    PhotosPicker(selection: $item, matching: .images) {
                        Label("Galería", systemImage: "photo.on.rectangle")
                    }
                    .buttonStyle(.bordered)
                }
            }
        }
        .card()
        .onChange(of: item) { _, newItem in
            guard let newItem else { return }
            Task {
                if let data = try? await newItem.loadTransferable(type: Data.self), let image = UIImage(data: data) {
                    await MainActor.run { onImage(image) }
                }
                await MainActor.run { item = nil }
            }
        }
        .fullScreenCover(isPresented: $showingCamera) {
            CameraPicker { onImage($0) }.ignoresSafeArea()
        }
    }

    @ViewBuilder
    private func thumb(_ name: String?, placeholder: String) -> some View {
        if let name, let image = GlowPhotos.load(name) {
            Image(uiImage: image)
                .resizable()
                .scaledToFill()
                .frame(width: 80, height: 106)
                .clipShape(RoundedRectangle(cornerRadius: 10))
        } else {
            RoundedRectangle(cornerRadius: 10)
                .fill(Theme.cardHighlight)
                .frame(width: 80, height: 106)
                .overlay(Text(placeholder).font(.caption2).foregroundStyle(Theme.muted))
        }
    }
}

/// Cámara del sistema.
struct CameraPicker: UIViewControllerRepresentable {
    let onImage: (UIImage) -> Void
    @Environment(\.dismiss) private var dismiss

    func makeUIViewController(context: Context) -> UIImagePickerController {
        let picker = UIImagePickerController()
        picker.sourceType = .camera
        picker.delegate = context.coordinator
        return picker
    }

    func updateUIViewController(_ controller: UIImagePickerController, context: Context) {}

    func makeCoordinator() -> Coordinator { Coordinator(self) }

    final class Coordinator: NSObject, UIImagePickerControllerDelegate, UINavigationControllerDelegate {
        let parent: CameraPicker
        init(_ parent: CameraPicker) { self.parent = parent }

        func imagePickerController(_ picker: UIImagePickerController, didFinishPickingMediaWithInfo info: [UIImagePickerController.InfoKey: Any]) {
            if let image = info[.originalImage] as? UIImage { parent.onImage(image) }
            parent.dismiss()
        }

        func imagePickerControllerDidCancel(_ picker: UIImagePickerController) {
            parent.dismiss()
        }
    }
}

// MARK: - Comparar

struct GlowCompareView: View {
    @EnvironmentObject private var store: ProgressStore
    @AppStorage("groq.visionModel") private var visionModel = GroqCoach.defaultVisionModel
    @State private var beforeID: UUID?
    @State private var afterID: UUID?
    @State private var slider = false
    @State private var split = 0.5
    @State private var confirmAI = false
    @State private var loading = false
    @State private var error: String?

    private var checkins: [GlowCheckin] { store.state.glowCheckins }
    private var before: GlowCheckin? { checkins.first { $0.id == beforeID } ?? checkins.first }
    private var after: GlowCheckin? { checkins.first { $0.id == afterID } ?? checkins.last }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                if let before, let after {
                    HStack {
                        picker("Antes", selection: $beforeID, current: before)
                        Image(systemName: "arrow.right").foregroundStyle(Theme.muted)
                        picker("Después", selection: $afterID, current: after)
                    }
                    if let a = before.score, let b = after.score, before.id != after.id {
                        GlowScoreCard(score: b, previous: a, title: "En la revisión del \(after.date.formatted(date: .abbreviated, time: .omitted))")
                        GlowPillarsCard(score: b, previous: a)
                        GlowMeasuresCard(first: before, last: after, previous: nil)
                    }
                    Picker("Vista", selection: $slider) {
                        Text("Lado a lado").tag(false)
                        Text("Deslizar").tag(true)
                    }
                    .pickerStyle(.segmented)
                    ForEach(Glow.poses) { pose in
                        if before.photos[pose.id] != nil || after.photos[pose.id] != nil {
                            SectionHeader(title: pose.title, icon: pose.icon)
                            photos(before.photos[pose.id], after.photos[pose.id])
                        }
                    }
                    aiSection(before: before, after: after)
                } else {
                    Text("Todavía no tienes revisiones.").foregroundStyle(Theme.muted)
                }
                Callout(kind: .info, text: Glow.healthy)
            }
            .padding()
        }
        .screenBackground()
        .navigationTitle("Comparar")
        .navigationBarTitleDisplayMode(.inline)
    }

    private func picker(_ title: String, selection: Binding<UUID?>, current: GlowCheckin) -> some View {
        Menu {
            ForEach(checkins) { c in
                Button(c.date.formatted(date: .long, time: .omitted)) { selection.wrappedValue = c.id }
            }
        } label: {
            VStack(alignment: .leading, spacing: 2) {
                Text(title).font(.caption2.bold()).foregroundStyle(Theme.muted)
                Text(current.date.formatted(date: .abbreviated, time: .omitted)).font(.subheadline.bold())
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .card()
        }
        .foregroundStyle(.white)
    }

    @ViewBuilder
    private func photos(_ a: String?, _ b: String?) -> some View {
        let imageA = a.flatMap(GlowPhotos.load)
        let imageB = b.flatMap(GlowPhotos.load)
        if slider, let imageA, let imageB {
            VStack(spacing: 8) {
                GeometryReader { geo in
                    ZStack(alignment: .leading) {
                        Image(uiImage: imageB).resizable().scaledToFill().frame(width: geo.size.width, height: geo.size.height).clipped()
                        Image(uiImage: imageA).resizable().scaledToFill().frame(width: geo.size.width, height: geo.size.height).clipped()
                            .mask(alignment: .leading) { Rectangle().frame(width: geo.size.width * split) }
                        Rectangle().fill(Theme.accent).frame(width: 2).offset(x: geo.size.width * split - 1)
                    }
                }
                .aspectRatio(3 / 4, contentMode: .fit)
                .clipShape(RoundedRectangle(cornerRadius: 14))
                Slider(value: $split, in: 0...1)
                HStack { Text("Antes"); Spacer(); Text("Después") }.font(.caption).foregroundStyle(Theme.muted)
            }
        } else {
            HStack(spacing: 8) {
                photo(imageA, label: "Antes")
                photo(imageB, label: "Después")
            }
        }
    }

    private func photo(_ image: UIImage?, label: String) -> some View {
        VStack(spacing: 4) {
            Group {
                if let image {
                    Image(uiImage: image).resizable().scaledToFill()
                } else {
                    Theme.cardHighlight.overlay(Text("Sin foto").font(.caption).foregroundStyle(Theme.muted))
                }
            }
            .frame(maxWidth: .infinity)
            .aspectRatio(3 / 4, contentMode: .fit)
            .clipShape(RoundedRectangle(cornerRadius: 12))
            Text(label).font(.caption).foregroundStyle(Theme.muted)
        }
    }

    @ViewBuilder
    private func aiSection(before: GlowCheckin, after: GlowCheckin) -> some View {
        SectionHeader(title: "Análisis con IA", icon: "wand.and.stars")
        VStack(alignment: .leading, spacing: 10) {
            if let report = after.aiReport {
                Text(report.summary).font(.subheadline)
                if !report.changes.isEmpty {
                    Text("Cambios que se ven").font(.caption.bold()).foregroundStyle(Theme.success)
                    LessonBlockView(block: .bullets(report.changes), color: Theme.success)
                }
                if !report.next.isEmpty {
                    Text("Para el próximo mes").font(.caption.bold()).foregroundStyle(Theme.accent)
                    LessonBlockView(block: .bullets(report.next), color: Theme.accent)
                }
                Text("Análisis del \(report.date.formatted(date: .abbreviated, time: .omitted)). La IA puede equivocarse: tus medidas mandan.")
                    .font(.caption2)
                    .foregroundStyle(Theme.muted)
            } else {
                Text("La IA compara tus fotos de frente y te dice qué cambios se ven y qué hacer el próximo mes. No puntúa tu belleza.")
                    .font(.subheadline)
                    .foregroundStyle(Theme.muted)
            }
            if KeyStore.get() == nil {
                NavigationLink { CoachSettingsView() } label: {
                    Label("Configura tu clave de Groq", systemImage: "key.fill").frame(maxWidth: .infinity)
                }
                .buttonStyle(PrimaryButtonStyle(color: Theme.cardHighlight))
            } else if before.id != after.id, before.photos["frente"] != nil, after.photos["frente"] != nil {
                Button {
                    confirmAI = true
                } label: {
                    Label(after.aiReport == nil ? "Analizar el cambio" : "Volver a analizar", systemImage: "wand.and.stars").frame(maxWidth: .infinity)
                }
                .buttonStyle(PrimaryButtonStyle(color: Theme.cardHighlight))
                .disabled(loading)
            } else {
                Text("Necesitas la foto de frente en las dos revisiones que comparas.").font(.caption).foregroundStyle(Theme.muted)
            }
            if loading { ProgressView("Analizando tus fotos…").frame(maxWidth: .infinity) }
            if let error { Text(error).font(.caption).foregroundStyle(Theme.danger) }
        }
        .card()
        .confirmationDialog("¿Enviar tus fotos a Groq?", isPresented: $confirmAI, titleVisibility: .visible) {
            Button("Enviar las 2 fotos de frente") { analyze(before: before, after: after) }
        } message: {
            Text("Se enviarán a Groq las fotos de frente de las dos revisiones (reducidas) para analizarlas. No se guardan en la app de Groq, pero salen de tu móvil.")
        }
    }

    private func analyze(before: GlowCheckin, after: GlowCheckin) {
        guard let key = KeyStore.get(), let a = before.photos["frente"].flatMap(GlowPhotos.load),
              let b = after.photos["frente"].flatMap(GlowPhotos.load) else { return }
        loading = true
        error = nil
        Task {
            do {
                let (report, used) = try await GroqCoach.analyze(before: a, after: b, beforeDate: before.date, afterDate: after.date,
                                                                 pose: "de frente", key: key, model: visionModel)
                await MainActor.run {
                    store.setAIReport(report, for: after.id)
                    visionModel = used
                    loading = false
                }
            } catch {
                await MainActor.run {
                    self.error = error.localizedDescription
                    loading = false
                }
            }
        }
    }
}

/// Tarjeta para Base.
struct GlowCard: View {
    @EnvironmentObject private var store: ProgressStore

    var body: some View {
        let score = store.glowScore()
        HStack(spacing: 14) {
            Image(systemName: "sparkles")
                .font(.title)
                .foregroundStyle(.black)
                .frame(width: 52, height: 52)
                .background(Theme.accent, in: RoundedRectangle(cornerRadius: 14))
            VStack(alignment: .leading, spacing: 2) {
                Text(store.glowActive ? "Glow up · \(score.total)/100" : "Empieza tu glow up").font(.headline)
                Text(store.glowActive
                     ? (store.glowReviewDue() ? "Hoy toca tu revisión mensual" : "\(GlowEngine.label(score.total)) · potencial \(GlowEngine.potential(score))")
                     : "Fotos cada mes, puntuación, potencial y plan para mejorar tu imagen.")
                    .font(.caption)
                    .foregroundStyle(store.glowReviewDue() ? Theme.accent : Theme.muted)
            }
            Spacer()
            Image(systemName: "chevron.right").foregroundStyle(Theme.muted)
        }
        .foregroundStyle(.white)
        .card()
    }
}

// MARK: - Tus productos

struct GlowProductsView: View {
    @EnvironmentObject private var store: ProgressStore
    @AppStorage("groq.model") private var model = GroqCoach.defaultModel
    @State private var editingProfile = false
    @State private var adding = false
    @State private var loading = false
    @State private var error: String?

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                Text(Glow.productsIntro).foregroundStyle(Theme.muted)

                Button { editingProfile = true } label: {
                    HStack(spacing: 12) {
                        Image(systemName: "person.crop.circle.badge.questionmark").font(.title2).foregroundStyle(Theme.accent)
                        VStack(alignment: .leading, spacing: 2) {
                            Text("Tu piel y tu pelo").font(.headline)
                            Text(store.state.careProfile?.summary ?? "Dinos cómo son para que las recomendaciones sean para ti.")
                                .font(.caption)
                                .foregroundStyle(Theme.muted)
                                .multilineTextAlignment(.leading)
                        }
                        Spacer()
                        Image(systemName: "chevron.right").foregroundStyle(Theme.muted)
                    }
                    .foregroundStyle(.white)
                    .card()
                }
                .buttonStyle(.plain)

                Button { adding = true } label: {
                    Label("Escanear un producto", systemImage: "camera.viewfinder").frame(maxWidth: .infinity)
                }
                .buttonStyle(PrimaryButtonStyle())

                if !store.missingEssentials.isEmpty {
                    Callout(kind: .warning, text: "**Te falta para una rutina completa:** " + store.missingEssentials.map(\.title).joined(separator: ", ").lowercased() + ".")
                }

                ForEach(Glow.slots.indices, id: \.self) { i in
                    let slot = Glow.slots[i]
                    let title = Glow.slotTitles[i]
                    let items = store.routine(slot)
                    if !items.isEmpty {
                        SectionHeader(title: title, icon: slot == "manana" ? "sun.max.fill" : slot == "noche" ? "moon.fill" : slot == "ducha" ? "shower.fill" : "calendar")
                        ForEach(Array(items.enumerated()), id: \.offset) { index, product in
                            NavigationLink {
                                GlowProductEditView(product: product)
                            } label: {
                                ProductRow(product: product, step: index + 1)
                            }
                            .buttonStyle(.plain)
                        }
                    }
                }

                if !store.state.products.isEmpty {
                    SectionHeader(title: "Revisión de tu rutina", icon: "wand.and.stars")
                    VStack(alignment: .leading, spacing: 8) {
                        if let review = store.state.routineReview {
                            Text(review.summary).font(.subheadline)
                            reviewList("Cuidado con", review.conflicts, Theme.danger)
                            reviewList("Te falta", review.missing, Theme.accent)
                            reviewList("Lo que más te ayudaría", review.changes, Theme.success)
                        } else {
                            Text("La IA revisa todos tus productos juntos: si alguno choca con otro, qué te falta para tu piel y qué cambiar primero.")
                                .font(.subheadline)
                                .foregroundStyle(Theme.muted)
                        }
                        if KeyStore.get() == nil {
                            NavigationLink { CoachSettingsView() } label: {
                                Label("Configura tu clave de Groq", systemImage: "key.fill").frame(maxWidth: .infinity)
                            }
                            .buttonStyle(PrimaryButtonStyle(color: Theme.cardHighlight))
                        } else {
                            Button { review() } label: {
                                Label(store.state.routineReview == nil ? "Revisar mi rutina" : "Volver a revisar", systemImage: "wand.and.stars").frame(maxWidth: .infinity)
                            }
                            .buttonStyle(PrimaryButtonStyle(color: Theme.cardHighlight))
                            .disabled(loading)
                        }
                        if loading { ProgressView("Revisando tu rutina…").frame(maxWidth: .infinity) }
                        if let error { Text(error).font(.caption).foregroundStyle(Theme.danger) }
                    }
                    .card()
                }

                Callout(kind: .info, text: Glow.productsWarning)
            }
            .padding()
        }
        .screenBackground()
        .navigationTitle("Tus productos")
        .sheet(isPresented: $editingProfile) { CareProfileForm() }
        .fullScreenCover(isPresented: $adding) {
            NavigationStack { GlowProductEditView(product: GlowProduct(), isNew: true) }
        }
    }

    @ViewBuilder
    private func reviewList(_ title: String, _ items: [String], _ color: Color) -> some View {
        if !items.isEmpty {
            Text(title).font(.caption.bold()).foregroundStyle(color)
            LessonBlockView(block: .bullets(items), color: color)
        }
    }

    private func review() {
        guard let key = KeyStore.get() else { return }
        let profile = store.state.careProfile ?? CareProfile()
        loading = true
        error = nil
        Task {
            do {
                let result = try await GroqCoach.reviewRoutine(store.state.products, profile: profile, key: key, model: model)
                await MainActor.run { store.state.routineReview = result; loading = false }
            } catch {
                await MainActor.run { self.error = error.localizedDescription; loading = false }
            }
        }
    }
}

struct ProductRow: View {
    let product: GlowProduct
    let step: Int

    var body: some View {
        let kind = ProgressStore.kind(product.kind)
        HStack(spacing: 12) {
            Text("\(step)").font(.headline).foregroundStyle(Theme.accent).frame(width: 20)
            if let name = product.photo, let image = GlowPhotos.load(name) {
                Image(uiImage: image).resizable().scaledToFill().frame(width: 44, height: 44).clipShape(RoundedRectangle(cornerRadius: 8))
            } else {
                Image(systemName: kind.icon).font(.title3).foregroundStyle(Theme.accent).frame(width: 44, height: 44)
                    .background(Theme.cardHighlight, in: RoundedRectangle(cornerRadius: 8))
            }
            VStack(alignment: .leading, spacing: 2) {
                Text(product.name.isEmpty ? kind.title : product.name).font(.headline).lineLimit(1)
                Text(kind.title + (product.brand.isEmpty ? "" : " · \(product.brand)")).font(.caption).foregroundStyle(Theme.muted).lineLimit(1)
            }
            Spacer()
            if let verdict = product.verdict { VerdictPill(verdict: verdict) }
        }
        .foregroundStyle(.white)
        .card()
    }
}

struct VerdictPill: View {
    let verdict: String

    var body: some View {
        switch verdict {
        case "bien": Pill(text: "Te va bien", icon: "checkmark", color: Theme.success)
        case "cambiar": Pill(text: "Cámbialo", icon: "arrow.triangle.2.circlepath", color: Theme.danger)
        default: Pill(text: "Ajusta el uso", icon: "slider.horizontal.3", color: Theme.accent)
        }
    }
}

struct CareProfileForm: View {
    @EnvironmentObject private var store: ProgressStore
    @Environment(\.dismiss) private var dismiss
    @State private var profile = CareProfile()

    var body: some View {
        NavigationStack {
            Form {
                Section("Tipo de piel") {
                    Picker("Piel", selection: $profile.skin) { ForEach(Glow.skinTypes, id: \.self) { Text($0) } }
                }
                Section("Qué te preocupa de la piel") {
                    ForEach(Glow.skinConcerns, id: \.self) { c in toggle(c, in: $profile.skinConcerns) }
                }
                Section("Tipo de pelo") {
                    Picker("Pelo", selection: $profile.hair) { ForEach(Glow.hairTypes, id: \.self) { Text($0) } }
                }
                Section("Qué te preocupa del pelo y la barba") {
                    ForEach(Glow.hairConcerns, id: \.self) { c in toggle(c, in: $profile.hairConcerns) }
                }
            }
            .navigationTitle("Tu piel y tu pelo")
            .toolbar {
                ToolbarItem(placement: .cancellationAction) { Button("Cancelar") { dismiss() } }
                ToolbarItem(placement: .confirmationAction) {
                    Button("Guardar") {
                        store.state.careProfile = profile
                        store.state.routineReview = nil
                        dismiss()
                    }
                }
            }
            .onAppear { profile = store.state.careProfile ?? CareProfile() }
        }
    }

    private func toggle(_ value: String, in list: Binding<[String]>) -> some View {
        Toggle(value, isOn: Binding(get: { list.wrappedValue.contains(value) }, set: { on in
            if on { list.wrappedValue.append(value) } else { list.wrappedValue.removeAll { $0 == value } }
        }))
    }
}

struct GlowProductEditView: View {
    @EnvironmentObject private var store: ProgressStore
    @Environment(\.dismiss) private var dismiss
    @AppStorage("groq.visionModel") private var visionModel = GroqCoach.defaultVisionModel
    @State private var product: GlowProduct
    @State private var newPhoto: String?
    @State private var saved = false
    @State private var item: PhotosPickerItem?
    @State private var showingCamera = false
    @State private var confirmAI = false
    @State private var confirmDelete = false
    @State private var loading = false
    @State private var error: String?
    let isNew: Bool

    init(product: GlowProduct, isNew: Bool = false) {
        _product = State(initialValue: product)
        self.isNew = isNew
    }

    var body: some View {
        let kind = ProgressStore.kind(product.kind)
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                HStack(spacing: 12) {
                    if let name = product.photo, let image = GlowPhotos.load(name) {
                        Image(uiImage: image).resizable().scaledToFill().frame(width: 110, height: 140).clipShape(RoundedRectangle(cornerRadius: 12))
                    } else {
                        RoundedRectangle(cornerRadius: 12).fill(Theme.cardHighlight).frame(width: 110, height: 140)
                            .overlay(Image(systemName: "camera.viewfinder").font(.largeTitle).foregroundStyle(Theme.muted))
                    }
                    VStack(alignment: .leading, spacing: 8) {
                        Text("Foto de la etiqueta, mejor la de atrás con los ingredientes.").font(.caption).foregroundStyle(Theme.muted)
                        if UIImagePickerController.isSourceTypeAvailable(.camera) {
                            Button { showingCamera = true } label: { Label("Cámara", systemImage: "camera.fill") }.buttonStyle(.bordered)
                        }
                        PhotosPicker(selection: $item, matching: .images) { Label("Galería", systemImage: "photo.on.rectangle") }
                            .buttonStyle(.bordered)
                    }
                }

                if product.photo != nil {
                    if KeyStore.get() == nil {
                        NavigationLink { CoachSettingsView() } label: {
                            Label("Configura tu clave de Groq para analizarlo", systemImage: "key.fill").frame(maxWidth: .infinity)
                        }
                        .buttonStyle(PrimaryButtonStyle(color: Theme.cardHighlight))
                    } else {
                        Button { confirmAI = true } label: {
                            Label(product.verdict == nil ? "Analizar con IA" : "Volver a analizar", systemImage: "wand.and.stars").frame(maxWidth: .infinity)
                        }
                        .buttonStyle(PrimaryButtonStyle())
                        .disabled(loading)
                    }
                    if loading { ProgressView("Leyendo la etiqueta…").frame(maxWidth: .infinity) }
                    if let error { Text(error).font(.caption).foregroundStyle(Theme.danger) }
                }

                if let verdict = product.verdict {
                    VStack(alignment: .leading, spacing: 8) {
                        VerdictPill(verdict: verdict)
                        if !product.reasons.isEmpty { LessonBlockView(block: .bullets(product.reasons), color: Theme.accent) }
                        if !product.warning.isEmpty { Callout(kind: .warning, text: product.warning) }
                        if !product.change.isEmpty {
                            Text(verdict == "bien" ? "Para sacarle más partido" : "Qué buscar en su lugar").font(.caption.bold()).foregroundStyle(Theme.success)
                            Text(product.change).font(.subheadline)
                        }
                        if !product.ingredients.isEmpty {
                            Text("Ingredientes clave").font(.caption.bold()).foregroundStyle(Theme.muted)
                            LessonBlockView(block: .bullets(product.ingredients), color: Theme.muted)
                        }
                    }
                    .card()
                }

                SectionHeader(title: "Producto", icon: "shippingbox.fill")
                VStack(spacing: 10) {
                    TextField("Nombre", text: $product.name).textFieldStyle(.roundedBorder)
                    TextField("Marca", text: $product.brand).textFieldStyle(.roundedBorder)
                    Picker("Tipo", selection: $product.kind) {
                        ForEach(Glow.productKinds) { Label($0.title, systemImage: $0.icon).tag($0.id) }
                    }
                }
                .card()

                SectionHeader(title: "Cómo usarlo", icon: "list.number")
                Text(product.howTo.isEmpty ? kind.howTo : product.howTo).font(.subheadline).card()
                Text("Momento: " + kind.slots.compactMap { slot in Glow.slots.firstIndex(of: slot).map { Glow.slotTitles[$0] } }.joined(separator: " y ").lowercased())
                    .font(.caption)
                    .foregroundStyle(Theme.muted)

                Button {
                    store.saveProduct(product)
                    saved = true
                    dismiss()
                } label: {
                    Label("Guardar", systemImage: "checkmark").frame(maxWidth: .infinity)
                }
                .buttonStyle(PrimaryButtonStyle())
                if !isNew {
                    Button("Quitar de mis productos", role: .destructive) { confirmDelete = true }.frame(maxWidth: .infinity)
                }
                Callout(kind: .info, text: Glow.productsWarning)
            }
            .padding()
        }
        .screenBackground()
        .navigationTitle(isNew ? "Nuevo producto" : (product.name.isEmpty ? kind.title : product.name))
        .navigationBarTitleDisplayMode(.inline)
        .toolbar {
            if isNew { ToolbarItem(placement: .cancellationAction) { Button("Cancelar") { dismiss() } } }
        }
        .onChange(of: item) { _, newItem in
            guard let newItem else { return }
            Task {
                if let data = try? await newItem.loadTransferable(type: Data.self), let image = UIImage(data: data) {
                    await MainActor.run { setPhoto(image) }
                }
                await MainActor.run { item = nil }
            }
        }
        .fullScreenCover(isPresented: $showingCamera) { CameraPicker { setPhoto($0) }.ignoresSafeArea() }
        .confirmationDialog("¿Enviar la foto a Groq?", isPresented: $confirmAI, titleVisibility: .visible) {
            Button("Enviar la foto del producto") { analyze() }
        } message: {
            Text("Se enviará la foto de la etiqueta (reducida) y tu tipo de piel y pelo para analizarla.")
        }
        .confirmationDialog("¿Quitar este producto?", isPresented: $confirmDelete, titleVisibility: .visible) {
            Button("Quitar", role: .destructive) {
                store.deleteProduct(product)
                saved = true
                dismiss()
            }
        }
        .onDisappear {
            if !saved, let newPhoto { GlowPhotos.delete(newPhoto) }
        }
    }

    private func setPhoto(_ image: UIImage) {
        if let newPhoto { GlowPhotos.delete(newPhoto) }
        guard let name = GlowPhotos.save(image) else { return }
        newPhoto = name
        product.photo = name
    }

    private func analyze() {
        guard let key = KeyStore.get(), let name = product.photo, let image = GlowPhotos.load(name) else { return }
        let profile = store.state.careProfile ?? CareProfile()
        loading = true
        error = nil
        Task {
            do {
                let (result, used) = try await GroqCoach.analyzeProduct(image, base: product, profile: profile, key: key, model: visionModel)
                await MainActor.run { product = result; visionModel = used; loading = false }
            } catch {
                await MainActor.run { self.error = error.localizedDescription; loading = false }
            }
        }
    }
}

struct ProductsCard: View {
    @EnvironmentObject private var store: ProgressStore

    var body: some View {
        let count = store.state.products.count
        let toChange = store.state.products.filter { $0.verdict == "cambiar" }.count
        HStack(spacing: 14) {
            Image(systemName: "camera.viewfinder").font(.title2).foregroundStyle(Theme.accent).frame(width: 40)
            VStack(alignment: .leading, spacing: 2) {
                Text("Tus productos").font(.headline)
                Text(count == 0 ? "Escanea lo que usas en piel, pelo y barba y te digo qué te conviene."
                     : "\(count) productos\(toChange > 0 ? " · \(toChange) para cambiar" : "")\(store.missingEssentials.isEmpty ? "" : " · te faltan \(store.missingEssentials.count)")")
                    .font(.caption)
                    .foregroundStyle(Theme.muted)
            }
            Spacer()
            Image(systemName: "chevron.right").foregroundStyle(Theme.muted)
        }
        .foregroundStyle(.white)
        .card()
    }
}

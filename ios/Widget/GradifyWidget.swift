import WidgetKit
import SwiftUI

// Home Screen widget: how many flashcards are due today, the topic to do next, and a ring for mastery. The app writes
// them into the shared App Group (the GradifyWidget plugin in AppDelegate.swift); this only reads them. It sets no target
// and shows no streak: with nothing due it says so kindly. System colours, so it follows light and dark.
// Tapping it opens the study screen.
private let group = "group.com.getgradify.app"

struct DueEntry: TimelineEntry {
    let date: Date
    let due: Int?        // nil until the app has opened once
    var next: String? = nil
    var nextDue: Int = 0
    var mastery: Int? = nil
}

struct DueProvider: TimelineProvider {
    private func read() -> DueEntry {
        let d = UserDefaults(suiteName: group)
        let due = d?.object(forKey: "due") == nil ? nil : d?.integer(forKey: "due")
        let mastery = d?.object(forKey: "mastery") == nil ? nil : d?.integer(forKey: "mastery")
        return DueEntry(date: Date(), due: due, next: d?.string(forKey: "next"), nextDue: d?.integer(forKey: "nextDue") ?? 0, mastery: mastery)
    }
    private var sample: DueEntry { DueEntry(date: Date(), due: 12, next: "Membrane transport", nextDue: 12, mastery: 64) }
    func placeholder(in context: Context) -> DueEntry { sample }
    func getSnapshot(in context: Context, completion: @escaping (DueEntry) -> Void) {
        let entry = read()
        completion(entry.due == nil ? sample : entry)
    }
    func getTimeline(in context: Context, completion: @escaping (Timeline<DueEntry>) -> Void) {
        completion(Timeline(entries: [read()], policy: .after(Date().addingTimeInterval(30 * 60))))
    }
}

private extension View {
    @ViewBuilder func widgetBackground() -> some View {
        if #available(iOSApplicationExtension 17.0, *) {
            self.containerBackground(for: .widget) { Color(.systemBackground) }
        } else {
            self.background(Color(.systemBackground))
        }
    }
}

private struct Ring: View {
    let percent: Int
    var body: some View {
        ZStack {
            Circle().stroke(Color.primary.opacity(0.15), lineWidth: 4)
            Circle().trim(from: 0, to: CGFloat(min(max(percent, 0), 100)) / 100)
                .stroke(Color.primary, style: StrokeStyle(lineWidth: 4, lineCap: .round))
                .rotationEffect(.degrees(-90))
            Text("\(percent)").font(.system(size: 11, weight: .semibold, design: .monospaced))
        }
        .frame(width: 34, height: 34)
        .accessibilityElement(children: .ignore)
        .accessibilityLabel("Mastery \(percent) percent")
    }
}

struct DueView: View {
    let entry: DueEntry
    @Environment(\.widgetFamily) var family

    var body: some View {
        VStack(alignment: .leading, spacing: 4) {
            HStack(alignment: .top) {
                Text("Gradify").font(.caption.weight(.semibold)).foregroundColor(.secondary)
                Spacer(minLength: 4)
                if let mastery = entry.mastery { Ring(percent: mastery) }
            }
            Spacer(minLength: 0)
            if let due = entry.due {
                if due > 0 {
                    Text("\(due)").font(.system(size: family == .systemSmall ? 40 : 46, weight: .bold, design: .monospaced))
                    Text(due == 1 ? "card due today" : "cards due today").font(.caption).foregroundColor(.secondary)
                    if let next = entry.next {
                        Text(family == .systemSmall ? next : "Next: \(next) · \(entry.nextDue) due")
                            .font(.system(.caption2, design: .monospaced)).lineLimit(1)
                    }
                } else {
                    Text("All clear").font(.title2.weight(.bold))
                    Text("Nothing due today. Rest is part of it.").font(.footnote).foregroundColor(.secondary)
                }
            } else {
                Text("Open Gradify").font(.title3.weight(.bold))
                Text("to see what's due today.").font(.footnote).foregroundColor(.secondary)
            }
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading)
        .padding()
        .widgetBackground()
        .widgetURL(URL(string: "com.getgradify.app://go/study"))
    }
}

@main
struct GradifyWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "GradifyDue", provider: DueProvider()) { entry in DueView(entry: entry) }
            .configurationDisplayName("Cards due")
            .description("Flashcards waiting today, what to do next, and your mastery.")
            .supportedFamilies([.systemSmall, .systemMedium])
    }
}

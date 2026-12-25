import WidgetKit
import SwiftUI

// Home Screen widget: how many flashcards are due today. The app writes the number into the shared App Group (the
// GradifyWidget plugin in AppDelegate.swift); this only reads it. It sets no target and shows no streak: with nothing due it
// says so kindly. Tapping it opens the study screen.
private let group = "group.com.getgradify.app"

struct DueEntry: TimelineEntry {
    let date: Date
    let due: Int?        // nil until the app has opened once
}

struct DueProvider: TimelineProvider {
    private func read() -> Int? {
        let d = UserDefaults(suiteName: group)
        return d?.object(forKey: "due") == nil ? nil : d?.integer(forKey: "due")
    }
    func placeholder(in context: Context) -> DueEntry { DueEntry(date: Date(), due: 12) }
    func getSnapshot(in context: Context, completion: @escaping (DueEntry) -> Void) { completion(DueEntry(date: Date(), due: read() ?? 12)) }
    func getTimeline(in context: Context, completion: @escaping (Timeline<DueEntry>) -> Void) {
        let entry = DueEntry(date: Date(), due: read())
        completion(Timeline(entries: [entry], policy: .after(Date().addingTimeInterval(30 * 60))))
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

struct DueView: View {
    let entry: DueEntry
    @Environment(\.widgetFamily) var family

    var body: some View {
        VStack(alignment: .leading, spacing: 4) {
            Text("Gradify").font(.caption.weight(.semibold)).foregroundColor(.secondary)
            Spacer(minLength: 0)
            if let due = entry.due {
                if due > 0 {
                    Text("\(due)").font(.system(size: family == .systemSmall ? 48 : 56, weight: .heavy, design: .rounded))
                    Text(due == 1 ? "card due today" : "cards due today").font(.subheadline).foregroundColor(.secondary)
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
            .description("How many flashcards are waiting for you today.")
            .supportedFamilies([.systemSmall, .systemMedium])
    }
}

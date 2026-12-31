import Foundation
import UIKit
import Capacitor
import CoreSpotlight
import UniformTypeIdentifiers
#if canImport(ActivityKit)
import ActivityKit
#endif
#if canImport(AppIntents)
import AppIntents
#endif

// Three small iPhone-only extras. The page does the thinking; this file only hands things to the system:
//   1. the focus timer on the Lock Screen and Dynamic Island (Live Activity, iOS 16.1+)
//   2. Siri and Shortcuts phrases (App Intents, iOS 16+)
//   3. Spotlight search for your deck names (Core Spotlight, titles only)
// The app still runs on iOS 15: every newer call sits behind an availability check, and on iOS 15 these simply do nothing.

// MARK: - Where Siri, Shortcuts and Spotlight want to land

extension Notification.Name {
    static let gradifyRoutePending = Notification.Name("gradifyRoutePending")
}

/// A screen the system asked for. Stored until the page picks it up (the page checks it against its own list: kit/native/shortcuts.js).
enum GradifyRoute {
    private static let key = "gradify.pendingRoute"

    static func set(_ route: String) {
        guard !route.isEmpty, route.count <= 80 else { return }
        UserDefaults.standard.set(route, forKey: key)
        NotificationCenter.default.post(name: .gradifyRoutePending, object: nil)
    }

    /// Hands over the waiting route, once.
    static func take() -> String? {
        guard let r = UserDefaults.standard.string(forKey: key) else { return nil }
        UserDefaults.standard.removeObject(forKey: key)
        return r
    }
}

// MARK: - Live Activity: the focus timer

#if canImport(ActivityKit)
@available(iOS 16.1, *)
enum FocusActivityController {
    static func start(title: String, seconds: Int) {
        guard ActivityAuthorizationInfo().areActivitiesEnabled else { return }
        endAll()
        let state = FocusAttributes.ContentState(end: Date().addingTimeInterval(Double(seconds)), remaining: seconds, paused: false)
        let attributes = FocusAttributes(title: title)
        if #available(iOS 16.2, *) {
            _ = try? Activity<FocusAttributes>.request(attributes: attributes, content: ActivityContent(state: state, staleDate: nil), pushType: nil)
        } else {
            _ = try? Activity<FocusAttributes>.request(attributes: attributes, contentState: state, pushType: nil)
        }
    }

    static func update(remaining: Int, paused: Bool) {
        let state = FocusAttributes.ContentState(end: Date().addingTimeInterval(Double(remaining)), remaining: remaining, paused: paused)
        for activity in Activity<FocusAttributes>.activities {
            Task {
                if #available(iOS 16.2, *) { await activity.update(ActivityContent(state: state, staleDate: nil)) }
                else { await activity.update(using: state) }
            }
        }
    }

    static func endAll() {
        for activity in Activity<FocusAttributes>.activities {
            Task {
                if #available(iOS 16.2, *) { await activity.end(nil, dismissalPolicy: .immediate) }
                else { await activity.end(using: nil, dismissalPolicy: .immediate) }
            }
        }
    }
}
#endif

/// The page calls GradifyActivity.start / pause / resume / end from the focus timer (kit/native/activity.js).
@objc(GradifyActivityPlugin)
public class GradifyActivityPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "GradifyActivityPlugin"
    public let jsName = "GradifyActivity"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "start", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "pause", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "resume", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "end", returnType: CAPPluginReturnPromise),
    ]

    @objc func start(_ call: CAPPluginCall) {
        #if canImport(ActivityKit)
        if #available(iOS 16.1, *) {
            let seconds = min(max(call.getInt("seconds") ?? 0, 1), 6 * 3600)
            FocusActivityController.start(title: String((call.getString("title") ?? "Focus").prefix(40)), seconds: seconds)
            call.resolve(["supported": true]); return
        }
        #endif
        call.resolve(["supported": false])
    }

    @objc func pause(_ call: CAPPluginCall) { change(call, paused: true) }
    @objc func resume(_ call: CAPPluginCall) { change(call, paused: false) }

    private func change(_ call: CAPPluginCall, paused: Bool) {
        #if canImport(ActivityKit)
        if #available(iOS 16.1, *) { FocusActivityController.update(remaining: min(max(call.getInt("seconds") ?? 0, 0), 6 * 3600), paused: paused) }
        #endif
        call.resolve()
    }

    @objc func end(_ call: CAPPluginCall) {
        #if canImport(ActivityKit)
        if #available(iOS 16.1, *) { FocusActivityController.endAll() }
        #endif
        call.resolve()
    }
}

// MARK: - Siri and Shortcuts (App Intents)

#if canImport(AppIntents)
@available(iOS 16.0, *)
struct ReviewCardsIntent: AppIntent {
    static var title: LocalizedStringResource = "Review my cards"
    static var description = IntentDescription("Open Gradify at the flashcards that are due.")
    static var openAppWhenRun: Bool = true
    func perform() async throws -> some IntentResult { GradifyRoute.set("study"); return .result() }
}

@available(iOS 16.0, *)
struct StartFocusIntent: AppIntent {
    static var title: LocalizedStringResource = "Start a focus timer"
    static var description = IntentDescription("Open Gradify's focus timer on what you have open.")
    static var openAppWhenRun: Bool = true
    func perform() async throws -> some IntentResult { GradifyRoute.set("focus"); return .result() }
}

@available(iOS 16.0, *)
struct PlanDayIntent: AppIntent {
    static var title: LocalizedStringResource = "Show my day"
    static var description = IntentDescription("Open today's timeline in Gradify.")
    static var openAppWhenRun: Bool = true
    func perform() async throws -> some IntentResult { GradifyRoute.set("day"); return .result() }
}

@available(iOS 16.0, *)
struct AskGradifyIntent: AppIntent {
    static var title: LocalizedStringResource = "Ask a study question"
    static var description = IntentDescription("Open Ask in Gradify.")
    static var openAppWhenRun: Bool = true
    func perform() async throws -> some IntentResult { GradifyRoute.set("ask"); return .result() }
}

@available(iOS 16.0, *)
struct GradifyShortcuts: AppShortcutsProvider {
    static var appShortcuts: [AppShortcut] {
        AppShortcut(intent: ReviewCardsIntent(), phrases: ["Review my cards in \(.applicationName)", "Open my flashcards in \(.applicationName)"], shortTitle: "Review cards", systemImageName: "rectangle.stack")
        AppShortcut(intent: StartFocusIntent(), phrases: ["Start a focus timer in \(.applicationName)", "Focus with \(.applicationName)"], shortTitle: "Focus timer", systemImageName: "timer")
        AppShortcut(intent: PlanDayIntent(), phrases: ["Show my day in \(.applicationName)", "What is on today in \(.applicationName)"], shortTitle: "My day", systemImageName: "calendar")
        AppShortcut(intent: AskGradifyIntent(), phrases: ["Ask \(.applicationName) a question"], shortTitle: "Ask", systemImageName: "sparkles")
    }
}
#endif

// MARK: - The page's side: pick up a waiting route, and keep Spotlight's deck names current

@objc(GradifyShortcutsPlugin)
public class GradifyShortcutsPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "GradifyShortcutsPlugin"
    public let jsName = "GradifyShortcuts"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "consume", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "indexDecks", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "clearIndex", returnType: CAPPluginReturnPromise),
    ]
    private static let domain = "com.getgradify.app.decks"

    override public func load() {
        NotificationCenter.default.addObserver(forName: .gradifyRoutePending, object: nil, queue: .main) { [weak self] _ in
            if let r = GradifyRoute.take() { self?.notifyListeners("route", data: ["route": r], retainUntilConsumed: true) }
        }
    }

    /// Cold start: the route Siri, a shortcut or Spotlight asked for before the page was ready.
    @objc func consume(_ call: CAPPluginCall) {
        if let r = GradifyRoute.take() { call.resolve(["route": r]) } else { call.resolve() }
    }

    /// Deck names only (no card text), so searching the phone for a deck opens it. Replaces what was indexed before.
    @objc func indexDecks(_ call: CAPPluginCall) {
        let raw = call.getArray("items", JSObject.self) ?? []
        let items: [CSSearchableItem] = raw.prefix(200).compactMap { o in
            guard let id = o["id"] as? String, !id.isEmpty, let title = o["title"] as? String, !title.isEmpty else { return nil }
            let set = CSSearchableItemAttributeSet(contentType: UTType.text)
            set.title = title
            set.contentDescription = o["detail"] as? String
            set.keywords = ["Gradify", "flashcards", "deck"]
            return CSSearchableItem(uniqueIdentifier: "deck/" + id, domainIdentifier: GradifyShortcutsPlugin.domain, attributeSet: set)
        }
        let index = CSSearchableIndex.default()
        index.deleteSearchableItems(withDomainIdentifiers: [GradifyShortcutsPlugin.domain]) { _ in
            index.indexSearchableItems(items) { _ in call.resolve(["count": items.count]) }
        }
    }

    @objc func clearIndex(_ call: CAPPluginCall) {
        CSSearchableIndex.default().deleteSearchableItems(withDomainIdentifiers: [GradifyShortcutsPlugin.domain]) { _ in call.resolve() }
    }
}

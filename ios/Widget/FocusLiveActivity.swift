import WidgetKit
import SwiftUI
#if canImport(ActivityKit)
import ActivityKit

// The focus timer on the Lock Screen and in the Dynamic Island (iOS 16.1 and later; on iOS 15 the timer simply runs in the app).
// The system counts the clock down itself from the end time, so it stays right with the app in the background. Tapping it opens Focus.

@available(iOS 16.1, *)
private func clockText(_ s: Int) -> String { String(format: "%02d:%02d", max(0, s) / 60, max(0, s) % 60) }

@available(iOS 16.1, *)
struct FocusClock: View {
    let state: FocusAttributes.ContentState
    var body: some View {
        if state.paused {
            Text(clockText(state.remaining))
        } else {
            Text(timerInterval: Date.now...max(state.end, Date.now), countsDown: true)
        }
    }
}

@available(iOS 16.1, *)
struct FocusLockView: View {
    let title: String
    let state: FocusAttributes.ContentState
    var body: some View {
        HStack(alignment: .center) {
            VStack(alignment: .leading, spacing: 2) {
                Text(state.paused ? "Focus · paused" : "Focus").font(.caption.weight(.semibold)).foregroundColor(.secondary)
                Text(title).font(.headline).lineLimit(1)
            }
            Spacer(minLength: 12)
            FocusClock(state: state)
                .font(.system(size: 34, weight: .bold, design: .rounded).monospacedDigit())
                .multilineTextAlignment(.trailing)
        }
        .padding(.horizontal, 16).padding(.vertical, 14)
    }
}

@available(iOS 16.1, *)
struct FocusLiveActivity: Widget {
    var body: some WidgetConfiguration {
        ActivityConfiguration(for: FocusAttributes.self) { context in
            FocusLockView(title: context.attributes.title, state: context.state)
                .activityBackgroundTint(Color(.systemBackground))
                .activitySystemActionForegroundColor(.primary)
                .widgetURL(URL(string: "com.getgradify.app://go/focus"))
        } dynamicIsland: { context in
            DynamicIsland {
                DynamicIslandExpandedRegion(.leading) { Text(context.attributes.title).font(.subheadline.weight(.semibold)).lineLimit(1) }
                DynamicIslandExpandedRegion(.trailing) {
                    FocusClock(state: context.state).font(.title2.weight(.bold).monospacedDigit()).multilineTextAlignment(.trailing)
                }
                DynamicIslandExpandedRegion(.bottom) {
                    Text(context.state.paused ? "Paused. Pick it up when you're ready." : "One thing at a time.").font(.footnote).foregroundColor(.secondary)
                }
            } compactLeading: {
                Image(systemName: "timer")
            } compactTrailing: {
                FocusClock(state: context.state).font(.caption.weight(.semibold).monospacedDigit()).frame(width: 46).multilineTextAlignment(.trailing)
            } minimal: {
                Image(systemName: "timer")
            }
            .widgetURL(URL(string: "com.getgradify.app://go/focus"))
        }
    }
}
#endif

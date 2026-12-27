import Foundation
#if canImport(ActivityKit)
import ActivityKit

/// What the focus timer shows on the Lock Screen and in the Dynamic Island. This one file is compiled into the app (which starts and
/// updates the activity) and into the widget extension (which draws it), so both agree on the shape. While it runs the clock counts down
/// to `end` by itself, with no updates from the app; while paused it shows the `remaining` seconds still. Nothing here is a streak or a score.
@available(iOS 16.1, *)
public struct FocusAttributes: ActivityAttributes {
    public struct ContentState: Codable, Hashable {
        public var end: Date
        public var remaining: Int
        public var paused: Bool
        public init(end: Date, remaining: Int, paused: Bool) { self.end = end; self.remaining = remaining; self.paused = paused }
    }
    public var title: String
    public init(title: String) { self.title = title }
}
#endif

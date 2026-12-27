import WidgetKit
import SwiftUI

/// The extension's entry point: the Cards due widget, and (on iOS 16.1 and later) the focus timer's Live Activity.
@main
struct GradifyWidgets: WidgetBundle {
    var body: some Widget {
        GradifyWidget()
        if #available(iOSApplicationExtension 16.1, *) { FocusLiveActivity() }
    }
}

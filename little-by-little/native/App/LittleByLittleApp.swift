import SwiftUI

@main
struct LittleByLittleApp: App {
    var body: some Scene {
        #if os(macOS)
        Window("little by little", id: "main") {
            RootView().frame(minWidth: 900, minHeight: 620)
        }
        .defaultSize(width: 1440, height: 940)
        #else
        WindowGroup {
            RootView()
        }
        #endif
    }
}

struct RootView: View {
    @State private var night = false

    var body: some View {
        WebView(night: $night)
            .ignoresSafeArea()
            .preferredColorScheme(night ? .dark : .light)
    }
}

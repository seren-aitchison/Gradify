import SwiftUI
import WebKit
import UserNotifications
import UniformTypeIdentifiers

/// The whole app is the bundled `web` folder; this wraps it and gives it the things only the device can do:
/// saving to a real file, haptics, a notification when the focus timer ends, and saving a backup.
struct WebView {
    @Binding var night: Bool

    func makeCoordinator() -> Coordinator { Coordinator(night: $night) }

    @MainActor
    private func make(_ context: Context) -> WKWebView {
        let configuration = WKWebViewConfiguration()
        configuration.userContentController.add(context.coordinator, name: "lbl")
        context.coordinator.injectSaved(into: configuration.userContentController)
        let view = WKWebView(frame: .zero, configuration: configuration)
        view.navigationDelegate = context.coordinator
        view.uiDelegate = context.coordinator
        context.coordinator.webView = view
        context.coordinator.load()
        return view
    }
}

#if os(macOS)
extension WebView: NSViewRepresentable {
    func makeNSView(context: Context) -> WKWebView { make(context) }
    func updateNSView(_ view: WKWebView, context: Context) {}
}
#else
extension WebView: UIViewRepresentable {
    func makeUIView(context: Context) -> WKWebView {
        let view = make(context)
        view.scrollView.contentInsetAdjustmentBehavior = .never
        view.scrollView.bounces = false
        view.isOpaque = false
        view.backgroundColor = UIColor(red: 0.80, green: 0.85, blue: 0.96, alpha: 1)
        return view
    }
    func updateUIView(_ view: WKWebView, context: Context) {}
}
#endif

final class Coordinator: NSObject, WKScriptMessageHandler, WKNavigationDelegate, WKUIDelegate {
    @Binding var night: Bool
    weak var webView: WKWebView?

    init(night: Binding<Bool>) { _night = night }

    private var stateFile: URL {
        let folder = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
            .appendingPathComponent("LittleByLittle", isDirectory: true)
        try? FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        return folder.appendingPathComponent("state.json")
    }

    func injectSaved(into controller: WKUserContentController) {
        guard let data = try? Data(contentsOf: stateFile),
              let object = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
              let json = String(data: data, encoding: .utf8) else { return }
        controller.addUserScript(WKUserScript(source: "window.__SAVED__ = \(json);", injectionTime: .atDocumentStart, forMainFrameOnly: true))
        let isNight = object["night"] as? Bool ?? false
        DispatchQueue.main.async { self.night = isNight }
    }

    func load() {
        guard let page = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "web") else { return }
        webView?.loadFileURL(page, allowingReadAccessTo: page.deletingLastPathComponent())
    }

    // Only the bundled pages may load.
    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        decisionHandler(action.request.url?.isFileURL == true ? .allow : .cancel)
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        let controller = webView.configuration.userContentController
        controller.removeAllUserScripts()
        injectSaved(into: controller)
        load()
    }

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let body = message.body as? [String: Any], let type = body["type"] as? String else { return }
        switch type {
        case "save":
            guard let json = body["json"] as? String else { return }
            let data = Data(json.utf8)
            try? data.write(to: stateFile, options: .atomic)
            if let object = try? JSONSerialization.jsonObject(with: data) as? [String: Any] {
                night = object["night"] as? Bool ?? false
            }
        case "haptic":
            haptic(body["kind"] as? String ?? "light")
        case "notify":
            notify(after: body["seconds"] as? Double ?? 0, title: body["title"] as? String ?? "", body: body["body"] as? String ?? "")
        case "cancelNotify":
            UNUserNotificationCenter.current().removePendingNotificationRequests(withIdentifiers: ["focus"])
        case "export":
            if let json = body["json"] as? String { export(json) }
        default:
            break
        }
    }

    private func haptic(_ kind: String) {
        #if os(iOS)
        switch kind {
        case "success": UINotificationFeedbackGenerator().notificationOccurred(.success)
        case "medium": UIImpactFeedbackGenerator(style: .medium).impactOccurred()
        default: UIImpactFeedbackGenerator(style: .light).impactOccurred()
        }
        #endif
    }

    private func notify(after seconds: Double, title: String, body: String) {
        guard seconds >= 1 else { return }
        let end = Date().addingTimeInterval(seconds)
        let center = UNUserNotificationCenter.current()
        center.requestAuthorization(options: [.alert, .sound]) { granted, _ in
            let left = end.timeIntervalSinceNow
            guard granted, left >= 1 else { return }
            let content = UNMutableNotificationContent()
            content.title = title
            content.body = body
            content.sound = .default
            let trigger = UNTimeIntervalNotificationTrigger(timeInterval: left, repeats: false)
            center.add(UNNotificationRequest(identifier: "focus", content: content, trigger: trigger))
        }
    }

    private func export(_ json: String) {
        let name = "little-by-little-backup.json"
        #if os(macOS)
        let panel = NSSavePanel()
        panel.nameFieldStringValue = name
        panel.allowedContentTypes = [.json]
        if panel.runModal() == .OK, let url = panel.url { try? Data(json.utf8).write(to: url) }
        #else
        let url = FileManager.default.temporaryDirectory.appendingPathComponent(name)
        guard (try? Data(json.utf8).write(to: url)) != nil, let view = webView,
              var top = view.window?.rootViewController else { return }
        while let next = top.presentedViewController { top = next }
        let sheet = UIActivityViewController(activityItems: [url], applicationActivities: nil)
        sheet.popoverPresentationController?.sourceView = view
        sheet.popoverPresentationController?.sourceRect = CGRect(x: view.bounds.midX, y: view.bounds.midY, width: 1, height: 1)
        top.present(sheet, animated: true)
        #endif
    }

    // A Mac web view has no file picker of its own.
    #if os(macOS)
    func webView(_ webView: WKWebView, runOpenPanelWith parameters: WKOpenPanelParameters, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping ([URL]?) -> Void) {
        let panel = NSOpenPanel()
        panel.allowsMultipleSelection = false
        panel.canChooseDirectories = false
        completionHandler(panel.runModal() == .OK ? panel.urls : nil)
    }
    #endif
}

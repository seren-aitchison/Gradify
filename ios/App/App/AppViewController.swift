import UIKit
import Capacitor

/// Capacitor's own router sends every address without a file extension to the root index.html (it assumes a single-page
/// app). Gradify is the whole website bundled, so /subjects/ or /gcse/maths/ must open that folder's own page. Without this
/// more than half of the site's links would land on the wrong screen. The same rule is in scripts/app-routes.mjs, which
/// tests/app-routes.test.mjs runs over every link in the built app.
class AppViewController: CAPBridgeViewController {
    override func router() -> Router { GradifyRouter() }
}

struct GradifyRouter: Router {
    var basePath: String = ""

    func route(for path: String) -> String {
        // a file with an extension is served as it is
        if !(path as NSString).pathExtension.isEmpty { return basePath + path }
        let fm = FileManager.default
        var trimmed = path
        while trimmed.count > 1 && trimmed.hasSuffix("/") { trimmed.removeLast() }
        let target = trimmed == "/" ? basePath : basePath + trimmed
        var isDir: ObjCBool = false
        if fm.fileExists(atPath: target, isDirectory: &isDir), isDir.boolValue, fm.fileExists(atPath: target + "/index.html") {
            return target + "/index.html"          // /subjects/ → subjects/index.html
        }
        if fm.fileExists(atPath: target + ".html") { return target + ".html" }   // /pricing → pricing.html
        if fm.fileExists(atPath: basePath + "/404.html") { return basePath + "/404.html" }
        return basePath + "/index.html"
    }
}

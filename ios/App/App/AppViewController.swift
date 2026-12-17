import UIKit
import Capacitor

/// The app's own plugins are registered here (Capacitor finds the published ones by itself).
class AppViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(AppleSignInPlugin())
    }
}

import UIKit
import Capacitor
import WidgetKit
import CoreSpotlight

/// The one place native code touches the page: it keeps the page from bouncing past its ends or sliding sideways, so the app
/// scrolls like an app and not like a web page. The safe areas are handled by the page's own CSS (contentInset is "never").
@objc(GradifyViewController)
class GradifyViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(GradifyWidgetPlugin())
        bridge?.registerPluginInstance(GradifyActivityPlugin())
        bridge?.registerPluginInstance(GradifyShortcutsPlugin())
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        guard let scroll = webView?.scrollView else { return }
        scroll.bounces = false
        scroll.alwaysBounceVertical = false
        scroll.alwaysBounceHorizontal = false
        scroll.showsHorizontalScrollIndicator = false
        scroll.isDirectionalLockEnabled = true
        scroll.contentInsetAdjustmentBehavior = .never
    }
}

/// Tells the Home Screen widget how many cards are due: the page calls GradifyWidget.setDue({ count }), this writes it into the
/// shared App Group and asks WidgetKit to redraw. Nothing else is shared with the widget.
@objc(GradifyWidgetPlugin)
public class GradifyWidgetPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "GradifyWidgetPlugin"
    public let jsName = "GradifyWidget"
    public let pluginMethods: [CAPPluginMethod] = [CAPPluginMethod(name: "setDue", returnType: CAPPluginReturnPromise)]

    @objc func setDue(_ call: CAPPluginCall) {
        let defaults = UserDefaults(suiteName: "group.com.getgradify.app")
        defaults?.set(max(0, call.getInt("count") ?? 0), forKey: "due")
        defaults?.set(Date().timeIntervalSince1970, forKey: "updated")
        WidgetCenter.shared.reloadAllTimelines()
        call.resolve()
    }
}

@UIApplicationMain
class AppDelegate: UIResponder, UIApplicationDelegate {

    var window: UIWindow?

    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        // Override point for customization after application launch.
        return true
    }

    // Push notifications (@capacitor/push-notifications): hand the phone's token, or the failure, to the plugin
    func application(_ application: UIApplication, didRegisterForRemoteNotificationsWithDeviceToken deviceToken: Data) {
        NotificationCenter.default.post(name: .capacitorDidRegisterForRemoteNotifications, object: deviceToken)
    }

    func application(_ application: UIApplication, didFailToRegisterForRemoteNotificationsWithError error: Error) {
        NotificationCenter.default.post(name: .capacitorDidFailToRegisterForRemoteNotifications, object: error)
    }

}

/// The app's one window. Apps built with the iOS 27 SDK stop at launch without a scene, and once there is one iOS hands links,
/// Spotlight results and Home Screen quick actions here instead of to the app delegate.
class SceneDelegate: UIResponder, UIWindowSceneDelegate {

    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        // some plugins still look for the window on the app delegate
        (UIApplication.shared.delegate as? AppDelegate)?.window = window
        // Opened from closed by a link, a Spotlight result or a quick action: wait a turn, so the page's bridge exists first
        DispatchQueue.main.async {
            self.scene(scene, openURLContexts: connectionOptions.urlContexts)
            connectionOptions.userActivities.forEach { self.scene(scene, continue: $0) }
            if let item = connectionOptions.shortcutItem { self.run(item) }
        }
    }

    func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
        for context in URLContexts {
            var options: [UIApplication.OpenURLOptionsKey: Any] = [.openInPlace: context.options.openInPlace]
            if let source = context.options.sourceApplication { options[.sourceApplication] = source }
            // keep this call: the App plugin's URL-open events come from it
            _ = ApplicationDelegateProxy.shared.application(UIApplication.shared, open: context.url, options: options)
        }
    }

    func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
        // A deck found in Spotlight: remember which, and the page opens it (GradifyShortcuts, kit/native/shortcuts.js)
        if userActivity.activityType == CSSearchableItemActionType, let id = userActivity.userInfo?[CSSearchableItemActivityIdentifier] as? String {
            GradifyRoute.set(id)
            return
        }
        // Universal Links
        _ = ApplicationDelegateProxy.shared.application(UIApplication.shared, continue: userActivity, restorationHandler: { _ in })
    }

    func windowScene(_ windowScene: UIWindowScene, performActionFor shortcutItem: UIApplicationShortcutItem, completionHandler: @escaping (Bool) -> Void) {
        run(shortcutItem)
        completionHandler(true)
    }

    /// Home Screen quick actions (press and hold the icon): handed to the page as com.getgradify.app://go/<screen>
    private func run(_ item: UIApplicationShortcutItem) {
        if let path = item.userInfo?["path"] as? String, let url = URL(string: "com.getgradify.app://" + path) {
            _ = ApplicationDelegateProxy.shared.application(UIApplication.shared, open: url, options: [:])
        }
    }
}

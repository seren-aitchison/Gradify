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

@main
class AppDelegate: UIResponder, UIApplicationDelegate {

    var window: UIWindow?

    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        // Override point for customization after application launch.
        return true
    }

    /// Apps built with the iOS 27 SDK (Xcode 27) are stopped at launch unless they use the scene life cycle, so the window,
    /// links, Spotlight results and quick actions all arrive in SceneDelegate below.
    func application(_ application: UIApplication, configurationForConnecting connectingSceneSession: UISceneSession, options: UIScene.ConnectionOptions) -> UISceneConfiguration {
        return UISceneConfiguration(name: "Default Configuration", sessionRole: connectingSceneSession.role)
    }

    func applicationWillResignActive(_ application: UIApplication) {
        // Sent when the application is about to move from active to inactive state. This can occur for certain types of temporary interruptions (such as an incoming phone call or SMS message) or when the user quits the application and it begins the transition to the background state.
        // Use this method to pause ongoing tasks, disable timers, and invalidate graphics rendering callbacks. Games should use this method to pause the game.
    }

    func applicationDidEnterBackground(_ application: UIApplication) {
        // Use this method to release shared resources, save user data, invalidate timers, and store enough application state information to restore your application to its current state in case it is terminated later.
        // If your application supports background execution, this method is called instead of applicationWillTerminate: when the user quits.
    }

    func applicationWillEnterForeground(_ application: UIApplication) {
        // Called as part of the transition from the background to the active state; here you can undo many of the changes made on entering the background.
    }

    func applicationDidBecomeActive(_ application: UIApplication) {
        // Restart any tasks that were paused (or not yet started) while the application was inactive. If the application was previously in the background, optionally refresh the user interface.
    }

    func applicationWillTerminate(_ application: UIApplication) {
        // Called when the application is about to terminate. Save data if appropriate. See also applicationDidEnterBackground:.
    }

    // Push notifications (@capacitor/push-notifications): hand the phone's token, or the failure, to the plugin
    func application(_ application: UIApplication, didRegisterForRemoteNotificationsWithDeviceToken deviceToken: Data) {
        NotificationCenter.default.post(name: .capacitorDidRegisterForRemoteNotifications, object: deviceToken)
    }

    func application(_ application: UIApplication, didFailToRegisterForRemoteNotificationsWithError error: Error) {
        NotificationCenter.default.post(name: .capacitorDidFailToRegisterForRemoteNotifications, object: error)
    }

}

/// The app's one window. Each event is handed to Capacitor exactly as the app delegate used to hand it over.
/// The class lives in this file so that the Xcode project needs no new file reference.
class SceneDelegate: UIResponder, UIWindowSceneDelegate {

    /// Filled by UIKit from Main.storyboard (UISceneStoryboardFile in Info.plist).
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        // plugins that still look for the window on the app delegate find it there
        (UIApplication.shared.delegate as? AppDelegate)?.window = window
        // build the web view, and with it the plugins, before passing on whatever launched the app, or nobody is listening
        window?.rootViewController?.loadViewIfNeeded()

        open(connectionOptions.urlContexts)
        connectionOptions.userActivities.forEach { handle($0) }
        if let item = connectionOptions.shortcutItem { _ = handle(item) }
    }

    /// A link with the app's own scheme: sign-in returning from the browser, a widget or a Live Activity tap
    func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
        open(URLContexts)
    }

    func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
        handle(userActivity)
    }

    /// Home Screen quick actions (press and hold the icon) while the app is already running
    func windowScene(_ windowScene: UIWindowScene, performActionFor shortcutItem: UIApplicationShortcutItem, completionHandler: @escaping (Bool) -> Void) {
        completionHandler(handle(shortcutItem))
    }

    private func open(_ contexts: Set<UIOpenURLContext>) {
        for context in contexts {
            var options: [UIApplication.OpenURLOptionsKey: Any] = [.openInPlace: context.options.openInPlace]
            if let source = context.options.sourceApplication { options[.sourceApplication] = source }
            if let annotation = context.options.annotation { options[.annotation] = annotation }
            _ = ApplicationDelegateProxy.shared.application(UIApplication.shared, open: context.url, options: options)
        }
    }

    private func handle(_ userActivity: NSUserActivity) {
        // A deck found in Spotlight: remember which, and the page opens it (GradifyShortcuts, kit/native/shortcuts.js)
        if userActivity.activityType == CSSearchableItemActionType, let id = userActivity.userInfo?[CSSearchableItemActivityIdentifier] as? String {
            GradifyRoute.set(id)
            return
        }
        // Universal Links
        _ = ApplicationDelegateProxy.shared.application(UIApplication.shared, continue: userActivity, restorationHandler: { _ in })
    }

    /// Quick actions are handed to the page as com.getgradify.app://go/<screen>
    private func handle(_ shortcutItem: UIApplicationShortcutItem) -> Bool {
        guard let path = shortcutItem.userInfo?["path"] as? String, let url = URL(string: "com.getgradify.app://" + path) else { return false }
        return ApplicationDelegateProxy.shared.application(UIApplication.shared, open: url, options: [:])
    }
}

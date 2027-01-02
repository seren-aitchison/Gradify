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

    /// Home Screen quick actions (press and hold the icon): handed to the page as com.getgradify.app://go/<screen>
    func application(_ application: UIApplication, performActionFor shortcutItem: UIApplicationShortcutItem, completionHandler: @escaping (Bool) -> Void) {
        if let path = shortcutItem.userInfo?["path"] as? String, let url = URL(string: "com.getgradify.app://" + path) {
            _ = ApplicationDelegateProxy.shared.application(application, open: url, options: [:])
        }
        completionHandler(true)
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

    func application(_ app: UIApplication, open url: URL, options: [UIApplication.OpenURLOptionsKey: Any] = [:]) -> Bool {
        // Called when the app was launched with a url. Feel free to add additional processing here,
        // but if you want the App API to support tracking app url opens, make sure to keep this call
        return ApplicationDelegateProxy.shared.application(app, open: url, options: options)
    }

    func application(_ application: UIApplication, continue userActivity: NSUserActivity, restorationHandler: @escaping ([UIUserActivityRestoring]?) -> Void) -> Bool {
        // A deck found in Spotlight: remember which, and the page opens it (GradifyShortcuts, kit/native/shortcuts.js)
        if userActivity.activityType == CSSearchableItemActionType, let id = userActivity.userInfo?[CSSearchableItemActivityIdentifier] as? String {
            GradifyRoute.set(id)
            return true
        }
        // Called when the app was launched with an activity, including Universal Links.
        // Feel free to add additional processing here, but if you want the App API to support
        // tracking app url opens, make sure to keep this call
        return ApplicationDelegateProxy.shared.application(application, continue: userActivity, restorationHandler: restorationHandler)
    }

    // Push notifications (@capacitor/push-notifications): hand the phone's token, or the failure, to the plugin
    func application(_ application: UIApplication, didRegisterForRemoteNotificationsWithDeviceToken deviceToken: Data) {
        NotificationCenter.default.post(name: .capacitorDidRegisterForRemoteNotifications, object: deviceToken)
    }

    func application(_ application: UIApplication, didFailToRegisterForRemoteNotificationsWithError error: Error) {
        NotificationCenter.default.post(name: .capacitorDidFailToRegisterForRemoteNotifications, object: error)
    }

}

/// The app's window, handed over by iOS as a "scene": apps built with Xcode 27 are stopped at launch without one. Once
/// there is a scene, iOS delivers links, Spotlight results and quick actions here instead of to AppDelegate, so each is
/// passed on to the same handlers above. Info.plist names this class (UIApplicationSceneManifest).
class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?
    private var app: AppDelegate? { UIApplication.shared.delegate as? AppDelegate }

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options: UIScene.ConnectionOptions) {
        app?.window = window   // some plugins still ask the app delegate for the window
        // opened by a link, a Spotlight result or a quick action while the app wasn't running
        open(options.urlContexts)
        options.userActivities.forEach(handle)
        if let item = options.shortcutItem { run(item) }
    }

    func scene(_ scene: UIScene, openURLContexts contexts: Set<UIOpenURLContext>) { open(contexts) }

    func scene(_ scene: UIScene, continue userActivity: NSUserActivity) { handle(userActivity) }

    func windowScene(_ windowScene: UIWindowScene, performActionFor shortcutItem: UIApplicationShortcutItem, completionHandler: @escaping (Bool) -> Void) {
        run(shortcutItem)
        completionHandler(true)
    }

    private func open(_ contexts: Set<UIOpenURLContext>) {
        for context in contexts {
            var options: [UIApplication.OpenURLOptionsKey: Any] = [.openInPlace: context.options.openInPlace]
            if let source = context.options.sourceApplication { options[.sourceApplication] = source }
            _ = app?.application(UIApplication.shared, open: context.url, options: options)
        }
    }

    private func handle(_ activity: NSUserActivity) {
        _ = app?.application(UIApplication.shared, continue: activity, restorationHandler: { _ in })
    }

    private func run(_ item: UIApplicationShortcutItem) {
        app?.application(UIApplication.shared, performActionFor: item, completionHandler: { _ in })
    }
}

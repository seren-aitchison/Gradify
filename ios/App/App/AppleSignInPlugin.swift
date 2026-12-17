import Foundation
import Capacitor
import AuthenticationServices

/// Sign in with Apple for the web code (kit/native/bridge.js → signInWithApple).
/// JS passes the SHA-256 of a random nonce; Apple signs it into the identity token; JS hands the token and the
/// original nonce to Supabase (auth.signInWithIdToken), which checks they match.
/// Written without a compiler: build it in Xcode (or the native.yml workflow) before relying on it.
@objc(AppleSignInPlugin)
public class AppleSignInPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "AppleSignInPlugin"
    public let jsName = "AppleSignIn"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "authorize", returnType: CAPPluginReturnPromise)
    ]

    private var pending: CAPPluginCall?

    @objc func authorize(_ call: CAPPluginCall) {
        guard let nonce = call.getString("nonce"), !nonce.isEmpty else {
            call.reject("A nonce is needed.")
            return
        }
        DispatchQueue.main.async {
            self.pending = call
            let request = ASAuthorizationAppleIDProvider().createRequest()
            request.requestedScopes = [.fullName, .email]
            request.nonce = nonce
            let controller = ASAuthorizationController(authorizationRequests: [request])
            controller.delegate = self
            controller.presentationContextProvider = self
            controller.performRequests()
        }
    }
}

extension AppleSignInPlugin: ASAuthorizationControllerDelegate {
    public func authorizationController(controller: ASAuthorizationController, didCompleteWithAuthorization authorization: ASAuthorization) {
        defer { pending = nil }
        guard let credential = authorization.credential as? ASAuthorizationAppleIDCredential,
              let tokenData = credential.identityToken,
              let token = String(data: tokenData, encoding: .utf8) else {
            pending?.reject("Apple didn't send a sign-in token.")
            return
        }
        var result: [String: Any] = ["identityToken": token, "user": credential.user]
        if let email = credential.email { result["email"] = email }
        if let name = credential.fullName {
            result["givenName"] = name.givenName ?? ""
            result["familyName"] = name.familyName ?? ""
        }
        pending?.resolve(result)
    }

    public func authorizationController(controller: ASAuthorizationController, didCompleteWithError error: Error) {
        defer { pending = nil }
        if let e = error as? ASAuthorizationError, e.code == .canceled {
            pending?.reject("Cancelled", "CANCELLED")
        } else {
            pending?.reject(error.localizedDescription)
        }
    }
}

extension AppleSignInPlugin: ASAuthorizationControllerPresentationContextProviding {
    public func presentationAnchor(for controller: ASAuthorizationController) -> ASPresentationAnchor {
        return bridge?.viewController?.view.window ?? ASPresentationAnchor()
    }
}

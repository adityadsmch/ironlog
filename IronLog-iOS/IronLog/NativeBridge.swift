import LocalAuthentication
import UIKit
@preconcurrency import WebKit

/// JavaScript ↔ Swift bridge. The web app calls
/// `window.webkit.messageHandlers.ironlog.postMessage({cmd, arg})`, which returns a Promise
/// that resolves with the value passed to `reply` (or rejects with the error string).
///
/// Commands:
///  - `auth`   (arg: reason text)      → Face ID / Touch ID / passcode. Resolves `true`, rejects on failure.
///  - `haptic` (arg: light|medium|success) → plays a haptic tap.
///  - `share`  (arg: JSON `{name, json}`)  → share sheet with the backup file. Resolves "shared" or "cancel".
///  - `theme`  (arg: light|dark|system)    → sets the window's light/dark appearance.
final class NativeBridge: NSObject, WKScriptMessageHandlerWithReply {
    static let name = "ironlog"
    weak var webView: WKWebView?

    private let light = UIImpactFeedbackGenerator(style: .light)
    private let medium = UIImpactFeedbackGenerator(style: .medium)

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage,
                               replyHandler: @escaping (Any?, String?) -> Void) {
        guard let body = message.body as? [String: Any], let cmd = body["cmd"] as? String else {
            return replyHandler(nil, "bad message")
        }
        let arg = body["arg"] as? String ?? ""

        switch cmd {
        case "auth":
            authenticate(reason: arg.isEmpty ? "Unlock Iron Log" : arg, reply: replyHandler)
        case "haptic":
            switch arg {
            case "medium": medium.impactOccurred()
            case "success": UINotificationFeedbackGenerator().notificationOccurred(.success)
            default: light.impactOccurred()
            }
            replyHandler(true, nil)
        case "share":
            share(payload: arg, reply: replyHandler)
        case "theme":
            // light | dark | system: keeps the status bar, window edges and keyboard in step with the app's theme
            let style: UIUserInterfaceStyle = arg == "dark" ? .dark : arg == "light" ? .light : .unspecified
            webView?.window?.overrideUserInterfaceStyle = style
            replyHandler(true, nil)
        default:
            replyHandler(nil, "unknown command \(cmd)")
        }
    }

    // MARK: Face ID lock

    private func authenticate(reason: String, reply: @escaping (Any?, String?) -> Void) {
        let context = LAContext()
        var error: NSError?
        // deviceOwnerAuthentication = Face ID / Touch ID, falling back to the device passcode.
        guard context.canEvaluatePolicy(.deviceOwnerAuthentication, error: &error) else {
            return reply(nil, error?.localizedDescription ?? "Authentication isn't available")
        }
        context.evaluatePolicy(.deviceOwnerAuthentication, localizedReason: reason) { ok, err in
            DispatchQueue.main.async {
                ok ? reply(true, nil) : reply(nil, err?.localizedDescription ?? "Authentication failed")
            }
        }
    }

    // MARK: Backup export

    private func share(payload: String, reply: @escaping (Any?, String?) -> Void) {
        guard let data = payload.data(using: .utf8),
              let obj = try? JSONSerialization.jsonObject(with: data) as? [String: String],
              let name = obj["name"], let json = obj["json"] else {
            return reply(nil, "bad backup payload")
        }
        let file = FileManager.default.temporaryDirectory.appendingPathComponent(name)
        do {
            try json.write(to: file, atomically: true, encoding: .utf8)
        } catch {
            return reply(nil, error.localizedDescription)
        }

        guard let presenter = topViewController() else { return reply(nil, "no window") }
        let sheet = UIActivityViewController(activityItems: [file], applicationActivities: nil)
        sheet.completionWithItemsHandler = { _, completed, _, _ in
            try? FileManager.default.removeItem(at: file)
            reply(completed ? "shared" : "cancel", nil)
        }
        if let pop = sheet.popoverPresentationController, let view = webView { // iPad
            pop.sourceView = view
            pop.sourceRect = CGRect(x: view.bounds.midX, y: view.bounds.midY, width: 0, height: 0)
            pop.permittedArrowDirections = []
        }
        presenter.present(sheet, animated: true)
    }

    private func topViewController() -> UIViewController? {
        var top = webView?.window?.rootViewController
        while let next = top?.presentedViewController { top = next }
        return top
    }
}

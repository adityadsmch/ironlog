import LocalAuthentication
import UIKit
import UserNotifications
import WidgetKit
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
///  - `sync`   (arg: JSON snapshot)        → updates the widget and reschedules streak reminders.
///  - `emblem` (arg: base64 PNG)           → rank emblem shown on the medium widget.
///  - `rest`   (arg: seconds, 0 = cancel)  → "Rest over" notification for when the phone is locked.
///  - `shareImage` (arg: base64 PNG)       → share sheet with the rank card image.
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
        case "sync":
            Shared.defaults?.set(arg, forKey: "snapshot")
            WidgetCenter.shared.reloadAllTimelines()
            if let data = arg.data(using: .utf8), let s = try? JSONDecoder().decode(Reminders.Settings.self, from: data) {
                Reminders.schedule(s)
            }
            replyHandler(true, nil)
        case "emblem":
            if let png = Data(base64Encoded: arg), let file = Shared.folder?.appendingPathComponent("emblem.png") {
                try? png.write(to: file, options: .atomic)
                WidgetCenter.shared.reloadAllTimelines()
            }
            replyHandler(true, nil)
        case "rest":
            Reminders.rest(seconds: Int(arg) ?? 0)
            replyHandler(true, nil)
        case "shareImage":
            guard let png = Data(base64Encoded: arg), let image = UIImage(data: png) else {
                return replyHandler(nil, "bad image")
            }
            present([image], reply: replyHandler)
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
        // Only a plain .json file name, written inside the temp folder (never a path such as "../x").
        let safe = (name as NSString).lastPathComponent
        guard !safe.isEmpty, safe.hasSuffix(".json"), safe != ".json" else { return reply(nil, "bad file name") }
        let file = FileManager.default.temporaryDirectory.appendingPathComponent(safe)
        do {
            try json.write(to: file, atomically: true, encoding: .utf8)
        } catch {
            return reply(nil, error.localizedDescription)
        }

        present([file], reply: reply) { try? FileManager.default.removeItem(at: file) }
    }

    private func present(_ items: [Any], reply: @escaping (Any?, String?) -> Void, done: (() -> Void)? = nil) {
        guard let presenter = topViewController() else { done?(); return reply(nil, "no window") }
        let sheet = UIActivityViewController(activityItems: items, applicationActivities: nil)
        sheet.completionWithItemsHandler = { _, completed, _, _ in
            done?()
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

/// The App Group shared with the widget extension.
enum Shared {
    static let group = "group.com.ironlog.app"
    static var defaults: UserDefaults? { UserDefaults(suiteName: group) }
    static var folder: URL? { FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: group) }
}

/// Local notifications: a streak reminder on training days you haven't trained yet, and the rest timer.
enum Reminders {
    struct Settings: Decodable {
        let n: Int          // current streak
        let done: Bool      // trained today
        let remind: Bool
        let hour: Int       // 17...21
        let days: [Int]     // training days, 0 = Monday
    }

    /// Replaces the streak reminders with one per training day for the next two weeks.
    /// The app calls this whenever the streak changes, so a day you've trained is never reminded.
    static func schedule(_ s: Settings) {
        let center = UNUserNotificationCenter.current()
        center.getPendingNotificationRequests { pending in
            center.removePendingNotificationRequests(withIdentifiers: pending.map(\.identifier).filter { $0.hasPrefix("streak-") })
            guard s.remind else { return }
            center.requestAuthorization(options: [.alert, .sound]) { granted, _ in
                guard granted else { return }
                let cal = Calendar.current, now = Date(), start = cal.startOfDay(for: now)
                for offset in 0..<14 {
                    guard let day = cal.date(byAdding: .day, value: offset, to: start) else { continue }
                    let weekday = (cal.component(.weekday, from: day) + 5) % 7 // Monday = 0
                    guard s.days.contains(weekday) else { continue }
                    var when = cal.dateComponents([.year, .month, .day], from: day)
                    when.hour = s.hour
                    when.minute = 0
                    if offset == 0, s.done || (cal.date(from: when) ?? now) <= now { continue }
                    let content = UNMutableNotificationContent()
                    content.title = "Training day 💪"
                    content.body = offset == 0 && s.n > 0
                        ? "Log a workout today to keep your \(s.n)-day streak going 🔥"
                        : "Log a workout today to keep your streak going 🔥"
                    content.sound = .default
                    let id = "streak-\(when.year ?? 0)-\(when.month ?? 0)-\(when.day ?? 0)"
                    center.add(UNNotificationRequest(identifier: id, content: content,
                                                     trigger: UNCalendarNotificationTrigger(dateMatching: when, repeats: false)))
                }
            }
        }
    }

    static func rest(seconds: Int) {
        let center = UNUserNotificationCenter.current()
        center.removePendingNotificationRequests(withIdentifiers: ["rest"])
        guard seconds > 0 else { return }
        center.requestAuthorization(options: [.alert, .sound]) { granted, _ in
            guard granted else { return }
            let content = UNMutableNotificationContent()
            content.title = "Rest over"
            content.body = "Time for your next set 💪"
            content.sound = .default
            center.add(UNNotificationRequest(identifier: "rest", content: content,
                                             trigger: UNTimeIntervalNotificationTrigger(timeInterval: TimeInterval(seconds), repeats: false)))
        }
    }
}

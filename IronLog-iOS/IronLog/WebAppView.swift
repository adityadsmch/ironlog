import SwiftUI
@preconcurrency import WebKit

/// Hosts the bundled Iron Log web app (IronLog/Web) in a full-screen WKWebView.
///
/// Pages are served from the app bundle through the custom `ironlog://` scheme, so the app
/// works fully offline and gets a stable origin: localStorage (where all workout data lives)
/// persists between launches in the app's own container.
struct WebAppView: UIViewRepresentable {
    static let startURL = URL(string: "\(BundleSchemeHandler.scheme)://app/index.html")!

    func makeCoordinator() -> Coordinator { Coordinator() }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.websiteDataStore = .default()
        config.setURLSchemeHandler(BundleSchemeHandler(), forURLScheme: BundleSchemeHandler.scheme)
        config.userContentController.addScriptMessageHandler(
            context.coordinator.bridge, contentWorld: .page, name: NativeBridge.name)
        config.allowsInlineMediaPlayback = true
        config.dataDetectorTypes = []

        let webView = WKWebView(frame: .zero, configuration: config)
        webView.navigationDelegate = context.coordinator
        webView.allowsLinkPreview = false
        webView.allowsBackForwardNavigationGestures = false
        webView.isOpaque = false
        webView.backgroundColor = .systemGroupedBackground
        webView.scrollView.backgroundColor = .systemGroupedBackground
        // Let the page lay itself out under the status bar / home indicator using
        // CSS env(safe-area-inset-*), exactly like the installed web app does.
        webView.scrollView.contentInsetAdjustmentBehavior = .never
        webView.scrollView.pinchGestureRecognizer?.isEnabled = false
        #if DEBUG
        if #available(iOS 16.4, *) { webView.isInspectable = true } // Safari > Develop > Simulator
        #endif

        context.coordinator.bridge.webView = webView
        webView.load(URLRequest(url: Self.startURL))
        return webView
    }

    func updateUIView(_ webView: WKWebView, context: Context) {}

    final class Coordinator: NSObject, WKNavigationDelegate {
        let bridge = NativeBridge()

        /// Keep the app on its own pages; open any outside link in Safari.
        func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            guard let url = action.request.url else { return decisionHandler(.cancel) }
            let scheme = url.scheme?.lowercased() ?? ""
            if scheme == BundleSchemeHandler.scheme || scheme == "about" || scheme == "blob" {
                decisionHandler(.allow)
            } else {
                // Only real web and mail links open outside the app; other schemes (tel:, sms:, other apps) are ignored.
                if ["https", "http", "mailto"].contains(scheme) { UIApplication.shared.open(url) }
                decisionHandler(.cancel)
            }
        }

        /// If iOS kills the web content process (memory pressure), reload instead of showing a blank screen.
        func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
            webView.load(URLRequest(url: WebAppView.startURL))
        }
    }
}

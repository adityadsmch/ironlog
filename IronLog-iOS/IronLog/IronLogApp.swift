import SwiftUI

@main
struct IronLogApp: App {
    var body: some Scene {
        WindowGroup {
            WebAppView()
                .ignoresSafeArea()
                .background(Color(uiColor: .systemGroupedBackground))
                #if targetEnvironment(macCatalyst)
                .onAppear(perform: sizeMacWindow)
                #endif
        }
    }

    #if targetEnvironment(macCatalyst)
    /// On the Mac, open as a phone-shaped window that can be resized within sensible limits.
    private func sizeMacWindow() {
        for case let scene as UIWindowScene in UIApplication.shared.connectedScenes {
            scene.title = "Iron Log"
            scene.sizeRestrictions?.minimumSize = CGSize(width: 400, height: 640)
            scene.sizeRestrictions?.maximumSize = CGSize(width: 720, height: 1400)
        }
    }
    #endif
}

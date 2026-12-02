import SwiftUI
import WidgetKit

/// Home Screen and Lock Screen widget: streak, today's status, this week and your rank.
/// The app writes a JSON snapshot (and the rank emblem as a PNG) into the shared App Group
/// whenever it changes; the widget only reads them.
private let appGroup = "group.com.ironlog.app"

struct Snap: Decodable {
    var day: String
    var n: Int
    var best: Int
    var done: Bool
    var due: Bool
    var risk: Bool
    var frozen: Bool
    var rank: String
    var xp: Int
    var pct: Int
    var next: String
    var toNext: Int
    var week: [String]

    static let sample = Snap(day: "", n: 12, best: 30, done: false, due: true, risk: false, frozen: false,
                             rank: "Gold II", xp: 15400, pct: 40, next: "Gold I", toNext: 1300,
                             week: ["on", "on", "rest", "on", "todo", "rest", "rest"])
}

struct StreakEntry: TimelineEntry {
    let date: Date
    let snap: Snap?
    let emblem: UIImage?

    /// The snapshot is from the day this entry shows. If not, the app hasn't been opened today yet.
    var current: Bool {
        guard let s = snap else { return false }
        let f = DateFormatter()
        f.calendar = Calendar(identifier: .gregorian)
        f.locale = Locale(identifier: "en_US_POSIX")
        f.dateFormat = "yyyy-MM-dd"
        return s.day == f.string(from: date)
    }
}

struct Provider: TimelineProvider {
    func placeholder(in context: Context) -> StreakEntry {
        StreakEntry(date: Date(), snap: .sample, emblem: nil)
    }

    func getSnapshot(in context: Context, completion: @escaping (StreakEntry) -> Void) {
        let e = load(Date())
        completion(e.snap == nil ? placeholder(in: context) : e)
    }

    /// One entry now and one at midnight, so "Done today" clears when the day changes.
    func getTimeline(in context: Context, completion: @escaping (Timeline<StreakEntry>) -> Void) {
        let midnight = Calendar.current.startOfDay(for: Date().addingTimeInterval(86_400))
        completion(Timeline(entries: [load(Date()), load(midnight)], policy: .after(midnight.addingTimeInterval(60))))
    }

    private func load(_ date: Date) -> StreakEntry {
        let data = UserDefaults(suiteName: appGroup)?.string(forKey: "snapshot")?.data(using: .utf8)
        let snap = data.flatMap { try? JSONDecoder().decode(Snap.self, from: $0) }
        let png = FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: appGroup)?
            .appendingPathComponent("emblem.png")
        return StreakEntry(date: date, snap: snap, emblem: png.flatMap { UIImage(contentsOfFile: $0.path) })
    }
}

private extension Color {
    static let flame = Color(red: 1, green: 0.10, blue: 0.18)
    static let gold = Color(red: 1, green: 0.77, blue: 0)
    static let freeze = Color(red: 0.23, green: 0.63, blue: 1)
    static let miss = Color(red: 1, green: 0.23, blue: 0.19)
}

struct StreakView: View {
    @Environment(\.widgetFamily) private var family
    let entry: StreakEntry

    private var s: Snap { entry.snap ?? .sample }
    private var noData: Bool { entry.snap == nil }
    private var frozenLook: Bool { entry.current && s.frozen && !s.done }

    /// Today's status line and its colour.
    private var status: (String, Color) {
        if noData { return ("Open Iron Log", .secondary) }
        if !entry.current { return ("Open to log today", .secondary) }
        if s.done { return ("Done today ✓", .green) }
        if s.risk { return ("Train today!", .miss) }
        if s.due { return ("Training day", .orange) }
        return ("Rest day", .secondary)
    }

    var body: some View {
        switch family {
        case .accessoryCircular: circular.widgetBackground(plain: true)
        case .accessoryRectangular: rectangular.widgetBackground(plain: true)
        case .systemMedium: medium.widgetBackground(plain: false)
        default: small.widgetBackground(plain: false)
        }
    }

    private var flame: some View {
        Image(systemName: frozenLook ? "snowflake" : "flame.fill")
            .foregroundStyle(frozenLook ? Color.freeze : (entry.current && s.done ? Color.flame : Color.flame.opacity(0.55)))
    }

    private var streakBlock: some View {
        VStack(alignment: .leading, spacing: 2) {
            HStack(spacing: 4) {
                flame.font(.system(size: 22, weight: .bold))
                Text("\(s.n)").font(.system(size: 40, weight: .heavy, design: .rounded)).minimumScaleFactor(0.6)
            }
            Text("day streak").font(.caption).foregroundStyle(.secondary)
            Spacer(minLength: 4)
            Text(status.0).font(.caption.bold()).foregroundStyle(status.1).lineLimit(1).minimumScaleFactor(0.8)
        }
    }

    private var small: some View {
        VStack(alignment: .leading, spacing: 6) {
            streakBlock
            weekRow(size: 13)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }

    private var medium: some View {
        VStack(alignment: .leading, spacing: 8) {
            HStack(alignment: .top, spacing: 12) {
                streakBlock.frame(maxWidth: .infinity, alignment: .leading)
                VStack(spacing: 4) {
                    if let img = entry.emblem {
                        Image(uiImage: img).resizable().scaledToFit().frame(width: 58, height: 58)
                    } else {
                        Image(systemName: "shield.fill").font(.system(size: 40)).foregroundStyle(Color.gold)
                    }
                    Text(s.rank).font(.caption.bold()).lineLimit(1)
                    ProgressView(value: Double(s.pct), total: 100).tint(Color.gold).frame(width: 90)
                    Text(s.toNext > 0 ? "\(s.toNext.formatted()) XP to \(s.next)" : "Top rank 👑")
                        .font(.system(size: 9)).foregroundStyle(.secondary).lineLimit(1).minimumScaleFactor(0.7)
                }
                .frame(width: 110)
            }
            weekRow(size: 16)
        }
    }

    private func weekRow(size: CGFloat) -> some View {
        let letters = ["M", "T", "W", "T", "F", "S", "S"]
        let week = s.week.count == 7 ? s.week : Array(repeating: "rest", count: 7)
        return HStack(spacing: 0) {
            ForEach(0..<7, id: \.self) { i in
                VStack(spacing: 2) {
                    dot(week[i], size: size)
                    if size > 14 { Text(letters[i]).font(.system(size: 9)).foregroundStyle(.secondary) }
                }
                .frame(maxWidth: .infinity)
            }
        }
    }

    @ViewBuilder private func dot(_ state: String, size: CGFloat) -> some View {
        let icon = size * 0.55
        switch state {
        case "on":
            Circle().fill(Color.gold).frame(width: size, height: size)
                .overlay(Image(systemName: "checkmark").font(.system(size: icon, weight: .heavy)).foregroundStyle(.black))
        case "frz":
            Circle().fill(Color.freeze).frame(width: size, height: size)
                .overlay(Image(systemName: "snowflake").font(.system(size: icon, weight: .bold)).foregroundStyle(.white))
        case "miss":
            Circle().fill(Color.miss).frame(width: size, height: size)
                .overlay(Image(systemName: "xmark").font(.system(size: icon, weight: .heavy)).foregroundStyle(.white))
        case "todo":
            Circle().strokeBorder(Color.gold, lineWidth: 2).frame(width: size, height: size)
        case "off":
            Circle().strokeBorder(Color.secondary.opacity(0.5), lineWidth: 1.5).frame(width: size, height: size)
        default:
            Circle().fill(Color.secondary.opacity(0.18)).frame(width: size, height: size)
        }
    }

    private var circular: some View {
        ZStack {
            AccessoryWidgetBackground()
            VStack(spacing: -2) {
                Image(systemName: frozenLook ? "snowflake" : "flame.fill").font(.system(size: 14, weight: .bold))
                Text("\(s.n)").font(.system(size: 20, weight: .heavy, design: .rounded)).minimumScaleFactor(0.5)
            }
        }
        .widgetAccentable()
    }

    private var rectangular: some View {
        HStack(spacing: 6) {
            Image(systemName: frozenLook ? "snowflake" : "flame.fill").font(.title2)
            VStack(alignment: .leading, spacing: 0) {
                Text("\(s.n)-day streak").font(.headline)
                Text(status.0).font(.caption)
                Text(s.rank).font(.caption2).foregroundStyle(.secondary)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .widgetAccentable()
    }
}

private extension View {
    /// iOS 17 needs containerBackground; iOS 16 pads and paints Home Screen widgets itself.
    /// Lock Screen widgets (`plain`) keep the system's see-through look on both.
    @ViewBuilder func widgetBackground(plain: Bool) -> some View {
        if #available(iOSApplicationExtension 17.0, *) {
            containerBackground(for: .widget) { plain ? Color.clear : Color(uiColor: .systemBackground) }
        } else if plain {
            self
        } else {
            padding().background(Color(uiColor: .systemBackground))
        }
    }
}

struct StreakWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "IronLogStreak", provider: Provider()) { entry in
            StreakView(entry: entry)
        }
        .configurationDisplayName("Streak")
        .description("Your workout streak, today’s status and your rank.")
        .supportedFamilies([.systemSmall, .systemMedium, .accessoryCircular, .accessoryRectangular])
    }
}

@main
struct IronLogWidgets: WidgetBundle {
    var body: some Widget { StreakWidget() }
}

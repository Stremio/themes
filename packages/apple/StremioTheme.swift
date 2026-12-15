import Foundation
#if canImport(UIKit)
import UIKit
#endif

public struct StremioTheme: Identifiable, Sendable {
    public struct Manifest: Sendable {
        public let id: String
        public let name: String
        public let scheme: String
    }

    public enum Artwork: String, Sendable {
        case logo, lights, texture, scene
    }

    struct Availability: Sendable {
        let from: Int
        let until: Int

        var easter = false

        func contains(_ date: Date, calendar: Calendar) -> Bool {
            if !easter {
                let day = calendar.component(.month, from: date) * 100 + calendar.component(.day, from: date)
                return from <= until ? (from...until).contains(day) : day >= from || day <= until
            }

            let year = calendar.component(.year, from: date)
            let century = year / 100
            let correction = century - century / 4
            let cycle = year % 19
            let moon = (19 * cycle + 15 + correction - (8 * century + 13) / 25) % 30
            let western = moon == 29 || (moon == 28 && cycle > 10) ? moon - 1 : moon
            let orthodox = (19 * cycle + 15) % 30 + correction - 2
            guard let march = calendar.date(from: DateComponents(year: year, month: 3, day: 1)),
                  let days = calendar.dateComponents([.day], from: march, to: calendar.startOfDay(for: date)).day else { return false }
            return [western, orthodox].contains { offset in
                let sunday = 28 + offset - (year + year / 4 + offset + 2 - correction) % 7
                return (from...until).contains(days + 1 - sunday)
            }
        }
    }

    public let manifest: Manifest
    public let variables: [ColorKey: UInt32]
    let availability: Availability?
    public var id: String { manifest.id }
    public var isSeasonal: Bool { availability != nil }

    public static func available(selectedID: String? = nil, on date: Date = Date()) -> [StremioTheme] {
        let calendar = Calendar(identifier: .gregorian)
        return all.filter { $0.id == selectedID || $0.availability?.contains(date, calendar: calendar) != false }
            .sorted { $0.isSeasonal && !$1.isSeasonal }
    }

    private func resourceName(_ artwork: Artwork) -> String {
        "stremio_\(id)_\(artwork.rawValue)"
    }

    public func artworkURL(_ artwork: Artwork) -> URL? {
        Bundle.module.url(forResource: resourceName(artwork), withExtension: "png")
    }

    #if canImport(UIKit)
    public func image(_ artwork: Artwork) -> UIImage? {
        UIImage(named: resourceName(artwork), in: .module, compatibleWith: nil)
    }

    public func color(_ key: ColorKey) -> UIColor? {
        guard let rgba = variables[key] else { return nil }
        return UIColor(
            red: CGFloat(rgba >> 24) / 255,
            green: CGFloat((rgba >> 16) & 255) / 255,
            blue: CGFloat((rgba >> 8) & 255) / 255,
            alpha: CGFloat(rgba & 255) / 255
        )
    }
    #endif
}

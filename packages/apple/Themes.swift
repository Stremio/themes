extension StremioTheme {
    public enum ColorKey: String, Sendable {
        case backgroundColorPrimary = "background_color_primary"
        case backgroundColorSecondary = "background_color_secondary"
        case foregroundColorPrimary = "foreground_color_primary"
        case foregroundColorSecondary = "foreground_color_secondary"
        case surfaceBackgroundColor = "surface_background_color"
        case overlayBackgroundColor = "overlay_background_color"
        case modalBackgroundColor = "modal_background_color"
        case modalBackdropColor = "modal_backdrop_color"
        case dropShadowColor = "drop_shadow_color"
        case accentBackgroundColor = "accent_background_color"
        case accentForegroundColor = "accent_foreground_color"
        case actionBackgroundColor = "action_background_color"
        case actionForegroundColor = "action_foreground_color"
        case noticeColor = "notice_color"
        case filtersColor = "filters_color"
        case successColor = "success_color"
        case warningColor = "warning_color"
        case dangerColor = "danger_color"
    }

    #if os(tvOS)
    private static let isTV = true
    #else
    private static let isTV = false
    #endif

    public static let all: [StremioTheme] = [
        StremioTheme(
            manifest: .init(id: "blueberry", name: "Blueberry", scheme: "dark"),
            variables: [
                .backgroundColorPrimary: 0x0C0B11FF,
                .backgroundColorSecondary: 0x1A173EFF,
                .foregroundColorPrimary: 0xFFFFFFE6,
                .foregroundColorSecondary: 0xCAC4D0FF,
                .surfaceBackgroundColor: 0xFFFFFF0D,
                .overlayBackgroundColor: 0x080817A6,
                .modalBackgroundColor: 0x0F0D20FF,
                .modalBackdropColor: 0x00000066,
                .dropShadowColor: 0x0F0D20FF,
                .accentBackgroundColor: 0x7B5BF5FF,
                .accentForegroundColor: 0xFFFFFFE6,
                .actionBackgroundColor: 0x22B365FF,
                .actionForegroundColor: 0xFFFFFFE6,
                .noticeColor: 0xF6C700FF,
                .filtersColor: 0x1245A6FF,
                .successColor: 0x22B365FF,
                .warningColor: 0xDC9718FF,
                .dangerColor: 0xDC2626FF,
            ],
            availability: nil
        ),
        StremioTheme(
            manifest: .init(id: "christmas", name: "Christmas", scheme: "dark"),
            variables: [
                .backgroundColorPrimary: isTV ? 0x041011FF : 0x051314FF,
                .backgroundColorSecondary: isTV ? 0x0E3A31FF : 0x0D3730FF,
                .foregroundColorPrimary: 0xFFF9EBFF,
                .foregroundColorSecondary: isTV ? 0xDBE8DCFF : 0xC5D8CDFF,
                .surfaceBackgroundColor: isTV ? 0xD1F2DE29 : 0xD1F2DE17,
                .overlayBackgroundColor: 0x031112B8,
                .modalBackgroundColor: 0x0C2623FF,
                .modalBackdropColor: 0x020C0EAD,
                .dropShadowColor: 0x010A0B99,
                .accentBackgroundColor: 0xC52D46FF,
                .accentForegroundColor: 0xFFF9EBFF,
                .actionBackgroundColor: 0xFFD38AFF,
                .actionForegroundColor: 0x23190CFF,
                .noticeColor: 0xFFE39FFF,
                .filtersColor: 0x156454FF,
                .successColor: 0x67DEA3FF,
                .warningColor: 0xFFB158FF,
                .dangerColor: 0xFF767AFF,
            ],
            availability: .init(from: 1125, until: 1228)
        ),
        StremioTheme(
            manifest: .init(id: "easter", name: "Easter", scheme: "dark"),
            variables: [
                .backgroundColorPrimary: isTV ? 0x0D0A1BFF : 0x100D20FF,
                .backgroundColorSecondary: isTV ? 0x241A39FF : 0x231937FF,
                .foregroundColorPrimary: 0xFFF9F6FF,
                .foregroundColorSecondary: isTV ? 0xE5DEF2FF : 0xD2CAE2FF,
                .surfaceBackgroundColor: isTV ? 0xE9DCFF29 : 0xE9DCFF17,
                .overlayBackgroundColor: 0x0E0B1DB8,
                .modalBackgroundColor: 0x1E1630FF,
                .modalBackdropColor: 0x0A0717AD,
                .dropShadowColor: 0x07051099,
                .accentBackgroundColor: 0x8553C1FF,
                .accentForegroundColor: 0xFFF9F6FF,
                .actionBackgroundColor: 0x9BE8CCFF,
                .actionForegroundColor: 0x11242BFF,
                .noticeColor: 0xFFDEA4FF,
                .filtersColor: 0x553C7CFF,
                .successColor: 0x71DC9FFF,
                .warningColor: 0xFFB96DFF,
                .dangerColor: 0xFF8598FF,
            ],
            availability: .init(from: -7, until: 1, easter: true)
        ),
        StremioTheme(
            manifest: .init(id: "halloween", name: "Halloween", scheme: "dark"),
            variables: [
                .backgroundColorPrimary: isTV ? 0x0C0918FF : 0x100C1EFF,
                .backgroundColorSecondary: isTV ? 0x271A39FF : 0x251937FF,
                .foregroundColorPrimary: 0xFFF8EFFF,
                .foregroundColorSecondary: isTV ? 0xE6DBF3FF : 0xD1C3E4FF,
                .surfaceBackgroundColor: isTV ? 0xE0CEFF29 : 0xE0CEFF17,
                .overlayBackgroundColor: 0x0D0918BD,
                .modalBackgroundColor: 0x1F162FFF,
                .modalBackdropColor: 0x080510B3,
                .dropShadowColor: 0x06030D9E,
                .accentBackgroundColor: 0x864EC6FF,
                .accentForegroundColor: 0xFFF8EFFF,
                .actionBackgroundColor: 0xFFBA68FF,
                .actionForegroundColor: 0x26131CFF,
                .noticeColor: 0xFFDA96FF,
                .filtersColor: 0x5A387DFF,
                .successColor: 0x85DDAFFF,
                .warningColor: 0xFFA255FF,
                .dangerColor: 0xFF7987FF,
            ],
            availability: .init(from: 1015, until: 1102)
        ),
        StremioTheme(
            manifest: .init(id: "lime", name: "Lime", scheme: "dark"),
            variables: [
                .backgroundColorPrimary: 0x020302FF,
                .backgroundColorSecondary: 0x101200FF,
                .foregroundColorPrimary: 0xF9F9F9FF,
                .foregroundColorSecondary: 0xCAC4D0FF,
                .surfaceBackgroundColor: 0xAEAEAE1A,
                .overlayBackgroundColor: 0x00000073,
                .modalBackgroundColor: 0x151713FF,
                .modalBackdropColor: 0x02030299,
                .dropShadowColor: 0x111400E6,
                .accentBackgroundColor: 0xD1F600FF,
                .accentForegroundColor: 0x0C0C0CFF,
                .actionBackgroundColor: 0x77B322FF,
                .actionForegroundColor: 0xF9F9F9FF,
                .noticeColor: 0xB64711FF,
                .filtersColor: 0x77B322FF,
                .successColor: 0x8ADC26FF,
                .warningColor: 0xD18926FF,
                .dangerColor: 0xDC2626FF,
            ],
            availability: nil
        ),
        StremioTheme(
            manifest: .init(id: "newyear", name: "New Year", scheme: "dark"),
            variables: [
                .backgroundColorPrimary: isTV ? 0x040815FF : 0x060B1BFF,
                .backgroundColorSecondary: isTV ? 0x162448FF : 0x142246FF,
                .foregroundColorPrimary: 0xFFFBF3FF,
                .foregroundColorSecondary: isTV ? 0xDAE4FAFF : 0xC4D1EDFF,
                .surfaceBackgroundColor: isTV ? 0xC0D4FF29 : 0xC0D4FF1A,
                .overlayBackgroundColor: 0x050A19B8,
                .modalBackgroundColor: 0x101933FF,
                .modalBackdropColor: 0x030612B3,
                .dropShadowColor: 0x010411A3,
                .accentBackgroundColor: 0x5568CDFF,
                .accentForegroundColor: 0xFFFBF3FF,
                .actionBackgroundColor: 0xF8D598FF,
                .actionForegroundColor: 0x0D1328FF,
                .noticeColor: 0xFFE7B7FF,
                .filtersColor: 0x314989FF,
                .successColor: 0x71E3CDFF,
                .warningColor: 0xFFAD6CFF,
                .dangerColor: 0xFF7F95FF,
            ],
            availability: .init(from: 1229, until: 105)
        ),
        StremioTheme(
            manifest: .init(id: "night", name: "Night", scheme: "dark"),
            variables: [
                .backgroundColorPrimary: 0x0C0B11FF,
                .backgroundColorSecondary: 0x1D1B25FF,
                .foregroundColorPrimary: 0xF9F9F9FF,
                .foregroundColorSecondary: 0xCAC4D0FF,
                .surfaceBackgroundColor: 0xAEAEAE1A,
                .overlayBackgroundColor: 0x00000073,
                .modalBackgroundColor: 0x100F16FF,
                .modalBackdropColor: 0x0C0B1199,
                .dropShadowColor: 0xFFFFFF1A,
                .accentBackgroundColor: 0x7B5BF5FF,
                .accentForegroundColor: 0xF9F9F9FF,
                .actionBackgroundColor: 0x22B365FF,
                .actionForegroundColor: 0xF9F9F9FF,
                .noticeColor: 0xF6C700FF,
                .filtersColor: 0x1245A6FF,
                .successColor: 0x8ADC26FF,
                .warningColor: 0xD18926FF,
                .dangerColor: 0xDC2626FF,
            ],
            availability: nil
        ),
        StremioTheme(
            manifest: .init(id: "ocean", name: "Ocean", scheme: "dark"),
            variables: [
                .backgroundColorPrimary: 0x040E1CFF,
                .backgroundColorSecondary: 0x1E324BFF,
                .foregroundColorPrimary: 0xF9F9F9FF,
                .foregroundColorSecondary: 0xCAC4D0FF,
                .surfaceBackgroundColor: 0x8CAEAD1A,
                .overlayBackgroundColor: 0x00000073,
                .modalBackgroundColor: 0x08101DFF,
                .modalBackdropColor: 0x040E1C99,
                .dropShadowColor: 0xFFFFFF1A,
                .accentBackgroundColor: 0x5B7FF5FF,
                .accentForegroundColor: 0xF9F9F9FF,
                .actionBackgroundColor: 0x349699FF,
                .actionForegroundColor: 0xF9F9F9FF,
                .noticeColor: 0xF6C700FF,
                .filtersColor: 0x5B7FF5FF,
                .successColor: 0x8ADC26FF,
                .warningColor: 0xD18926FF,
                .dangerColor: 0xDC2626FF,
            ],
            availability: nil
        ),
        StremioTheme(
            manifest: .init(id: "paper", name: "Paper", scheme: "light"),
            variables: [
                .backgroundColorPrimary: 0xBDBDBDFF,
                .backgroundColorSecondary: 0xF7F4F4FF,
                .foregroundColorPrimary: 0x161616FF,
                .foregroundColorSecondary: 0x232323FF,
                .surfaceBackgroundColor: 0x0000000D,
                .overlayBackgroundColor: 0xFFFFFF7A,
                .modalBackgroundColor: 0xE8E8E8FF,
                .modalBackdropColor: 0x2727275C,
                .dropShadowColor: 0x0000001A,
                .accentBackgroundColor: 0x7B5BF5FF,
                .accentForegroundColor: 0xF7F4F4FF,
                .actionBackgroundColor: 0x4FD370FF,
                .actionForegroundColor: 0xF7F4F4FF,
                .noticeColor: 0xF6C700FF,
                .filtersColor: 0x1245A6FF,
                .successColor: 0x2CDC26FF,
                .warningColor: 0xF7B22FFF,
                .dangerColor: 0xDC2626FF,
            ],
            availability: nil
        ),
        StremioTheme(
            manifest: .init(id: "solstice", name: "Solstice", scheme: "dark"),
            variables: [
                .backgroundColorPrimary: isTV ? 0x080D1EFF : 0x0B1126FF,
                .backgroundColorSecondary: isTV ? 0x1D2242FF : 0x1B203FFF,
                .foregroundColorPrimary: 0xFFFAEFFF,
                .foregroundColorSecondary: isTV ? 0xDEE2F5FF : 0xC9CFE8FF,
                .surfaceBackgroundColor: isTV ? 0xC0D4FF29 : 0xC0D4FF1A,
                .overlayBackgroundColor: 0x080C1FB8,
                .modalBackgroundColor: 0x161C37FF,
                .modalBackdropColor: 0x050917AD,
                .dropShadowColor: 0x03051099,
                .accentBackgroundColor: 0xBF4635FF,
                .accentForegroundColor: 0xFFFAEFFF,
                .actionBackgroundColor: 0xFFCF78FF,
                .actionForegroundColor: 0x241822FF,
                .noticeColor: 0xFFDFAAFF,
                .filtersColor: 0x3F4D86FF,
                .successColor: 0x6BDDC1FF,
                .warningColor: 0xFFAA61FF,
                .dangerColor: 0xFF7B82FF,
            ],
            availability: .init(from: 614, until: 628)
        ),
        StremioTheme(
            manifest: .init(id: "valentine", name: "Valentine's Day", scheme: "dark"),
            variables: [
                .backgroundColorPrimary: isTV ? 0x0F0915FF : 0x130C1AFF,
                .backgroundColorSecondary: isTV ? 0x2F182CFF : 0x2D1729FF,
                .foregroundColorPrimary: 0xFFF7F5FF,
                .foregroundColorSecondary: isTV ? 0xEFDAE3FF : 0xE0C7D4FF,
                .surfaceBackgroundColor: isTV ? 0xFFD7E329 : 0xFFD7E317,
                .overlayBackgroundColor: 0x110816B8,
                .modalBackgroundColor: 0x241423FF,
                .modalBackdropColor: 0x0A050FAD,
                .dropShadowColor: 0x09040E99,
                .accentBackgroundColor: 0xC63058FF,
                .accentForegroundColor: 0xFFF7F5FF,
                .actionBackgroundColor: 0xFFB9B6FF,
                .actionForegroundColor: 0x300C21FF,
                .noticeColor: 0xFFDBA7FF,
                .filtersColor: 0x853456FF,
                .successColor: 0x75DBBBFF,
                .warningColor: 0xFFB668FF,
                .dangerColor: 0xFF7783FF,
            ],
            availability: .init(from: 201, until: 215)
        ),
        StremioTheme(
            manifest: .init(id: "vulcano", name: "Vulcano", scheme: "dark"),
            variables: [
                .backgroundColorPrimary: 0x080302FF,
                .backgroundColorSecondary: 0x200808FF,
                .foregroundColorPrimary: 0xF9F9F9FF,
                .foregroundColorSecondary: 0xCAC4D0FF,
                .surfaceBackgroundColor: 0xAEAEAE1A,
                .overlayBackgroundColor: 0x00000073,
                .modalBackgroundColor: 0x1D0908FF,
                .modalBackdropColor: 0x08030299,
                .dropShadowColor: 0x1B0500E6,
                .accentBackgroundColor: 0xBB3D24FF,
                .accentForegroundColor: 0xF9F9F9FF,
                .actionBackgroundColor: 0x9B4231FF,
                .actionForegroundColor: 0xF9F9F9FF,
                .noticeColor: 0xF6C700FF,
                .filtersColor: 0xAC3B2AFF,
                .successColor: 0xCFE26DFF,
                .warningColor: 0xF2A53BFF,
                .dangerColor: 0xE95858FF,
            ],
            availability: nil
        ),
    ]
}

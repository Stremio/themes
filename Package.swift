// swift-tools-version: 6.0
import PackageDescription

let package = Package(
    name: "StremioThemes",
    platforms: [.iOS(.v13), .tvOS(.v15)],
    products: [
        .library(name: "StremioThemes", targets: ["StremioThemes"])
    ],
    targets: [
        .target(
            name: "StremioThemes",
            path: "packages/apple",
            resources: [.process("dist")]
        )
    ]
)

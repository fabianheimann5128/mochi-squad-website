// Renders an SVG to a PNG of the given size, for the blog's share images (build_blog.py compiles and runs it).
//   swiftc -O tools/render_svg.swift -o render_svg
//   ./render_svg in.svg out.png 1200 630 fonts/geist.woff2 fonts/geist-mono.woff2
// Font files named after the size are registered for this process only, so the SVG can use them by family name.
import AppKit
import CoreText

let a = CommandLine.arguments
guard a.count >= 5, let w = Int(a[3]), let h = Int(a[4]) else { print("usage: render_svg in.svg out.png width height [font files…]"); exit(2) }
for f in a.dropFirst(5) {
    var err: Unmanaged<CFError>?
    if !CTFontManagerRegisterFontsForURL(URL(fileURLWithPath: f) as CFURL, .process, &err) { print("could not register", f); exit(1) }
}
guard let img = NSImage(contentsOfFile: a[1]) else { print("cannot load", a[1]); exit(1) }
let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: w, pixelsHigh: h, bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true,
                           isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
NSGraphicsContext.saveGraphicsState()
NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
img.draw(in: NSRect(x: 0, y: 0, width: w, height: h))
NSGraphicsContext.restoreGraphicsState()
try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: a[2]))
print("ok", w, h)

#!/usr/bin/env python3
"""Writes kit/app/fitness-doodles.css: the fine-line gym doodles used as decoration in the Fitness screens.
Each is a 64x64 line drawing exposed as a CSS custom property holding a data-URI mask, so it is painted in the
current accent colour (orange in dark mode, forest green in light mode). Usage: python3 scripts/make-fitness-doodles.py"""
import urllib.parse, os
D = {
 "dumbbell": '<path d="M8 28v8M14 22v20M50 22v20M56 28v8M14 32h36"/><path d="M14 26h-3M14 38h-3M50 26h3M50 38h3"/>',
 "kettlebell": '<path d="M23 25c-1-14 17-14 18 0"/><path d="M27 24c0-6 10-6 10 0"/><path d="M21 28c-9 6-9 20-1 25 4 3 20 3 24 0 8-5 8-19-1-25"/><path d="M26 43h12"/>',
 "plate": '<circle cx="32" cy="32" r="23"/><circle cx="32" cy="32" r="15"/><circle cx="32" cy="32" r="4"/><path d="M32 9v4M32 51v4M9 32h4M51 32h4"/><path d="M22 22l3 3M42 42l-3-3"/>',
 "barbell": '<path d="M4 32h56"/><path d="M13 18v28M19 13v38M45 13v38M51 18v28"/><path d="M8 25v14M56 25v14"/>',
 "shaker": '<path d="M24 8h16v6H24z"/><path d="M22 14h20l-2 6H24z"/><path d="M24 20l-3 32c0 3 2 4 4 4h14c2 0 4-1 4-4l-3-32"/><path d="M22 32h20M22 44h20"/><path d="M29 25l6 0"/>',
 "bottle": '<path d="M28 6h8v6h-8zM27 12h10l5 8v32c0 3-2 5-5 5H27c-3 0-5-2-5-5V20z"/><path d="M22 30h20M22 42h20"/>',
 "stopwatch": '<circle cx="32" cy="36" r="19"/><path d="M32 36V25M26 10h12M32 10v7M49 17l4-4"/><path d="M32 20v2M16 36h2M46 36h2"/>',
 "sneaker": '<path d="M5 40c0-6 4-9 9-9l7-13 11 7 8 6c7 2 15 5 16 12v5H5z"/><path d="M5 47h54"/><path d="M24 26l4 5M30 29l4 5"/><path d="M14 31v9"/>',
 "banana": '<path d="M12 16c0 17 14 33 38 33 5 0 7-3 4-5-14-3-24-12-27-28z"/><path d="M12 16l-1-5h5M54 44l3-1"/><path d="M20 22c3 12 12 20 26 24"/>',
 "egg": '<path d="M32 8c-11 0-17 17-17 28a17 17 0 0034 0C49 25 43 8 32 8z"/><path d="M24 38a8 8 0 008 8"/>',
 "protein": '<rect x="15" y="20" width="34" height="34" rx="5"/><path d="M13 20h38l-2-8H15z"/><path d="M15 31h34M15 43h34"/><circle cx="32" cy="37" r="3"/>',
 "headphones": '<path d="M11 40V32a21 21 0 0142 0v8"/><rect x="7" y="38" width="11" height="17" rx="4"/><rect x="46" y="38" width="11" height="17" rx="4"/>',
 "scale": '<rect x="9" y="12" width="46" height="42" rx="7"/><path d="M19 28a13 13 0 0126 0z"/><path d="M32 28l5-7"/><path d="M20 44h24"/>',
 "trophy": '<path d="M20 10h24v16a12 12 0 01-24 0z"/><path d="M20 15h-9c0 9 4 14 11 14M44 15h9c0 9-4 14-11 14"/><path d="M32 38v9M25 47h14v7H25z"/>',
 "flame": '<path d="M32 6c2 11 15 15 15 31a15 15 0 01-30 0c0-9 5-11 7-18 4 4 5 8 5 11 4-4 4-14 3-24z"/><path d="M27 44c0 4 5 6 8 2"/>',
 "pulse": '<path d="M4 34h15l6-16 9 30 7-20 4 6h15"/>',
 "rope": '<rect x="13" y="8" width="8" height="14" rx="3"/><rect x="43" y="8" width="8" height="14" rx="3"/><path d="M17 22c-9 24 5 36 15 30 11-6 23-6 15-30"/>',
 "towel": '<path d="M10 12h44v12H10z"/><path d="M13 24v28c0 3 2 3 4 1s4-2 6 0 4 2 6 0 4-2 6 0 4 2 6 0 4-2 6 0 4 2 4-1V24"/><path d="M10 18h44"/>',
 "bag": '<path d="M10 26h44l5 22c1 5-2 8-6 8H11c-4 0-7-3-6-8z"/><path d="M23 26v-5a9 9 0 0118 0v5"/><path d="M6 40h52M26 34h12"/>',
 "shades": '<path d="M7 28h50"/><path d="M9 28c0 12 6 18 13 18s10-6 10-14M55 28c0 12-6 18-13 18s-10-6-10-14"/><path d="M30 32c1-2 3-2 4 0"/>',
 "phone": '<rect x="19" y="6" width="26" height="52" rx="6"/><path d="M28 11h8M32 52h0"/><circle cx="32" cy="29" r="7"/><path d="M26 41h12"/>',
 "clipboard": '<rect x="14" y="10" width="36" height="46" rx="5"/><path d="M24 10V7h16v3M22 24h20M22 33h20M22 42h12"/>',
 "bicep": '<path d="M13 9c0-3 2-5 5-5h5c3 0 5 2 5 5v9c0 2-1 3-2 4"/><path d="M13 9v14c0 2 1 3 2 4l-2 3-3 12c-1 7 3 12 10 12h30c5 0 8-4 7-10-1-9-6-18-16-19-4 0-7 1-9 4"/><path d="M13 16h15"/><path d="M19 4v12M24 4v12"/><path d="M33 28c4-3 11-2 14 3"/><path d="M26 41c2 4 6 6 11 6"/>',
 "chalk": '<path d="M16 30h32l4 22c0 3-2 5-5 5H17c-3 0-5-2-5-5z"/><path d="M14 30c0-5 36-5 36 0"/><path d="M23 38h18M21 46h22"/><path d="M22 22c-5 0-7-5-4-8 2-2 5-2 7 0 1-4 8-4 9 0 3-2 7 1 5 4-1 3-4 4-7 4"/><path d="M10 14l-3-3M54 16l3-3M32 6V3"/>',
 "mirror": '<rect x="17" y="4" width="30" height="46" rx="15"/><rect x="22" y="9" width="20" height="36" rx="10"/><path d="M27 18l8-5M27 26l11-7"/><path d="M32 50v4M32 54l-10 7M32 54l10 7"/>',
 "arm": '<g transform="translate(64 0) scale(-1 1)"><path d="M13 9c0-3 2-5 5-5h5c3 0 5 2 5 5v9c0 2-1 3-2 4"/><path d="M13 9v14c0 2 1 3 2 4l-2 3-3 12c-1 7 3 12 10 12h30c5 0 8-4 7-10-1-9-6-18-16-19-4 0-7 1-9 4"/><path d="M13 16h15"/><path d="M19 4v12M24 4v12"/><path d="M33 28c4-3 11-2 14 3"/><path d="M26 41c2 4 6 6 11 6"/></g><path d="M6 22l-4-2M9 13l-3-4M16 6l-1-4"/>',
 "tick": '<circle cx="32" cy="32" r="22"/><path d="M21 33l8 8 15-17"/><path d="M8 12l-3-3M56 12l3-3"/>',
 "calendar": '<rect x="9" y="13" width="46" height="42" rx="8"/><path d="M9 26h46M21 7v12M43 7v12"/><path d="M20 36h6M30 36h6M40 36h6M20 45h6M30 45h6"/>',
 "moon": '<path d="M42 9a24 24 0 1 0 13 33A20 20 0 0 1 42 9z"/><path d="M48 10v8M44 14h8M56 28v5M53.5 30.5h5"/>',
 "leaf": '<path d="M12 52C10 26 26 10 54 10c0 28-14 42-38 40"/><path d="M12 52C22 38 32 28 44 20M26 40v-8M34 33v-8"/>',
 "house": '<path d="M8 31 32 10l24 21"/><path d="M14 27v26h36V27"/><path d="M26 53V38h12v15"/><path d="M44 14v8"/>',
 "bell": '<path d="M16 46V30a16 16 0 0 1 32 0v16l5 5H11z"/><path d="M27 55a5 5 0 0 0 10 0M32 8V4"/>',
 "coin": '<circle cx="32" cy="32" r="23"/><circle cx="32" cy="32" r="15"/><path d="M32 23v18M27 28c0-4 10-4 10 0s-10 4-10 8 10 4 10 0"/>',
 "book": '<path d="M32 16c-6-5-15-6-23-4v38c8-2 17-1 23 4 6-5 15-6 23-4V12c-8-2-17-1-23 4z"/><path d="M32 16v38M15 24c4-1 8 0 12 2M15 33c4-1 8 0 12 2"/>',
 "cap": '<path d="M32 12 5 25l27 13 27-13z"/><path d="M15 31v14c9 8 25 8 34 0V31"/><path d="M59 25v18"/>',
 "case": '<rect x="8" y="20" width="48" height="33" rx="7"/><path d="M23 20v-6a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v6M8 34h48M28 34v6h8v-6"/>',
 "heart": '<path d="M32 54C10 38 6 26 12 18c6-7 16-4 20 3 4-7 14-10 20-3 6 8 2 20-20 36z"/><path d="M14 30h9l4-7 6 14 4-7h9"/>',
 "spark": '<path d="M32 6l6 18 18 6-18 6-6 22-6-22-18-6 18-6z"/><path d="M52 8v8M48 12h8M12 46v8M8 50h8"/>',
 "speaker": '<path d="M8 25h11l15-12v38L19 39H8z"/><path d="M42 24c4 5 4 11 0 16M49 17c8 8 8 22 0 30"/>',
 "clock": '<circle cx="32" cy="34" r="22"/><path d="M32 20v15l10 6M26 8h12M52 14l4-4"/>',
 "list": '<rect x="12" y="8" width="40" height="48" rx="7"/><path d="M20 22l4 4 7-8M36 22h10M20 36l4 4 7-8M36 36h10M20 49h26"/>',
 "journal": '<rect x="14" y="7" width="38" height="50" rx="6"/><path d="M14 17h-6M14 31h-6M14 45h-6M24 20h18M24 30h18M24 40h11"/>',
}
head = "/* generated by scripts/make-fitness-doodles.py: do not edit by hand */\n:root {\n"
for k, v in D.items():
    svg = f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64' fill='none' stroke='black' stroke-width='3.8' stroke-linecap='round' stroke-linejoin='round'>{v}</svg>".replace('"', "'")
    head += f'  --dd-{k}: url("data:image/svg+xml,{urllib.parse.quote(svg, safe=chr(39)+"=:/ ")}");\n'
head += "}\n"
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "kit/app/fitness-doodles.css"), "w").write(head)
print(len(D), "doodles")

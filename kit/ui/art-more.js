// More spot drawings for kit/ui/art.js: subjects and sub-subjects, ages, exam boards and awards, pages, tools and
// functions. Same style as the first set: ink lines, flat Gradify tints, a soft ground shadow. art.js passes in its
// helpers (colours C, tint, ink, line, ground) so the two files draw the same way.
export default function more({ C, tint, ink, line, ground }) {
  // a shape with a flat tint under an ink outline
  const B = (tag, a, c, o) => `<${tag} ${a} ${tint(c, o)}/><${tag} ${a} ${ink}/>`;
  const L = (d, st = ink) => `<path d="${d}" ${st}/>`;
  const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  return {
    // ---- subjects ----
    globe: `${ground}${B("circle", 'cx="60" cy="48" r="32"', C.t)}${L("M28 48h64M60 16c-14 10-14 54 0 64M60 16c14 10 14 54 0 64")}${B("path", 'd="M40 34c6-2 10 2 8 8s-8 4-10 0zM68 52c6-2 12 2 10 8s-8 8-12 4z"', C.a)}`,
    mountain: `${ground}${B("path", 'd="M14 80 46 30l18 24 12-14 30 40z"', C.i)}${L("M46 30l-9 13 9-4 7 6 6-10")}${dot(90, 24, 8, C.a)}`,
    cloud: `${ground}${B("path", 'd="M30 62c-9 0-14-6-14-13s6-13 14-13c3-10 11-16 22-16 12 0 21 8 22 19 10 0 16 6 16 13s-6 10-14 10z"', C.i)}${L("M42 76l-4 9M60 76l-4 9M78 76l-4 9", line(C.t))}`,
    tree: `${ground}${B("rect", 'x="54" y="56" width="12" height="28" rx="3"', C.o)}${B("circle", 'cx="60" cy="38" r="24"', C.t)}${B("circle", 'cx="42" cy="52" r="14"', C.t)}${B("circle", 'cx="78" cy="52" r="14"', C.t)}${dot(64, 34, 3.5, C.p)}${dot(48, 50, 3, C.a)}`,
    microscope: `${ground}${L("M34 82h52")}${B("path", 'd="M44 82a22 22 0 0 1 0-44"', C.i)}${B("rect", 'x="52" y="14" width="14" height="40" rx="4" transform="rotate(22 59 34)"', C.t)}${B("rect", 'x="40" y="58" width="32" height="6" rx="2"', C.p)}${L("M70 22l8 3")}`,
    magnet: `${ground}${B("path", 'd="M30 78V46a30 30 0 0 1 60 0v32H72V46a12 12 0 0 0-24 0v32z"', C.p)}${B("rect", 'x="30" y="66" width="18" height="12" rx="2"', C.i)}${B("rect", 'x="72" y="66" width="18" height="12" rx="2"', C.i)}${L("M24 24l6 6M60 12v8M96 24l-6 6", line(C.a))}`,
    bulb: `${ground}${B("path", 'd="M60 12c-17 0-27 12-27 26 0 11 6 16 11 22 2 3 3 6 3 10h26c0-4 1-7 3-10 5-6 11-11 11-22 0-14-10-26-27-26z"', C.a)}${B("rect", 'x="48" y="70" width="24" height="10" rx="3"', C.i)}${L("M52 84h16M56 38l4 8 4-8", ink)}${L("M16 36l8 3M104 36l-8 3M20 62l7-3M100 62l-7-3", line(C.o))}`,
    calculator: `${ground}${B("rect", 'x="32" y="12" width="56" height="72" rx="8"', C.i)}${B("rect", 'x="40" y="20" width="40" height="16" rx="3"', C.t)}${dot(46, 48, 4, C.a)}${dot(60, 48, 4, C.a)}${dot(74, 48, 4, C.a)}${dot(46, 62, 4, C.p)}${dot(60, 62, 4, C.p)}${dot(74, 62, 4, C.o)}${dot(46, 75, 4, C.p)}${dot(60, 75, 4, C.p)}${dot(74, 75, 4, C.o)}`,
    abacus: `${ground}${B("rect", 'x="22" y="18" width="76" height="62" rx="5"', C.a, 0.1)}${L("M22 34h76M22 49h76M22 64h76", ink)}${dot(38, 34, 5, C.p)}${dot(50, 34, 5, C.p)}${dot(78, 34, 5, C.i)}${dot(30, 49, 5, C.t)}${dot(66, 49, 5, C.o)}${dot(78, 49, 5, C.o)}${dot(44, 64, 5, C.i)}${dot(56, 64, 5, C.i)}${dot(86, 64, 5, C.p)}`,
    ruler: `${ground}${B("rect", 'x="16" y="38" width="88" height="24" rx="4" transform="rotate(-18 60 50)"', C.a)}${L("M34 54l-1.5-5M44 51l-1.5-3.5M54 48l-1.5-5M64 45l-1.5-3.5M74 42l-1.5-5M84 39l-1.5-3.5", ink)}${B("path", 'd="M30 80l14-30 14 30z"', C.p, 0.1)}`,
    scroll: `${ground}${B("path", 'd="M30 18h60c6 0 6 10 0 10H36v46c0 8-14 8-14 0V28c0-6 4-10 8-10z"', C.a)}${B("rect", 'x="36" y="28" width="54" height="52" rx="3"', C.a, 0.05)}${L("M44 40h38M44 50h38M44 60h26", ink)}`,
    quill: `${ground}${B("path", 'd="M90 14C60 18 34 40 30 72c18-4 44-14 60-58z"', C.p)}${L("M30 72c8-14 18-26 34-38M26 82l6-12", ink)}${L("M50 56l12-2M58 44l12-2", line("#fff"))}`,
    mask: `${ground}${B("path", 'd="M24 22c12 4 24 4 36 0v28c0 16-10 26-18 26S24 66 24 50z"', C.p)}${B("path", 'd="M60 34c12 4 24 4 36 0v28c0 16-10 26-18 26S60 78 60 62z"', C.i)}${L("M34 42q4 4 8 0M72 54q4-4 8 0M34 58q6 6 12 0M72 70q6-6 12 0")}`,
    camera: `${ground}${B("rect", 'x="18" y="28" width="84" height="52" rx="8"', C.i)}${B("path", 'd="M42 28l5-10h26l5 10"', C.p)}${B("circle", 'cx="60" cy="54" r="17"', C.t)}${B("circle", 'cx="60" cy="54" r="8"', "#fff", 0.1)}${dot(90, 40, 3, C.a)}`,
    hammer: `${ground}${B("rect", 'x="54" y="36" width="12" height="46" rx="3"', C.o)}${B("path", 'd="M30 22h46c6 0 10 4 10 10v6H30c-6 0-10-3-10-8s4-8 10-8z"', C.i)}${L("M86 26l12-4")}`,
    shoe: `${ground}${B("path", 'd="M16 70V44c8 2 14-2 18-8l10 8c8 6 18 6 26 10l14 6c8 3 14 6 14 14v4H16z"', C.p)}${B("rect", 'x="14" y="70" width="92" height="9" rx="4.5"', C.a)}${L("M44 44l6 8M54 50l6 8", ink)}`,
    rocket: `${ground}${B("path", 'd="M60 10c16 12 22 32 16 56H44c-6-24 0-44 16-56z"', C.i)}${B("circle", 'cx="60" cy="38" r="8"', C.t)}${B("path", 'd="M44 54 28 70l16 2zM76 54l16 16-16 2z"', C.p)}${B("path", 'd="M52 66h16l-8 18z"', C.a)}`,
    gavel: `${ground}${B("rect", 'x="26" y="22" width="40" height="20" rx="4" transform="rotate(35 46 32)"', C.o)}${B("rect", 'x="56" y="46" width="12" height="46" rx="3" transform="rotate(-55 62 70)"', C.a)}${B("rect", 'x="22" y="78" width="52" height="8" rx="3"', C.i)}`,
    stethoscope: `${ground}${L("M36 14v26a18 18 0 0 0 36 0V14M54 58v10a16 16 0 0 0 32 0")}${dot(36, 14, 4, C.i)}${dot(72, 14, 4, C.i)}${B("circle", 'cx="86" cy="62" r="9"', C.t)}`,
    tooth: `${ground}${B("path", 'd="M34 22c10-6 18 0 26 0s16-6 26 0c10 8 4 28-2 40-3 8-6 22-12 22s-6-18-12-18-6 18-12 18-9-14-12-22C30 50 24 30 34 22z"', "#fff", 0.1)}${L("M44 34c4-2 8-2 12 0", line(C.t))}${L("M92 18l4 4M96 14l-4 4", line(C.a))}`,
    paw: `${ground}${B("path", 'd="M60 46c-14 0-26 14-22 28 3 8 12 6 22 6s19 2 22-6c4-14-8-28-22-28z"', C.o)}${B("ellipse", 'cx="32" cy="42" rx="8" ry="11"', C.p)}${B("ellipse", 'cx="50" cy="26" rx="8" ry="11"', C.p)}${B("ellipse", 'cx="70" cy="26" rx="8" ry="11"', C.p)}${B("ellipse", 'cx="88" cy="42" rx="8" ry="11"', C.p)}`,
    pill: `${ground}${B("rect", 'x="20" y="34" width="80" height="30" rx="15" transform="rotate(-28 60 49)"', C.p)}${L("M54 28l24 42", ink)}${B("circle", 'cx="94" cy="70" r="8"', C.a)}${B("circle", 'cx="22" cy="30" r="6"', C.t)}`,
    puzzle: `${ground}${B("path", 'd="M24 30h22c-4-12 14-12 10 0h22v20c12-4 12 14 0 10v22H24z"', C.i)}${B("path", 'd="M78 50c12-4 12 14 0 10"', C.p, 0.3)}${dot(40, 46, 3, "#fff")}`,
    chess: `${ground}${B("path", 'd="M40 82c0-14 6-18 6-30-8 0-16-8-14-20 4-12 18-20 30-14 14 6 18 22 14 34-2 8-8 10-8 30z"', C.t)}${dot(54, 32, 3, "#fff")}${B("rect", 'x="34" y="82" width="52" height="8" rx="3"', C.a)}`,
    mug: `${ground}${B("path", 'd="M26 34h54v30a22 22 0 0 1-22 22h-10a22 22 0 0 1-22-22z"', C.o)}${L("M80 42h6a10 10 0 0 1 0 22h-8")}${L("M42 14c-4 6 4 8 0 14M58 14c-4 6 4 8 0 14", line(C.p))}`,
    // ---- ages and stages ----
    blocks: `${ground}${B("rect", 'x="18" y="52" width="32" height="32" rx="4"', C.p)}${B("rect", 'x="52" y="52" width="32" height="32" rx="4"', C.i)}${B("rect", 'x="35" y="20" width="32" height="32" rx="4"', C.a)}${L("M30 68h8M62 68h8M47 36h8", line("#fff"))}${B("circle", 'cx="96" cy="76" r="8"', C.t)}`,
    backpack: `${ground}${B("rect", 'x="30" y="28" width="60" height="56" rx="14"', C.i)}${B("path", 'd="M44 28c0-12 32-12 32 0"', C.p, 0.1)}${B("rect", 'x="40" y="54" width="40" height="22" rx="5"', C.t)}${L("M60 54v10M50 44h20")}`,
    seedling: `${ground}${B("path", 'd="M24 70c0-8 6-12 12-12h48c6 0 12 4 12 12 0 8-6 14-14 14H38c-8 0-14-6-14-14z"', C.o)}${L("M60 58V30")}${B("path", 'd="M60 40C60 24 46 20 34 24c0 14 10 20 26 16z"', C.t)}${B("path", 'd="M60 34c0-12 12-18 26-14 0 14-10 20-26 14z"', C.t)}`,
    // ---- exam boards, awards, papers ----
    certificate: `${ground}${B("rect", 'x="16" y="18" width="88" height="56" rx="5"', C.a, 0.2)}${L("M28 32h64M28 42h48M28 52h30")}${B("circle", 'cx="84" cy="60" r="11"', C.p)}${B("path", 'd="M78 68l-4 16 10-5 10 5-4-16"', C.i)}`,
    medal: `${ground}${B("path", 'd="M42 12l18 26 18-26z"', C.i)}${B("circle", 'cx="60" cy="62" r="22"', C.a)}${B("circle", 'cx="60" cy="62" r="13"', "#fff", 0.1)}${L("m60 55 3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z", line(C.o))}`,
    checklist: `${ground}${B("rect", 'x="28" y="14" width="64" height="72" rx="6"', C.i, 0.12)}${B("rect", 'x="46" y="8" width="28" height="12" rx="4"', C.p)}${L("M38 38l5 5 9-10M38 58l5 5 9-10M62 38h20M62 58h20M38 76h4M62 76h14")}`,
    paper: `${ground}${B("path", 'd="M30 14h42l18 18v54H30z"', "#fff", 0.2)}${L("M72 14v18h18M40 44h40M40 54h40M40 64h24")}${B("path", 'd="M78 74l14-14 6 6-14 14-8 2z"', C.a)}${dot(36, 30, 5, C.p)}`,
    hourglass: `${ground}${L("M34 14h52M34 84h52")}${B("path", 'd="M40 14h40c0 22-12 28-12 34s12 12 12 36H40c0-24 12-30 12-36S40 36 40 14z"', C.i, 0.12)}${B("path", 'd="M46 24h28c-3 10-14 14-14 22 0-8-11-12-14-22z"', C.a)}${B("path", 'd="M46 84c2-10 8-14 14-14s12 4 14 14z"', C.a)}`,
    // ---- tools and functions ----
    bolt: `${ground}${B("path", 'd="M70 10 34 54h22l-8 32 38-46H64z"', C.a)}${L("M22 28l8 4M96 62l8 4", line(C.p))}`,
    wand: `${ground}${B("rect", 'x="20" y="62" width="66" height="10" rx="5" transform="rotate(-38 53 67)"', C.i)}${L("M74 26l4 8 8 4-8 4-4 8-4-8-8-4 8-4z", line(C.a))}${B("path", 'd="M84 14l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"', C.p)}${dot(96, 50, 3, C.t)}${dot(60, 22, 2.5, C.o)}`,
    sliders: `${ground}${L("M22 28h76M22 52h76M22 76h76")}${B("circle", 'cx="42" cy="28" r="8"', C.p)}${B("circle", 'cx="78" cy="52" r="8"', C.t)}${B("circle", 'cx="54" cy="76" r="8"', C.a)}`,
    bookmark: `${ground}${B("path", 'd="M34 12h52v74L60 66 34 86z"', C.p)}${L("M46 28h28M46 40h18", line("#fff"))}`,
    pin: `${ground}${B("path", 'd="M60 10c-16 0-26 11-26 24 0 18 26 44 26 44s26-26 26-44c0-13-10-24-26-24z"', C.p)}${B("circle", 'cx="60" cy="34" r="10"', "#fff", 0.2)}`,
    link: `${ground}${B("rect", 'x="14" y="38" width="48" height="22" rx="11" transform="rotate(-24 38 49)"', C.i, 0.1)}${B("rect", 'x="58" y="38" width="48" height="22" rx="11" transform="rotate(-24 82 49)"', C.p, 0.1)}${L("M48 56l24-12", line(C.a))}`,
    mic: `${ground}${B("rect", 'x="44" y="12" width="32" height="46" rx="16"', C.p)}${L("M32 46a28 28 0 0 0 56 0M60 74v12M46 86h28")}${L("M52 26h16M52 36h16", line("#fff"))}`,
    headphones: `${ground}${L("M26 62V54a34 34 0 0 1 68 0v8")}${B("rect", 'x="20" y="56" width="20" height="30" rx="8"', C.i)}${B("rect", 'x="80" y="56" width="20" height="30" rx="8"', C.i)}${L("M100 50c4 2 6 6 6 10M14 50c-4 2-6 6-6 10", line(C.a))}`,
    video: `${ground}${B("rect", 'x="14" y="22" width="92" height="56" rx="8"', C.i)}${B("path", 'd="M50 36l28 14-28 14z"', C.a)}${L("M26 86h68", line(C.p))}`,
    mindmap: `${ground}${L("M60 48 26 26M60 48l34-22M60 48 28 74M60 48l34 26", ink)}${B("circle", 'cx="60" cy="48" r="14"', C.p)}${B("circle", 'cx="26" cy="26" r="9"', C.i)}${B("circle", 'cx="94" cy="26" r="9"', C.t)}${B("circle", 'cx="28" cy="74" r="9"', C.a)}${B("circle", 'cx="94" cy="74" r="9"', C.o)}`,
    sheet: `${ground}${B("rect", 'x="26" y="14" width="68" height="72" rx="6"', C.a, 0.14)}${B("rect", 'x="34" y="24" width="24" height="18" rx="3"', C.p)}${B("rect", 'x="62" y="24" width="24" height="18" rx="3"', C.t)}${L("M34 54h52M34 64h52M34 74h30")}`,
    star: `${ground}${B("path", 'd="m60 12 14 28 31 4-22 22 5 31-28-15-28 15 5-31L15 44l31-4z"', C.a)}${L("M92 16l4 6M26 74l-6 4", line(C.p))}`,
    gift: `${ground}${B("rect", 'x="26" y="42" width="68" height="42" rx="4"', C.p)}${B("rect", 'x="20" y="30" width="80" height="16" rx="4"', C.i)}${L("M60 30v54", ink)}${B("path", 'd="M60 30c-6-18-26-14-18-4 4 4 12 4 18 4zM60 30c6-18 26-14 18-4-4 4-12 4-18 4z"', C.a)}`,
    key: `${ground}${B("circle", 'cx="38" cy="44" r="20"', C.a)}${B("circle", 'cx="38" cy="44" r="8"', "#fff", 0.2)}${B("rect", 'x="54" y="40" width="46" height="9" rx="4"', C.a)}${L("M82 49v10M92 49v8")}`,
    heart: `${ground}${B("path", 'd="M60 84C30 64 18 48 18 34c0-12 9-20 20-20 9 0 17 5 22 13 5-8 13-13 22-13 11 0 20 8 20 20 0 14-12 30-42 50z"', C.p)}${L("M32 30c2-5 6-8 12-8", line("#fff"))}`,
    printer: `${ground}${B("rect", 'x="34" y="14" width="52" height="24" rx="3"', "#fff", 0.2)}${B("rect", 'x="18" y="38" width="84" height="32" rx="8"', C.i)}${B("rect", 'x="34" y="58" width="52" height="26" rx="3"', "#fff", 0.2)}${L("M42 68h36M42 76h26")}${dot(90, 48, 3, C.a)}`,
    lock: `${ground}${L("M42 44V32a18 18 0 0 1 36 0v12")}${B("rect", 'x="30" y="42" width="60" height="42" rx="8"', C.a)}${B("circle", 'cx="60" cy="60" r="6"', C.i)}${L("M60 66v8")}`,
    eye: `${ground}${B("path", 'd="M10 48C26 22 94 22 110 48 94 74 26 74 10 48z"', "#fff", 0.2)}${B("circle", 'cx="60" cy="48" r="16"', C.i)}${dot(60, 48, 6, "#1b1b26")}${dot(66, 42, 3, "#fff")}`,
    chat: `${ground}${B("path", 'd="M18 20h60a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H48L32 78V64h-14a8 8 0 0 1-8-8V28a8 8 0 0 1 8-8z"', C.i)}${B("path", 'd="M90 38h12a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8h-6v10L84 76H70"', C.p, 0.3)}${L("M26 36h44M26 48h28", line("#fff"))}`,
    plug: `${ground}${B("rect", 'x="34" y="34" width="52" height="30" rx="8"', C.i)}${L("M48 34V14M72 34V14M60 64v12")}${B("path", 'd="M48 76h24v6a12 12 0 0 1-24 0z"', C.a)}`,
    flag: `${ground}${L("M34 14v72")}${B("path", 'd="M34 18h52l-10 16 10 16H34z"', C.p)}${dot(34, 14, 3.5, C.a)}`,
    wifi: `${ground}${L("M20 40a56 56 0 0 1 80 0M32 54a38 38 0 0 1 56 0M44 68a20 20 0 0 1 32 0", line(C.i))}${dot(60, 80, 6, C.p)}`,
    download: `${ground}${B("path", 'd="M30 62c-9 0-14-6-14-13s6-13 14-13c3-10 11-16 22-16 12 0 21 8 22 19 10 0 16 6 16 13s-6 10-14 10z"', C.i, 0.1)}${L("M60 44v30M48 64l12 12 12-12", line(C.p))}`,
    notebook: `${ground}${B("rect", 'x="30" y="12" width="60" height="74" rx="6"', C.t)}${L("M42 12v74")}${L("M52 30h28M52 42h28M52 54h18", line("#fff"))}${L("M24 26h12M24 42h12M24 58h12M24 74h12")}`,
    handshake: `${ground}${B("path", 'd="M10 40h20l16-8 26 8 14-8h24v28H92L72 84 56 74 40 64 10 60z"', C.a)}${L("M46 56l10 8M60 64l10 8M54 50l12 10")}`,
  };
}

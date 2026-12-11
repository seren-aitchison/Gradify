// Topic illustrations for specification pages (kit/ui/pathways.js): a small picture of what each topic is about (a
// cell, a plant in sunlight, a virus, DNA, an atom, a circuit…) on its tile in the topic map. Drawn for Gradify,
// flat, on a 200 × 100 canvas; decoration only (the tile's own text names the topic), so each is aria-hidden.
//
// assignTopicArt([{ title, sections: [title…] }], subject) → [key | null]   one picture per topic, none used twice,
//   from the words of each topic's title (most) and its sections' titles; only pictures drawn for the subject
// pickTopicArt(title, subject, used, sections) → key | null   the same for one topic
// topicArt(key) → svg markup

const S = (body) => `<svg viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${body}</svg>`;

// ---------- biology ----------
const cell = S(`
  <ellipse cx="78" cy="52" rx="58" ry="40" fill="#fde8ef" stroke="#e11d74" stroke-width="3"/>
  <path d="M40 40c8-6 14 4 22-2M36 62c10-4 14 6 24 0M100 74c6-6 14 2 20-4" fill="none" stroke="#f59ab8" stroke-width="2.4" stroke-linecap="round"/>
  <circle cx="82" cy="48" r="17" fill="#c4b5fd" stroke="#6d28d9" stroke-width="2.5"/>
  <circle cx="86" cy="45" r="6" fill="#6d28d9"/>
  <g fill="#fdba74" stroke="#ea580c" stroke-width="2"><ellipse cx="50" cy="66" rx="11" ry="6" transform="rotate(-20 50 66)"/><ellipse cx="112" cy="34" rx="10" ry="5.5" transform="rotate(25 112 34)"/></g>
  <path d="M44 66h12M106 34h11" stroke="#ea580c" stroke-width="1.5"/>
  <g fill="#7c3aed"><circle cx="58" cy="34" r="2"/><circle cx="64" cy="30" r="2"/><circle cx="108" cy="60" r="2"/><circle cx="114" cy="66" r="2"/><circle cx="96" cy="76" r="2"/></g>
  <rect x="146" y="20" width="44" height="64" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="4"/>
  <rect x="155" y="34" width="26" height="36" rx="8" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
  <g fill="#22c55e" stroke="#15803d" stroke-width="1.2"><ellipse cx="153" cy="28" rx="5" ry="3"/><ellipse cx="184" cy="76" rx="5" ry="3"/><ellipse cx="152" cy="76" rx="5" ry="3"/><ellipse cx="183" cy="28" rx="5" ry="3"/></g>
  <circle cx="168" cy="27" r="4" fill="#a78bfa"/>`);

const heart = S(`
  <path d="M100 90C62 66 40 48 40 30c0-13 10-22 22-22 16 0 26 10 38 22 12-12 22-22 38-22 12 0 22 9 22 22 0 18-22 36-60 60z" fill="#ef4444" stroke="#b91c1c" stroke-width="3"/>
  <path d="M86 10V2M100 18V0M116 10V2" stroke="#2563eb" stroke-width="7" stroke-linecap="round"/>
  <path d="M70 40c12 10 24 10 30 30M130 40c-10 8-18 14-22 28" fill="none" stroke="#fca5a5" stroke-width="3" stroke-linecap="round"/>
  <path d="M0 64h22l6-14 8 28 8-20 5 6h10M141 64h12l6-14 8 28 8-20 5 6h20" fill="none" stroke="#0f766e" stroke-width="2.5" stroke-linejoin="round"/>`);

const pathogen = S(`
  <g stroke="#7c3aed" stroke-width="3" stroke-linecap="round"><path d="M50 14v-8M50 86v8M14 50H6M86 50h8M25 25l-6-6M75 75l6 6M25 75l-6 6M75 25l6-6"/></g>
  <g fill="#c084fc"><circle cx="50" cy="5" r="4"/><circle cx="50" cy="95" r="4"/><circle cx="5" cy="50" r="4"/><circle cx="95" cy="50" r="4"/><circle cx="18" cy="18" r="4"/><circle cx="82" cy="82" r="4"/><circle cx="18" cy="82" r="4"/><circle cx="82" cy="18" r="4"/></g>
  <circle cx="50" cy="50" r="34" fill="#ede9fe" stroke="#7c3aed" stroke-width="3"/>
  <path d="M38 40c8-8 16 8 24 0M36 56c10-6 18 8 28 0" fill="none" stroke="#a855f7" stroke-width="3" stroke-linecap="round"/>
  <rect x="112" y="40" width="64" height="30" rx="15" fill="#bbf7d0" stroke="#16a34a" stroke-width="3"/>
  <path d="M176 55c8 0 8-10 16-10s6 12 8 12" fill="none" stroke="#16a34a" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M126 55c6-6 12 4 18-2s12 4 18 0" fill="none" stroke="#15803d" stroke-width="2" stroke-linecap="round"/>
  <g stroke="#2563eb" stroke-width="4" stroke-linecap="round" fill="none"><path d="M140 26V12M140 12l-8-8M140 12l8-8"/><path d="M150 96V84M150 84l-8-8M150 84l8-8"/></g>`);

const plant = S(`
  <circle cx="30" cy="24" r="14" fill="#fde047" stroke="#eab308" stroke-width="2"/>
  <g stroke="#eab308" stroke-width="3" stroke-linecap="round"><path d="M30 2v-0M30 46v4M8 24H2M52 24h6M14 8l-4-4M46 40l4 4M14 40l-4 4M46 8l4-4"/></g>
  <path d="M56 34l40 22" stroke="#facc15" stroke-width="2" stroke-dasharray="4 4"/>
  <rect x="0" y="86" width="200" height="14" fill="#a16207" opacity=".35"/>
  <path d="M110 88V30" stroke="#15803d" stroke-width="4" stroke-linecap="round"/>
  <path d="M110 70C92 70 78 60 74 46c16-2 30 6 36 24z" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/>
  <path d="M110 56c18 0 32-10 36-24-16-2-30 6-36 24z" fill="#22c55e" stroke="#15803d" stroke-width="2.5"/>
  <path d="M110 34c-10-4-14-14-12-24 10 2 16 12 12 24z" fill="#86efac" stroke="#15803d" stroke-width="2.5"/>
  <path d="M110 88l-10 8M110 88l10 8M110 88v10" stroke="#a16207" stroke-width="2" stroke-linecap="round"/>
  <g font-family="system-ui, sans-serif" font-weight="700" font-size="12"><text x="152" y="66" fill="#475569">CO₂ →</text><text x="152" y="84" fill="#0284c7">← O₂</text></g>`);

const mitochondrion = S(`
  <ellipse cx="100" cy="50" rx="86" ry="38" fill="#fed7aa" stroke="#ea580c" stroke-width="4"/>
  <ellipse cx="100" cy="50" rx="76" ry="29" fill="#ffedd5" stroke="#f97316" stroke-width="2"/>
  <path d="M30 50c10 0 10-22 20-22s10 44 20 44 10-44 20-44 10 44 20 44 10-44 20-44 10 44 20 44 10-22 20-22" fill="none" stroke="#c2410c" stroke-width="3" stroke-linejoin="round"/>
  <g fill="#fb923c"><circle cx="60" cy="40" r="2.5"/><circle cx="100" cy="62" r="2.5"/><circle cx="140" cy="40" r="2.5"/></g>`);

const neuron = S(`
  <g stroke="#7c3aed" stroke-width="3" stroke-linecap="round" fill="none"><path d="M34 50L10 30M10 30L2 32M10 30l-2-10M34 50L8 62M8 62l-6 6M8 62l0 10M38 40L28 10M28 10l-8-6M28 10l6-8M40 62l-6 30"/></g>
  <circle cx="40" cy="50" r="16" fill="#ddd6fe" stroke="#7c3aed" stroke-width="3"/>
  <circle cx="42" cy="48" r="6" fill="#7c3aed"/>
  <path d="M56 50h110" stroke="#7c3aed" stroke-width="3"/>
  <g fill="#fbcfe8" stroke="#db2777" stroke-width="2"><rect x="64" y="43" width="22" height="14" rx="7"/><rect x="94" y="43" width="22" height="14" rx="7"/><rect x="124" y="43" width="22" height="14" rx="7"/></g>
  <g stroke="#7c3aed" stroke-width="3" stroke-linecap="round" fill="none"><path d="M166 50l16-20M166 50l20 0M166 50l16 20"/></g>
  <g fill="#7c3aed"><circle cx="184" cy="28" r="5"/><circle cx="190" cy="50" r="5"/><circle cx="184" cy="72" r="5"/></g>
  <path d="M70 26l12 0-6 8h12" fill="none" stroke="#eab308" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`);

const dna = S(`
  <g stroke-width="5" stroke-linecap="round">
    <path d="M14 22v56M34 32v36M54 40v20M94 40v20M114 32v36M134 22v56M174 32v36" stroke="#cbd5e1"/>
    <path d="M14 22v28M34 32v18M114 50v18M134 50v28M174 32v18M94 50v10" stroke="#f472b6"/>
    <path d="M14 50v28M34 50v18M114 32v18M134 22v28M174 50v18M54 40v10" stroke="#38bdf8"/>
    <path d="M54 50v10M94 40v10" stroke="#facc15"/>
  </g>
  <path d="M4 50C24 0 54 0 74 50s50 50 70 0 50-50 56-30" fill="none" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/>
  <path d="M4 50C24 100 54 100 74 50s50-50 70 0 50 50 56 30" fill="none" stroke="#db2777" stroke-width="5" stroke-linecap="round"/>`);

const ecosystem = S(`
  <circle cx="172" cy="20" r="12" fill="#fde047" stroke="#eab308" stroke-width="2"/>
  <path d="M0 80c40-20 80-20 120-6s60 6 80-2v28H0z" fill="#86efac" stroke="#16a34a" stroke-width="2"/>
  <rect x="38" y="42" width="8" height="34" fill="#92400e"/>
  <circle cx="42" cy="34" r="20" fill="#22c55e" stroke="#15803d" stroke-width="2.5"/>
  <circle cx="30" cy="42" r="12" fill="#16a34a"/>
  <path d="M120 70c0-8 8-12 16-10 6-6 14-2 14 4 4 2 4 8-2 8h-26c-2 0-2-2-2-2z" fill="#e7e5e4" stroke="#78716c" stroke-width="2"/>
  <path d="M146 58l2-8M150 60l5-7" stroke="#78716c" stroke-width="2.5" stroke-linecap="round"/>
  <circle cx="148" cy="64" r="1.5" fill="#1c1917"/>
  <path d="M86 26c4-4 8-4 10 0 2-4 6-4 10 0M110 14c3-3 6-3 8 0 2-3 5-3 8 0" fill="none" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>
  <g fill="#f472b6"><circle cx="80" cy="78" r="3"/><circle cx="96" cy="80" r="3"/></g>
  <path d="M80 82v6M96 84v6" stroke="#16a34a" stroke-width="2"/>`);

const enzyme = S(`
  <path d="M30 20h60v20c-10 0-14 6-14 10s4 10 14 10v20H30a10 10 0 0 1-10-10V30a10 10 0 0 1 10-10z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="3"/>
  <path d="M106 38c10 0 14 6 14 12s-4 12-14 12z" fill="#fbbf24" stroke="#b45309" stroke-width="3"/>
  <path d="M120 50h18" stroke="#94a3b8" stroke-width="3" stroke-dasharray="4 4"/>
  <path d="M138 44l8 6-8 6" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="164" cy="38" r="12" fill="#fbbf24" stroke="#b45309" stroke-width="3"/>
  <path d="M164 66l-12 0 6-10z" fill="#f59e0b" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="180" cy="70" r="8" fill="#fcd34d" stroke="#b45309" stroke-width="3"/>`);

const blood = S(`
  <path d="M0 18h200M0 82h200" stroke="#f87171" stroke-width="6"/>
  <rect x="0" y="21" width="200" height="58" fill="#fee2e2"/>
  <g fill="#ef4444" stroke="#b91c1c" stroke-width="2.5"><ellipse cx="34" cy="44" rx="18" ry="13"/><ellipse cx="88" cy="58" rx="18" ry="13"/><ellipse cx="146" cy="40" rx="18" ry="13"/><ellipse cx="180" cy="64" rx="14" ry="10"/></g>
  <g fill="#fca5a5"><ellipse cx="34" cy="44" rx="8" ry="5"/><ellipse cx="88" cy="58" rx="8" ry="5"/><ellipse cx="146" cy="40" rx="8" ry="5"/><ellipse cx="180" cy="64" rx="6" ry="4"/></g>
  <circle cx="118" cy="66" r="11" fill="#f1f5f9" stroke="#64748b" stroke-width="2.5"/><path d="M112 64c4-6 8 4 12-2" fill="none" stroke="#7c3aed" stroke-width="3" stroke-linecap="round"/>
  <g fill="#fcd34d"><circle cx="60" cy="68" r="3"/><circle cx="66" cy="34" r="3"/></g>`);

const lungs = S(`
  <path d="M100 6v34M100 40l-14 12M100 40l14 12" stroke="#64748b" stroke-width="6" stroke-linecap="round" fill="none"/>
  <path d="M86 30c-30 0-50 30-50 56 0 8 6 10 14 8l36-10z" fill="#fda4af" stroke="#e11d48" stroke-width="3"/>
  <path d="M114 30c30 0 50 30 50 56 0 8-6 10-14 8l-36-10z" fill="#fda4af" stroke="#e11d48" stroke-width="3"/>
  <path d="M84 56l-14 10M74 64l-6 14M84 56l-8 22M116 56l14 10M126 64l6 14M116 56l8 22" stroke="#be123c" stroke-width="2" stroke-linecap="round"/>`);

// ---------- chemistry ----------
const atom = S(`
  <g fill="none" stroke="#64748b" stroke-width="2"><circle cx="100" cy="50" r="24"/><circle cx="100" cy="50" r="44"/></g>
  <g fill="#ef4444" stroke="#b91c1c" stroke-width="1.5"><circle cx="96" cy="46" r="6"/><circle cx="104" cy="54" r="6"/></g>
  <g fill="#94a3b8" stroke="#475569" stroke-width="1.5"><circle cx="104" cy="45" r="6"/><circle cx="96" cy="55" r="6"/></g>
  <g fill="#2563eb"><circle cx="100" cy="26" r="5"/><circle cx="100" cy="74" r="5"/><circle cx="56" cy="50" r="5"/><circle cx="144" cy="50" r="5"/><circle cx="131" cy="19" r="5"/><circle cx="69" cy="81" r="5"/><circle cx="131" cy="81" r="5"/><circle cx="69" cy="19" r="5"/></g>
  <g fill="#cbd5e1"><circle cx="20" cy="20" r="3"/><circle cx="180" cy="80" r="3"/><circle cx="176" cy="16" r="2"/><circle cx="22" cy="82" r="2"/></g>`);

const periodic = S(`
  <g stroke="#fff" stroke-width="2">
    <rect x="10" y="10" width="16" height="16" fill="#f87171"/><rect x="174" y="10" width="16" height="16" fill="#a78bfa"/>
    <rect x="10" y="26" width="16" height="16" fill="#f87171"/><rect x="26" y="26" width="16" height="16" fill="#fb923c"/>
    <rect x="10" y="42" width="16" height="16" fill="#f87171"/><rect x="26" y="42" width="16" height="16" fill="#fb923c"/>
    <rect x="10" y="58" width="16" height="16" fill="#f87171"/><rect x="26" y="58" width="16" height="16" fill="#fb923c"/>
    <rect x="10" y="74" width="16" height="16" fill="#f87171"/><rect x="26" y="74" width="16" height="16" fill="#fb923c"/>
    <path d="M46 58h80v32H46z" fill="#fde68a"/><path d="M62 58v32M78 58v32M94 58v32M110 58v32M46 74h80" stroke="#fff"/>
    <path d="M110 26h80v32h-80zM126 26v64M142 26v64M158 26v64M174 10v80M110 42h80M110 58h80M126 74h64M126 90h64M126 74v16" fill="none"/>
    <rect x="110" y="26" width="16" height="32" fill="#4ade80"/><rect x="126" y="26" width="48" height="16" fill="#60a5fa"/><rect x="126" y="42" width="48" height="16" fill="#38bdf8"/><rect x="126" y="58" width="48" height="32" fill="#93c5fd"/>
    <rect x="174" y="26" width="16" height="64" fill="#a78bfa"/>
  </g>
  <text x="18" y="22" font-family="system-ui, sans-serif" font-weight="800" font-size="10" fill="#fff" text-anchor="middle">H</text>
  <text x="182" y="22" font-family="system-ui, sans-serif" font-weight="800" font-size="9" fill="#fff" text-anchor="middle">He</text>`);

const molecule = S(`
  <g stroke="#64748b" stroke-width="6" stroke-linecap="round"><path d="M70 50L36 30M70 50L36 74M70 50h54M124 50l34-22M124 50l34 24"/></g>
  <circle cx="70" cy="50" r="18" fill="#334155"/>
  <circle cx="124" cy="50" r="18" fill="#ef4444"/>
  <g fill="#f8fafc" stroke="#94a3b8" stroke-width="2"><circle cx="34" cy="28" r="11"/><circle cx="34" cy="76" r="11"/><circle cx="160" cy="26" r="11"/><circle cx="160" cy="76" r="11"/></g>
  <g fill="#fff" opacity=".35"><circle cx="64" cy="44" r="5"/><circle cx="118" cy="44" r="5"/></g>`);

const flask = S(`
  <path d="M84 6h32M90 6v28L60 88c-2 6 2 10 8 10h64c6 0 10-4 8-10L110 34V6" fill="#f8fafc" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>
  <path d="M74 62h52l14 26c2 6-2 10-8 10H68c-6 0-10-4-8-10z" fill="#5eead4" stroke="#0d9488" stroke-width="2"/>
  <g fill="#fff" stroke="#0d9488" stroke-width="1.5"><circle cx="90" cy="80" r="4"/><circle cx="108" cy="74" r="3"/><circle cx="100" cy="88" r="3"/><circle cx="100" cy="48" r="3"/><circle cx="96" cy="26" r="2.5"/></g>
  <path d="M30 70c0-10 10-10 10-20s-10-10-10-20M170 70c0-10 10-10 10-20s-10-10-10-20" fill="none" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>`);

const organic = S(`
  <path d="M40 22l24 14v28L40 78 16 64V36z" fill="#e0f2fe" stroke="#0369a1" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="40" cy="50" r="12" fill="none" stroke="#0369a1" stroke-width="2.5"/>
  <path d="M64 36l26-14 26 14 26-14 26 14" fill="none" stroke="#334155" stroke-width="4" stroke-linejoin="round"/>
  <g fill="#334155"><circle cx="90" cy="22" r="6"/><circle cx="116" cy="36" r="6"/><circle cx="142" cy="22" r="6"/><circle cx="168" cy="36" r="6"/></g>
  <circle cx="190" cy="48" r="7" fill="#ef4444"/><path d="M168 36l18 9" stroke="#334155" stroke-width="4"/>
  <g stroke="#94a3b8" stroke-width="3"><path d="M90 22V8M116 36v14M142 22V8M168 36v14"/></g>
  <g fill="#f8fafc" stroke="#94a3b8" stroke-width="2"><circle cx="90" cy="6" r="5"/><circle cx="116" cy="54" r="5"/><circle cx="142" cy="6" r="5"/><circle cx="168" cy="54" r="5"/></g>
  <path d="M30 92c20-8 40 8 60 0s40 8 60 0 30 4 40 0" fill="none" stroke="#a16207" stroke-width="3" stroke-linecap="round" opacity=".6"/>`);

const testTubes = S(`
  <rect x="20" y="58" width="160" height="10" rx="3" fill="#d6d3d1" stroke="#78716c" stroke-width="2"/>
  <g stroke="#475569" stroke-width="2.5" fill="#f8fafc"><path d="M44 8v74a10 10 0 0 0 20 0V8z"/><path d="M90 8v74a10 10 0 0 0 20 0V8z"/><path d="M136 8v74a10 10 0 0 0 20 0V8z"/></g>
  <path d="M45 50h18v32a9 9 0 0 1-18 0z" fill="#f472b6"/><path d="M91 40h18v42a9 9 0 0 1-18 0z" fill="#60a5fa"/><path d="M137 58h18v24a9 9 0 0 1-18 0z" fill="#facc15"/>
  <path d="M40 8h28M86 8h28M132 8h28" stroke="#475569" stroke-width="3" stroke-linecap="round"/>`);

const electrolysis = S(`
  <path d="M50 30v62h100V30" fill="#e0f2fe" stroke="#475569" stroke-width="3"/>
  <rect x="51" y="46" width="98" height="45" fill="#7dd3fc"/>
  <rect x="72" y="20" width="10" height="60" fill="#64748b"/><rect x="118" y="20" width="10" height="60" fill="#64748b"/>
  <path d="M77 20V6h23M123 20V6h-15" fill="none" stroke="#334155" stroke-width="3"/>
  <path d="M100 0v12M108 3v6" stroke="#334155" stroke-width="3"/>
  <g fill="#fff" stroke="#0284c7" stroke-width="1.5"><circle cx="70" cy="58" r="3"/><circle cx="66" cy="68" r="2.5"/><circle cx="132" cy="54" r="3"/><circle cx="134" cy="64" r="2.5"/></g>
  <g font-family="system-ui, sans-serif" font-weight="800" font-size="13"><text x="40" y="18" fill="#dc2626">+</text><text x="150" y="18" fill="#2563eb">−</text></g>`);

const globe = S(`
  <circle cx="100" cy="54" r="42" fill="#60a5fa" stroke="#1d4ed8" stroke-width="3"/>
  <path d="M74 26c10 4 6 14 16 16s8 14-2 20-14 2-20 12M120 18c-4 10 8 12 6 22s12 8 14 18c-6 8-16 4-20 14" fill="#4ade80" stroke="#15803d" stroke-width="2"/>
  <path d="M58 54a42 14 0 0 0 84 0" fill="none" stroke="#fff" stroke-width="1.5" opacity=".6"/>
  <g fill="#fff" stroke="#cbd5e1" stroke-width="1.5"><path d="M14 30c0-8 10-10 14-4 4-6 14-4 14 4z"/><path d="M152 22c0-8 10-10 14-4 4-6 14-4 14 4z"/></g>
  <circle cx="178" cy="78" r="8" fill="#fde047"/>`);


const thermo = S(`
  <rect x="88" y="6" width="24" height="66" rx="12" fill="#f8fafc" stroke="#475569" stroke-width="3"/>
  <circle cx="100" cy="78" r="16" fill="#ef4444" stroke="#475569" stroke-width="3"/>
  <rect x="95" y="28" width="10" height="50" rx="5" fill="#ef4444"/>
  <g stroke="#475569" stroke-width="2"><path d="M112 22h8M112 34h6M112 46h8M112 58h6"/></g>
  <path d="M40 92c-14-6-16-20-8-32 2 8 6 10 8 10-2-12 4-22 12-28 0 10 8 14 8 24 2-4 2-8 0-12 8 8 10 26-4 38z" fill="#fb923c" stroke="#ea580c" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M46 92c-6-4-6-12-2-16 2 4 4 4 6 4 0-4 2-8 4-10 4 6 4 18-8 22z" fill="#fde047"/>
  <path d="M150 30l14 12-14 12M170 30l14 12-14 12" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M146 76c6-6 12-6 18 0s12 6 18 0" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>`);

const stopwatch = S(`
  <rect x="92" y="2" width="16" height="10" rx="3" fill="#475569"/>
  <path d="M136 22l8-8" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
  <circle cx="100" cy="56" r="40" fill="#f8fafc" stroke="#475569" stroke-width="4"/>
  <path d="M100 56V22a34 34 0 0 1 32 22z" fill="#99f6e4" stroke="#0d9488" stroke-width="2"/>
  <g stroke="#64748b" stroke-width="3" stroke-linecap="round"><path d="M100 20v6M136 56h-6M100 92v-6M64 56h6"/></g>
  <path d="M100 56l20-22" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="56" r="5" fill="#334155"/>
  <g stroke="#f59e0b" stroke-width="3" stroke-linecap="round"><path d="M30 40h18M24 56h22M30 72h18"/></g>`);

const balance = S(`
  <path d="M100 18v66M70 92h60" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
  <path d="M40 26h120" stroke="#475569" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="18" r="6" fill="#475569"/>
  <path d="M40 26l-20 40M40 26l20 40M160 26l-20 40M160 26l20 40" stroke="#94a3b8" stroke-width="2"/>
  <path d="M14 66h52a26 12 0 0 1-52 0zM134 66h52a26 12 0 0 1-52 0z" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>
  <g fill="#60a5fa" stroke="#1d4ed8" stroke-width="1.5"><circle cx="32" cy="60" r="6"/><circle cx="46" cy="60" r="6"/><circle cx="39" cy="50" r="6"/></g>
  <g fill="#f472b6" stroke="#be185d" stroke-width="1.5"><circle cx="152" cy="60" r="6"/><circle cx="166" cy="60" r="6"/><circle cx="159" cy="50" r="6"/></g>`);

const recycle = S(`
  <g fill="none" stroke-width="9" stroke-linecap="round">
    <path d="M78 30a34 34 0 0 1 48 4" stroke="#22c55e"/><path d="M138 58a34 34 0 0 1-26 34" stroke="#0ea5e9"/><path d="M82 90a34 34 0 0 1-18-40" stroke="#16a34a"/>
  </g>
  <g stroke-linejoin="round"><path d="M126 18l6 22-22-2z" fill="#22c55e"/><path d="M120 100l-16-14 20-8z" fill="#0ea5e9"/><path d="M52 50l20-8 0 20z" fill="#16a34a"/></g>
  <path d="M170 24c-10 14-16 22-16 30a16 16 0 0 0 32 0c0-8-6-16-16-30z" fill="#7dd3fc" stroke="#0284c7" stroke-width="2.5"/>
  <path d="M18 92h40M24 92V70h28v22M30 70v-8h16v8" fill="none" stroke="#78716c" stroke-width="3" stroke-linejoin="round"/>`);

// ---------- physics ----------
const bulb = S(`
  <path d="M100 8c-20 0-34 14-34 32 0 14 10 22 14 30h40c4-8 14-16 14-30 0-18-14-32-34-32z" fill="#fef08a" stroke="#ca8a04" stroke-width="3"/>
  <path d="M90 70V48l10 8 10-8v22" fill="none" stroke="#ea580c" stroke-width="2.5" stroke-linejoin="round"/>
  <rect x="82" y="70" width="36" height="8" rx="2" fill="#94a3b8"/><rect x="84" y="78" width="32" height="8" rx="2" fill="#64748b"/><rect x="92" y="86" width="16" height="6" rx="3" fill="#475569"/>
  <g stroke="#facc15" stroke-width="4" stroke-linecap="round"><path d="M46 40H30M154 40h16M58 12L46 2M142 12l12-10M56 66l-12 8M144 66l12 8"/></g>`);

const circuit = S(`
  <path d="M30 20h140v60H30z" fill="none" stroke="#334155" stroke-width="3" stroke-linejoin="round"/>
  <rect x="80" y="70" width="40" height="20" fill="#f8fafc"/>
  <path d="M90 66v28M98 72v16M106 66v28M114 72v16" stroke="#334155" stroke-width="3"/>
  <circle cx="100" cy="20" r="12" fill="#fef08a" stroke="#334155" stroke-width="3"/><path d="M92 12l16 16M108 12L92 28" stroke="#334155" stroke-width="2.5"/>
  <circle cx="30" cy="50" r="12" fill="#e0f2fe" stroke="#334155" stroke-width="3"/><text x="30" y="55" font-family="system-ui, sans-serif" font-weight="800" font-size="13" fill="#0369a1" text-anchor="middle">A</text>
  <circle cx="170" cy="50" r="12" fill="#fce7f3" stroke="#334155" stroke-width="3"/><text x="170" y="55" font-family="system-ui, sans-serif" font-weight="800" font-size="13" fill="#be185d" text-anchor="middle">V</text>
  <g stroke="#facc15" stroke-width="3" stroke-linecap="round"><path d="M100 2v-2M84 6l-4-4M116 6l4-4"/></g>
  <path d="M56 20l8-4v8zM144 80l-8-4v8z" fill="#ea580c"/>`);

const waves = S(`
  <path d="M0 30c12-20 24-20 36 0s24 20 36 0 24-20 36 0 24 20 36 0 24-20 36 0 24 20 20 0" fill="none" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
  <path d="M0 52c6-12 12-12 18 0s12 12 18 0 12-12 18 0 12 12 18 0 12-12 18 0 12 12 18 0 12-12 18 0 12 12 18 0 12-12 18 0 12 12 18 0 12-12 18 0" fill="none" stroke="#22c55e" stroke-width="4" stroke-linecap="round"/>
  <path d="M0 76c3-8 6-8 9 0s6 8 9 0 6-8 9 0 6 8 9 0 6-8 9 0 6 8 9 0 6-8 9 0 6 8 9 0 6-8 9 0 6 8 9 0 6-8 9 0 6 8 9 0 6-8 9 0 6 8 9 0 6-8 9 0 6 8 9 0 6-8 9 0 6 8 9 0 6-8 9 0 6 8 9 0 6-8 9 0 6 8 9 0" fill="none" stroke="#6366f1" stroke-width="4" stroke-linecap="round"/>
  <rect x="0" y="92" width="200" height="8" fill="url(#gx-spec)"/>
  <defs><linearGradient id="gx-spec"><stop offset="0" stop-color="#ef4444"/><stop offset=".2" stop-color="#f97316"/><stop offset=".4" stop-color="#facc15"/><stop offset=".6" stop-color="#22c55e"/><stop offset=".8" stop-color="#3b82f6"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs>`);

const magnet = S(`
  <g fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 4"><path d="M58 86C10 86 10 20 58 20"/><path d="M58 76C26 76 26 30 58 30"/><path d="M142 86c48 0 48-66 0-66"/><path d="M142 76c32 0 32-46 0-46"/></g>
  <path d="M60 90V46a40 40 0 0 1 80 0v44h-22V46a18 18 0 0 0-36 0v44z" fill="#ef4444" stroke="#991b1b" stroke-width="3" stroke-linejoin="round"/>
  <path d="M60 72h22v18H60zM118 72h22v18h-22z" fill="#e2e8f0" stroke="#475569" stroke-width="3"/>
  <g font-family="system-ui, sans-serif" font-weight="800" font-size="12" text-anchor="middle"><text x="71" y="86" fill="#991b1b">N</text><text x="129" y="86" fill="#1d4ed8">S</text></g>`);

const forces = S(`
  <path d="M0 80h200" stroke="#78716c" stroke-width="3"/>
  <rect x="70" y="40" width="60" height="40" rx="4" fill="#fde68a" stroke="#b45309" stroke-width="3"/>
  <g stroke-width="5" stroke-linecap="round" fill="none"><path d="M130 60h46" stroke="#2563eb"/><path d="M70 60H34" stroke="#dc2626"/><path d="M100 40V8" stroke="#16a34a"/><path d="M100 80v14" stroke="#7c3aed"/></g>
  <g stroke-linejoin="round"><path d="M176 52l12 8-12 8z" fill="#2563eb"/><path d="M34 52l-12 8 12 8z" fill="#dc2626"/><path d="M92 10l8-10 8 10z" fill="#16a34a"/></g>`);

const space = S(`
  <g fill="#fde047"><circle cx="20" cy="16" r="2"/><circle cx="60" cy="86" r="2"/><circle cx="180" cy="14" r="2"/><circle cx="160" cy="88" r="1.5"/><circle cx="40" cy="50" r="1.5"/></g>
  <circle cx="34" cy="30" r="10" fill="#fde047" stroke="#eab308" stroke-width="2"/>
  <ellipse cx="112" cy="54" rx="64" ry="14" fill="none" stroke="#c4b5fd" stroke-width="6" transform="rotate(-12 112 54)"/>
  <circle cx="112" cy="54" r="30" fill="#818cf8" stroke="#4338ca" stroke-width="3"/>
  <path d="M86 46c16 4 36 2 52-4M84 60c18 4 38 2 54-4" stroke="#a5b4fc" stroke-width="3" fill="none"/>
  <path d="M50 64a64 14 0 0 0 124-14" transform="rotate(-12 112 54)" fill="none" stroke="#c4b5fd" stroke-width="6"/>
  <circle cx="176" cy="68" r="7" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>`);

const particles = S(`
  <rect x="40" y="10" width="120" height="82" rx="6" fill="#f1f5f9" stroke="#475569" stroke-width="3"/>
  <g fill="#60a5fa" stroke="#1d4ed8" stroke-width="2"><circle cx="64" cy="30" r="8"/><circle cx="110" cy="24" r="8"/><circle cx="138" cy="52" r="8"/><circle cx="84" cy="62" r="8"/><circle cx="58" cy="76" r="8"/><circle cx="128" cy="78" r="8"/><circle cx="100" cy="44" r="8"/></g>
  <g stroke="#94a3b8" stroke-width="2" stroke-linecap="round"><path d="M50 30h-6M120 18l6-6M150 52h6M84 74v8M124 86l-4 4M108 36l6-6"/></g>
  <path d="M20 80V20M180 80V20" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/><path d="M14 28l6-10 6 10M174 28l6-10 6 10" fill="none" stroke="#ef4444" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`);

const radiation = S(`
  <circle cx="100" cy="50" r="44" fill="#fde047" stroke="#1c1917" stroke-width="4"/>
  <circle cx="100" cy="50" r="8" fill="#1c1917"/>
  <g fill="#1c1917"><path d="M100 50L82 18a36 36 0 0 1 36 0z"/><path d="M100 50l36 0a36 36 0 0 1-18 31.2z"/><path d="M100 50L82 81.2A36 36 0 0 1 64 50z"/></g>
  <circle cx="100" cy="50" r="12" fill="#fde047"/><circle cx="100" cy="50" r="7" fill="#1c1917"/>`);

// ---------- which picture for which topic ----------
// in order: the first match wins, so the more particular words come first. `s` is the subjects it was drawn for.
const ART = [
  { key: "pathogen", s: "bio", m: /infect|disease|pathogen|immun|microb|vaccin|antibio/, svg: pathogen },
  { key: "cell", s: "bio", m: /\bcells?\b|cell biology|cellular|microscop|organelle/, svg: cell },
  { key: "enzyme", s: "bio", m: /enzyme|biological molecules|biochem|protein|carbohydrate|lipid/, svg: enzyme },
  { key: "lungs", s: "bio", m: /gas exchange|breath|lung|respiratory system|ventilat/, svg: lungs },
  { key: "mitochondrion", s: "bio", m: /respiration/, svg: mitochondrion },
  { key: "plant", s: "bio", m: /bioenerget|photosynth|\bplants?\b|leaf|leaves|transpir/, svg: plant },
  { key: "blood", s: "bio", m: /\bblood\b|circulat|transport in (humans|animals|mammals)/, svg: blood },
  { key: "heart", s: "bio", m: /organisation|organization|organ systems?|\bheart\b|transport|digest|human body|animal (biology|physiology)/, svg: heart },
  { key: "neuron", s: "bio", m: /homeosta|nervous|neur|hormon|coordinat|response|control|regulat|senses|brain/, svg: neuron },
  { key: "dna", s: "bio", m: /inherit|genetic|\bgenes?\b|\bdna\b|variation|evolution|genom|reproduc|heredity|biotech/, svg: dna },
  { key: "ecosystem", s: "bio", m: /ecolog|ecosystem|environment|conservation|biodivers|habitat|organisms and their|interdepend|populations/, svg: ecosystem },
  { key: "atom", s: "chem phys", m: /atom|electron|isotope|nucle/, svg: atom },
  { key: "radiation", s: "phys", m: /radioactiv|radiation|nuclear|decay|half-life/, svg: radiation },
  { key: "periodic", s: "chem", m: /periodic|groups? \d|group 1|halogen|noble gas|transition (metal|element)|elements/, svg: periodic },
  { key: "electrolysis", s: "chem", m: /electroly|electrochem|redox/, svg: electrolysis },
  { key: "organic", s: "chem", m: /organic|alkan|alken|alcohol|hydrocarbon|polymer|crude oil|carboxylic|ester|aromatic|cracking/, svg: organic },
  { key: "thermo", s: "chem", m: /energy change|exotherm|endotherm|enthalp|thermochem|bond energ/, svg: thermo },
  { key: "stopwatch", s: "chem", m: /rates? of reaction|reaction rate|kinetics|collision theory|catalys|reversible|equilibri/, svg: stopwatch },
  { key: "balance", s: "chem", m: /quantitative|conservation of mass|\bmoles?\b|relative (formula|atomic) mass|concentration|stoichiom|yield|atom economy|chemical calculation/, svg: balance },
  { key: "recycle", s: "chem", m: /resources|sustainab|recycl|life cycle|potable|waste water|corrosion|alloys/, svg: recycle },
  { key: "testTubes", s: "chem", m: /analysis|chromatograph|tests? for|identif|qualitative|purity|formulation/, svg: testTubes },
  { key: "molecule", s: "chem", m: /bond|structure|properties of matter|covalent|ionic|lattice|molecul|shapes/, svg: molecule },
  { key: "globe", s: "chem bio", m: /atmosphere|climate|greenhouse|pollut|\bair\b|earth's (early )?atmosphere/, svg: globe },
  { key: "flask", s: "chem", m: /reaction|chemical change|acid|salt|neutralis|alkali|metal|chemistry/, svg: flask },
  { key: "circuit", s: "phys", m: /electric|circuit|current|charge|static|resist|voltage/, svg: circuit },
  { key: "magnet", s: "phys", m: /magnet|motor|induct|generator|transformer/, svg: magnet },
  { key: "waves", s: "phys chem", m: /wave|light|sound|electromagnetic|spectrum|optic|spectroscop/, svg: waves },
  { key: "space", s: "phys", m: /space|astro|planet|\bstars?\b|univers|orbit|cosmo|solar system/, svg: space },
  { key: "particles", s: "phys chem", m: /particle|matter|states of|density|\bgas(es)?\b|thermal|temperature|pressure|kinetic theory/, svg: particles },
  { key: "forces", s: "phys", m: /force|motion|momentum|moments?\b|newton|kinemat|mechanic|velocity|accelerat/, svg: forces },
  { key: "bulb", s: "phys", m: /energy|power|efficien|work done/, svg: bulb },
];
const BY_KEY = new Map(ART.map((a) => [a.key, a]));
const subjOf = (subject = "") => (/bio/i.test(subject) ? "bio" : /chem/i.test(subject) ? "chem" : /phys/i.test(subject) ? "phys" : /science/i.test(subject) ? "sci" : "");

/**
 * Every illustration that fits a topic, best first, with its score (pure). The topic's title counts most; its sections'
 * titles count too, so a topic called only "Topic 4.7" whose sections are about crude oil and alkanes still gets the
 * organic one. Only pictures drawn for the subject (and only science subjects have pictures for now).
 */
export function topicArtScores(title, subject, sections = []) {
  const sj = subjOf(subject); if (!sj) return [];
  const t = String(title || "").toLowerCase(), secs = sections.map((x) => String(x || "").toLowerCase());
  return ART.map((a, order) => ({ key: a.key, order, score: (a.m.test(t) ? 100 : 0) + secs.filter((x) => a.m.test(x)).length }))
    .filter((x) => x.score > 0 && (sj === "sci" || BY_KEY.get(x.key).s.includes(sj)))
    .sort((x, y) => (y.score - x.score) || (x.order - y.order));
}
export const topicArtMatches = (title, subject, sections = []) => topicArtScores(title, subject, sections).map((x) => x.key);
/**
 * Pictures for a page of topics, each used once (pure): the strongest matches are settled first, so a topic that is
 * plainly about one thing gets it before a topic that only mentions it in passing. → [key | null] in topic order
 */
export function assignTopicArt(topics, subject) {
  const all = topics.flatMap((tp, i) => topicArtScores(tp.title, subject, tp.sections).map((x) => ({ ...x, i })))
    .sort((x, y) => (y.score - x.score) || (x.i - y.i) || (x.order - y.order));
  const out = topics.map(() => null), used = new Set();
  for (const x of all) if (out[x.i] === null && !used.has(x.key)) { out[x.i] = x.key; used.add(x.key); }
  return out;
}
/** the picture for a topic: the best match no earlier topic has used, else null (pure) */
export function pickTopicArt(title, subject, used = new Set(), sections = []) {
  return topicArtMatches(title, subject, sections).find((k) => !used.has(k)) || null;
}
export const topicArt = (key) => BY_KEY.get(key)?.svg || "";
export const TOPIC_ART_KEYS = ART.map((a) => a.key);

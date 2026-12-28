// The look shared by the AI feedback screens (Mark my answer, Explain it back): a gradient title, tile cards with a soft
// edge, a score ring, tinted result cards with an icon tile, pill chips and a big call-to-action. It uses the app's own
// tokens (--g-brand, --g-tile, --g-edge, --g-shadow, --g-btn), so light, dark and the learner's Studio colour all follow.
// Added once, the first time a screen that needs it draws. Both screens ship this same file.
const CSS = `
.fx-title{margin:0;font:800 clamp(28px,8vw,36px)/1.08 var(--sans);letter-spacing:-.035em;background:var(--g-brand);-webkit-background-clip:text;background-clip:text;color:transparent}
.fx-card{background:var(--g-tile);border:1px solid var(--g-edge);border-radius:22px;box-shadow:var(--g-shadow);padding:18px;display:grid;gap:14px}
.fx-card h3{margin:0;font:700 17px/1.25 var(--sans)}
.fx-card p{margin:0}
.fx-lead{margin:0;color:var(--g-sub);font-size:16px;line-height:1.45}
.fx-field{display:grid;gap:6px}
.fx-field>label,.fx-field>.fx-label{font:600 14px var(--sans);color:var(--g-sub)}
.fx-field textarea,.fx-field input[type=text],.fx-field input:not([type]){width:100%;box-sizing:border-box;font:inherit;font-size:16px;padding:12px 14px;border-radius:14px;border:1px solid var(--g-edge);background:color-mix(in srgb,var(--g-tile) 92%,var(--g-btn));color:var(--g-ink);resize:vertical}
.fx-field textarea:focus,.fx-field input:focus{outline:2px solid var(--g-btn);outline-offset:1px}
.fx-hint{color:var(--g-sub);font-size:14px}
.fx-tool{position:relative;display:flex;align-items:center;gap:14px;width:100%;box-sizing:border-box;padding:12px;border-radius:18px;border:1px solid var(--g-edge);background:var(--g-tile);color:var(--g-ink);font:600 16px var(--sans);text-align:left;cursor:pointer}
.fx-tool small{display:block;font:400 14px var(--sans);color:var(--g-sub)}
.fx-tool:focus-within,.fx-tool:focus-visible{outline:2px solid var(--g-btn);outline-offset:2px}
.fx-tool input{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%}
.fx-ico{flex:none;display:grid;place-items:center;width:48px;height:48px;border-radius:15px;background:var(--g-brand);color:#fff}
.fx-ico svg{width:24px;height:24px}
.fx-cta{width:100%;min-height:54px;font-size:17px;font-weight:700}
.fx-score{display:flex;align-items:center;gap:18px}
.fx-ring{--p:0;position:relative;flex:none;display:grid;place-items:center;width:84px;height:84px;border-radius:50%;background:conic-gradient(var(--g-btn) calc(var(--p)*1%),var(--g-edge) 0)}
.fx-ring::after{content:"";position:absolute;inset:8px;border-radius:50%;background:var(--g-tile)}
.fx-ring b{position:relative;z-index:1;font:800 24px var(--sans);letter-spacing:-.03em}
.fx-score .fx-k{font:600 12px var(--sans);letter-spacing:.08em;text-transform:uppercase;color:var(--g-sub)}
.fx-score .fx-big{font:800 28px/1.1 var(--sans);letter-spacing:-.03em;margin-top:2px}
.fx-score .fx-big span{font:600 16px var(--sans);color:var(--g-sub)}
.fx-list{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.fx-pt{--a:#0a7a3d;--f:#e8f6ee;display:grid;grid-template-columns:40px 1fr;gap:12px;padding:14px;border-radius:20px;background:var(--f);border:1px solid color-mix(in srgb,var(--a) 28%,transparent);border-left:4px solid var(--a)}
.fx-pt.fx-partly{--a:#a45b00;--f:#fdf1dc}.fx-pt.fx-missing{--a:#b80000;--f:#fde8e8}
:root[data-theme="dark"] .fx-pt{--a:#4ade80;--f:rgba(74,222,128,.10)}
:root[data-theme="dark"] .fx-pt.fx-partly{--a:#ffb44d;--f:rgba(255,180,77,.10)}
:root[data-theme="dark"] .fx-pt.fx-missing{--a:#ff8a8a;--f:rgba(255,138,138,.10)}
.fx-pt .fx-mark{display:grid;place-items:center;width:40px;height:40px;border-radius:13px;background:var(--a);color:#fff;font:800 18px var(--sans)}
:root[data-theme="dark"] .fx-pt .fx-mark{color:#0d0d18}
.fx-pt b{display:block;font:700 16px/1.3 var(--sans)}
.fx-pt .fx-tag{display:block;font:600 13px var(--sans);color:var(--a);margin:2px 0 6px}
.fx-pt blockquote{margin:0 0 6px;padding-left:10px;border-left:2px solid color-mix(in srgb,var(--a) 50%,transparent);font-style:italic;color:var(--g-sub)}
.fx-pt p{margin:0;font-size:15px;line-height:1.4}
.fx-chips{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}
.fx-chips li,.fx-chips span{padding:6px 12px;border-radius:999px;background:color-mix(in srgb,var(--g-btn) 12%,transparent);border:1px solid color-mix(in srgb,var(--g-btn) 25%,transparent);font:600 14px var(--sans)}
.fx-note{margin:0;color:var(--g-sub);font-size:14px;line-height:1.45}
#pm-out:not([hidden]),#eb-out{display:grid;gap:16px}#eb-out:empty{display:none}
.fx-read{white-space:pre-wrap;font:14px/1.5 var(--mono);margin:8px 0 0}
`;
export function fxStyle(doc = globalThis.document) {
  if (!doc || doc.getElementById("fx-style")) return;
  const s = doc.createElement("style"); s.id = "fx-style"; s.textContent = CSS; doc.head.appendChild(s);
}

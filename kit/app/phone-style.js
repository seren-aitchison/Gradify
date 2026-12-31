// The phone shell's look (docs/PHONE-SHELL.md): the four-tab dock, the card stack, and the Path, Studio and Me screens.
// App tokens only (--g-brand, --g-tile, --g-edge, --g-shadow, --g-btn, --g-ink, --g-sub), so light, dark and Studio colours follow.
const CSS = `
.ph-shell .tabbar.ph-dock{display:flex;align-items:center;gap:6px;padding:8px;border-radius:26px;background:var(--g-tile);border:1px solid var(--g-edge);box-shadow:var(--g-shadow);left:12px;right:12px;bottom:calc(10px + env(safe-area-inset-bottom) + var(--ph-lift,0px))}
.ph-dock a{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 2px;border-radius:18px;font:600 11px var(--sans);color:var(--g-sub);text-decoration:none}
.ph-dock a svg{width:22px;height:22px}
.ph-dock a[aria-current="true"]{background:color-mix(in srgb,var(--g-btn) 14%,transparent);color:var(--g-btn)}
.ph-g{flex:none;width:54px;height:54px;border-radius:18px;border:1.5px solid rgba(255,255,255,.22);background:#0b0b0b;display:grid;place-items:center;cursor:pointer}
.ph-g svg{width:30px;height:30px}
.ph-sheet{position:fixed;inset:0;z-index:500;display:grid;align-items:end}
.ph-scrim{position:absolute;inset:0;background:rgba(10,10,20,.45)}
.ph-stack{position:relative;margin:0 10px calc(10px + env(safe-area-inset-bottom));padding:14px;border-radius:26px;background:var(--g-tile);border:1px solid var(--g-edge);box-shadow:0 18px 50px rgba(0,0,0,.35);display:grid;gap:8px;max-height:80vh;overflow:auto}
.ph-stack-head{display:flex;justify-content:space-between;align-items:center;font:800 20px var(--sans)}
.ph-x{border:0;background:none;color:var(--g-ink);width:36px;height:36px}
.ph-later>summary{min-height:44px;display:flex;align-items:center;justify-content:center;gap:6px;color:var(--g-sub);font:600 14px var(--sans);cursor:pointer}
.ph-later>summary::after{content:"+";font-size:18px}.ph-later[open]>summary::after{content:"−"}
.ph-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.ph-grid .ph-row{display:grid;justify-items:start;gap:8px;padding:12px;font-size:15px}.ph-grid .ph-note{margin:0}
.ph-grid .ph-row:only-child{grid-column:1/-1;display:flex;align-items:center}.ph-grid .ph-row:only-child .ph-note{margin-left:auto}
.ph-off{opacity:.62}
.ph-row{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:12px;background:var(--g-tile);border:1px solid color-mix(in srgb,var(--c) 45%,var(--g-edge));border-top-width:3px;color:var(--g-ink);text-decoration:none;font:700 16px var(--sans)}
.ph-row .ph-tile{display:grid;place-items:center;width:34px;height:34px;border-radius:11px;background:color-mix(in srgb,var(--c) 18%,transparent);color:var(--c)}
.ph-row .ph-tile svg{width:20px;height:20px}
.ph-note{margin-left:auto;font:700 13px var(--sans);color:var(--c)}
.ph-main{background:color-mix(in srgb,var(--c) 10%,var(--g-tile));padding:14px}
.ph-title{margin:0;font:800 clamp(28px,8vw,36px)/1.08 var(--sans);letter-spacing:-.035em;background:var(--g-brand);-webkit-background-clip:text;background-clip:text;color:transparent}
.ph-head{display:flex;align-items:center;justify-content:space-between;gap:12px}
.ph-ring{--p:0;position:relative;flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:conic-gradient(var(--g-btn) calc(var(--p)*1%),var(--g-edge) 0);font:700 12px var(--sans)}
.ph-ring::after{content:"";position:absolute;inset:5px;border-radius:50%;background:var(--g-tile)}
.ph-ring b{position:relative;z-index:1}
.ph-pills{display:flex;gap:8px;flex-wrap:wrap}
.ph-pill{display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border-radius:999px;border:1px solid var(--g-edge);background:var(--g-tile);color:var(--g-ink);font:600 15px var(--sans);text-decoration:none;cursor:pointer}
.ph-pill.on{background:var(--g-ink);color:var(--g-tile)}
.ph-pill svg{width:18px;height:18px}
.ph-road{width:100%;height:auto;display:block}
.ph-road text{font:700 14px var(--sans);fill:var(--g-ink)}
.ph-road .ph-sub{font:500 12px var(--sans);fill:var(--g-sub)}
.ph-empty{padding:22px;border-radius:22px;border:1px dashed var(--g-edge);text-align:center;color:var(--g-sub);display:grid;gap:12px}
.ph-search{width:100%;box-sizing:border-box;padding:12px 14px;border-radius:16px;border:1px solid var(--g-edge);background:var(--g-tile);color:var(--g-ink);font:16px var(--sans)}
.ph-quick{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;text-align:center}
.ph-quick a{display:grid;gap:6px;justify-items:center;color:var(--g-ink);text-decoration:none;font:600 12px var(--sans)}
.ph-ico{display:grid;place-items:center;width:52px;height:52px;border-radius:17px;background:linear-gradient(135deg,var(--a,#4641ff),var(--b,#9b3cf0));color:#fff}
.ph-ico svg{width:24px;height:24px}
.ph-sec{background:var(--g-tile);border:1px solid var(--g-edge);border-radius:22px;box-shadow:var(--g-shadow);padding:16px;display:grid;gap:12px}
.ph-sec-h{display:flex;justify-content:space-between;align-items:baseline;font:700 18px var(--sans)}
.ph-sec-h small{font:500 13px var(--sans);color:var(--g-sub)}
.ph-tools{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.ph-tool{display:grid;gap:4px;align-content:start;padding:12px;border-radius:16px;background:color-mix(in srgb,var(--g-btn) 7%,var(--g-tile));border:1px solid var(--g-edge);color:var(--g-ink);text-decoration:none;font:700 14px/1.25 var(--sans);min-height:78px}
.ph-tool svg{width:22px;height:22px;color:var(--g-btn)}
.ph-tool small{font:400 12px/1.3 var(--sans);color:var(--g-sub)}
.ph-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.ph-stat{padding:12px;border-radius:16px;border:1px solid var(--g-edge);background:var(--g-tile)}
.ph-stat small{display:block;font:600 11px var(--sans);letter-spacing:.08em;text-transform:uppercase;color:var(--g-sub)}
.ph-stat b{font:800 26px var(--sans);letter-spacing:-.03em}
.ph-stat span{font:500 12px var(--sans);color:var(--g-sub);display:block}
.ph-links{display:grid;gap:0}
.ph-links a{display:flex;justify-content:space-between;padding:14px 4px;border-top:1px solid var(--g-edge);color:var(--g-ink);text-decoration:none;font:600 16px var(--sans)}
.ph-links a:first-child{border-top:0}
.ph-miles{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;text-align:center}
.ph-mile{display:grid;gap:6px;justify-items:center;font:600 12px/1.25 var(--sans)}
.ph-mile .ph-ico{width:60px;height:60px;border-radius:20px}
.ph-mile.off .ph-ico{background:var(--g-edge);color:var(--g-sub)}
.ph-mile small{font:400 11px var(--sans);color:var(--g-sub)}
.ph-cta{width:100%;min-height:54px;font-size:17px;font-weight:700;text-align:center}
.pt-top{display:grid;gap:16px}
.pt-date{display:flex;align-items:center;gap:14px}
.pt-date .ph-ring{width:48px;height:48px;font-size:14px}
.pt-date h1{margin:0;flex:1}.pt-date small{font:700 .55em var(--sans);letter-spacing:-.02em}
.pt-date .g-art{flex:none;width:124px;height:auto;margin:-14px -8px -16px 0}
.pt-stats .ph-stat{text-align:center}.pt-stats .ph-stat b{display:block;font-size:22px}
.pt-next{border-color:color-mix(in srgb,var(--g-btn) 35%,var(--g-edge));background:color-mix(in srgb,var(--g-btn) 7%,var(--g-tile))}
.pt-next h2{margin:0;font:800 22px/1.2 var(--sans);letter-spacing:-.02em}.pt-next p{margin:0;color:var(--g-sub);font-size:15px}
.pt-badge{justify-self:start;padding:3px 10px;border-radius:999px;background:color-mix(in srgb,#ffb44d 25%,transparent);font:700 12px var(--sans);color:var(--g-ink)}
.pt-week summary{display:flex;justify-content:space-between;font:700 17px var(--sans);cursor:pointer}.pt-week summary span{font:600 14px var(--sans);color:var(--g-sub)}
.pt-days{display:flex;justify-content:space-between;margin:12px 0 0}.pt-days span{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;border:1px solid var(--g-edge);font:700 12px var(--sans);color:var(--g-sub)}.pt-days span.on{background:var(--g-btn);color:#fff;border-color:transparent}
.pt-sched h2{margin:0;font:800 22px var(--sans)}.pt-sched ul{list-style:none;margin:0;padding:0}.pt-sched li{display:flex;justify-content:space-between;gap:12px;padding:12px 0;border-top:1px solid var(--g-edge);font:600 16px var(--sans)}.pt-sched li:first-child{border-top:0}.pt-sched li.done span{text-decoration:line-through;color:var(--g-sub)}.pt-sched time{color:var(--g-sub);font-variant-numeric:tabular-nums}
.ph-note{margin:0;color:var(--g-sub);font-size:14px}
`;
export function phStyle(doc = globalThis.document) {
  if (!doc || doc.getElementById("ph-style")) return;
  const s = doc.createElement("style"); s.id = "ph-style"; s.textContent = CSS; doc.head.appendChild(s);
}

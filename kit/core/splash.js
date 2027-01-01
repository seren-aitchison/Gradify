// The launch animation (the app only): brush strokes of the Gradify colours paint in, gather into the G, and the name
// slides out beside it. A plain script in the head, so it covers the screen from the first paint. Styles: splash.css.
(function () {
  var w = window, d = document;
  var native = w.Capacitor && w.Capacitor.isNativePlatform && w.Capacitor.isNativePlatform();
  var installed = w.matchMedia && w.matchMedia("(display-mode: standalone)").matches;
  if (!native && !installed) return;
  try { if (sessionStorage.getItem("gradify.splash")) return; sessionStorage.setItem("gradify.splash", "1"); } catch (e) {}
  var strokes = [
    ["#4641ff", "M-40 90C90 20 110 250 200 200"],
    ["#f055dd", "M440 60C330 40 340 190 200 200"],
    ["#ff5600", "M440 340C280 420 310 230 200 200"],
    ["#ffc002", "M-40 320C60 400 90 210 200 200"],
    ["#40d4b1", "M200 -40C90 40 300 110 200 200"],
  ];
  // each colour is three strokes of different weights, side by side, like the bristles of one brush
  var paint = strokes.map(function (s, i) {
    return [[34, 0.85, 0, 0], [14, 0.6, 15, -12], [7, 0.45, -17, 14]].map(function (b) {
      return '<path pathLength="100" d="' + s[1] + '" stroke="' + s[0] + '" stroke-width="' + b[0] + '" stroke-opacity="' + b[1] + '" transform="translate(' + b[2] + " " + b[3] + ')" style="animation-delay:' + (i * 0.07).toFixed(2) + 's"/>';
    }).join("");
  }).join("");
  var letters = "Gradify".split("").map(function (c, i) { return '<b style="animation-delay:' + (1.45 + i * 0.06).toFixed(2) + 's">' + c + "</b>"; }).join("");
  var el = d.createElement("div");
  el.className = "g-splash"; el.setAttribute("aria-hidden", "true");
  el.innerHTML = '<svg class="sp-paint" viewBox="0 0 400 400" fill="none" stroke-linecap="round">' + paint + "</svg>" +
    '<div class="sp-lock"><svg class="sp-g" viewBox="0 0 32 32"><defs><linearGradient id="sp-gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4641ff"/><stop offset=".35" stop-color="#f055dd"/><stop offset=".7" stop-color="#ff5600"/><stop offset="1" stop-color="#ffc002"/></linearGradient></defs><rect x=".75" y=".75" width="30.5" height="30.5" rx="9" fill="#0b0b0b" stroke="#2a2a2a" stroke-width="1"/><path pathLength="100" d="M22.9 10.9A8.6 8.6 0 1 0 24.6 16H16.4" fill="none" stroke="url(#sp-gg)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="sp-word">' + letters + "</span></div>";
  d.documentElement.appendChild(el);
  var gone = false;
  function leave() { if (gone) return; gone = true; el.classList.add("is-out"); setTimeout(function () { el.remove(); }, 450); }
  var still = w.matchMedia && w.matchMedia("(prefers-reduced-motion: reduce)").matches;
  setTimeout(leave, still ? 700 : 2700);
  el.addEventListener("click", leave);
})();

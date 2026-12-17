// A picture of a player's result to share (a story, a group chat): their nickname, rank and score on a Gradify card.
// Only what the player already chose to show in the game goes on it, and a link to Gradify. Drawn on a canvas on the
// device; shared with the phone's own share sheet when it can, otherwise saved as an image.
const ord = (n) => { const s = ["th", "st", "nd", "rd"], v = n % 100; return `${n}${s[(v - 20) % 10] || s[v] || s[0]}`; };

/** the words that go with the picture */
export function shareText({ rank, total, score }) {
  return `${rank === 1 ? "I won" : `I finished ${ord(rank)}`} a live quiz on Gradify with ${score} points (${total} questions). Join the next one: https://getgradify.com`;
}

/** the card as a PNG blob (1080 × 1350), or null where there's no canvas */
export async function cardBlob({ name, rank, score, correct, total }) {
  const doc = globalThis.document; let cv, g; try { cv = doc?.createElement("canvas"); g = cv?.getContext?.("2d"); } catch { return null; }
  if (!g) return null;
  cv.width = 1080; cv.height = 1350;
  const bg = g.createLinearGradient(0, 0, 1080, 1350); bg.addColorStop(0, "#4641ff"); bg.addColorStop(0.55, "#8c27ca"); bg.addColorStop(1, "#ec3f8c");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1350);
  g.fillStyle = "rgba(255,255,255,.12)"; g.beginPath(); g.arc(940, 160, 260, 0, 7); g.fill(); g.beginPath(); g.arc(120, 1240, 220, 0, 7); g.fill();
  g.fillStyle = "#fff"; g.beginPath(); g.roundRect(90, 330, 900, 700, 56); g.fill();
  g.textAlign = "center"; const F = "Inter, system-ui, -apple-system, sans-serif";
  g.fillStyle = "#fff"; g.font = `800 64px ${F}`; g.fillText("Gradify Live", 540, 200); g.font = `500 34px ${F}`; g.globalAlpha = 0.85; g.fillText("live quiz", 540, 252); g.globalAlpha = 1;
  g.fillStyle = "#1b1b26"; g.font = `800 200px ${F}`; g.fillText(ord(rank), 540, 600);
  g.font = `700 54px ${F}`; g.fillStyle = "#4641ff"; g.fillText(String(name).slice(0, 18), 540, 690);
  g.fillStyle = "#1b1b26"; g.font = `800 120px ${F}`; g.fillText(String(score), 540, 860); g.font = `500 40px ${F}`; g.fillStyle = "#5a5a6e"; g.fillText("points", 540, 915);
  g.font = `600 40px ${F}`; g.fillText(`${correct} of ${total} right`, 540, 985);
  const spec = g.createLinearGradient(90, 0, 990, 0); ["#4641ff", "#8c27ca", "#f055dd", "#e52153", "#ff5600", "#ffc002", "#40d4b1"].forEach((c, i) => spec.addColorStop(i / 6, c));
  g.fillStyle = spec; g.fillRect(90, 1070, 900, 12);
  g.fillStyle = "#fff"; g.font = `700 44px ${F}`; g.fillText("getgradify.com", 540, 1250);
  return new Promise((res) => cv.toBlob((b) => res(b), "image/png"));
}

/** share the card: the phone's share sheet with the picture, else a download. Returns "shared" | "saved" | "failed". */
export async function shareResult(r) {
  const blob = await cardBlob(r).catch(() => null), text = shareText(r);
  try {
    const file = blob && new File([blob], "gradify-live-result.png", { type: "image/png" });
    if (file && navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], text }); return "shared"; }
    if (blob) { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "gradify-live-result.png"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); return "saved"; }
    if (navigator.share) { await navigator.share({ text }); return "shared"; }
  } catch (e) { if (e?.name === "AbortError") return "shared"; }
  return "failed";
}

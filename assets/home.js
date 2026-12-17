// The homepage's own script: the glass icons on "How it works", the hero drawings, first-touch attribution and the
// page view. The site directory that used to live here is at /explore.html#/sites (kit/ui/explore.js).
import { applyPrefs } from "../kit/data/profile.js";
import { heroArt } from "../kit/ui/art.js";
import { trackView } from "../kit/core/analytics.js";
import { captureFirstTouch } from "../kit/core/attribution.js";
import { hydrate as glassIcons } from "../kit/core/glass-icons.js";

glassIcons(document, "Gradify").catch(() => {});
captureFirstTouch();
applyPrefs();
trackView("Gradify");

// the hero: two drawings either side of the headline on wide screens, in the lesson-diagram style
for (const h of document.querySelectorAll(".hero-v2:not([data-art])")) {
  h.dataset.art = "1";
  h.insertAdjacentHTML("afterbegin", heroArt("upload", { cls: "hero-art l" }) + heroArt("cards", { cls: "hero-art r", accent: "#f055dd" }));
}

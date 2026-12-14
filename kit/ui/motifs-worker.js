// Draws Gradify motif ribbons off the page's main thread (kit/ui/motifs.js asks; it falls back to drawing them itself).
// Each message is one ribbon: { id, size, light, seed, tone } in, { id, bmp } back, the bitmap transferred, not copied.
import { drawRibbon } from "./motifs.js";

onmessage = ({ data: { id, size, light, seed, tone } }) => {
  try {
    const cv = drawRibbon(size, { light, seed, tone, canvas: new OffscreenCanvas(size, size) });
    const bmp = cv.transferToImageBitmap();
    postMessage({ id, bmp }, [bmp]);
  } catch {
    postMessage({ id, bmp: null });   // the page draws this one itself
  }
};

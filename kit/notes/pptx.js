// The text of a PowerPoint (.pptx) file, read in the browser: each slide's text in order, then its speaker notes,
// with a form feed between slides (so the app can count them like PDF pages). A .pptx is a zip of XML files; this
// reads the zip's central directory and inflates only the slide and notes files, with the browser's own
// DecompressionStream. Nothing is uploaded. Older .ppt files (not zip) aren't supported: save them as .pptx or PDF.

const u16 = (b, o) => b[o] | (b[o + 1] << 8);
const u32 = (b, o) => (b[o] | (b[o + 1] << 8) | (b[o + 2] << 16) | (b[o + 3] << 24)) >>> 0;

/** the zip's entries: [{ name, method, size, offset }] */
export function zipEntries(bytes) {
  let eocd = -1;
  for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 22 - 65557); i--) if (u32(bytes, i) === 0x06054b50) { eocd = i; break; }
  if (eocd < 0) throw new Error("This isn't a .pptx file Gradify can read. Save it as .pptx or PDF and try again.");
  const count = u16(bytes, eocd + 10), dec = new TextDecoder();
  let p = u32(bytes, eocd + 16);
  const out = [];
  for (let n = 0; n < count && u32(bytes, p) === 0x02014b50; n++) {
    const method = u16(bytes, p + 10), size = u32(bytes, p + 20), nameLen = u16(bytes, p + 28), extra = u16(bytes, p + 30), comment = u16(bytes, p + 32), offset = u32(bytes, p + 42);
    out.push({ name: dec.decode(bytes.subarray(p + 46, p + 46 + nameLen)), method, size, offset });
    p += 46 + nameLen + extra + comment;
  }
  return out;
}

export async function entryText(bytes, e) {
  const h = e.offset, start = h + 30 + u16(bytes, h + 26) + u16(bytes, h + 28), raw = bytes.subarray(start, start + e.size);
  if (e.method === 0) return new TextDecoder().decode(raw);
  if (e.method !== 8) throw new Error("This .pptx uses a compression Gradify can't read. Save it as PDF and try again.");
  const stream = new Blob([raw]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
  return new Response(stream).text();
}

const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
const unxml = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (m, k) => (k[0] === "#" ? String.fromCodePoint(k[1].toLowerCase() === "x" ? parseInt(k.slice(2), 16) : Number(k.slice(1))) : ENT[k.toLowerCase()] ?? m));

/** the paragraphs of one slide or notes XML file, as lines of text */
export function paragraphs(xml) {
  const lines = [];
  for (const [, para] of xml.matchAll(/<a:p>([\s\S]*?)<\/a:p>/g)) {
    const t = [...para.matchAll(/<a:t>([\s\S]*?)<\/a:t>|<a:br\s*\/>/g)].map((m) => (m[0].startsWith("<a:br") ? " " : unxml(m[1]))).join("").replace(/\s+/g, " ").trim();
    if (t) lines.push(t);
  }
  return lines;
}

const num = (name) => Number(name.match(/(\d+)\.xml$/)?.[1] || 0);

// the slides in the order the presentation shows them (ppt/presentation.xml's slide list, through its relationships):
// a slide keeps its file name when slides are reordered. Falls back to file-name order.
async function slideOrder(bytes, byName, entries) {
  const byNumber = entries.filter((e) => /^ppt\/slides\/slide\d+\.xml$/.test(e.name)).sort((a, b) => num(a.name) - num(b.name));
  try {
    const pres = byName.get("ppt/presentation.xml"), rels = byName.get("ppt/_rels/presentation.xml.rels");
    if (!pres || !rels) return byNumber;
    const relXml = await entryText(bytes, rels), target = new Map();
    for (const m of relXml.matchAll(/<Relationship\b[^>]*>/g)) {
      const id = m[0].match(/\bId="([^"]+)"/)?.[1], t = m[0].match(/\bTarget="([^"]+)"/)?.[1];
      if (id && t && /slides\/slide\d+\.xml$/.test(t)) target.set(id, `ppt/${t.replace(/^\/?ppt\//, "").replace(/^\.\//, "")}`);
    }
    const ids = [...(await entryText(bytes, pres)).matchAll(/<p:sldId\b[^>]*\br:id="([^"]+)"/g)].map((m) => m[1]);
    const ordered = ids.map((id) => byName.get(target.get(id))).filter(Boolean);
    return ordered.length ? ordered : byNumber;
  } catch { return byNumber; }
}

/** text of a .pptx, from its bytes */
export async function pptxText(buf) {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  const entries = zipEntries(bytes);
  const byName = new Map(entries.map((e) => [e.name, e]));
  const slides = await slideOrder(bytes, byName, entries);
  if (!slides.length) throw new Error("No slides found in this file. Save it as .pptx or PDF and try again.");
  const out = [];
  for (const s of slides) {
    const lines = paragraphs(await entryText(bytes, s));
    // a slide's speaker notes are linked from its relationships file (the numbers needn't match)
    const rels = byName.get(s.name.replace("slides/", "slides/_rels/") + ".rels");
    const target = rels ? (await entryText(bytes, rels)).match(/Target="\.\.\/notesSlides\/(notesSlide\d+\.xml)"/)?.[1] : null;
    const n = target ? byName.get(`ppt/notesSlides/${target}`) : null;
    // speaker notes, without the slide-number placeholder they carry
    const said = n ? paragraphs(await entryText(bytes, n)).filter((l) => !/^\d+$/.test(l)) : [];
    out.push([...lines, ...said].join("\n"));
  }
  return out.filter(Boolean).join("\n\f\n");
}

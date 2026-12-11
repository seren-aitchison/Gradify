// Vision boards (strategy minutes §20, rule R34; docs/strategy/ROADMAP.md P47). Pure: no DOM, no storage.
// Private by default, one or more per card. Pictures are imported from the device (a screenshot, a photo) and kept on
// the device (kit/game/keep.js); the board keeps only their ids. Sharing makes a static collage image the learner
// saves or sends themselves: no link, no feed, no counts, and no Pinterest embed (nothing is loaded from anywhere).
// Boards live in profiles.learner.vision: { boards: [{ id, card, title, items: [{ id, kind, text?, img? }], private, created }] }
export const MAX_ITEMS = 12, MAX_BOARDS = 12;
const clean = (s, n) => String(s || "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, n);
const CARD = /^[a-z_]{2,24}$/;

/** A new board: private, always. */
export function newBoard(card = "learn", title = "", now = Date.now()) {
  return { id: `vb${now.toString(36)}`, card: CARD.test(card) ? card : "learn", title: clean(title, 60) || "My board", items: [], private: true, created: now };
}
export const boardsFor = (v = {}, card) => (v.boards || []).filter((b) => !card || b.card === card);
export function addBoard(v = {}, board) { if ((v.boards || []).length >= MAX_BOARDS) return v; return { ...v, boards: [...(v.boards || []), { ...board, private: true }] }; }
export const removeBoard = (v = {}, id) => ({ ...v, boards: (v.boards || []).filter((b) => b.id !== id) });
const withBoard = (v, id, f) => ({ ...v, boards: (v.boards || []).map((b) => (b.id === id ? { ...f(b), private: true } : b)) });

/** Add a picture (by its id on the device) or a few words. Twelve at most. */
export function addItem(v = {}, boardId, item = {}, now = Date.now()) {
  return withBoard(v, boardId, (b) => {
    if ((b.items || []).length >= MAX_ITEMS) return b;
    const it = item.img ? { id: `i${now.toString(36)}`, kind: "image", img: String(item.img).slice(0, 80) } : clean(item.text, 120) ? { id: `i${now.toString(36)}`, kind: "words", text: clean(item.text, 120) } : null;
    return it ? { ...b, items: [...(b.items || []), it] } : b;
  });
}
export const removeItem = (v = {}, boardId, itemId) => withBoard(v, boardId, (b) => ({ ...b, items: (b.items || []).filter((i) => i.id !== itemId) }));
export const renameBoard = (v = {}, boardId, title) => withBoard(v, boardId, (b) => ({ ...b, title: clean(title, 60) || b.title }));

/**
 * The static collage: where each item goes on a square of `size` px. Only what's on the board: no name, no card,
 * no dates, and the title only if the learner ticks it.
 * @returns {{ size, title: string|null, tiles: { x, y, w, h, kind, img?, text? }[] }}
 */
export function collage(board = {}, { size = 1080, withTitle = false, gap = 16 } = {}) {
  const items = (board.items || []).slice(0, MAX_ITEMS), n = items.length;
  const cols = n <= 1 ? 1 : n <= 4 ? 2 : n <= 9 ? 3 : 4, rows = Math.max(1, Math.ceil(n / cols));
  const top = withTitle ? 120 : gap, cw = (size - gap * (cols + 1)) / cols, ch = (size - top - gap * (rows + 1)) / rows;
  const tiles = items.map((it, i) => ({ x: Math.round(gap + (i % cols) * (cw + gap)), y: Math.round(top + gap + Math.floor(i / cols) * (ch + gap)), w: Math.round(cw), h: Math.round(ch),
    kind: it.kind, ...(it.kind === "image" ? { img: it.img } : { text: it.text }) }));
  return { size, title: withTitle ? clean(board.title, 60) : null, tiles };
}

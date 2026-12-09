// What every card's face is made of, shared by all cards (kit/cards/registry.js): the one action for today.
// Each card's module exports face(ctx) returning one of these. Only kit/cards/shared/ may be imported across cards.
/** @returns {{ action: string, why?: string, href: string, cta: string }} */
export const face = (action, href, { cta = "Start", why = "" } = {}) => ({ action: String(action), href, cta, why });
export const minutes = (n) => `${Math.max(1, Math.round(n))} min`;

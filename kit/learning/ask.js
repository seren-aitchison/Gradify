// "Ask" sheet helpers: the starter chips and how a question becomes a request to the notes assistant. Pure; tested in Node.
export const CHIPS = [
  { id: "nervous", label: "I'm nervous about my exam", ask: "I'm nervous about an exam coming up. Give me a calm, practical plan for the next few days, in plain words." },
  { id: "simple", label: "Explain it simply", ask: "Explain this simply, as if to a friend who has not met it before:" },
  { id: "quiz", label: "Quiz me", ask: "Ask me three short questions on this, one at a time in a list, with the answers at the end:" },
  { id: "stuck", label: "I'm stuck on a question", ask: "I'm stuck on this question. Do not give the answer straight away. Give me the first step and a hint:" },
];
export const clip = (t, n = 1500) => String(t ?? "").replace(/\s+/g, " ").trim().slice(0, n);
export function askRequest(chip, text) {
  const c = CHIPS.find((x) => x.id === chip), body = clip(text);
  if (!c && !body) return null;
  if (c?.id === "nervous") return { action: "custom", instruction: "You are a kind study tutor. Reply in under 150 words. No pressure.", text: c.ask + (body ? ` ${body}` : "") };
  return { action: "custom", instruction: "You are a kind study tutor. Reply in under 150 words, in plain words, without adding facts you are unsure of.", text: `${c ? `${c.ask} ` : ""}${body}`.trim() };
}

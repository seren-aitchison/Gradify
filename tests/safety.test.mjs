// Safeguarding signposts (kit/learning/safety.js): someone writing about themselves is shown help lines; coursework about
// the same subjects isn't flagged.
import { test } from "node:test";
import assert from "node:assert/strict";
import { inDistress } from "../kit/learning/safety.js";

test("first-person distress is noticed", () => {
  for (const t of ["I want to die", "i've been cutting myself", "I don't want to be alive", "my step dad hits me", "I’m being bullied", "I can't cope any more", "im going to kill myself".replace("im", "I'm")]) assert.ok(inDistress(t), t);
});
test("essays and exam answers are not", () => {
  for (const t of ["Durkheim argued that suicide rates vary with social integration.", "Self-harm is more common among adolescents.", "The character says she wants to die.", "I want to revise abuse of power in Stalin's Russia.", "", null]) assert.ok(!inDistress(t), String(t));
});

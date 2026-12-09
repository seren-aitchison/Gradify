// A Europass copy of a Gradify credential (strategy minutes §31 and §14: widen the formats, never a proprietary one).
// Pure: no DOM, no storage. Gradify's signed credentials are Open Badges 3.0 (kit/wallet/vc.js); this turns one into a
// European Learning Model (ELM) learning achievement in JSON-LD, the vocabulary Europass uses, so a European system can
// read what was achieved in its own terms.
// What it is NOT: a European Digital Credential. Those are issued and sealed through the Europass Digital Credentials
// Infrastructure, which Gradify isn't onboarded to (docs/strategy/GLOBAL.md). So the copy is unsigned and says so; it
// points to the signed Open Badges original, which is the one anyone should verify. Only fields whose meaning is plain
// are mapped (a title, a description, who awarded it, when, and the evidence). Behind FLAGS.europassExport (off) until
// a copy has been checked against Europass's own validator.
import { describe } from "./vc.js";

export const ELM_CONTEXT = "http://data.europa.eu/snb/model/context/edc-ap";
const lang = (s) => ({ en: String(s || "") });

/**
 * @param {object} vc  a signed Open Badges 3.0 credential from Gradify
 * @param {{ verifyUrl?: string|null }} o  where the signed original can be checked
 * @returns {object|null}  null when it isn't one
 */
export function elmFrom(vc, { verifyUrl = null } = {}) {
  if (!vc?.credentialSubject?.achievement || !vc.proof) return null;
  const d = describe(vc), issuer = typeof vc.issuer === "string" ? { id: vc.issuer, name: vc.issuer } : vc.issuer || {};
  const org = { id: issuer.id, type: "Organisation", legalName: lang(issuer.name || "Gradify"), ...(issuer.url ? { homepage: [{ type: "WebResource", contentURL: issuer.url }] } : {}) };
  return {
    "@context": [ELM_CONTEXT],
    id: `${vc.id}#elm`,
    type: "LearningAchievement",
    title: lang(d.title),
    description: lang(d.says),
    awardedBy: { type: "AwardingProcess", awardingBody: [org], awardingDate: d.issued },
    specifiedBy: { type: "LearningAchievementSpecification", title: lang(vc.credentialSubject.achievement.name || d.title), ...(d.how ? { description: lang(d.how) } : {}) },
    supportingEvidence: [{ type: "Evidence", description: lang(`An unsigned copy of a signed Open Badges 3.0 credential (${vc.id}). Check the signed original${verifyUrl ? ` at ${verifyUrl}` : ""}; this copy can't be checked on its own.`),
      ...(verifyUrl ? { evidenceTarget: { type: "WebResource", contentURL: verifyUrl } } : {}) }],
  };
}

// Writes .well-known/apple-app-site-association (universal links: a getgradify.com link to a live game, class or join
// code opens the iPhone app when it's installed). It needs the Apple Developer Team ID, which only the account owner has:
//   APPLE_TEAM_ID=ABCDE12345 node scripts/build-aasa.mjs
// Without a real-looking Team ID it refuses and writes nothing: a placeholder would make iOS silently ignore the file.
import { writeFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const BUNDLE_ID = "com.getgradify.app";
export const PATHS = ["/live/*", "/class/*", "/join/*"];
export const OUT = new URL("../.well-known/apple-app-site-association", import.meta.url);

/** a Team ID is exactly ten letters/digits; the obvious stand-ins are refused */
export function validTeamId(id) {
  const t = String(id ?? "");
  if (!/^[A-Z0-9]{10}$/.test(t)) return false;
  if (/^(.)\1{9}$/.test(t) || /TEAM|EXAMPLE|PLACEHOLDER|XXXX|YOURID|1234567890|ABCDEFGHIJ/.test(t)) return false;
  return true;
}
/** the file's content for a Team ID; throws if it isn't one */
export function buildAasa(teamId) {
  if (!validTeamId(teamId)) throw new Error("APPLE_TEAM_ID must be your ten-character Apple Developer Team ID (Apple Developer → Membership details). Nothing was written.");
  const appID = `${teamId}.${BUNDLE_ID}`;
  return { applinks: { details: [{ appIDs: [appID], components: PATHS.map((p) => ({ "/": p })) }] }, webcredentials: { apps: [appID] } };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    const json = buildAasa(process.env.APPLE_TEAM_ID);
    await mkdir(dirname(fileURLToPath(OUT)), { recursive: true });
    await writeFile(OUT, JSON.stringify(json, null, 2) + "\n");
    console.log(`Wrote .well-known/apple-app-site-association for ${json.applinks.details[0].appIDs[0]}`);
  } catch (e) { console.error(e.message); process.exit(1); }
}

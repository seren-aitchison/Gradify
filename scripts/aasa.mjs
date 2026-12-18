// apple-app-site-association: lets iPhones open Gradify links (a live game or class join link) in the app instead of Safari.
// It needs the Apple Team ID, which only the account owner has, so it is written ONLY when GRADIFY_APPLE_TEAM_ID is set to a
// real one. Without it the file is not published at all: a placeholder would make Apple's verification fail silently and
// look like a working setup. Run the build with the variable set once the Team ID is known.
export const BUNDLE_ID = "com.getgradify.app";
const TEAM = /^[A-Z0-9]{10}$/;
const PLACEHOLDER = /^(X{10}|0{10}|1234567890|ABCDE12345|TEAMID(?:0{0,6}))$/;

/** the file's contents, or null when there is no usable Team ID */
export function aasa(teamId = process.env.GRADIFY_APPLE_TEAM_ID, bundleId = BUNDLE_ID) {
  const t = String(teamId ?? "").trim();
  if (!TEAM.test(t) || PLACEHOLDER.test(t)) return null;
  // links are https://getgradify.com/app.html#/live/join/CODE and #/class/join/CODE: Apple matches the path, the app reads the part after #
  return JSON.stringify({ applinks: { details: [{ appIDs: [`${t}.${bundleId}`], components: [{ "/": "/app.html", comment: "Gradify app: live game and class join links" }] }] }, webcredentials: { apps: [`${t}.${bundleId}`] } }, null, 2);
}

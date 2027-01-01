// Run by the TestFlight workflow on GitHub's Mac. With the App Store Connect key it makes sure this app's bundle ID and
// App Store provisioning profile exist, installs the profile, and says whether the app record has been created yet.
// It adds only what is named for this app, and never touches another app's identifiers or profiles.
import { createPrivateKey, sign, X509Certificate } from "node:crypto";
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";

const BUNDLE_ID = "com.getgradify.littlebylittle";
const PROFILE = "little by little App Store";
const { ASC_KEY_ID, ASC_ISSUER, ASC_KEY_P8, CERTS_PEM, GITHUB_OUTPUT } = process.env;

const b64 = v => Buffer.from(JSON.stringify(v)).toString("base64url");
const now = Math.floor(Date.now() / 1000);
const head = `${b64({ alg: "ES256", kid: ASC_KEY_ID, typ: "JWT" })}.${b64({ iss: ASC_ISSUER, iat: now, exp: now + 900, aud: "appstoreconnect-v1" })}`;
const token = `${head}.${sign("sha256", Buffer.from(head), { key: createPrivateKey(ASC_KEY_P8), dsaEncoding: "ieee-p1363" }).toString("base64url")}`;

async function api(path, method = "GET", body) {
  const r = await fetch(`https://api.appstoreconnect.apple.com/v1/${path}`, { method, headers: { authorization: `Bearer ${token}`, "content-type": "application/json" }, body: body && JSON.stringify(body) });
  if (r.status === 204) return {};
  const json = await r.json();
  if (!r.ok) throw new Error(`${method} ${path.split("?")[0]}: ${r.status} ${(json.errors || []).map(e => e.detail || e.title).join("; ")}`);
  return json;
}

try {
  /* the Mac app is signed by Apple's cloud when it's exported, so all it needs here is a Mac side to the app record */
  if (process.env.PLATFORM === "mac") {
    const app = (await api(`apps?filter[bundleId]=${BUNDLE_ID}`)).data.find(a => a.attributes.bundleId === BUNDLE_ID);
    if (!app) throw new Error(`There is no app in App Store Connect for ${BUNDLE_ID} yet`);
    if (!(await api(`apps/${app.id}/appStoreVersions?filter[platform]=MAC_OS&limit=1`)).data.length) {
      await api("appStoreVersions", "POST", { data: { type: "appStoreVersions", attributes: { platform: "MAC_OS", versionString: "1.0" }, relationships: { app: { data: { type: "apps", id: app.id } } } } });
      console.log("::notice::Added macOS to the app in App Store Connect");
    }
    process.exit(0);
  }
  let bundle = (await api(`bundleIds?filter[identifier]=${BUNDLE_ID}&limit=200`)).data.find(b => b.attributes.identifier === BUNDLE_ID);
  if (!bundle) {
    bundle = (await api("bundleIds", "POST", { data: { type: "bundleIds", attributes: { identifier: BUNDLE_ID, name: "little by little", platform: "IOS" } } })).data;
    console.log(`::notice::Registered the bundle ID ${BUNDLE_ID}`);
  }

  const print = pem => new X509Certificate(pem).fingerprint256;
  const mine = new Set((readFileSync(CERTS_PEM, "utf8").match(/-----BEGIN CERTIFICATE-----[\s\S]+?-----END CERTIFICATE-----/g) || []).map(print));
  const certs = (await api("certificates?limit=200")).data;
  const cert = certs.find(c => mine.has(new X509Certificate(Buffer.from(c.attributes.certificateContent, "base64")).fingerprint256));
  if (!cert) throw new Error("The distribution certificate in the repository secret is not among the account's certificates (expired or revoked?)");

  let profile;
  for (const p of (await api(`profiles?filter[name]=${encodeURIComponent(PROFILE)}&include=certificates,bundleId&limit=50`)).data.filter(p => p.attributes.name === PROFILE)) {
    const ok = p.attributes.profileState === "ACTIVE" && p.relationships.certificates.data.some(c => c.id === cert.id) && p.relationships.bundleId.data.id === bundle.id;
    if (ok) profile = p; else await api(`profiles/${p.id}`, "DELETE");
  }
  if (!profile) profile = (await api("profiles", "POST", { data: { type: "profiles", attributes: { name: PROFILE, profileType: "IOS_APP_STORE" }, relationships: { bundleId: { data: { type: "bundleIds", id: bundle.id } }, certificates: { data: [{ type: "certificates", id: cert.id }] } } } })).data;
  const dir = `${homedir()}/Library/MobileDevice/Provisioning Profiles`;
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/${profile.attributes.uuid}.mobileprovision`, Buffer.from(profile.attributes.profileContent, "base64"));

  const app = (await api(`apps?filter[bundleId]=${BUNDLE_ID}`)).data.find(a => a.attributes.bundleId === BUNDLE_ID);
  appendFileSync(GITHUB_OUTPUT, `profile=${PROFILE}\napp=${app ? "yes" : "no"}\n`);
} catch (e) {
  console.log(`::error::${e.message}`);
  process.exit(1);
}

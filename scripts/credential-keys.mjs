// Gradify's credential signing key (docs/ACTIVATION.md, "Batch 7"). Run once, by the owner, on their own computer:
//   node scripts/credential-keys.mjs
// It makes a new Ed25519 key pair, writes the public half to .well-known/did.json (did:web:getgradify.com, published
// with the site), and prints the private half ONCE, as the command that saves it as the issue-credential function's
// secret. The private key is never written to disk here: keep it only in Supabase's secrets (and, if you like, a
// password manager). Never commit it, paste it into an issue or a chat, or put it in the site.
//   node scripts/credential-keys.mjs --public z6Mk…   rebuilds did.json from a public key you already have
// Rotating the key: credentials signed with the old key stop verifying once did.json changes, so add the new key as
// #key-2 next to #key-1 (edit did.json by hand) rather than replacing it.
import { writeFile, mkdir } from "node:fs/promises";
import { newKeyPair, didDocument, fromMultikey } from "../kit/wallet/vc.js";

const i = process.argv.indexOf("--public");
let pub, secret = null;
if (i > 0) pub = fromMultikey(process.argv[i + 1]);
else { const k = await newKeyPair(); pub = k.pub; secret = JSON.stringify({ kty: "OKP", crv: "Ed25519", d: k.privateJwk.d, x: k.privateJwk.x }); }
await mkdir(".well-known", { recursive: true });
await writeFile(".well-known/did.json", `${JSON.stringify(didDocument(pub), null, 2)}\n`);
console.log("Wrote .well-known/did.json (public key only). Commit it so it's published at https://getgradify.com/.well-known/did.json.");
if (secret) {
  console.log("\nSave the private key as the function's secret (this is the only time it is shown):\n");
  console.log(`supabase secrets set CREDENTIAL_SIGNING_JWK='${secret}'`);
  console.log("\nThen deploy: supabase functions deploy issue-credential");
}

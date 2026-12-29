// The address to put in links people will open elsewhere (a QR code, a share, a class invite). On the website that's the page's
// own address; inside the phone apps the page is served from capacitor://localhost or https://localhost, which nobody else
// can open, so the public site is used instead.
export function publicOrigin(loc = globalThis.location) {
  const o = String(loc?.origin || "");
  if (!/^https?:\/\//.test(o) || o === "https://localhost") return "https://getgradify.com";   // the apps (Android serves https://localhost), a file, or nothing
  return o;                                                                                     // the website, or a developer's own http://localhost:8080
}
/** whether the page is running inside the phone app */
export const inApp = () => Boolean(globalThis.Capacitor?.isNativePlatform?.()) || /^(capacitor|ionic):$/.test(globalThis.location?.protocol || "");

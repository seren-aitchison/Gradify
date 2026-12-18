// The routing rule the iPhone app uses to find a page in its bundled website, written in JS so it can be tested over the
// whole built site. The app's own copy is GradifyRouter in ios/App/App/AppViewController.swift: keep the two the same.
//   a file with an extension      → that file
//   a folder with an index.html   → /subjects/ → subjects/index.html
//   a name with a matching .html  → /pricing  → pricing.html
//   anything else                 → 404.html (the app's own #/routes never reach this: the part after # isn't sent)
import { existsSync, statSync } from "node:fs";
import { join, posix } from "node:path";

/** the file (relative to the bundle's root, with a leading /) that serves `path`, or null if the bundle has none */
export function routeFor(root, path) {
  if (posix.extname(path)) return existsSync(join(root, path)) ? path : null;
  const trimmed = path.replace(/\/+$/, "") || "";
  const dir = join(root, trimmed);
  if (existsSync(dir) && statSync(dir).isDirectory() && existsSync(join(dir, "index.html"))) return `${trimmed}/index.html`;
  if (trimmed && existsSync(`${dir}.html`)) return `${trimmed}.html`;
  return existsSync(join(root, "404.html")) ? "/404.html" : "/index.html";
}

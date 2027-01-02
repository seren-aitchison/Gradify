// The head tags every indexed Gradify page carries (hreflang, icons, link previews), written by the same function that
// writes them everywhere else, so scripts/build-seo.mjs --check agrees with what Astro built.
import { readFile, writeFile } from "node:fs/promises";
import { withHeadTags } from "../../scripts/build-seo.mjs";

for (const page of ["", "molecules/", "graph/", "waves/"]) {
  const file = new URL(`../../universe/${page}index.html`, import.meta.url);
  await writeFile(file, withHeadTags(await readFile(file, "utf8"), `https://getgradify.com/universe/${page}`));
}

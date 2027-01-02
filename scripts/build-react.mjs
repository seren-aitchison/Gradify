// Builds the React parts (kit/react-src) into one script and one stylesheet in kit/vendor. Both are committed, because
// the website is served as files with no build step and the phone app copies the tracked files.
import { build } from "esbuild";
import { execFileSync } from "node:child_process";

await build({ entryPoints: ["kit/react-src/index.ts"], outfile: "kit/vendor/react-ui.js", bundle: true, format: "esm", minify: true, jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"' }, legalComments: "none", target: ["safari15", "chrome100"],
  banner: { js: "/* Built from kit/react-src by scripts/build-react.mjs. Includes React, React DOM and Motion (MIT). */" } });
execFileSync("npx", ["@tailwindcss/cli", "-i", "kit/react-src/ui.css", "-o", "kit/vendor/react-ui.css", "--minify"], { stdio: "inherit" });

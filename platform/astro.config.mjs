// Built into ../universe/, which is committed and published with the rest of the site (scripts/build-site.mjs).
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://getgradify.com",
  base: "/universe",
  outDir: "../universe",
  trailingSlash: "always",
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
});

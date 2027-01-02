import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://getgradify.com",
  trailingSlash: "always",
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },   // the next lesson is already there when it's tapped
  devToolbar: { enabled: false },
});

import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site:
    process.env.SITE_URL ||
    "https://" +
      (process.env.VERCEL_PROJECT_PRODUCTION_URL || "kur0gir1-dev.vercel.app"),
  devToolbar: { enabled: false },
  integrations: [react(), sitemap()],
});

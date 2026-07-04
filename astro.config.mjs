import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://miikkama.work",
  adapter: cloudflare(),
  integrations: [sitemap()],
  devToolbar: {
    enabled: false
  },
  redirects: {
    "/ansioluettelo": "/cv"
  }
});

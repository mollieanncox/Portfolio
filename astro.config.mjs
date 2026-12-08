import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  integrations: [tailwind()],
  site: 'https://molliecox.com',
  // Every case lives under /work/, so a trimmed case address lands on the list.
  redirects: {
    '/work': { status: 302, destination: '/#work' },
  },
  output: "hybrid",
  adapter: cloudflare()
});
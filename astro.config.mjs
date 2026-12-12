// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://smart-ace-designs.github.io",
  base: "/astro-business-blog-card",
  trailingSlash: "always",
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: [
        "astro/virtual-modules/transitions-router.js",
        "astro/virtual-modules/transitions-types.js",
        "astro/virtual-modules/transitions-events.js",
        "astro/virtual-modules/transitions-swap-functions.js",
      ],
    },
  },
  fonts: [
    {
      name: "Lato",
      provider: fontProviders.google(),
      cssVariable: "--font-lato",
      weights: [400, 700],
      styles: ["normal"],
    },
    {
      name: "Poppins",
      provider: fontProviders.google(),
      cssVariable: "--font-poppins",
      weights: [500],
      styles: ["normal"],
    },
  ],
});

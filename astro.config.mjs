// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import mdx from "@astrojs/mdx";
import svelte from "@astrojs/svelte";

export default defineConfig({
  site: "https://skynest.nexus",
  trailingSlash: "always",
  integrations: [mdx(), svelte()],
  markdown: {
    shikiConfig: { theme: "github-dark-dimmed" },
  },
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Chakra Petch",
      cssVariable: "--font-display",
      weights: [600, 700],
    },
    {
      provider: fontProviders.google(),
      name: "JetBrains Mono",
      cssVariable: "--font-mono",
      weights: [500, 700],
    },
    {
      provider: fontProviders.google(),
      name: "IBM Plex Sans",
      cssVariable: "--font-body",
      weights: [400, 500, 600],
      styles: ["normal", "italic"],
    },
  ],
});

// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import mdx from "@astrojs/mdx";
import svelte from "@astrojs/svelte";
import buildChecks from "./build-checks/index.mjs";

export default defineConfig({
  site: "https://skynest.nexus",
  trailingSlash: "always",
  // buildChecks() runs after every build and fails it on a problem (build-checks/index.mjs).
  integrations: [mdx(), svelte(), buildChecks()],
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

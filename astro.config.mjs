// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import mdx from "@astrojs/mdx";
import expressiveCode from "astro-expressive-code";
import svelte from "@astrojs/svelte";
import buildChecks from "./build-checks/index.mjs";

export default defineConfig({
  site: "https://skynest.nexus",
  trailingSlash: "always",
  // buildChecks() runs after every build and fails it on a problem (build-checks/index.mjs).
  // expressiveCode() draws fenced code blocks (settings in ec.config.mjs); it must come before mdx().
  integrations: [expressiveCode(), mdx(), svelte(), buildChecks()],
  markdown: {
    // Used by Astro's built-in <Code /> for simple snippets; fenced blocks go through Expressive Code.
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

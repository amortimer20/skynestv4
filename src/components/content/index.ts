// The components every MDX page can use without importing them. The route
// files pass this map to each page's <Content />.

import { Code } from "astro:components";
import BitToggler from "./BitToggler.astro";
import Callout from "./Callout.astro";
import CheckYourself from "./CheckYourself.astro";
import PlayableGame from "./PlayableGame.astro";
import ProjectDownload from "./ProjectDownload.astro";
import Steps from "./Steps.astro";
import Table from "./Table.astro";
import Term from "./Term.astro";

export const contentComponents = {
  // Astro's built-in <Code />: a simple highlighted snippet with no frame.
  // Fenced code blocks go through Expressive Code instead (ec.config.mjs).
  Code,
  BitToggler,
  Callout,
  CheckYourself,
  PlayableGame,
  ProjectDownload,
  Steps,
  Term,
  // Plain Markdown elements
  table: Table,
};

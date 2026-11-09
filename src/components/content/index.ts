// The components every MDX page can use without importing them. The route
// files pass this map to each page's <Content />.

import Callout from "./Callout.astro";
import CheckYourself from "./CheckYourself.astro";
import Steps from "./Steps.astro";
import Table from "./Table.astro";
import Term from "./Term.astro";

export const contentComponents = {
  Callout,
  CheckYourself,
  Steps,
  Term,
  // Plain Markdown elements
  table: Table,
};

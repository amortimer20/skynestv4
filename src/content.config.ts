// Content collections. Every course lives in its own folder under src/content/:
//
//   src/content/<course>/course.yaml          the course
//   src/content/<course>/glossary.yaml        the course's terms
//   src/content/<course>/<unit>/unit.yaml     a unit
//   src/content/<course>/<unit>/<n-n-name>.mdx          an activity
//   src/content/<course>/<unit>/<n-n-name>.slides.mdx   that activity's deck
//
// The folders say which course and unit a file belongs to, and the "1-3" at the
// start of an activity's file name sets its order, so none of that is repeated
// in frontmatter.

import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const base = "./src/content";

// Entry ids are the file's path without its extension, e.g.
// "python-fundamentals/unit-1/1-3-input-and-f-strings".
const pathId = ({ entry }: { entry: string }) =>
  entry.replace(/\.(slides\.)?(mdx|yaml)$/, "");

const courses = defineCollection({
  loader: glob({
    base,
    pattern: "*/course.yaml",
    generateId: ({ entry }) => entry.split("/")[0],
  }),
  schema: z.object({
    title: z.string(),
    code: z.string(), // short label, e.g. "PY"
    blurb: z.string(),
    order: z.number(),
    // Sample courses appear in `npm run dev` only, never in a production build.
    sample: z.boolean().default(false),
    new: z.boolean().default(false),
  }),
});

const units = defineCollection({
  loader: glob({
    base,
    pattern: "*/*/unit.yaml",
    generateId: ({ entry }) => entry.replace(/\/unit\.yaml$/, ""),
  }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
  }),
});

const activities = defineCollection({
  loader: glob({
    base,
    pattern: ["*/*/*.mdx", "!*/*/*.slides.mdx"],
    generateId: pathId,
  }),
  schema: z.object({
    title: z.string(),
    // The core kinds, then the optional ones. See docs/conventions.md.
    kind: z.enum(["lesson", "lab", "project", "review", "foundation", "challenge", "enrichment"]),
    minutes: z.number().optional(),
    objectives: z.array(z.string()).default([]),
    // Show one task (one ## section) at a time, with next and back (TaskPager.astro).
    tasks: z.boolean().default(true),
    draft: z.boolean().default(false),
  }),
});

const decks = defineCollection({
  loader: glob({ base, pattern: "*/*/*.slides.mdx", generateId: pathId }),
  schema: z.object({
    title: z.string(),
  }),
});

const glossary = defineCollection({
  loader: glob({
    base,
    pattern: "*/glossary.yaml",
    generateId: ({ entry }) => entry.split("/")[0],
  }),
  schema: z.object({
    terms: z.array(
      z.object({
        id: z.string(),
        term: z.string(),
        definition: z.string(),
        group: z.string().optional(),
      }),
    ),
  }),
});

export const collections = { courses, units, activities, decks, glossary };

// Helpers for reading the content collections. Pages and layouts get courses,
// units and activities from here, so the rules for ordering, sample courses
// and drafts live in one place.

import { getCollection, type CollectionEntry } from "astro:content";

export type Course = CollectionEntry<"courses">;
export type Unit = CollectionEntry<"units">;
export type Activity = CollectionEntry<"activities">;
export type Deck = CollectionEntry<"decks">;

// Sample courses and draft activities only exist in `npm run dev`, or in a
// build made with `npm run build:samples` (mode "samples") for checking them.
const showHidden = import.meta.env.DEV || import.meta.env.MODE === "samples";

/** "python-fundamentals/unit-1/1-3-input" → ["python-fundamentals", "unit-1", "1-3-input"] */
export const parts = (id: string) => id.split("/");

/** The number that orders an activity, read from its file name: "1-3a-loops" → [1, 3, "a"]. */
export function activityNumber(id: string): [number, number, string] {
  const slug = parts(id)[2] ?? "";
  const match = slug.match(/^(\d+)-(\d+)([a-z])?(?:-|$)/);
  if (!match) {
    throw new Error(
      `Invalid activity filename for "${id}". Expected "<unit>-<number>[a-z]-<name>.mdx" (e.g., "1-3-input.mdx" or "1-3a-loops-practice.mdx").`,
    );
  }
  return [Number(match[1]), Number(match[2]), match[3] ?? ""];
}

/** "1.3" or "1.3a" as shown to students. */
export function activityLabel(id: string): string {
  const [unit, n, sub] = activityNumber(id);
  return `${unit}.${n}${sub}`;
}

const byNumber = (a: Activity, b: Activity) => {
  const [au, an, aSub] = activityNumber(a.id);
  const [bu, bn, bSub] = activityNumber(b.id);
  return au - bu || an - bn || aSub.localeCompare(bSub);
};

export async function getCourses(): Promise<Course[]> {
  const all = await getCollection("courses", (c) => showHidden || !c.data.sample);
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function getUnits(courseId?: string): Promise<Unit[]> {
  const visible = new Set((await getCourses()).map((c) => c.id));
  const all = await getCollection("units", (u) => visible.has(parts(u.id)[0]));
  return all
    .filter((u) => !courseId || parts(u.id)[0] === courseId)
    .sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }));
}

export async function getActivities(unitId?: string): Promise<Activity[]> {
  const visibleUnits = new Set((await getUnits()).map((u) => u.id));
  const all = await getCollection("activities", (a) => {
    const unit = parts(a.id).slice(0, 2).join("/");
    return visibleUnits.has(unit) && (showHidden || !a.data.draft);
  });
  return all
    .filter((a) => !unitId || a.id.startsWith(unitId + "/"))
    .sort(byNumber);
}

export const courseUrl = (courseId: string) => `/${courseId}/`;
/** There are no unit pages: a unit is a section of its course page, opened by the hash. */
export const unitUrl = (unitId: string) => {
  const [course, unit] = parts(unitId);
  return `/${course}/#${unit}`;
};
export const activityUrl = (activityId: string) => `/${activityId}/`;
export const deckUrl = (activityId: string) => `/${activityId}/slides/`;

/** The deck that sits beside an activity, if there is one. */
export async function getDeckFor(activityId: string): Promise<Deck | undefined> {
  const decks = await getCollection("decks");
  return decks.find((d) => d.id === activityId);
}

export const KIND_LABELS: Record<Activity["data"]["kind"], string> = {
  lesson: "Lesson",
  lab: "Lab",
  project: "Project",
  review: "Review",
  foundation: "Foundation",
  challenge: "Challenge",
  enrichment: "Enrichment",
};

/** Kinds that aren't on the required path. The course page labels them in the partner color. */
export const OPTIONAL_KINDS = new Set<Activity["data"]["kind"]>(["foundation", "challenge", "enrichment"]);

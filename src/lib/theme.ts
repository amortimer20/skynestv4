// The student's theme settings. They are saved in this browser only
// (localStorage) and applied as data-sn-* attributes on <html>, which
// src/styles/tokens.css reads.
//
// The inline script in BaseLayout applies the saved settings before the page
// first draws. Keep its key and attribute names in step with this file.

export const STORAGE_KEY = "sn-theme";

export const ACCENTS = [
  { id: "cyan", label: "Cyan", color: "#2ee6e6" },
  { id: "magenta", label: "Magenta", color: "#ff4fa3" },
  { id: "lime", label: "Lime", color: "#8cff4f" },
  { id: "blue", label: "Blue", color: "#5c9bff" },
  { id: "violet", label: "Violet", color: "#b98cff" },
  { id: "orange", label: "Orange", color: "#ff9348" },
  { id: "yellow", label: "Yellow", color: "#ffe14d" },
] as const;

export const GROUNDS = [
  { id: "midnight", label: "Midnight", color: "#08070d" },
  { id: "nebula", label: "Nebula", color: "#1b1728" },
  { id: "projector", label: "Projector", color: "#f4f5f8" },
] as const;

export const FONTS = [
  { id: "sans", label: "Sans" },
  { id: "mono", label: "Mono" },
] as const;

export type Theme = {
  accent: string;
  ground: string;
  font: string;
  glow: "on" | "off";
  motion: "on" | "off";
  scanlines: "on" | "off";
};

export function readTheme(): Partial<Theme> {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
  } catch {
    return {};
  }
}

/** The settings in effect right now, read from <html>. */
export function currentTheme(): Theme {
  const d = document.documentElement.dataset;
  return {
    accent: d.snAccent ?? "cyan",
    ground: d.snGround ?? "midnight",
    font: d.snFont ?? "sans",
    glow: (d.snGlow as Theme["glow"]) ?? "on",
    motion: (d.snMotion as Theme["motion"]) ?? "on",
    scanlines: (d.snScanlines as Theme["scanlines"]) ?? "on",
  };
}

export function applyTheme(theme: Theme) {
  const d = document.documentElement.dataset;
  d.snAccent = theme.accent;
  d.snGround = theme.ground;
  d.snFont = theme.font;
  d.snGlow = theme.glow;
  d.snMotion = theme.motion;
  d.snScanlines = theme.scanlines;
  d.bsTheme = theme.ground === "projector" ? "light" : "dark";
}

/** Change some settings, apply them, and save them. */
export function updateTheme(patch: Partial<Theme>) {
  const theme = { ...currentTheme(), ...patch };
  applyTheme(theme);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...readTheme(), ...patch }));
  } catch {
    // Storage blocked: the change still applies to this page.
  }
  document.dispatchEvent(new CustomEvent("sn-theme-change", { detail: theme }));
}

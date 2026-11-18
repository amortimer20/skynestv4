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

// The home page logo. Each one's art is in src/components/site/logos/<id>.txt.
export const LOGOS = [
  { id: "banner", label: "Banner" },
  { id: "banner-mirror", label: "Mirrored" },
  { id: "stars", label: "Stars" },
] as const;

export type Theme = {
  accent: string;
  ground: string;
  font: string;
  logo: string;
  glow: "on" | "off";
  motion: "on" | "off";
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
    logo: d.snLogo ?? "banner",
    glow: (d.snGlow as Theme["glow"]) ?? "on",
    motion: (d.snMotion as Theme["motion"]) ?? "on",
  };
}

export function applyTheme(theme: Theme) {
  const d = document.documentElement.dataset;
  d.snAccent = theme.accent;
  d.snGround = theme.ground;
  d.snFont = theme.font;
  d.snLogo = theme.logo;
  d.snGlow = theme.glow;
  d.snMotion = theme.motion;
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

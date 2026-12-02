import { useMemo, useSyncExternalStore } from "react";
import {
  SEASON_COPY,
  SEASON_FEATURES,
  SEASON_OFFERS,
  seasonEnd,
  seasonWindow,
} from "@/data/seasons";

// The page-load script in index.html (built by the season-boot plugin) decides
// which season applies and records it as data-season-* attributes on <html>.
// This module reads those attributes through useSyncExternalStore: the server
// snapshot is empty, so prerendered HTML and the first client render match, and
// React then switches to the real value right after hydration, no mismatch.
//
//   data-season-name/-phase/-year   a season is running (always set in season)
//   data-season                     ...and the visitor has it switched on
//   data-season-bar="closed"        the visitor dismissed the announcement bar
//   data-season-snow="off"          the visitor turned the snow off

const listeners = new Set();

const subscribe = (callback) => {
  listeners.add(callback);
  return () => listeners.delete(callback);
};

// Whole days until the season ends, or "" when the season is only being previewed
// outside its dates (a countdown of 60-odd days would just be noise).
const daysLeft = (name, year) => {
  const window = seasonWindow(name, Number(year));
  if (!window) return "";
  const now = Date.now();
  if (now < window.start.getTime() || now > window.end.getTime()) return "";
  return String(Math.ceil((window.end.getTime() - now) / 86400000));
};

// The day count is part of the snapshot, so it updates when the day rolls over.
const read = () => {
  if (typeof document === "undefined") return "";
  const d = document.documentElement.dataset;
  return [
    d.season,
    d.seasonName,
    d.seasonPhase,
    d.seasonYear,
    d.seasonBar,
    d.seasonSnow,
    d.seasonName ? daysLeft(d.seasonName, d.seasonYear) : "",
  ]
    .map((value) => value || "")
    .join("|");
};

const readServer = () => "";

const remember = (key, value) => {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    // Private mode or blocked storage: the choice just lasts for this page view.
  }
};

const setAttr = (name, value) => {
  const root = document.documentElement;
  if (value === null) root.removeAttribute(name);
  else root.setAttribute(name, value);
  listeners.forEach((callback) => callback());
};

export function useSeason() {
  const snapshot = useSyncExternalStore(subscribe, read, readServer);

  return useMemo(() => {
    const [on, name, phase, year, bar, snow, left] = snapshot.split("|");
    const offer = name ? (SEASON_OFFERS[name] ?? null) : null;
    const raw = name ? (SEASON_COPY[name]?.[phase] ?? null) : null;

    const fill = (text) =>
      text
        .replaceAll("{next}", String(Number(year) + 1))
        .replaceAll("{percent}", String(offer?.percent ?? ""))
        .replaceAll("{end}", seasonEnd(name));

    const copy = raw && {
      ...raw,
      text: fill(raw.text),
      short: fill(raw.short),
      cta:
        raw.cta.claim && offer
          ? { label: raw.cta.label, to: `/contact?offer=${offer.claim}` }
          : raw.cta,
    };

    return {
      name,
      phase,
      year: Number(year),
      available: Boolean(name),
      active: Boolean(on),
      barClosed: bar === "closed",
      snowOn: snow !== "off",
      daysLeft: left === "" ? null : Number(left),
      // The offer belongs to the season window, not to the decoration: it stays
      // true even if the visitor switched the festive theme off.
      offer: offer && { ...offer, until: seasonEnd(name) },
      features: (name && SEASON_FEATURES[name]) || {},
      copy,
    };
  }, [snapshot]);
}

// Master switch for the whole festive theme.
export function setFestive(on) {
  const { seasonName } = document.documentElement.dataset;
  if (!seasonName) return;
  remember("season-off", on ? null : "1");
  setAttr("data-season", on ? seasonName : null);
}

export function setSnow(on) {
  remember("season-snow", on ? null : "off");
  setAttr("data-season-snow", on ? null : "off");
}

export function closeBar() {
  const { seasonName, seasonYear } = document.documentElement.dataset;
  if (!seasonName) return;
  remember("season-bar", `${seasonName}-${seasonYear}`);
  setAttr("data-season-bar", "closed");
}

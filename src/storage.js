import { assetUrl } from "./assets.js";

const KEY = "daily-picker-v1";

export const SEED_SHELF_ITEM = {
  id: "pg-jadeite",
  title: "Fire-King Jadeite Ball Jug",
  image: assetUrl("/images/fireking-jadeite-jug.jpg"),
  lookFor:
    "Anchor Hocking jadeite with the ball-shaped body and ice lip. Restaurant jadeite is common; the ball jug is the one pickers chase. Check for chips on the spout and a strong green glow under blacklight.",
  thriftPrice: "$4–$12",
  soldRange: "$35–$65",
  found: false,
  foundDate: null,
  savedAt: "seed",
  source: "Starter card",
  seed: true,
};

function todayISO(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function shiftISO(iso, days) {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return todayISO(dt);
}

export function emptyState() {
  return {
    streak: 0,
    lastPlayDate: null,
    results: {},
    shelf: [SEED_SHELF_ITEM],
    waitlist: false,
    seeded: true,
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw);
    const base = emptyState();
    return {
      ...base,
      ...parsed,
      results: parsed.results && typeof parsed.results === "object" ? parsed.results : {},
      shelf: Array.isArray(parsed.shelf)
        ? dedupeShelf(parsed.shelf.map((item) => ({ ...item, image: assetUrl(item.image) })))
        : [SEED_SHELF_ITEM],
    };
  } catch {
    return emptyState();
  }
}

export function saveState(state) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function dateForOffset(offset, now = new Date()) {
  return shiftISO(todayISO(now), -offset);
}

export function formatDayLabel(iso, offset) {
  if (offset === 0) return "Today";
  if (offset === 1) return "Yesterday";
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function formatLongDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

export function applyStreak(state, playDate) {
  if (state.lastPlayDate === playDate) return state;
  const yesterday = shiftISO(playDate, -1);
  const streak = state.lastPlayDate === yesterday ? (state.streak || 0) + 1 : 1;
  return { ...state, streak, lastPlayDate: playDate };
}

export function shelfHas(shelf, item) {
  const id = typeof item === "string" ? item : item.id;
  const image = typeof item === "string" ? null : assetUrl(item.image);
  return shelf.some((entry) => entry.id === id || (image && assetUrl(entry.image) === image));
}

export function dedupeShelf(shelf) {
  const seen = new Set();
  const next = [];
  for (const item of shelf) {
    const key = assetUrl(item.image) || item.id;
    if (seen.has(key) || seen.has(item.id)) continue;
    seen.add(key);
    seen.add(item.id);
    next.push(item.id === "seed-jadeite-jug" ? { ...item, id: "pg-jadeite" } : item);
  }
  return next;
}

export function toShelfItem(item, source) {
  return {
    id: item.id,
    title: item.name,
    image: assetUrl(item.image),
    lookFor: item.lookFor || item.tip,
    thriftPrice: item.thriftPrice,
    soldRange: item.soldRange,
    found: false,
    foundDate: null,
    savedAt: new Date().toISOString(),
    source,
    seed: false,
  };
}

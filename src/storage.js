import { scorePriceGuess } from "./data.js";
import { assetUrl } from "./assets.js";

const KEY = "daily-picker-v1";
export const GAMEPLAY_VERSION = 4;

export const SEED_SHELF_ITEM = {
  id: "seed-nikon-f",
  title: "Nikon F 35mm Camera",
  image: assetUrl("/images/nikon-f.jpg"),
  lookFor: "Look for the Nikon F on the prism, check that the removable finder locks on, and test the shutter at several speeds. A clean lens and working meter increase its value.",
  thriftPrice: "$25–$60",
  soldRange: "$120–$250",
  marketValue: 185,
  found: false,
  alreadyHave: false,
  foundDate: null,
  source: "Starter card",
  savedAt: "seed",
  seed: true,
  manual: false,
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
    gameplayVersion: GAMEPLAY_VERSION,
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw);
    const base = emptyState();
    const results = parsed.results && typeof parsed.results === "object" ? { ...parsed.results } : {};
    let shelf = Array.isArray(parsed.shelf)
      ? dedupeShelf(parsed.shelf.map((item) => ({ ...item, image: item.image ? assetUrl(item.image) : assetUrl("/images/icon-logo.png") })))
      : [SEED_SHELF_ITEM];
    if (parsed.gameplayVersion !== GAMEPLAY_VERSION) {
      for (const offset of [0, 1, 2, 3, 4]) delete results[dateForOffset(offset)];
      shelf = shelf.map((entry) => (entry.seed || entry.source === "Starter card" ? SEED_SHELF_ITEM : entry));
    }
    for (const date of Object.keys(results)) {
      const previous = results[date]?.price;
      if (previous && Array.isArray(previous.results) && previous.results.length > 0) {
        const rescored = previous.results.map((row) => ({ ...row, points: scorePriceGuess(Number(row.guess), row.sold) }));
        results[date] = { ...results[date], price: { ...previous, results: rescored, score: rescored.reduce((sum, row) => sum + row.points, 0) } };
      }
    }
    return { ...base, ...parsed, results, shelf, gameplayVersion: GAMEPLAY_VERSION };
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
    const key = item.manual ? item.id : assetUrl(item.image) || item.id;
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
    marketValue: item.sold,
    soldRange: item.soldRange,
    found: false,
    alreadyHave: false,
    foundDate: null,
    savedAt: new Date().toISOString(),
    source,
    seed: false,
    manual: false,
  };
}

export function toManualShelfItem({ title, marketValue, status, lookFor }) {
  const value = Math.max(0, Number(marketValue) || 0);
  return {
    id: `manual-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title: title.trim(),
    image: assetUrl("/images/icon-logo.png"),
    lookFor: (lookFor || "").trim() || "Add the marks, tells, and condition notes you want to remember on the road.",
    marketValue: value,
    soldRange: value ? `$${value}` : "—",
    found: status === "found",
    alreadyHave: status === "owned",
    foundDate: status === "found" ? todayISO() : null,
    savedAt: new Date().toISOString(),
    source: "Added on the road",
    seed: false,
    manual: true,
  };
}

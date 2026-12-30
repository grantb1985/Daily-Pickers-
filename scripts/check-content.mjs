import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dataSrc = readFileSync(join(root, "src/data.js"), "utf8");
const storageSrc = readFileSync(join(root, "src/storage.js"), "utf8");

const jsonMatch = dataSrc.match(/const RAW_DAYS = (\[[\s\S]*?\]);/);
if (!jsonMatch) {
  console.error("Could not parse RAW_DAYS from src/data.js");
  process.exit(1);
}

const days = JSON.parse(jsonMatch[1]);
const errors = [];
const allIds = new Map();
const allNames = new Map();
const allImages = new Map();

function note(map, key, where) {
  if (!key) {
    errors.push(`Missing key at ${where}`);
    return;
  }
  if (map.has(key)) errors.push(`Repeat ${key} at ${where} and ${map.get(key)}`);
  else map.set(key, where);
}

function imageFile(imagePath) {
  const file = imagePath.replace(/^.*\/images\//, "");
  return join(root, "public/images", file);
}

if (days.length < 3) errors.push(`Need at least 3 daily sets, found ${days.length}`);

for (const day of days) {
  const dayIds = new Set();
  const dayNames = new Set();
  const dayImages = new Set();
  const whereDay = `day ${day.offset} ${day.theme}`;

  if ((day.price || []).length !== 5) errors.push(`${whereDay} Price Guess must have 5 items`);
  if ((day.sleeper || []).length !== 3) errors.push(`${whereDay} Sleeper must have 3 shelves`);

  for (const item of day.price || []) {
    const where = `${whereDay} price ${item.id}`;
    if (dayIds.has(item.id) || dayNames.has(item.name) || dayImages.has(item.image)) {
      errors.push(`Within-day overlap at ${where}`);
    }
    dayIds.add(item.id);
    dayNames.add(item.name);
    dayImages.add(item.image);
    note(allIds, item.id, where);
    note(allNames, item.name, where);
    note(allImages, item.image, where);
    if (!existsSync(imageFile(item.image))) errors.push(`Missing image ${item.image} for ${item.name}`);
    if (!item.history || item.history.split(/(?<=\.)\s+/).length < 2) {
      errors.push(`History should be two sentences for ${item.name}`);
    }
  }

  for (const shelf of day.sleeper || []) {
    if ((shelf.items || []).length !== 4) errors.push(`${shelf.id} must have 4 items`);
    const sleepers = (shelf.items || []).filter((item) => item.sleeper);
    if (sleepers.length !== 1) errors.push(`${shelf.id} must have exactly one sleeper`);
    const top = Math.max(...(shelf.items || []).map((item) => item.sold));
    if (sleepers[0] && sleepers[0].sold !== top) errors.push(`${shelf.id} sleeper is not the highest value`);
    const others = (shelf.items || []).filter((item) => !item.sleeper).map((item) => item.sold);
    const nextBest = others.length ? Math.max(...others) : 0;
    if (sleepers[0] && sleepers[0].sold - nextBest < 10) {
      errors.push(`${shelf.id} sleeper gap is too small (${sleepers[0].sold} vs ${nextBest})`);
    }
    for (const item of shelf.items || []) {
      const where = `${whereDay} sleeper ${item.id}`;
      if (dayIds.has(item.id) || dayNames.has(item.name) || dayImages.has(item.image)) {
        errors.push(`Within-day overlap at ${where}`);
      }
      dayIds.add(item.id);
      dayNames.add(item.name);
      dayImages.add(item.image);
      note(allIds, item.id, where);
      note(allNames, item.name, where);
      note(allImages, item.image, where);
      if (!existsSync(imageFile(item.image))) errors.push(`Missing image ${item.image} for ${item.name}`);
    }
  }
}

const starterNeedles = ["nikon-f", "Nikon F 35mm Camera", "seed-nikon-f"];
for (const needle of starterNeedles) {
  if ([...allIds.keys(), ...allNames.values(), ...allImages.keys()].some((value) => String(value).includes(needle))) {
    errors.push(`Starter Hunt Shelf item leaked into a game: ${needle}`);
  }
}
if (!storageSrc.includes("nikon-f.jpg") || !storageSrc.includes("Nikon F 35mm Camera")) {
  errors.push("Starter Hunt Shelf card is missing from storage.js");
}
if (!existsSync(join(root, "public/images/nikon-f.jpg"))) {
  errors.push("Starter Hunt Shelf photo nikon-f.jpg is missing");
}

if (errors.length) {
  console.error(`Content check failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Content check passed: ${days.length} days, ${allIds.size} unique game items, starter card isolated.`);

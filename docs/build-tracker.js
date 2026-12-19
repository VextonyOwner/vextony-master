const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const planPath = path.join(__dirname, "Vextony-Final-Plan-Organized.txt");
const trackerPath = path.join(__dirname, "Vextony-Progress-Tracker.html");
const bengaliDigits = "০১২৩৪৫৬৭৮৯";
const toNumber = value => Number(String(value).replace(/[০-৯]/g, digit => bengaliDigits.indexOf(digit)));

const keyMigrations = {
  "src/commerce-growth/ads/showcase-screen.ts": "src/commerce-growth/ads/digital-showcase-screen.tsx",
  "src/compliance/Sovereign_Master_Constitution_Brain.ts": "src/compliance/sovereign-constitution.ts",
  "src/reading-studio/reader/article-reader.ts": "src/reading-studio/reader/article-reader.tsx",
  "src/billing-wallet/wallet/wallet-dashboard.ts": "src/billing-wallet/wallet/wallet-dashboard.tsx",
  "src/billing-wallet/payments/verified-checkout.ts": "src/billing-wallet/payments/verified-checkout.tsx",
  "src/media-learning/audio/voice-clone-shield.js": "src/media-learning/audio/voice-clone-shield.ts",
  "src/billing-wallet/billing/global-tax-calculator.js": "src/billing-wallet/billing/global-tax-calculator.ts",
  "src/commerce-growth/storefront/shipping-optimizer.js": "src/commerce-growth/storefront/shipping-optimizer.ts",
  "src/commerce-growth/marketplace/supplier-blacklist.json": "src/commerce-growth/marketplace/supplier-blacklist.ts",
  "src/commerce-growth/marketplace/direct-sourcing-engine.js": "src/commerce-growth/marketplace/direct-sourcing-engine.ts",
  "src/commerce-growth/ads/ad-slot-optimizer.js": "src/commerce-growth/ads/ad-slot-optimizer.ts",
  "src/user-workspace/account/membership-tier-logic.js": "src/user-workspace/account/membership-tier-logic.ts",
  "src/networking/ghost-vpn-logic.js": "src/networking/ghost-vpn-logic.ts",
  "src/_unassigned/crypto-signal-ai.py": "src/_unassigned/crypto-signal-ai.ts",
  "src/_unassigned/influence-grid.json": "src/_unassigned/influence-grid.ts"
};

function extractPath(value) {
  const withoutRoute = value.split(/\s+→\s+/)[0].trim();
  return withoutRoute.match(/^(\S+\/)/)?.[1] ?? withoutRoute;
}

function parsePlan(text) {
  const lines = text.split(/\r?\n/);
  const layers = [];
  let layer = null;
  let folder = null;
  let subfolder = null;
  let file = null;
  let feature = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const layerMatch = line.match(/^\s*█\s*(স্তর\s+.+)$/u);
    if (layerMatch) {
      layer = { name: layerMatch[1].trim(), folders: [] };
      layers.push(layer);
      folder = null;
      subfolder = null;
      file = null;
      feature = null;
      continue;
    }

    const folderMatch = line.match(/^\s*📁\s*ফোল্ডার\s+([০-৯]+)\s*│\s*(.+)$/u);
    if (folderMatch) {
      if (!layer) throw new Error(`Folder ${folderMatch[1]} appears before a layer heading`);
      const description = lines[i + 1]?.match(/^\s*কাজ:\s*(.*)$/u)?.[1];
      if (description === undefined) throw new Error(`Missing responsibility text for folder ${folderMatch[1]}`);
      folder = {
        num: folderMatch[1],
        path: extractPath(folderMatch[2]),
        desc: description.trim(),
        subs: []
      };
      layer.folders.push(folder);
      subfolder = null;
      file = null;
      feature = null;
      continue;
    }

    const subfolderMatch = line.match(/^\s*📂\s*([০-৯.]+)\s*│\s*(.+)$/u);
    if (subfolderMatch) {
      if (!folder) continue;
      const subPath = extractPath(subfolderMatch[2]);
      const rel = subPath.startsWith(folder.path)
        ? subPath.slice(folder.path.length).replace(/\/+$/, "")
        : "";
      subfolder = {
        num: subfolderMatch[1],
        path: subPath,
        files: [],
        rel,
        depth: rel ? rel.split("/").filter(Boolean).length : 0
      };
      folder.subs.push(subfolder);
      file = null;
      feature = null;
      continue;
    }

    const fileMatch = line.match(/^\s*📄\s*ফাইল\s+([০-৯]+)\s*│\s*(.+)$/u);
    if (fileMatch) {
      if (!folder || !subfolder) throw new Error(`File ${fileMatch[1]} has no folder context`);
      const name = fileMatch[2].trim().split(/\s+/)[0];
      file = {
        no: toNumber(fileMatch[1]),
        name,
        new: line.includes("🆕"),
        notes: [],
        features: [],
        old: ""
      };
      subfolder.files.push(file);
      feature = null;
      continue;
    }

    const featureMatch = line.match(/^\s*#([০-৯]+)\s+(.+)$/u);
    if (featureMatch && file) {
      feature = { no: toNumber(featureMatch[1]), text: featureMatch[2].trim() };
      file.features.push(feature);
      continue;
    }

    const trimmed = line.trim();
    if (!trimmed) continue;

    const oldNameMarker = "↩ পুরনো নাম:";
    if (file && trimmed.startsWith(oldNameMarker)) {
      const oldValue = trimmed.slice(oldNameMarker.length).trim();
      const noteMarker = oldValue.indexOf("🔑");
      file.old = (noteMarker < 0 ? oldValue : oldValue.slice(0, noteMarker)).trim();
      if (noteMarker >= 0) file.notes.push(oldValue.slice(noteMarker + "🔑".length).trim());
      feature = null;
      continue;
    }

    const notePrefix = ["📍", "🏷", "🔑"].find(prefix => trimmed.startsWith(prefix));
    if (file && notePrefix) {
      file.notes.push(trimmed.slice(notePrefix.length).trim());
      feature = null;
      continue;
    }

    if (trimmed.startsWith("↳") || /^[═─█-]+$/u.test(trimmed)) {
      feature = null;
      continue;
    }

    if (feature && /^\s{4,}\S/u.test(line)) feature.text += ` ${trimmed}`;
  }

  return layers;
}

function validateData(layers) {
  const folders = layers.flatMap(layer => layer.folders);
  const subs = folders.flatMap(folder => folder.subs);
  const files = subs.flatMap(subfolder => subfolder.files.map(file => ({ ...file, path: subfolder.path })));
  const features = files.flatMap(file => file.features);
  const assertSequence = (values, max, label) => {
    const ids = values.map(value => value.no);
    if (ids.length !== max || new Set(ids).size !== max || ids.some(id => id < 1 || id > max)) {
      throw new Error(`${label} IDs must be unique and span 001-${max}; found ${ids.length}`);
    }
  };

  const folderIds = folders.map(folder => toNumber(folder.num));
  if (folders.length !== 32 || JSON.stringify(folderIds) !== JSON.stringify(Array.from({ length: 32 }, (_, i) => i + 1))) {
    throw new Error(`Expected 32 unique folders; found ${folders.length}`);
  }
  if (subs.length !== 98) throw new Error(`Expected 98 folder entries including subfolders; found ${subs.length}`);
  assertSequence(files, 473, "File");
  assertSequence(features, 821, "Feature");
  if (files.filter(file => file.name === "index.ts").length !== 75 || files.filter(file => file.name !== "index.ts").length !== 398) {
    throw new Error("Planned source/index totals do not match 398 + 75");
  }

  const records = new Map(files.map(file => [file.no, file]));
  if (records.get(170)?.name !== "viral-lab.js" || records.get(172)?.name !== "digital-showcase-screen.tsx") {
    throw new Error("Showcase merge or viral-lab assignment is missing");
  }
  if (records.get(437)?.path !== "src/database/" || records.get(409)?.name !== "sovereign-constitution.ts") {
    throw new Error("Database move or sovereign filename is incorrect");
  }
  const showcaseFeatures = records.get(172).features.map(item => item.no);
  if (JSON.stringify(showcaseFeatures) !== JSON.stringify([282, 283, 284, 285, 286, 287, 292])) {
    throw new Error("Merged showcase feature assignment is incorrect");
  }

  const keys = new Set(files.map(item => item.path + item.name));
  for (const [oldKey, newKey] of Object.entries(keyMigrations)) {
    if (!oldKey || !keys.has(newKey)) throw new Error(`Invalid progress-key migration: ${oldKey} -> ${newKey}`);
  }

  return { folders, subs, files, features };
}

const plan = fs.readFileSync(planPath, "utf8");
const data = parsePlan(plan);
const totals = validateData(data);
const html = fs.readFileSync(trackerPath, "utf8");
const dataStart = html.indexOf("const DATA=");
const keyStart = html.indexOf("const KEY=");
if (dataStart < 0 || keyStart < 0 || keyStart <= dataStart) {
  throw new Error("Tracker DATA or KEY anchor was not found");
}

const newline = html.includes("\r\n") ? "\r\n" : "\n";
const updatedHtml = html.slice(0, dataStart)
  + `const DATA=${JSON.stringify(data)};${newline}`
  + `const KEY_MIGRATIONS=${JSON.stringify(keyMigrations)};${newline}`
  + html.slice(keyStart);
fs.writeFileSync(trackerPath, updatedHtml, "utf8");

console.log(`Rebuilt tracker DATA: ${totals.folders.length} folders, ${totals.subs.length} subfolders, ${totals.files.length} files, ${totals.features.length} features.`);
console.log(`Installed ${Object.keys(keyMigrations).length} progress-key migrations.`);

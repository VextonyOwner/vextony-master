const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const planPath = path.join(__dirname, "Vextony-Final-Plan-Organized.txt");
const trackerPath = path.join(__dirname, "Vextony-Progress-Tracker.html");
const bengaliDigits = "০১২৩৪৫৬৭৮৯";
const toNumber = value => Number(String(value).replace(/[০-৯]/g, digit => bengaliDigits.indexOf(digit)));
const toBengali = value => String(value).replace(/\d/g, digit => bengaliDigits[Number(digit)]);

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

function recalculatePlan(text) {
  const lines = text.split(/\r?\n/);
  const existingFolders = lines
    .map(line => line.match(/^\s*📁\s*ফোল্ডার\s+([০-৯]+)\s*│/u))
    .filter(Boolean)
    .map(match => toNumber(match[1]));
  const existingFiles = lines
    .map(line => line.match(/^\s*📄\s*ফাইল\s+([০-৯]+)\s*│/u))
    .filter(Boolean)
    .map(match => toNumber(match[1]));
  let nextFolderNumber = Math.max(0, ...existingFolders);
  let nextFileNumber = Math.max(0, ...existingFiles);
  let currentFolderNumber = null;
  const nextSubfolderNumber = new Map();

  for (let i = 0; i < lines.length; i++) {
    let match = lines[i].match(/^(\s*📁\s*ফোল্ডার\s+)([০-৯]+|AUTO)(\s*│)/u);
    if (match) {
      currentFolderNumber = match[2] === "AUTO" ? ++nextFolderNumber : toNumber(match[2]);
      nextSubfolderNumber.set(currentFolderNumber, 0);
      lines[i] = `${match[1]}${toBengali(currentFolderNumber).padStart(2, "০")}${match[3]}${lines[i].slice(match[0].length)}`;
      continue;
    }

    match = lines[i].match(/^(\s*📂\s*)([০-৯.]+|AUTO)(\s*│)/u);
    if (match && currentFolderNumber !== null) {
      if (match[2] === "AUTO") {
        const subNumber = nextSubfolderNumber.get(currentFolderNumber) ?? 0;
        lines[i] = `${match[1]}${toBengali(currentFolderNumber).padStart(2, "০")}.${toBengali(subNumber)}${match[3]}${lines[i].slice(match[0].length)}`;
        nextSubfolderNumber.set(currentFolderNumber, subNumber + 1);
      } else {
        const [parent, child] = match[2].split(".");
        if (toNumber(parent) !== currentFolderNumber) {
          throw new Error(`Subfolder ${match[2]} is under the wrong folder`);
        }
        const nextNumber = Math.max(nextSubfolderNumber.get(currentFolderNumber) ?? 0, toNumber(child) + 1);
        nextSubfolderNumber.set(currentFolderNumber, nextNumber);
      }
      continue;
    }

    match = lines[i].match(/^(\s*📄\s*ফাইল\s+)([০-৯]+|AUTO)(\s*│)/u);
    if (match && match[2] === "AUTO") {
      lines[i] = `${match[1]}${toBengali(++nextFileNumber).padStart(3, "০")}${match[3]}${lines[i].slice(match[0].length)}`;
    }
  }

  const folderStarts = [];
  for (let i = 0; i < lines.length; i++) {
    if (/^\s*📁\s*ফোল্ডার\s+[০-৯]+\s*│/u.test(lines[i])) folderStarts.push(i);
  }
  const folderStats = folderStarts.map((start, index) => {
    const end = folderStarts[index + 1] ?? lines.length;
    const header = lines[start].match(/^\s*📁\s*ফোল্ডার\s+([০-৯]+)\s*│\s*(.+)$/u);
    const block = lines.slice(start, end);
    const files = block
      .map(line => line.match(/^\s*📄\s*ফাইল\s+([০-৯]+)\s*│\s*(.+)$/u))
      .filter(Boolean)
      .map(match => match[2].trim().split(/\s+/)[0]);
    const indexCount = files.filter(name => name === "index.ts").length;
    const featureCount = block.filter(line => /^\s*#[০-৯]+\s+/u.test(line)).length;
    const subfolderCount = block.filter(line => /^\s*📂\s*[০-৯.]+\s*│/u.test(line)).length;
    const totalLines = block
      .map((line, offset) => line.trimStart().startsWith("মোট:") ? start + offset : -1)
      .filter(lineNumber => lineNumber >= 0);
    if (totalLines.length !== 1) throw new Error(`Expected one total line in folder ${header[1]}`);

    const fileCount = files.length - indexCount;
    const indent = lines[totalLines[0]].match(/^\s*/)[0];
    const indexSuffix = indexCount ? ` (+${toBengali(indexCount)}টি index.ts)` : "";
    lines[totalLines[0]] = `${indent}মোট: ${toBengali(subfolderCount)}টি ফোল্ডার · ${toBengali(fileCount)}টি ফাইল${indexSuffix} · ${toBengali(featureCount)}টি ফিচার/UI`;
    return {
      num: toNumber(header[1]),
      path: extractPath(header[2]),
      subfolderCount,
      fileCount,
      indexCount,
      featureCount
    };
  });

  const allFiles = lines
    .map(line => line.match(/^\s*📄\s*ফাইল\s+([০-৯]+)\s*│\s*(.+)$/u))
    .filter(Boolean)
    .map(match => match[2].trim().split(/\s+/)[0]);
  const allFeatures = lines.filter(line => /^\s*#[০-৯]+\s+/u.test(line)).length;
  const indexCount = allFiles.filter(name => name === "index.ts").length;
  const totalSubfolders = folderStats.reduce((sum, folder) => sum + folder.subfolderCount, 0);
  const summaryRows = [
    ["   • মূল ফোল্ডার", `   • মূল ফোল্ডার        : ${toBengali(folderStats.length)}টি`],
    ["   • মোট ফোল্ডার (সাব-সহ)", `   • মোট ফোল্ডার (সাব-সহ): ${toBengali(totalSubfolders)}টি`],
    ["   • মূল ফাইল", `   • মূল ফাইল           : ${toBengali(allFiles.length - indexCount)}টি`],
    ["   • নতুন index.ts", `   • নতুন index.ts       : ${toBengali(indexCount)}টি  (src/app/-এ নেই)`],
    ["   • মোট ফাইল (index-সহ)", `   • মোট ফাইল (index-সহ) : ${toBengali(allFiles.length)}টি`],
    ["   • মোট ফিচার/UI", `   • মোট ফিচার/UI       : ${toBengali(allFeatures)}টি  (#০০১ থেকে #${toBengali(allFeatures)})`]
  ];
  const summaryStart = lines.findIndex(line => line.includes("📊 এক নজরে"));
  const rulesStart = lines.findIndex(line => line.includes("🗺  সাজানোর নিয়ম"));
  if (summaryStart < 0 || rulesStart < 0) throw new Error("Plan summary section was not found");
  for (const [prefix, replacement] of summaryRows) {
    const rowIndex = lines.findIndex((line, index) => index > summaryStart && index < rulesStart && line.startsWith(prefix));
    if (rowIndex < 0) throw new Error(`Plan summary row was not found: ${prefix}`);
    lines[rowIndex] = replacement;
  }

  const tocStart = lines.findIndex(line => line.includes("📑 সূচিপত্র"));
  const treeStart = lines.findIndex(line => line.trim() === "vextony-master/");
  const tocRows = [];
  for (let i = tocStart + 1; i < treeStart; i++) {
    if (/^\s*(?:[০-৯]+|AUTO)\s+.+?\s+[০-৯]+\s+ফাইল\s+·\s*[০-৯]+\s+ফিচার$/u.test(lines[i])) tocRows.push(i);
  }
  if (tocRows.length !== folderStats.length) {
    throw new Error(`TOC has ${tocRows.length} folder rows; plan has ${folderStats.length}`);
  }
  tocRows.forEach((rowIndex, index) => {
    const match = lines[rowIndex].match(/^(\s*)(?:[০-৯]+|AUTO)\s+(.+?)\s+[০-৯]+\s+ফাইল\s+·\s*[০-৯]+\s+ফিচার$/u);
    const folder = folderStats[index];
    const label = match[2].trimEnd();
    if (extractPath(label) !== folder.path) {
      throw new Error(`TOC path ${extractPath(label)} does not match ${folder.path}`);
    }
    lines[rowIndex] = `${match[1]}${toBengali(folder.num).padStart(2, "০")}  ${label.padEnd(37)} ${toBengali(folder.fileCount).padStart(2, " ")} ফাইল · ${toBengali(folder.featureCount).padStart(3, " ")} ফিচার`;
  });

  const contentData = folderStats.find(folder => folder.path === "src/content-data/");
  if (contentData) {
    for (let i = 0; i < lines.length; i++) {
      lines[i] = lines[i].replace(
        /(src\/content-data\/ ফোল্ডারের\s*)[০-৯]+(টি)/u,
        `$1${toBengali(contentData.fileCount)}$2`
      );
    }
  }
  const unassigned = folderStats.find(folder => folder.path === "src/_unassigned/");
  if (unassigned) {
    for (let i = 0; i < lines.length; i++) {
      lines[i] = lines[i].replace(
        /(📂 _unassigned\/\s*\(অমীমাংসিত\s*)[০-৯]+(টি ফাইল\))/u,
        `$1${toBengali(unassigned.fileCount + unassigned.indexCount)}$2`
      );
    }
  }

  return lines.join(text.includes("\r\n") ? "\r\n" : "\n");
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
  const assertSequence = (ids, label) => {
    const max = ids.length ? Math.max(...ids) : 0;
    if (ids.length !== max || new Set(ids).size !== max || ids.some(id => id < 1 || id > max)) {
      throw new Error(`${label} IDs must be unique and gap-free; found ${ids.length}`);
    }
  };

  assertSequence(folders.map(folder => toNumber(folder.num)), "Folder");
  if (new Set(folders.map(folder => folder.path)).size !== folders.length) {
    throw new Error("Top-level folder paths must be unique");
  }
  for (const folder of folders) {
    folder.subs.forEach((subfolder, index) => {
      if (subfolder.num !== `${folder.num}.${toBengali(index)}`) {
        throw new Error(`Subfolder numbering is not continuous under ${folder.path}`);
      }
    });
  }
  assertSequence(files.map(file => file.no), "File");
  assertSequence(features.map(feature => feature.no), "Feature");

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
  const requiredIndexes = [
    "src/content-data/templates/index.ts",
    "src/content-data/templates/free-zone/index.ts",
    "src/content-data/templates/paid-zone/index.ts",
    "src/flagship-apps/index.ts"
  ];
  for (const indexPath of requiredIndexes) {
    if (!keys.has(indexPath) || !fs.existsSync(path.join(root, ...indexPath.split("/")))) {
      throw new Error(`Required folder index is missing from the plan or source tree: ${indexPath}`);
    }
  }

  return { folders, subs, files, features };
}

const originalPlan = fs.readFileSync(planPath, "utf8");
const plan = recalculatePlan(originalPlan);
const data = parsePlan(plan);
const totals = validateData(data);
if (plan !== originalPlan) fs.writeFileSync(planPath, plan, "utf8");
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

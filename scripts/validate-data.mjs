#!/usr/bin/env node
/**
 * Validates JSON/CSV consistency, clean HTTPS URLs (no UTM/ref params),
 * zero duplicate IDs, and local Markdown link targets inside this repo.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const errors = [];

function fail(msg) {
  errors.push(msg);
}

function parseCsvLines(text) {
  const rows = [];
  let current = "";
  let inQuotes = false;
  const cells = [];

  const pushCell = () => {
    cells.push(current);
    current = "";
  };

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') {
        current += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        current += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      pushCell();
    } else if (ch === "\n") {
      pushCell();
      if (cells.some((c) => c !== "")) rows.push([...cells]);
      cells.length = 0;
    } else if (ch !== "\r") {
      current += ch;
    }
  }
  if (current.length > 0 || cells.length > 0) {
    pushCell();
    if (cells.some((c) => c !== "")) rows.push([...cells]);
  }
  return rows;
}

function validateUrl(urlStr, label) {
  if (!urlStr) {
    fail(`${label}: missing URL`);
    return;
  }
  let parsed;
  try {
    parsed = new URL(urlStr);
  } catch {
    fail(`${label}: invalid URL "${urlStr}"`);
    return;
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    fail(`${label}: unsupported protocol "${parsed.protocol}" in "${urlStr}"`);
  }
  for (const key of parsed.searchParams.keys()) {
    if (/^(utm_|ref$|aff_id$|irclickid$|cjevent$|awc$)/i.test(key)) {
      fail(`${label}: tracking/referral param "${key}" forbidden in "${urlStr}"`);
    }
  }
}

function checkDataset(name, keyField, urlField) {
  const jsonPath = path.join(ROOT, "data", `${name}.json`);
  const csvPath = path.join(ROOT, "data", `${name}.csv`);

  if (!fs.existsSync(jsonPath)) {
    fail(`Missing ${jsonPath}`);
    return;
  }
  if (!fs.existsSync(csvPath)) {
    fail(`Missing ${csvPath}`);
    return;
  }

  const parsed = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
  const items = parsed.items;
  if (!Array.isArray(items) || items.length === 0) {
    fail(`${name}.json: items must be a non-empty array`);
    return;
  }
  if (parsed.total_count !== items.length) {
    fail(`${name}.json: total_count (${parsed.total_count}) != items.length (${items.length})`);
  }

  const seen = new Set();
  for (const item of items) {
    const id = item[keyField];
    if (!id) {
      fail(`${name}.json: entry missing "${keyField}"`);
    } else if (seen.has(id)) {
      fail(`${name}.json: duplicate "${keyField}" = "${id}"`);
    } else {
      seen.add(id);
    }
    validateUrl(item[urlField], `${name}.json[${id}].${urlField}`);
    if (item.waytoaff_url) {
      validateUrl(item.waytoaff_url, `${name}.json[${id}].waytoaff_url`);
    }
  }

  const csvRows = parseCsvLines(fs.readFileSync(csvPath, "utf8"));
  const header = csvRows[0] || [];
  const dataRows = csvRows.slice(1);
  if (dataRows.length !== items.length) {
    fail(`${name}.csv: row count (${dataRows.length}) != ${name}.json (${items.length})`);
  }
  for (let i = 0; i < dataRows.length; i++) {
    if (dataRows[i].length !== header.length) {
      fail(`${name}.csv line ${i + 2}: expected ${header.length} cols, got ${dataRows[i].length}`);
    }
  }
}

function checkMarkdown(fileName) {
  const filePath = path.join(ROOT, fileName);
  if (!fs.existsSync(filePath)) {
    fail(`Missing ${fileName}`);
    return;
  }
  const content = fs.readFileSync(filePath, "utf8");
  const linkRegex = /!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  let match;
  while ((match = linkRegex.exec(content)) !== null) {
    const target = match[1];
    if (target.startsWith("#") || target.startsWith("mailto:")) continue;
    if (/^https?:\/\//i.test(target)) {
      validateUrl(target, `${fileName}`);
    } else {
      const localPath = path.resolve(ROOT, target.split("#")[0]);
      if (!fs.existsSync(localPath)) {
        fail(`${fileName}: broken relative link "${target}"`);
      }
    }
  }

  const imgSrcRegex = /<img[^>]+src="([^"]+)"/gi;
  while ((match = imgSrcRegex.exec(content)) !== null) {
    const src = match[1];
    if (!/^https?:\/\//i.test(src)) {
      const localPath = path.resolve(ROOT, src);
      if (!fs.existsSync(localPath)) {
        fail(`${fileName}: missing image asset "${src}"`);
      }
    }
  }
}

checkDataset("affiliate-networks", "id", "official_website");
checkDataset("affiliate-agencies-top20", "slug", "official_website");
checkDataset("conferences-2026-2027", "slug", "official_website");
checkMarkdown("README.md");
checkMarkdown("README_CN.md");
checkMarkdown("CONTRIBUTING.md");

if (errors.length > 0) {
  console.error(`Validation failed with ${errors.length} error(s):`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log("All datasets, URLs, and Markdown references passed validation.");

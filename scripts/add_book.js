#!/usr/bin/env node
// Wires a finished book into the site: adds its <script> tag to index.html and its row (and ✔ in the "order of work" line) to README.md,
// and prints the commit message to use. It only edits text — run `node scripts/validate.js` and the check scripts afterwards.
//
// Usage:  node scripts/add_book.js <book id>         e.g.  node scripts/add_book.js colossians   |   node scripts/add_book.js bom-2nephi
// Files are read and written byte-for-byte (README.md and index.html use LF line endings in this repo).
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const id = process.argv[2];
if (!id) { console.error("usage: node scripts/add_book.js <book id>"); process.exit(2); }

global.window = {};
const dataDir = path.join(root, "data");
require(path.join(dataDir, "common.js"));
for (const f of fs.readdirSync(dataDir).sort()) if (/\.cards\.js$/.test(f) || /\.text\.js$/.test(f)) require(path.join(dataDir, f));
const B = window.BOOKS.find((b) => b.id === id);
if (!B) { console.error(`no book "${id}" in data/*.cards.js`); process.exit(1); }
const cards = window.CARDS.filter((c) => c.book === id).length;
const verses = Object.values(window.BIBLE_TEXT[id]).reduce((n, ch) => n + Object.keys(ch).length, 0);
const fmt = (n) => n.toLocaleString("en-US");
const isBom = !!B.series;
const setNo = isBom ? B.order - 66 : B.order;

// ── index.html: <script src="data/<id>.cards.js"> after the nearest earlier book of the same kind ──
const idxPath = path.join(root, "index.html");
let idx = fs.readFileSync(idxPath, "utf8");
const tag = `  <script src="data/${id}.cards.js"></script>`;
if (idx.includes(`data/${id}.cards.js`)) console.log("index.html: already wired");
else {
  const eol = idx.includes("\r\n") ? "\r\n" : "\n";
  const tags = [...idx.matchAll(/^  <script src="data\/([^"]+)\.cards\.js"><\/script>$/gm)].map((m) => ({ id: m[1], at: m.index + m[0].length }));
  const before = tags.filter((t) => { const b = window.BOOKS.find((x) => x.id === t.id); return b && !!b.series === isBom && b.order < B.order; })
    .sort((a, b) => window.BOOKS.find((x) => x.id === b.id).order - window.BOOKS.find((x) => x.id === a.id).order)[0];
  const at = before ? before.at : idx.indexOf(`  <script src="js/tts.js">`) - eol.length;
  idx = idx.slice(0, at) + eol + tag + idx.slice(at);
  fs.writeFileSync(idxPath, idx);
  console.log("index.html: added the script tag" + (before ? ` after ${before.id}` : ""));
}

// ── README.md: table row + ✔ in the "做書的次序" line ──
const rdPath = path.join(root, "README.md");
let rd = fs.readFileSync(rdPath, "utf8");
const eol = rd.includes("\r\n") ? "\r\n" : "\n";
const rowHead = isBom ? "| 摩爾門經第 " : "| 正典第 ";
const row = `${rowHead}${setNo} 卷 | ${B.zh} ${B.en} | ${cards} | ${B.chapters} 章／${fmt(verses)} 節 |`;
if (rd.includes(`| ${B.zh} ${B.en} |`)) console.log("README.md: row already present");
else {
  const lines = rd.split(eol);
  let last = -1;
  lines.forEach((l, i) => { if (l.startsWith(rowHead) && /^\| [^|]+ \| /.test(l)) last = i; });
  // insert after the last row of the same kind whose number is below ours (rows are in order, so: after the last row with a lower number)
  let at = -1;
  lines.forEach((l, i) => { const m = l.startsWith(rowHead) && /^\| [^|]*?(\d+) 卷 \|/.exec(l); if (m && +m[1] < setNo) at = i; });
  if (at < 0) at = last;
  if (at < 0) { console.error("README.md: could not find the table to add the row to — add it by hand:\n" + row); }
  else { lines.splice(at + 1, 0, row); rd = lines.join(eol); console.log("README.md: added the table row"); }
}
const ordRe = new RegExp(`^(做書的次序[^\\n]*?)${B.zh}(?! ✔)`, "m");
const lines2 = rd.split(eol);
let ticked = false;
for (let i = 0; i < lines2.length && !ticked; i++) {
  if (!lines2[i].startsWith("做書的次序")) continue;
  const inBomLine = lines2[i].includes("尼腓一書");
  if (inBomLine !== isBom) continue;
  if (lines2[i].includes(`${B.zh} ✔`)) { ticked = true; break; }
  if (lines2[i].includes(B.zh)) { lines2[i] = lines2[i].replace(B.zh, `${B.zh} ✔`); ticked = true; }
}
if (ticked) rd = lines2.join(eol);
fs.writeFileSync(rdPath, rd);
console.log(ticked ? "README.md: ticked the order-of-work line" : "README.md: (order-of-work line has no entry for this book — left alone)");

console.log(`\ncommit message: Add ${B.en} (${B.zh}): ${cards} cards, ${B.chapters} chapters / ${verses} verses`);

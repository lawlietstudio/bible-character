#!/usr/bin/env node
// Layout check: opens the site in headless Edge/Chrome (via the DevTools protocol), shows every card of a book at several card
// widths and in each language mode, and reports any card whose text is clipped (card body taller than its frame, or a line-clamped
// block that is cut off).
//
// Usage:  node scripts/check_overflow.js <book> [<book> …] [--port 5173] [--widths 260,340,410] [--modes both,zh,en]
// Needs the site served locally, e.g.  python -m http.server 5173 --bind 127.0.0.1   (or `preview_start bible-site`).
const { spawn } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf("--" + name); if (i < 0) return def; const v = args[i + 1]; args.splice(i, 2); return v; };
const port = opt("port", "5173");
const widths = opt("widths", "260,340,410").split(",").map(Number);
const modes = opt("modes", "both,zh,en").split(",");
const tol = Number(opt("tol", "6"));
const books = args;
if (!books.length) { console.error("usage: node scripts/check_overflow.js <book> [<book> …]"); process.exit(2); }

const browser = [
  process.env.BROWSER_EXE,
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
].find((p) => p && fs.existsSync(p));
if (!browser) { console.error("no Edge/Chrome found (set BROWSER_EXE)"); process.exit(2); }

const PAGE_JS = `((widths, modes, TOL) => {
  const out = [];
  const wraps = [...document.querySelectorAll(".card-wrap")];
  const probes = [".c-name", ".c-role", ".c-ribbon", ".move-name", ".move-desc", ".trait", ".c-quote"];
  for (const mode of modes) {
    document.body.dataset.lang = mode;
    for (const w of widths) {
      wraps.forEach((el) => { el.style.width = w + "px"; el.style.maxWidth = w + "px"; });
      void document.body.offsetHeight;
      for (const el of wraps) {
        const bad = [];
        const body = el.querySelector(".card-body");
        if (body && body.scrollHeight > body.clientHeight + TOL) bad.push("card-body +" + (body.scrollHeight - body.clientHeight) + "px");
        for (const sel of probes) {
          for (const n of el.querySelectorAll(sel)) {
            if (n.offsetParent === null) continue;
            const dh = n.scrollHeight - n.clientHeight, dw = n.scrollWidth - n.clientWidth;   // a few px of rounding is normal
            if (dh > TOL || dw > TOL) bad.push(sel + " (+" + dh + "h/+" + dw + "w)");
          }
        }
        if (bad.length) out.push({ id: el.dataset.id, mode, w, bad: [...new Set(bad)] });
      }
    }
  }
  return { cards: wraps.length, problems: out };
})(${JSON.stringify(widths)}, ${JSON.stringify(modes)}, ${tol})`;

const killTree = (proc) => {            // headless Edge/Chrome spawns many child processes; kill the whole tree
  try { if (process.platform === "win32") spawn("taskkill", ["/pid", String(proc.pid), "/T", "/F"], { stdio: "ignore" }); else killTree(proc); } catch { /* ignore */ }
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "ovf-"));
  const dbg = 9300 + Math.floor(Math.random() * 500);
  const proc = spawn(browser, ["--headless=new", "--disable-gpu", "--no-first-run", `--user-data-dir=${profile}`,
    `--remote-debugging-port=${dbg}`, "--window-size=1280,2000", "about:blank"], { stdio: "ignore" });
  let target;
  for (let i = 0; i < 60 && !target; i++) {
    await sleep(500);
    try { target = (await (await fetch(`http://127.0.0.1:${dbg}/json`)).json()).find((t) => t.type === "page"); } catch { /* not up yet */ }
  }
  if (!target) { killTree(proc); throw new Error("could not reach the browser's debugging port"); }
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  let id = 0; const pending = new Map();
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); } };
  const send = (method, params = {}) => new Promise((r) => { const n = ++id; pending.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
  await send("Page.enable");
  let bad = 0;
  await send("Page.navigate", { url: `http://127.0.0.1:${port}/?warm=1#cards/${books[0]}` });   // warm-up load: the first page of a session renders before the web fonts arrive
  await sleep(4000);
  for (const book of books) {
    let r, v;
    for (let attempt = 0; attempt < 3 && !(v && v.cards); attempt++) {     // the first page of a browser session can be slow to render
      await send("Page.navigate", { url: `http://127.0.0.1:${port}/?ovf=${Date.now()}#cards/${book}` });
      await sleep(3000);
      for (let i = 0; i < 90; i++) {                                     // up to ~45 s: a busy machine can be slow to load ~50 data files
        r = await send("Runtime.evaluate", { expression: PAGE_JS, returnByValue: true });
        v = r.result && r.result.result && r.result.result.value;
        if (v && v.cards) break;
        await sleep(500);
      }
    }
    if (!v || !v.cards) { console.log(`✗ ${book}: no cards rendered (is the server on :${port} and the book wired in index.html?)`); bad++; continue; }
    if (!v.problems.length) console.log(`✓ ${book}: ${v.cards} cards, no clipping at ${widths.join("/")}px in ${modes.join("/")}`);
    else {
      bad++;
      console.log(`✗ ${book}: ${v.problems.length} clipped case(s) in ${v.cards} cards`);
      for (const p of v.problems.slice(0, 40)) console.log(`   ${p.id}  ${p.mode} @${p.w}px  ${p.bad.join(", ")}`);
    }
  }
  ws.close(); killTree(proc);
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch { /* ignore */ }
  process.exit(bad ? 1 : 0);
}
main().catch((e) => { console.error(e.message); process.exit(2); });

#!/usr/bin/env node
// Reader check: opens the site in headless Edge/Chrome and, for each book given, visits every chapter of the reader (checks the number
// of verses on screen against the verse data, and that English-only books show their English line), then opens every card's detail
// view (checks the key-verse blocks) — and reports any JavaScript error raised along the way.
//
// Usage:  node scripts/check_reader.js <book> [<book> …] [--port 5173]
// Needs the site served locally, e.g.  python -m http.server 5173 --bind 127.0.0.1
const { spawn } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf("--" + name); if (i < 0) return def; const v = args[i + 1]; args.splice(i, 2); return v; };
const port = opt("port", "5173");
const books = args;
if (!books.length) { console.error("usage: node scripts/check_reader.js <book> [<book> …]"); process.exit(2); }
const browser = [
  process.env.BROWSER_EXE,
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
].find((p) => p && fs.existsSync(p));
if (!browser) { console.error("no Edge/Chrome found (set BROWSER_EXE)"); process.exit(2); }

const killTree = (proc) => {            // headless Edge/Chrome spawns many child processes; kill the whole tree
  try { if (process.platform === "win32") spawn("taskkill", ["/pid", String(proc.pid), "/T", "/F"], { stdio: "ignore" }); else killTree(proc); } catch { /* ignore */ }
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const READER_JS = (book) => `(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const B = window.BOOKS.find((b) => b.id === "${book}");
  const out = { chapters: 0, badChapters: [], enOnlyShown: null, cards: 0, badCards: [] };
  for (let ch = 1; ch <= B.chapters; ch++) {
    location.hash = "#read/${book}/" + ch;
    let n = 0;
    for (let i = 0; i < 40; i++) { await sleep(100); n = document.querySelectorAll("#app .v").length; if (n) break; }
    const want = Object.keys(window.BIBLE_TEXT["${book}"][ch] || {}).length;
    out.chapters++;
    if (n !== want) out.badChapters.push(ch + ": " + n + " shown, " + want + " expected");
    if (B.enOnly && ch === 1) {
      const ve = document.querySelector("#app .v .ve"), vz = document.querySelector("#app .v .vzs");
      out.enOnlyShown = !!ve && ve.offsetParent !== null && (!vz || vz.offsetParent === null);
    }
  }
  location.hash = "#cards/${book}";
  await sleep(600);
  for (const c of window.CARDS.filter((x) => x.book === "${book}")) {
    out.cards++;
    const el = document.querySelector('.card-wrap[data-id="' + c.id + '"]');
    if (!el) { out.badCards.push(c.id + ": card not found"); continue; }
    el.click();
    let m = null;
    for (let i = 0; i < 30; i++) { await sleep(100); m = document.querySelector(".modal-detail"); if (m) break; }
    if (!m) { out.badCards.push(c.id + ": detail did not open"); continue; }
    const blocks = m.querySelectorAll(".vblock").length;
    if (blocks !== c.keyVerses.length) out.badCards.push(c.id + ": " + blocks + " key-verse blocks, " + c.keyVerses.length + " expected");
    const close = document.querySelector(".modal-close, [data-act='close'], .modal .close");
    if (close) close.click(); else document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    await sleep(150);
  }
  return out;
})()`;

async function main() {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "rdr-"));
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
  let id = 0; const pending = new Map(); const errors = [];
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); }
    else if (d.method === "Runtime.exceptionThrown") errors.push(d.params.exceptionDetails.exception ? d.params.exceptionDetails.exception.description : d.params.exceptionDetails.text);
  };
  const send = (method, params = {}) => new Promise((r) => { const n = ++id; pending.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
  await send("Page.enable"); await send("Runtime.enable");
  let bad = 0;
  await send("Page.navigate", { url: `http://127.0.0.1:${port}/?warm=1#cards/${books[0]}` });   // warm-up load (cold first page)
  await sleep(4000);
  for (const book of books) {
    await send("Page.navigate", { url: `http://127.0.0.1:${port}/?rdr=${Date.now()}#cards/${book}` });
    for (let i = 0; i < 120; i++) {                                    // up to ~60 s on a busy machine
      await sleep(500);
      const ready = await send("Runtime.evaluate", { expression: "!!(window.BOOKS && window.BOOKS.length && document.querySelector('.card-wrap'))", returnByValue: true });
      if (ready.result && ready.result.result && ready.result.result.value) break;
    }
    const r = await send("Runtime.evaluate", { expression: READER_JS(book), awaitPromise: true, returnByValue: true, timeout: 120000 });
    const v = r.result && r.result.result && r.result.result.value;
    if (!v) { console.log(`✗ ${book}: could not run the check — ${JSON.stringify(r.result && (r.result.exceptionDetails || r.result.result)).slice(0, 200)}`); bad++; continue; }
    if (!Array.isArray(v.badChapters)) { console.log(`✗ ${book}: unexpected result ${JSON.stringify(r.result).slice(0, 300)}`); bad++; continue; }
    const problems = [...v.badChapters, ...v.badCards];
    if (v.enOnlyShown === false) problems.push("English-only book: English verse line not visible (or Chinese column still shown)");
    console.log(`${problems.length ? "✗" : "✓"} ${book}: ${v.chapters} chapters, ${v.cards} card details${v.enOnlyShown === null ? "" : ", English-only display " + (v.enOnlyShown ? "ok" : "BAD")}`);
    problems.slice(0, 30).forEach((p) => console.log("   " + p));
    if (problems.length) bad++;
  }
  if (errors.length) { console.log(`✗ ${errors.length} JavaScript error(s):`); [...new Set(errors)].slice(0, 8).forEach((e) => console.log("   " + String(e).split("\n")[0])); bad++; }
  ws.close(); killTree(proc);
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch { /* ignore */ }
  process.exit(bad ? 1 : 0);
}
main().catch((e) => { console.error(e.message); process.exit(2); });

#!/usr/bin/env node
// Usage: node align.cjs <repo-dir> [dist-dir] [--shots <folder>]   Serves the built page and measures the end of the page at 1280 and 380 px:
// Further reading, Related demos and the scripture footer must come after <main> in that order, the verse must be the last
// visible text, and the three blocks must share the content column of the page above them (left and right edges within
// 2 px of the column: the widest visible block inside <main>). Prints one line per finding and exits 1 on any failure.
const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');
const argv = process.argv.slice(2); const si = argv.indexOf('--shots'); const shots = si >= 0 ? path.resolve(argv[si + 1]) : null; if (si >= 0) argv.splice(si, 2);
const repo = path.resolve(argv[0]);
const dist = argv[1] ? path.resolve(argv[1]) : path.join(repo, 'dist');
if (shots) fs.mkdirSync(shots, { recursive: true });
const name = path.basename(repo).replace(/-copy$/, '');
const net = require('node:net');
// a port no other process holds right now (a fixed per-lab port collided with other servers on this busy machine)
const freePort = () => new Promise((res, rej) => { const srv = net.createServer(); srv.unref(); srv.on('error', rej); srv.listen(0, '127.0.0.1', () => { const { port } = srv.address(); srv.close(() => res(port)); }); });
const VERSE = 'So whether you eat or drink or whatever you do, do it all for the glory of God.';

(async () => {
  if (!fs.existsSync(path.join(dist, 'index.html'))) { console.log(`FAIL no build at ${dist}`); process.exit(1); }
  const port = await freePort();
  // A small static server for the build, at / and at /<name>/ (the Pages base): it does not depend on vite preview, so a test suite's own
  // preview server left running can never block it.
  const http = require('node:http');
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.wasm': 'application/wasm', '.zip': 'application/zip', '.txt': 'text/plain', '.ico': 'image/x-icon', '.py': 'text/plain', '.whl': 'application/octet-stream', '.data': 'application/octet-stream' };
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.startsWith(`/${name}/`)) p = p.slice(name.length + 1); else if (p === `/${name}`) p = '/';
    let f = path.join(dist, path.normalize(p).replace(/^([/\\])+/, ''));
    if (!f.startsWith(dist)) { res.writeHead(403); res.end(); return; }
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!fs.existsSync(f)) { res.writeHead(404); res.end('not found'); return; }
    res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  });
  await new Promise((r) => server.listen(port, '127.0.0.1', r));
  let log = '';
  const browser = await chromium.launch();
  let bad = 0;
  const fail = (m) => { bad += 1; console.log(`FAIL ${m}`); };
  try {
    let url = null;
    for (let i = 0; i < 360 && !url; i += 1) {   // up to 3 minutes: vite preview starts slowly on a loaded machine
      for (const u of [`http://localhost:${port}/${name}/`, `http://localhost:${port}/`]) {
        try { const r = await fetch(u); if (r.ok && (await r.text()).includes('<html')) { url = u; break; } } catch { /* not up yet */ }
      }
      if (!url) await new Promise((r) => setTimeout(r, 500));
    }
    if (!url) throw new Error(`no server: ${log.slice(0, 400)}`);
    for (const width of [1280, 380]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      await page.goto(url); await page.waitForTimeout(1500);
      const m = await page.evaluate((verse) => {
        const box = (el) => { if (!el) return null; const r = el.getBoundingClientRect(); return { left: Math.round(r.left), right: Math.round(r.right), top: Math.round(r.top + scrollY), width: Math.round(r.width) }; };
        const visible = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
        const main = document.querySelector('main');
        let column = null;
        if (main) {
          // the content column: the widest visible block among main's children and grandchildren (exhibit cards, panels)
          const cands = [...main.querySelectorAll(':scope > *, :scope > * > *')].filter((el) => visible(el) && getComputedStyle(el).position !== 'fixed' && getComputedStyle(el).position !== 'absolute');
          for (const el of cands) { const b = box(el); if (!column || b.width > column.width) column = b; }
        }
        const reading = document.querySelector('#further-reading');
        const related = document.querySelector('.related-demos');
        const footer = document.querySelector('footer.scripture-footer') || [...document.querySelectorAll('footer')].find((f) => f.textContent.includes(verse));
        // the last visible text node on the page
        let lastText = '';
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.textContent.trim() && n.parentElement && visible(n.parentElement) && !['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE'].includes(n.parentElement.tagName)) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
        let maxBottom = -1;
        while (walker.nextNode()) { const r = walker.currentNode.parentElement.getBoundingClientRect(); const b = r.bottom + scrollY; if (b >= maxBottom) { maxBottom = b; lastText = walker.currentNode.textContent.trim(); } }
        const after = (a, b) => !!(a && b && (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING));
        return {
          column, reading: box(reading), related: box(related), footer: box(footer),
          readingInMain: !!(main && reading && main.contains(reading)), relatedInMain: !!(main && related && main.contains(related)), footerInMain: !!(main && footer && main.contains(footer)),
          order: after(main, reading) && after(reading, related) && after(related, footer),
          lastText, scroll: document.documentElement.scrollWidth - innerWidth,
        };
      }, VERSE);
      if (shots) {   // the top of the page, and the end of the page from just above Further reading to the verse
        await page.screenshot({ path: path.join(shots, `${width}-top.png`) });
        const h = await page.evaluate(() => document.documentElement.scrollHeight);
        const from = Math.max(0, (m.reading ? m.reading.top : h - 1400) - 160);
        await page.screenshot({ path: path.join(shots, `${width}-bottom.png`), fullPage: true, clip: { x: 0, y: from, width, height: Math.min(2600, h - from) } });
      }
      const tag = `${width}px:`;
      if (!m.reading) fail(`${tag} no #further-reading`);
      if (!m.related) fail(`${tag} no .related-demos`);
      if (!m.footer) fail(`${tag} no scripture footer`);
      if (m.readingInMain || m.relatedInMain || m.footerInMain) fail(`${tag} Further reading, Related demos and the footer must sit outside <main>`);
      if (m.reading && m.related && m.footer && !m.order) fail(`${tag} order must be main, Further reading, Related demos, footer`);
      if (!m.lastText.includes('1 Corinthians 10:31')) fail(`${tag} the last visible text is "${m.lastText.slice(0, 80)}", not the verse`);
      if (m.scroll > 1) fail(`${tag} the page scrolls sideways by ${m.scroll} px`);
      if (m.column) {
        for (const [k, b] of [['Further reading', m.reading], ['Related demos', m.related], ['footer', m.footer]]) {
          if (!b) continue;
          if (Math.abs(b.left - m.column.left) > 2 || Math.abs(b.right - m.column.right) > 2) fail(`${tag} ${k} spans ${b.left}-${b.right}, the content column above spans ${m.column.left}-${m.column.right}`);
        }
      } else fail(`${tag} no <main> to measure the content column`);
      if (!bad) console.log(`ok ${tag} column ${m.column?.left}-${m.column?.right}; reading ${m.reading?.left}-${m.reading?.right}; related ${m.related?.left}-${m.related?.right}; footer ${m.footer?.left}-${m.footer?.right}; verse last`);
      await page.close();
    }
  } catch (e) { fail(String(e.message || e).slice(0, 300)); }
  finally { await browser.close(); server.close(); }
  process.exit(bad ? 1 : 0);
})();

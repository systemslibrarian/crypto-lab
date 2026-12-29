'use strict';
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { chromium } = require('../tools/node_modules/playwright');
const discovery = require('../tools/challenge-discovery.js');
const { readCards } = require('../tools/card-reader.js');
const ROOT = path.resolve(__dirname, '..');
const catalogCount = readCards(fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8')).cards.filter((card) => card.attr('data-format') !== 'learning-game').length;

// Explicit UI fixtures. They never change the real manifest or imply that any
// deployed lab has passed its live gate; report binding is tested separately.
const OWNERS = [
  { id: 'aes-modes', title: 'AES Modes', url: 'https://systemslibrarian.github.io/crypto-lab-aes-modes/', kind: 'Distinguish', level: 'Intermediate' },
  { id: 'hidden-bit', title: 'Hidden Bit', url: 'https://systemslibrarian.github.io/crypto-lab-hidden-bit/', kind: 'Distinguish', level: 'Advanced' },
  { id: 'mac-race', title: 'MAC Race', url: 'https://systemslibrarian.github.io/crypto-lab-mac-race/', kind: 'Forge', level: 'Intermediate' },
];
let server, browser, origin;
const pages = [];
const errors = [];

function catalogFixture(owners) {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const marker = /    var VERIFIED_CHALLENGES = [^\n]*;/g;
  assert.equal([...html.matchAll(marker)].length, 1, 'Run the real teach generator before browser tests.');
  return html.replace(marker, () => `    var VERIFIED_CHALLENGES = ${discovery.catalogScript(owners)};`);
}
function sectionFixture(file, id, content) {
  const html = fs.readFileSync(path.join(ROOT, file), 'utf8');
  const start = html.indexOf(`<section aria-labelledby="${id}">`);
  assert.ok(start >= 0);
  const tags = /<\/?section\b[^>]*>/g; tags.lastIndex = start;
  let depth = 0, end = -1;
  for (let match; (match = tags.exec(html));) {
    depth += match[0].startsWith('</') ? -1 : 1;
    if (depth === 0) { end = tags.lastIndex; break; }
  }
  assert.ok(end > start);
  const section = `<section aria-labelledby="${id}"><h2 id="${id}">Challenges</h2>${content}</section>`;
  return html.slice(0, start) + section + html.slice(end);
}

before(async () => {
  const empty = catalogFixture([]), populated = catalogFixture(OWNERS), teaching = sectionFixture('teach/index.html', 'challenges', discovery.kindSummary(OWNERS));
  server = http.createServer((request, response) => {
    const pathname = new URL(request.url, 'http://127.0.0.1').pathname;
    let body, relative;
    if (pathname === '/fixture-empty/') body = empty;
    else if (pathname === '/fixture-three/') body = populated;
    else if (pathname === '/fixture-teach/') body = teaching;
    else if (pathname.startsWith('/fixture-teach/')) relative = 'teach/' + pathname.slice('/fixture-teach/'.length);
    else relative = pathname.replace(/^\/fixture-(?:empty|three)\//, '/').replace(/^\//, '');
    if (body === undefined) {
      const filename = path.resolve(ROOT, relative || 'index.html');
      if (!filename.startsWith(ROOT + path.sep) || !/\.(?:js|css|html|svg|png|ico|woff2?)$/.test(filename) || !fs.existsSync(filename)) {
        response.writeHead(404); response.end('Fixture asset not found'); return;
      }
      body = fs.readFileSync(filename);
    }
    response.setHeader('Content-Type', pathname.endsWith('.js') ? 'text/javascript; charset=utf-8' : pathname.endsWith('.css') ? 'text/css; charset=utf-8' : 'text/html; charset=utf-8');
    response.end(body);
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  origin = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch();
});
after(async () => {
  await Promise.all(pages.map((page) => page.context().close()));
  if (browser) await browser.close();
  if (server) await new Promise((resolve) => server.close(resolve));
  assert.deepEqual(errors, [], 'The catalog/teaching scripts must not throw.');
});
async function pageAt(route, width = 1365) {
  const context = await browser.newContext({ viewport: { width, height: width < 500 ? 844 : 900 }, reducedMotion: 'reduce' });
  const page = await context.newPage(); pages.push(page);
  page.on('pageerror', (error) => errors.push(error.message));
  // Do not turn a filter test into a font/network availability test.
  await page.route('**/*', (route) => route.request().url().startsWith(origin) ? route.continue() : route.abort());
  await page.goto(origin + route, { waitUntil: 'load' }); return page;
}
async function visibleTitles(page) {
  return (await page.locator('.project-card:visible .project-title').allTextContents()).map((title) => title.trim()).sort();
}
async function noHorizontalOverflow(page) {
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true);
}

test('an empty verified set shows no legacy badge and its filter has an honest empty state', { timeout: 30000 }, async () => {
  const page = await pageAt('/fixture-empty/');
  assert.equal(await page.locator('.challenge-badge').count(), 0);
  assert.equal(await page.locator('#challenge-count').innerText(), '0');
  await page.getByRole('button', { name: 'Has a Challenge', exact: true }).click();
  assert.deepEqual(await visibleTitles(page), []);
  assert.match(await page.locator('#no-results').innerText(), /No verified Challenges have been added yet/);
  assert.equal(await page.locator('#challenge-filter').getAttribute('aria-pressed'), 'true');
  await page.locator('#results-clear').click();
  assert.equal(await page.locator('#challenge-filter').getAttribute('aria-pressed'), 'false');
  assert.match(await page.locator('.card-count-text').innerText(), new RegExp(`Showing ${catalogCount} of ${catalogCount}`));
  await noHorizontalOverflow(page);
});
test('verified-owner filtering composes with level, category and search and restores its URL state', { timeout: 30000 }, async () => {
  const page = await pageAt('/fixture-three/#challenge=1');
  assert.equal(await page.locator('.challenge-badge').count(), 3);
  assert.equal(await page.locator('#challenge-filter').getAttribute('aria-pressed'), 'true');
  assert.deepEqual(await visibleTitles(page), ['AES Modes', 'Hidden Bit', 'MAC Race']);
  await page.locator('.level-btn[data-level="advanced"]').click();
  assert.deepEqual(await visibleTitles(page), ['Hidden Bit']);
  await page.locator('.filter-chip[data-category="POST-QUANTUM"]').click();
  assert.deepEqual(await visibleTitles(page), []);
  await page.locator('.filter-chip[data-category=""]').click();
  await page.locator('.level-btn[data-level=""]').click();
  await page.locator('#demo-search').fill('MAC Race');
  assert.deepEqual(await visibleTitles(page), ['MAC Race']);
  assert.match(new URL(page.url()).hash, /challenge=1/);
  await page.reload({ waitUntil: 'load' });
  assert.deepEqual(await visibleTitles(page), ['MAC Race']);
  assert.equal(await page.locator('#challenge-filter').getAttribute('aria-pressed'), 'true');
  await page.locator('#results-clear').click();
  assert.doesNotMatch(new URL(page.url()).hash, /challenge=1/);
  assert.equal(await page.locator('#challenge-filter').getAttribute('aria-pressed'), 'false');
  await noHorizontalOverflow(page);
});
test('the mobile filter is reachable with the keyboard and the badge preserves the card title', { timeout: 30000 }, async () => {
  const page = await pageAt('/fixture-three/', 390);
  await page.locator('#filter-toggle').click();
  const control = page.getByRole('button', { name: 'Has a Challenge', exact: true });
  await control.focus(); await control.press('Space');
  assert.equal(await control.getAttribute('aria-pressed'), 'true');
  assert.deepEqual(await visibleTitles(page), ['AES Modes', 'Hidden Bit', 'MAC Race']);
  const hidden = page.locator('.project-card[href="https://systemslibrarian.github.io/crypto-lab-hidden-bit/"]');
  assert.equal((await hidden.locator('.project-title').innerText()).trim(), 'Hidden Bit');
  assert.equal(await hidden.locator('.challenge-badge [aria-hidden="true"]').innerText(), '🎯');
  assert.equal((await hidden.locator('.challenge-badge').innerText()).replace('🎯', '').trim(), 'Challenge');
  await noHorizontalOverflow(page);
});
test('the level and Challenge labels hold one place on every card at every column count', { timeout: 30000 }, async () => {
  /* AES Modes, Hidden Bit and MAC Race have kickers and titles of different
     lengths. The labels used to wrap with them, so they landed in different
     places from card to card. 1121px is the narrowest four-column card. */
  for (const width of [1365, 1121, 1024, 390, 320]) {
    const page = await pageAt('/fixture-three/#challenge=1', width);
    const spots = await page.locator('.project-card:visible').evaluateAll((cards) => cards.map((card) => {
      const box = card.getBoundingClientRect();
      const level = card.querySelector('.card-level').getBoundingClientRect();
      const challenge = card.querySelector('.challenge-badge').getBoundingClientRect();
      return { left: Math.round(level.left - box.left), levelTop: Math.round(level.top - box.top),
        right: Math.round(box.right - challenge.right), challengeTop: Math.round(challenge.top - box.top),
        gap: challenge.left - level.right };
    }));
    assert.equal(spots.length, 3);
    for (const spot of spots) {
      assert.ok(spot.gap >= 4, `${width}px: the two labels must not touch`);
      assert.equal(spot.left, spot.right, `${width}px: each label sits on its own edge of the card`);
      assert.equal(spot.levelTop, spot.challengeTop, `${width}px: both labels share one line`);
      assert.deepEqual([spot.left, spot.levelTop], [spots[0].left, spots[0].levelTop], `${width}px: the labels must not move from card to card`);
    }
  }
});
test('path cards line up after a search that hid them is cleared, and no card draws a line above its arrow', { timeout: 30000 }, async () => {
  const page = await pageAt('/fixture-three/#q=KDF%20Chain');
  assert.equal(await page.locator('#path-band-grid').isVisible(), false, 'a search link must open with the path cards hidden');
  // The page measures the cards again once its fonts settle, still hidden here.
  await page.evaluate(() => document.fonts.ready);
  await page.locator('#results-clear').click();
  assert.equal(await page.locator('#path-band-grid').isVisible(), true);
  const rows = await page.locator('#path-band-grid > li').evaluateAll((cards) => {
    const byTop = {};
    cards.forEach((card) => {
      const top = Math.round(card.getBoundingClientRect().top);
      (byTop[top] = byTop[top] || []).push(card.querySelector('.path-band-meta').getBoundingClientRect().top - top);
    });
    return Object.values(byTop);
  });
  assert.ok(rows.some((row) => row.length > 1), 'the check needs cards side by side');
  for (const row of rows) assert.ok(Math.max(...row) - Math.min(...row) <= 1.5, 'the steps lines in a row must share a height');
  assert.deepEqual(await page.locator('.project-card .arrow').evaluateAll((arrows) => [...new Set(arrows.map((arrow) => getComputedStyle(arrow).borderTopWidth))]), ['0px']);
});
test('teaching names each kind of the supplied owners and links to its list on the Challenges page', { timeout: 30000 }, async () => {
  for (const width of [1365, 390]) {
    const page = await pageAt('/fixture-teach/', width);
    const items = page.locator('section[aria-labelledby="challenges"] li');
    assert.deepEqual(await items.evaluateAll((all) => all.map((item) => [item.id, item.querySelector('a').getAttribute('href')])), [
      ['challenge-kind-distinguish', '../challenges/#challenge-kind-distinguish'],
      ['challenge-kind-forge', '../challenges/#challenge-kind-forge'],
    ]);
    assert.match(await items.first().innerText(), /^Distinguish \(2\)/);
    await noHorizontalOverflow(page);
  }
});

/* The real generated page, against the real verified set. */
const verified = discovery.readDiscovery(ROOT).owners;
test('the Challenges page lists every verified owner once, and every link opens its Challenge', { timeout: 30000 }, async () => {
  for (const width of [1365, 390, 320]) {
    const page = await pageAt('/challenges/index.html', width);
    const links = await page.locator('.t-challenge-links a').evaluateAll((all) => all.map((link) => link.href));
    assert.deepEqual([...links].sort(), verified.map((lab) => `${lab.url}#challenge`).sort());
    const start = await page.locator('.ch-start a').evaluateAll((all) => all.map((link) => link.href));
    assert.ok(start.length > 0 && start.every((href) => links.includes(href)), 'Start here may only use listed Challenges');
    assert.equal(await page.locator('.clh-nav a[aria-current="page"]').textContent(), 'Challenges');
    await noHorizontalOverflow(page);
  }
});
test('the level filter shows only that level, and a link to a hidden kind brings it back', { timeout: 30000 }, async () => {
  const page = await pageAt('/challenges/index.html');
  const shown = () => page.locator('.t-challenge-links li:visible .t-tag').allTextContents();
  await page.getByRole('button', { name: /^Beginner/ }).press('Enter');
  const beginners = verified.filter((lab) => lab.level === 'Beginner');
  assert.deepEqual(await shown(), beginners.map(() => 'Beginner'));
  assert.match(await page.locator('[data-level-status]').textContent(), new RegExp(`Showing ${beginners.length} Beginner`));
  const empty = await page.locator('.t-challenge-group').evaluateAll((all) => all.filter((group) => group.hidden).map((group) => group.getAttribute('aria-labelledby')));
  assert.ok(empty.length > 0, 'this check needs a kind with no Beginner Challenge');
  await page.locator(`.t-toc a[href="#${empty[0]}"]`).click();
  await page.locator(`#${empty[0]}`).waitFor({ state: 'visible' });
  assert.equal((await shown()).length, verified.length);
});
test('the header links never run under the search field at any width that shows them', { timeout: 30000 }, async () => {
  for (const width of [1280, 1100, 1024, 981, 901]) {
    const page = await pageAt('/challenges/index.html', width);
    const box = await page.evaluate(() => ({ nav: document.querySelector('.clh-nav a:last-child').getBoundingClientRect().right, search: document.querySelector('.clh-search').getBoundingClientRect() }));
    assert.ok(box.nav <= box.search.left, `${width}px: the last link ends at ${box.nav}, the search field starts at ${box.search.left}`);
    assert.ok(box.search.width >= 100, `${width}px: the search field is still usable`);
    await noHorizontalOverflow(page);
  }
});
test('without script the whole list shows and the filter that needs script does not', { timeout: 30000 }, async () => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage(); pages.push(page);
  await page.goto(origin + '/challenges/index.html');
  assert.equal(await page.locator('.ch-filter').isVisible(), false);
  assert.equal(await page.locator('.t-challenge-links li:visible').count(), verified.length);
});

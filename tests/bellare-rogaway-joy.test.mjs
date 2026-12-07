import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
import {entries as brEntries} from '../learn/bellare-rogaway/chapters.mjs';
import {renderReadingPath as renderBR} from '../learn/bellare-rogaway/build.mjs';
import {entries as joyEntries} from '../learn/joy-of-cryptography/chapters.mjs';
import {renderReadingPath as renderJoy} from '../learn/joy-of-cryptography/build.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const catalogText = fs.readFileSync(path.join(root, 'CATALOG.md'), 'utf8');
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const books = [
  {slug: 'bellare-rogaway', entries: brEntries, render: renderBR, storageKey: 'crypto-lab-bellare-rogaway-progress-v1', report: 'BELLARE-ROGAWAY-GAP-CHECK-2026-12-07.md'},
  {slug: 'joy-of-cryptography', entries: joyEntries, render: renderJoy, storageKey: 'crypto-lab-joy-of-cryptography-progress-v1', report: 'JOY-OF-CRYPTOGRAPHY-GAP-CHECK-2026-12-07.md'}
];
const pageOf = slug => fs.readFileSync(path.join(root, 'learn', slug, 'index.html'), 'utf8');

test('Bellare–Rogaway follows the 2005 notes: 15 chapters, two appendices, and only the unwritten chapters are supplementary', () => {
  assert.deepEqual(brEntries.map(entry => entry.chapter), [...Array.from({length:15}, (_, i) => i + 1), 'A', 'B']);
  const supplementary = brEntries.filter(entry => entry.coverage === 'supplement').map(entry => entry.chapter);
  assert.deepEqual(supplementary, [8, 13, 14], 'exactly the chapters the notes leave unwritten');
  for (const n of [8, 13, 14]) assert.ok(brEntries[n - 1].draftNote?.trim(), `chapter ${n} says it is unwritten`);
  for (const n of [8, 13]) assert.match(brEntries[n - 1].slides, /^https:\/\/cseweb\.ucsd\.edu\/~mihir\/cse207\/slides\/s-(ae|kd)\.pdf$/);
  const pages = brEntries.map(entry => entry.page);
  assert.deepEqual(pages, [...pages].sort((a, b) => a - b), 'printed pages increase in book order');
  assert.deepEqual([pages[0], pages[7], pages[12], pages[13], pages[15], pages[16]], [7, 177, 257, 259, 273, 275], 'start pages read from the notes');
  assert.match(brEntries[3].sections, /4\.9/, 'the switching lemma is cited where Chapter 4 states it');
  assert.match(brEntries[15].bookTitle, /Birthday/);
});

test('Joy of Cryptography follows the online edition’s 20 chapters, six parts and two appendices', () => {
  assert.deepEqual(joyEntries.filter(entry => entry.kind === 'chapter').map(entry => entry.chapter), Array.from({length:20}, (_, i) => i + 1));
  assert.deepEqual(joyEntries.map(entry => entry.path), ['otp', 'provsec', 'ss', 'comp', 'prg', 'prf', 'prp', 'cpa', 'cca', 'crhf', 'uhf', 'ro', 'ke', 'pke', 'rsa', 'sig', 'msg', 'ake', 'zk', 'pq', 'math-review', 'fields']);
  const partSizes = ['Unconditional cryptography', 'Pseudorandomness', 'Symmetric-key encryption', 'Hashing', 'Asymmetric-key cryptography', 'Advanced topics', 'Appendix'].map(part => joyEntries.filter(entry => entry.part === part).length);
  assert.deepEqual(partSizes, [3, 4, 2, 3, 4, 4, 2]);
  assert.deepEqual(joyEntries.filter(entry => entry.optional).map(entry => entry.chapter), [3, 11], 'the two chapters the book stars');
  assert.deepEqual(joyEntries.filter(entry => entry.draft === null).map(entry => entry.path), ['ro', 'msg', 'ake', 'zk', 'pq', 'fields'], 'chapters with no draft heading');
  assert.equal(joyEntries[0].draft, 'Chapter 1');
  assert.equal(joyEntries[20].draft, 'Chapter 0');
  assert.ok(joyEntries.every(entry => !Object.hasOwn(entry, 'slides') && entry.coverage !== 'supplement'), 'no supplementary stops: every chapter has text');
});

for (const book of books) {
  test(`${book.slug}: every stop is complete, catalogued and matches the generated page`, () => {
    for (const entry of book.entries) {
      for (const field of ['bookTitle', 'title', 'sections', 'predict', 'try', 'reflect', 'limit']) assert.ok(entry[field]?.trim(), `${entry.id}: ${field}`);
      assert.ok(entry.labs.length, `${entry.id}: at least one connection`);
      for (const lab of entry.labs) {
        assert.ok(catalogText.includes('[`' + lab.slug + '`]('), `${entry.id}: ${lab.slug} is catalogued`);
        assert.ok(lab.note?.trim(), `${entry.id}: ${lab.slug} explains its scope`);
        assert.ok(['direct', 'modern', 'intro', 'supplement'].includes(lab.coverage));
      }
      if (entry.game !== undefined) assert.ok(entry.game.trim(), `${entry.id}: a game line is never empty`);
    }
    assert.equal(pageOf(book.slug), book.render().html, 'generated page matches current activities and catalog');
  });

  test(`${book.slug}: the static page holds every activity and working links before JavaScript runs`, () => {
    const output = pageOf(book.slug);
    const n = book.entries.length;
    assert.equal([...output.matchAll(/<article class="panel chapter"/g)].length, n);
    for (const entry of book.entries) {
      assert.ok(output.includes(`id="${entry.id}"`));
      for (const field of ['predict', 'try', 'reflect', 'limit']) assert.ok(output.includes(esc(entry[field])), `${entry.id}: ${field}`);
      assert.match(output, new RegExp(`href="#${entry.id}"`), `${entry.id}: contents link`);
      assert.match(output, new RegExp(`data-entry="${entry.id}" disabled`), 'progress starts disabled without JavaScript');
      const article = output.slice(output.indexOf(`id="${entry.id}"`), output.indexOf('</article>', output.indexOf(`id="${entry.id}"`)));
      assert.equal(article.includes('<strong>Security game:</strong>'), entry.game !== undefined, `${entry.id}: game line present only when declared`);
    }
    assert.match(output, /id="reader-controls" hidden/);
    assert.match(output, new RegExp(`<p id="results" role="status" aria-live="polite">${n} study stops</p>`));
    assert.match(output, new RegExp(`<noscript>[\\s\\S]*All ${n} study stops`));
    assert.match(output, /No author (?:or publisher )?endorsement is implied/);
    assert.match(output, /are reproduced(?:, adapted)? or rehosted/);
    assert.ok(output.includes(`blob/main/audits/${book.report}"`), 'links its own gap report');
    assert.match(output, /blob\/main\/CATALOG\.md/);
    assert.match(output, new RegExp(`tree/main/learn/${book.slug}"`));
    assert.match(output, /1 Corinthians 10:31/);
    assert.ok(fs.existsSync(path.join(root, 'audits', book.report)), 'the linked gap report exists');
    const ids = [...output.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    assert.equal(new Set(ids).size, ids.length, 'no duplicate IDs');
    for (const [, id] of output.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(id), `anchor ${id} resolves`);
    for (const [, url] of output.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(https?:|#)/.test(url)) continue;
      assert.ok(fs.existsSync(path.resolve(root, 'learn', book.slug, url.split('#')[0])), `local resource ${url} exists`);
    }
    for (const other of ['understanding-cryptography', 'modern-cryptography', 'boneh-shoup', 'bellare-rogaway', 'joy-of-cryptography']) {
      if (other !== book.slug) assert.match(output, new RegExp(`<nav class="topbar"[^]*?href="\\.\\./${other}/"[^]*?</nav>`), `top bar links ${other}`);
    }
  });

  test(`${book.slug}: titles and URLs come from the catalog, and an uncatalogued lab is refused`, () => {
    const first = book.entries[0].labs[0].slug;
    const pattern = new RegExp('(^### )([^\\n]+)(\\r?\\n\\r?\\n\\[\\x60' + first + '\\x60\\]\\()(https:\\/\\/[^)]+)(\\))', 'm');
    assert.ok(pattern.test(catalogText), 'fixture finds the lab block');
    const changed = catalogText.replace(pattern, '$1Catalog-only test title$3https://example.test/catalog-sourced/$5');
    assert.ok(book.render(book.entries, changed).html.includes('<a href="https://example.test/catalog-sourced/">Catalog-only test title</a>'));
    const uncatalogued = structuredClone(book.entries);
    uncatalogued[1].labs[0].slug = 'crypto-lab-not-in-the-catalog';
    assert.throws(() => book.render(uncatalogued, catalogText), /Missing catalog lab: crypto-lab-not-in-the-catalog/);
    const reordered = structuredClone(book.entries);
    [reordered[1], reordered[2]] = [reordered[2], reordered[1]];
    assert.throws(() => book.render(reordered, catalogText), /must contain chapters/);
  });
}

test('the generators refuse the specific mistakes each book invites', () => {
  const written = structuredClone(brEntries);
  written[6].coverage = 'supplement';
  assert.throws(() => renderBR(written, catalogText), /only the chapters the notes leave unwritten/);
  const pretended = structuredClone(brEntries);
  pretended[7].coverage = 'direct';
  assert.throws(() => renderBR(pretended, catalogText), /only the chapters the notes leave unwritten/);
  const silent = structuredClone(brEntries);
  delete silent[12].draftNote;
  assert.throws(() => renderBR(silent, catalogText), /must say so/);
  const offsite = structuredClone(brEntries);
  offsite[7].slides = 'https://example.test/ae.pdf';
  assert.throws(() => renderBR(offsite, catalogText), /author-hosted/);
  const wrongPart = structuredClone(joyEntries);
  wrongPart[3].part = 'Unconditional cryptography';
  assert.throws(() => renderJoy(wrongPart, catalogText), /belongs to the book’s part/);
  const wrongPath = structuredClone(joyEntries);
  wrongPath[5].path = 'prp';
  assert.throws(() => renderJoy(wrongPath, catalogText), /online-edition page must be prf/);
  const vagueDraft = structuredClone(joyEntries);
  vagueDraft[4].draft = 'about the same';
  assert.throws(() => renderJoy(vagueDraft, catalogText), /2021-draft equivalent/);
});

test('Joy of Cryptography shows each stop’s 2021-draft equivalent and the full crosswalk', () => {
  const output = pageOf('joy-of-cryptography');
  assert.equal([...output.matchAll(/<p class="small draft-equivalent">/g)].length, joyEntries.length);
  assert.equal([...output.matchAll(/<table class="crosswalk">[\s\S]*?<\/table>/g)].length, 1);
  const rows = [...output.match(/<tbody>([\s\S]*?)<\/tbody>/)[1].matchAll(/<tr>/g)].length;
  assert.equal(rows, joyEntries.length);
  assert.match(output, /creativecommons\.org\/licenses\/by-nc-nd\/4\.0\//);
  for (const entry of joyEntries) assert.ok(output.includes(`href="https://joyofcryptography.com/${entry.path}/"`), `${entry.id} links its online chapter`);
});

test('Bellare–Rogaway links each stop to its printed page in the author-hosted PDF', () => {
  const output = pageOf('bellare-rogaway');
  for (const entry of brEntries) assert.ok(output.includes(`main.pdf#page=${entry.page}"`), `${entry.id} links page ${entry.page}`);
  assert.equal([...output.matchAll(/<p class="notice draft-note">/g)].length, 3);
});

// A small DOM boundary runs the shipped reader script without a browser.
function reader(book, {saved = '[]', storageFails = false, hash = ''} = {}) {
  function element(data = {}) {
    const listeners = new Map();
    return {
      value:'', hidden:false, disabled:true, checked:false, textContent:'', dataset:{}, ...data,
      addEventListener(type, callback) { listeners.set(type, [...(listeners.get(type) || []), callback]); },
      fire(type) { for (const callback of listeners.get(type) || []) callback(); }
    };
  }
  const nodes = new Map(['search', 'part', 'coverage', 'clear', 'clear-progress', 'reader-controls', 'results', 'empty', 'progress', 'storage-note'].map(id => [id, element()]));
  nodes.get('part').value = nodes.get('coverage').value = 'all';
  const cards = book.entries.map(entry => element({
    id:entry.id,
    dataset:{chapter:String(entry.chapter), sections:entry.sections, part:entry.part, coverage:entry.coverage},
    textContent:[entry.bookTitle, entry.title, entry.sections, entry.predict, entry.try, entry.reflect, entry.limit, ...entry.labs.map(lab => lab.note)].join(' '),
    classList:{contains:name => name === 'chapter'},
    scrollIntoView() { this.scrolled = true; }
  }));
  for (const card of cards) nodes.set(card.id, card);
  const boxes = book.entries.map(entry => element({dataset:{entry:entry.id}}));
  const links = book.entries.map(entry => element({getAttribute:() => `#${entry.id}`}));
  const writes = [];
  const context = {
    document:{getElementById:id => nodes.get(id) || null, querySelectorAll:selector => ({'.chapter':cards, 'input[data-entry]':boxes, 'a[href^="#"]':links}[selector] || [])},
    window:element(),
    location:{hash},
    localStorage:{
      getItem() { if (storageFails) throw new Error('Storage denied'); return saved; },
      setItem(key, value) { if (storageFails) throw new Error('Storage denied'); writes.push({key, value}); }
    }
  };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'learn', book.slug, 'app.mjs'), 'utf8'), context);
  const search = value => { nodes.get('search').value = value; nodes.get('search').fire('input'); return cards.filter(card => !card.hidden).map(card => card.id); };
  return {nodes, cards, boxes, writes, search};
}

test('Bellare–Rogaway search treats chapter, appendix and section numbers exactly', () => {
  const ui = reader(books[0]);
  assert.deepEqual(ui.search('chapter 1'), ['chapter-1'], 'chapter 1 does not match 10–15');
  assert.deepEqual(ui.search('ch 05'), ['chapter-5']);
  assert.deepEqual(ui.search('appendix a'), ['appendix-a']);
  assert.deepEqual(ui.search('App. B'), ['appendix-b']);
  assert.deepEqual(ui.search('§4.10'), ['chapter-4']);
  assert.deepEqual(ui.search('§4.9'), ['chapter-4', 'appendix-a'], 'Appendix A names §4.9 among the sections that use it');
  assert.deepEqual(ui.search('section 3.4'), ['chapter-3'], 'a section matches itself and its subsections only');
  assert.ok(ui.search('switching').includes('chapter-4'));
  ui.nodes.get('search').value = '';
  ui.nodes.get('coverage').value = 'supplement';
  ui.nodes.get('coverage').fire('input');
  assert.deepEqual(ui.cards.filter(card => !card.hidden).map(card => card.id), ['chapter-8', 'chapter-13', 'chapter-14']);
  ui.nodes.get('part').value = 'Appendices';
  ui.nodes.get('part').fire('input');
  assert.equal(ui.nodes.get('empty').hidden, false, 'filters compose to an empty result');
  ui.nodes.get('clear').fire('click');
  assert.equal(ui.cards.filter(card => !card.hidden).length, brEntries.length);
});

test('Joy of Cryptography search finds appendix sections and composes with the book’s parts', () => {
  const ui = reader(books[1]);
  assert.deepEqual(ui.search('chapter 2'), ['chapter-2'], 'chapter 2 does not match 20');
  assert.deepEqual(ui.search('section A.3'), ['appendix-math']);
  assert.deepEqual(ui.search('§7.4.2'), ['chapter-7']);
  ui.nodes.get('search').value = '';
  ui.nodes.get('part').value = 'Hashing';
  ui.nodes.get('part').fire('input');
  assert.deepEqual(ui.cards.filter(card => !card.hidden).map(card => card.id), ['chapter-10', 'chapter-11', 'chapter-12']);
  ui.nodes.get('coverage').value = 'intro';
  ui.nodes.get('coverage').fire('input');
  assert.deepEqual(ui.cards.filter(card => !card.hidden).map(card => card.id), ['chapter-12']);
});

for (const book of books) {
  test(`${book.slug}: progress uses its own key, ignores unknown IDs and survives unavailable storage`, () => {
    const ui = reader(book, {saved: JSON.stringify([book.entries[1].id, 'chapter-99', 7, null])});
    assert.equal(ui.nodes.get('progress').textContent, `1 of ${book.entries.length} explored`);
    assert.equal(ui.boxes[1].checked, true);
    assert.equal(ui.boxes[0].disabled, false, 'JavaScript enables the checkboxes');
    ui.boxes[0].checked = true;
    ui.boxes[0].fire('change');
    assert.equal(ui.writes.at(-1).key, book.storageKey);
    assert.deepEqual(JSON.parse(ui.writes.at(-1).value).sort(), [book.entries[0].id, book.entries[1].id].sort());
    ui.nodes.get('clear-progress').fire('click');
    assert.deepEqual(JSON.parse(ui.writes.at(-1).value), []);
    const malformed = reader(book, {saved: '{bad-json'});
    assert.equal(malformed.nodes.get('progress').textContent, `0 of ${book.entries.length} explored`);
    const denied = reader(book, {storageFails: true});
    denied.boxes[2].checked = true;
    denied.boxes[2].fire('change');
    assert.equal(denied.nodes.get('progress').textContent, `1 of ${book.entries.length} explored`);
    assert.equal(denied.nodes.get('storage-note').textContent, 'Progress is available for this visit only.');
  });
}

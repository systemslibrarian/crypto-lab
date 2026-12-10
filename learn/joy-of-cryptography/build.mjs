import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {entries as defaultEntries} from './chapters.mjs';
import {createRequire} from 'node:module';
import {crossLinkHtml} from '../shared/cross-links.mjs';
const siteHeader = createRequire(import.meta.url)('../../tools/site-header.js');
const HEADER_FILE = 'learn/joy-of-cryptography/index.html';

const dir = path.dirname(fileURLToPath(import.meta.url));
// One renderer serves the CLI and the test suite, so the tests can feed it a
// changed catalog without spawning a child process.
export function renderReadingPath(entries = defaultEntries, catalogText = fs.readFileSync(path.join(dir, '../../CATALOG.md'), 'utf8')) {
const labSection = catalogText.split(/^## Labs\s*$/m)[1];
if (!labSection) throw new Error('CATALOG.md is missing its per-lab section.');
const catalog = new Map();
for (const match of labSection.matchAll(/^### (.+)\r?\n\r?\n\[`(crypto-lab-[a-z0-9-]+)`\]\((https:\/\/[^\s)]+)\)/gm)) {
  const [, title, slug, href] = match;
  if (catalog.has(slug)) throw new Error(`Duplicate catalog slug: ${slug}`);
  catalog.set(slug, {title, href});
}
if (!catalog.size) throw new Error('No per-lab entries found in CATALOG.md.');

const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const labels = {direct:'Direct connection', modern:'Modern counterpart', intro:'Introductory bridge'};
// The book's own parts, in its order.
const parts = ['Unconditional cryptography', 'Pseudorandomness', 'Symmetric-key encryption', 'Hashing', 'Asymmetric-key cryptography', 'Advanced topics', 'Appendix'];
const site = 'https://joyofcryptography.com/';
const chapterUrl = entry => `${site}${entry.path}/`;
const draftPdf = 'https://joyofcryptography.com/pdf/book.pdf';
const licence = 'https://creativecommons.org/licenses/by-nc-nd/4.0/';
const sourceRepository = 'https://github.com/systemslibrarian/crypto-lab';
const branch = 'main';
const report = `${sourceRepository}/blob/${branch}/audits/JOY-OF-CRYPTOGRAPHY-GAP-CHECK-2026-12-07.md`;
const expectedIds = [...Array.from({length:20}, (_, i) => `chapter-${i + 1}`), 'appendix-math', 'appendix-fields'];
const expectedPaths = ['otp', 'provsec', 'ss', 'comp', 'prg', 'prf', 'prp', 'cpa', 'cca', 'crhf', 'uhf', 'ro', 'ke', 'pke', 'rsa', 'sig', 'msg', 'ake', 'zk', 'pq', 'math-review', 'fields'];
// The book's own part boundaries: chapters 1–3, 4–7, 8–9, 10–12, 13–16, 17–20, then the appendix.
const partOf = index => parts[[3, 7, 9, 12, 16, 20, 22].findIndex(end => index < end)];

if (!Array.isArray(entries) || entries.length !== expectedIds.length || entries.some((entry, i) => entry.id !== expectedIds[i])) {
  throw new Error('The Joy of Cryptography path must contain chapters 1–20 and its two appendices, in the online edition’s order.');
}
for (const [index, entry] of entries.entries()) {
  const appendix = entry.id.startsWith('appendix-');
  if (entry.kind !== (appendix ? 'appendix' : 'chapter')) throw new Error(`Incorrect entry kind for ${entry.id}.`);
  if (appendix ? !['A', 'B'].includes(entry.chapter) : entry.chapter !== Number(entry.id.slice(8))) throw new Error(`Incorrect chapter identifier for ${entry.id}.`);
  if (entry.path !== expectedPaths[index]) throw new Error(`${entry.id}: its online-edition page must be ${expectedPaths[index]}.`);
  if (entry.part !== partOf(index)) throw new Error(`${entry.id}: belongs to the book’s part “${partOf(index)}”.`);
  if (!Object.hasOwn(labels, entry.coverage)) throw new Error(`Invalid connection type for ${entry.id}.`);
  for (const field of ['bookTitle', 'title', 'sections', 'predict', 'try', 'reflect', 'limit']) {
    if (typeof entry[field] !== 'string' || !entry[field].trim()) throw new Error(`Missing ${field} for ${entry.id}.`);
  }
  if (entry.draft !== null && (typeof entry.draft !== 'string' || !/^(Chapter|Chapters|Section|Sections) /.test(entry.draft))) {
    throw new Error(`${entry.id}: the 2021-draft equivalent must name chapters or sections, or be null.`);
  }
  if (entry.optional !== undefined && entry.optional !== true) throw new Error(`${entry.id}: optional is either true or absent.`);
  if (entry.game !== undefined && (typeof entry.game !== 'string' || !entry.game.trim())) throw new Error(`Empty security-game line for ${entry.id}.`);
  if (!Array.isArray(entry.labs) || !entry.labs.length) throw new Error(`Missing lab connections for ${entry.id}.`);
  const slugs = new Set();
  for (const lab of entry.labs) {
    if (!catalog.has(lab.slug)) throw new Error(`Missing catalog lab: ${lab.slug} in ${entry.id}.`);
    if (slugs.has(lab.slug)) throw new Error(`Duplicate lab ${lab.slug} in ${entry.id}.`);
    slugs.add(lab.slug);
    if (!Object.hasOwn(labels, lab.coverage) || typeof lab.note !== 'string' || !lab.note.trim()) {
      throw new Error(`Missing connection type or explanation for ${lab.slug} in ${entry.id}.`);
    }
  }
}

const count = entries.length;
const chapterCount = entries.filter(entry => entry.kind === 'chapter').length;
const appendixCount = count - chapterCount;
const distinctLabs = new Set(entries.flatMap(entry => entry.labs.map(lab => lab.slug))).size;
const stopLabel = entry => (entry.kind === 'appendix' ? 'Appendix' : `Chapter ${entry.chapter}`) + (entry.optional ? ' · ☆ optional in the book' : '');
const usedLabels = Object.entries(labels).filter(([value]) => entries.some(entry => entry.coverage === value || entry.labs.some(lab => lab.coverage === value)));
const chapterHtml = entries.map(entry => {
  const connections = entry.labs.map(connection => {
    const lab = catalog.get(connection.slug);
    return `<li data-lab="${esc(connection.slug)}"><a href="${esc(lab.href)}">${esc(lab.title)}</a><span class="badge ${connection.coverage}">${labels[connection.coverage]}</span><p>${esc(connection.note)}</p></li>`;
  }).join('\n');
  return `<article class="panel chapter" id="${entry.id}" data-chapter="${entry.chapter}" data-kind="${entry.kind}" data-part="${esc(entry.part)}" data-coverage="${entry.coverage}" data-sections="${esc(entry.sections)}" aria-labelledby="${entry.id}-title">
<header><div><p class="eyebrow">${entry.kind === 'appendix' ? 'Appendix' : `${stopLabel(entry)} · ${esc(entry.part)}`}</p><h2 id="${entry.id}-title">${esc(entry.bookTitle)}</h2></div><span class="badge ${entry.coverage}">${labels[entry.coverage]}</span></header>
<p class="chapter-reading"><strong>Learning focus:</strong> ${esc(entry.title)}</p>
<p class="small chapter-sections"><strong>Read:</strong> ${esc(entry.sections)} · <a href="${chapterUrl(entry)}">Read ${entry.kind === 'appendix' ? 'this appendix' : `chapter ${entry.chapter}`} online</a></p>
<p class="small draft-equivalent"><strong>2021 draft PDF:</strong> ${entry.draft ? esc(entry.draft) : 'no matching chapter'}</p>
${entry.game ? `<p class="game"><strong>Security game:</strong> ${esc(entry.game)}</p>\n` : ''}<p class="predict"><strong>Predict before opening a lab:</strong> ${esc(entry.predict)}</p>
<ul class="chapter-labs">${connections}</ul>
<p class="exercise"><strong>Experiment:</strong> ${esc(entry.try)}</p>
<p class="reflect"><strong>Explain the result:</strong> ${esc(entry.reflect)}</p>
<p class="coverage-boundary"><strong>Coverage boundary:</strong> ${esc(entry.limit)}</p>
${crossLinkHtml('joy-of-cryptography', entry.id)}
<label class="checkpoint"><input type="checkbox" data-entry="${entry.id}" disabled> I explored this study stop</label>
</article>`;
}).join('\n');

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>The Joy of Cryptography — Reading Path · Crypto Lab</title>
<meta name="description" content="An independent companion to Mike Rosulek's open-access textbook The Joy of Cryptography: ${chapterCount} chapters and ${appendixCount} appendices, catalog-backed Crypto Lab connections, original activities and explicit coverage limits.">
<link rel="canonical" href="https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/">
<link rel="stylesheet" href="../shared/workshop.css">
<link rel="stylesheet" href="../shared/reading-path.css">
<link rel="stylesheet" href="path.css">
<script type="module" src="app.mjs"></script>
${siteHeader.headExtrasFor(HEADER_FILE, 'The Joy of Cryptography reading companion')}
${siteHeader.assetsFor(HEADER_FILE).css}
${siteHeader.assetsFor(HEADER_FILE).js}
</head>
<body>
<a class="skip-link" href="#main">Skip to reading path</a>
${siteHeader.blockFor(HEADER_FILE)}
<div class="shell">
<nav class="topbar" aria-label="Other reading companions"><span class="topbar-label">Also read with</span><a href="../understanding-cryptography/">Understanding Cryptography path</a><a href="../modern-cryptography/">Katz–Lindell path</a><a href="../boneh-shoup/">Boneh–Shoup path</a><a href="../bellare-rogaway/">Bellare–Rogaway path</a><a href="../../teach/">For educators</a></nav>
<main id="main" class="reading-path">
<header class="reading-header">
<h1>The Joy of Cryptography</h1>
<p>Mike Rosulek · MIT Press · Free online edition</p>
<p class="companion-note">Independent companion · ${chapterCount} chapters + ${appendixCount} appendices · <a href="${site}">The book online</a> · <a href="${licence}">CC BY-NC-ND 4.0</a></p>
<p class="path-intro">An undergraduate route through provable security. Every definition in the book is a pair of worlds an attacker tries to tell apart; here you also write or run that attacker. Read, predict, experiment, then explain what the experiment does and does not establish.</p>
<p class="small edition-note"><strong>Edition and numbering:</strong> Follows the open-access online edition at joyofcryptography.com, checked chapter by chapter on 7 December 2026: 20 chapters in six parts plus two appendices. Its numbering differs from the January 2021 draft PDF that still circulates, which the author now marks as an old, unmaintained edition; each stop names the matching part of that draft. The book marks some chapters and sections optional (☆). <a href="#sources-title">Check the edition sources</a>.</p>
<p class="small draft-summary"><a href="${report}">Chapter map and gap report</a> · Lab links and titles come from the <a href="${sourceRepository}/blob/${branch}/CATALOG.md">catalog</a>.</p>
<nav class="chapter-toc" aria-label="Chapter contents"><ol>${entries.map(entry => `<li><a href="#${entry.id}"><span>${entry.kind === 'appendix' ? 'App.' : entry.chapter}</span> ${esc(entry.bookTitle)}</a></li>`).join('')}</ol></nav>
</header>

<section aria-labelledby="browse-title">
<h2 id="browse-title">Find your chapter</h2>
<div id="reader-controls" hidden>
<div class="filters">
<div><label for="search">Search topics or exhibits</label><input id="search" type="search" placeholder="Try: chapter 8, section 7.2, appendix A, CBC-MAC"></div>
<div><label for="part">Book area</label><select id="part"><option value="all">All areas</option>${parts.map(part => `<option>${esc(part)}</option>`).join('')}</select></div>
<div><label for="coverage">Connection type</label><select id="coverage"><option value="all">All connections</option>${usedLabels.map(([value, label]) => `<option value="${value}">${label}</option>`).join('')}</select></div>
</div>
<div class="controls"><button class="secondary" id="clear">Clear filters</button><button class="secondary" id="clear-progress">Reset reading progress</button></div>
<p id="results" role="status" aria-live="polite">${count} study stops</p>
<p class="small reading-progress"><span id="progress" class="progress" role="status" aria-live="polite">0 of ${count} explored</span> · <span id="storage-note">This browser only.</span></p>
</div>
<div id="chapters">${chapterHtml}</div>
<p id="empty" class="notice" hidden>No study stops match. Clear the filters or try a broader term.</p>
</section>

<section class="panel" aria-labelledby="coverage-title">
<h2 id="coverage-title">About this reading path</h2>
<p>Read the indicated sections online. Before opening a lab, write down your prediction, as a number where the chapter gives you one. Change the named inputs, record the outcome, and explain both the result and the limits of the experiment.</p>
<p class="reading-loop">Read → predict → experiment → explain</p>
<p>This is an independent educational companion by Paul A. Clark, unaffiliated with Mike Rosulek, Oregon State University or the MIT Press. No author or publisher endorsement is implied. All activity prompts are original. No text, figures, security games, exercises or solutions from the book are reproduced, adapted or rehosted.</p>
<h3>What the connection labels mean</h3>
<p><span class="badge direct">Direct connection</span> A lab addresses a selected idea, construction or attack in the reading. Its note and the stop’s coverage boundary state which part.</p>
<p><span class="badge modern">Modern counterpart</span> A different construction or a later standard illustrates a related idea. The lab note explains the distinction.</p>
<p><span class="badge intro">Introductory bridge</span> An intuition builder or partial connection. The missing operations, assumptions or reasoning remain reading work.</p>
<p>Each lab has its own connection label. The study-stop label describes its overall connection and controls filtering. None of these labels means complete chapter coverage.</p>
<p><strong>Security game lines:</strong> where a lab actually runs a security game for the chapter, the stop names the game in this companion’s own words and says which lab runs it. The lab’s game is its own implementation, not one of the book’s libraries.</p>
<p><strong>Measurements are not proofs:</strong> a measured advantage is an estimate for one adversary over finitely many trials. The book’s proofs cover every attacker; that is reading work, and the experiments are there to make the definitions concrete.</p>
<p>Optional checkmarks record exploration, not mastery. Progress is separate from the other reading paths and stays in this browser when storage is available. If storage is unavailable, checkmarks still work for the current visit.</p>
</section>

<section class="panel sources" aria-labelledby="sources-title">
<h2 id="sources-title">Book, edition and sources</h2>
<p>Mike Rosulek. <cite>The Joy of Cryptography</cite>. MIT Press. Online edition at joyofcryptography.com, open access under the <a href="${licence}">Creative Commons Attribution-NonCommercial-NoDerivatives 4.0</a> licence.</p>
<ul class="source-links">
<li><a href="${site}">The online edition and its contents</a></li>
<li><a href="${site}preface/">Preface: notes for students and teachers, the online edition and errata</a></li>
<li><a href="https://github.com/rosulek/joc/issues">The author’s bug tracker for the book</a></li>
<li><a href="${report}">This path’s chapter map, coverage evidence and gap list</a></li>
</ul>
<p><strong>Edition check:</strong> On 7 December 2026 every chapter number, title and section number on this page was read from the corresponding page of the online edition. The preface lists errata in the print edition that the online edition already corrects, so this page follows the online text.</p>
<p><strong>Older draft PDF:</strong> a draft dated 3 January 2021, with chapters 0–15, still circulates and is linked from many course pages. Its own pages now say it is an old edition, no longer maintained as of January 2026, and the author recommends the newer edition. Each stop names the matching part of that draft, found by comparing the two editions’ chapter and section headings. The draft has no chapters matching random oracles, encrypted messaging, authenticated key exchange, zero knowledge, post-quantum cryptography or binary fields.</p>
<div class="crosswalk-wrap"><table class="crosswalk"><caption class="small">Online edition chapters and the matching part of the January 2021 draft</caption><thead><tr><th scope="col">Online edition</th><th scope="col">2021 draft PDF</th></tr></thead><tbody>${entries.map(entry => `<tr><th scope="row">${entry.kind === 'appendix' ? 'Appendix:' : `${entry.chapter}.`} ${esc(entry.bookTitle)}</th><td>${entry.draft ? esc(entry.draft) : 'No matching chapter'}</td></tr>`).join('')}</tbody></table></div>
<p><strong>Rights:</strong> the book is licensed CC BY-NC-ND 4.0, which permits sharing with attribution but not derivative works. This page therefore links to the book and contains only original activities and section pointers. Links to the book do not place it under this repository’s MIT licence.</p>
<p>Other current companions: <a href="../bellare-rogaway/">Bellare and Rogaway’s Introduction to Modern Cryptography</a>, graduate notes in the same game-playing tradition, <a href="../modern-cryptography/">Katz and Lindell</a>, <a href="../boneh-shoup/">Boneh and Shoup</a> and <a href="../understanding-cryptography/">Understanding Cryptography</a>. Each follows its own source and states its coverage limits.</p>
<p><a href="https://github.com/systemslibrarian/crypto-lab/issues/new">Suggest a correction</a> with the chapter, lab and claim that should change.</p>
</section>
<noscript><p class="notice">All ${count} study stops, their activities and lab links are available without JavaScript. Filtering and reading-progress checkmarks require JavaScript.</p></noscript>
</main>
<footer><a href="../../">Explore the full catalog</a> · <a href="${sourceRepository}/tree/${branch}/learn/joy-of-cryptography">Source and teaching boundaries</a><p>So whether you eat or drink or whatever you do, do it all for the glory of God. — 1 Corinthians 10:31</p></footer>
</div>
</body>
</html>
`;
return {html, count, chapterCount, appendixCount, distinctLabs};
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
const {html, chapterCount, appendixCount, distinctLabs} = renderReadingPath();
const output = path.join(dir, 'index.html');
const summary = `${chapterCount} chapters, ${appendixCount} appendices, ${distinctLabs} distinct catalogued labs`;
if (process.argv.includes('--check')) {
  if (!fs.existsSync(output) || fs.readFileSync(output, 'utf8') !== html) throw new Error('Joy of Cryptography path is stale; run node learn/joy-of-cryptography/build.mjs');
  console.log(`Joy of Cryptography reading path in sync: ${summary}.`);
} else {
  fs.writeFileSync(output, html);
  console.log(`Generated Joy of Cryptography reading path: ${summary}.`);
}
}

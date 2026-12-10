import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {entries as defaultEntries} from './chapters.mjs';
import {createRequire} from 'node:module';
import {crossLinkHtml} from '../shared/cross-links.mjs';
const siteHeader = createRequire(import.meta.url)('../../tools/site-header.js');
const HEADER_FILE = 'learn/bellare-rogaway/index.html';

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
const labels = {direct:'Direct connection', modern:'Modern counterpart', intro:'Introductory bridge', supplement:'Supplementary exploration'};
const parts = ['Foundations', 'Symmetric cryptography', 'Public-key cryptography', 'Protocols and proofs', 'Appendices'];
// The complete 11 May 2005 notes as hosted on Rogaway's UC Davis course page.
// Printed page numbers equal PDF page numbers in this file.
const notes = 'https://web.cs.ucdavis.edu/~rogaway/classes/227/spring05/book/main.pdf';
const mirror = 'https://faculty.cc.gatech.edu/~aboldyre/teaching/LectureNotes.pdf';
const course = 'https://cseweb.ucsd.edu/~mihir/cse207/';
const courseSlides = 'https://cseweb.ucsd.edu/~mihir/cse207/slides.html';
const sourceRepository = 'https://github.com/systemslibrarian/crypto-lab';
const branch = 'main';
const report = `${sourceRepository}/blob/${branch}/audits/BELLARE-ROGAWAY-GAP-CHECK-2026-12-07.md`;
const expectedIds = [...Array.from({length:15}, (_, i) => `chapter-${i + 1}`), 'appendix-a', 'appendix-b'];
// Chapters whose body in the 2005 notes is absent or only an introduction.
const absent = new Set(['chapter-8', 'chapter-13', 'chapter-14']);

if (!Array.isArray(entries) || entries.length !== expectedIds.length || entries.some((entry, i) => entry.id !== expectedIds[i])) {
  throw new Error('The Bellare–Rogaway path must contain chapters 1–15 and Appendices A and B, in the order of the 2005 notes.');
}
for (const entry of entries) {
  const appendix = entry.id.startsWith('appendix-');
  if (entry.kind !== (appendix ? 'appendix' : 'chapter')) throw new Error(`Incorrect entry kind for ${entry.id}.`);
  if (appendix ? entry.chapter !== entry.id.slice(-1).toUpperCase() : entry.chapter !== Number(entry.id.slice(8))) {
    throw new Error(`Incorrect chapter identifier for ${entry.id}.`);
  }
  if (!Number.isInteger(entry.page) || entry.page < 7 || entry.page > 283) throw new Error(`Missing or impossible notes page for ${entry.id}.`);
  if (!parts.includes(entry.part) || !Object.hasOwn(labels, entry.coverage)) throw new Error(`Invalid area or connection type for ${entry.id}.`);
  for (const field of ['bookTitle', 'title', 'sections', 'predict', 'try', 'reflect', 'limit']) {
    if (typeof entry[field] !== 'string' || !entry[field].trim()) throw new Error(`Missing ${field} for ${entry.id}.`);
  }
  if (absent.has(entry.id) !== (entry.coverage === 'supplement')) {
    throw new Error(`${entry.id}: only the chapters the notes leave unwritten may be supplementary, and each of them must be.`);
  }
  if (absent.has(entry.id) && !entry.draftNote) throw new Error(`${entry.id}: an unwritten chapter must say so.`);
  if (entry.game !== undefined && (typeof entry.game !== 'string' || !entry.game.trim())) throw new Error(`Empty security-game line for ${entry.id}.`);
  if (entry.slides !== undefined && !/^https:\/\/cseweb\.ucsd\.edu\/~mihir\/cse207\/slides\/s-[a-z]+\.pdf$/.test(entry.slides)) {
    throw new Error(`${entry.id}: slides must be Bellare's author-hosted CSE 207 slides.`);
  }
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
const stopLabel = entry => entry.kind === 'appendix' ? `Appendix ${entry.chapter}` : `Chapter ${entry.chapter}`;
const usedLabels = Object.entries(labels).filter(([value]) => entries.some(entry => entry.coverage === value || entry.labs.some(lab => lab.coverage === value)));
const chapterHtml = entries.map(entry => {
  const connections = entry.labs.map(connection => {
    const lab = catalog.get(connection.slug);
    return `<li data-lab="${esc(connection.slug)}"><a href="${esc(lab.href)}">${esc(lab.title)}</a><span class="badge ${connection.coverage}">${labels[connection.coverage]}</span><p>${esc(connection.note)}</p></li>`;
  }).join('\n');
  const reading = [`<a href="${notes}#page=${entry.page}">Notes, page ${entry.page} (PDF)</a>`];
  if (entry.slides) reading.push(`<a href="${esc(entry.slides)}">Bellare’s slides for this topic (PDF)</a>`);
  return `<article class="panel chapter" id="${entry.id}" data-chapter="${entry.chapter}" data-kind="${entry.kind}" data-part="${esc(entry.part)}" data-coverage="${entry.coverage}" data-sections="${esc(entry.sections)}" aria-labelledby="${entry.id}-title">
<header><div><p class="eyebrow">${stopLabel(entry)} · ${esc(entry.part)}</p><h2 id="${entry.id}-title">${esc(entry.bookTitle)}</h2></div><span class="badge ${entry.coverage}">${labels[entry.coverage]}</span></header>
${entry.draftNote ? `<p class="notice draft-note">${esc(entry.draftNote)}</p>\n` : ''}<p class="chapter-reading"><strong>Learning focus:</strong> ${esc(entry.title)}</p>
<p class="small chapter-sections"><strong>Read:</strong> ${esc(entry.sections)} · ${reading.join(' · ')}</p>
${entry.game ? `<p class="game"><strong>Security game:</strong> ${esc(entry.game)}</p>\n` : ''}<p class="predict"><strong>Predict before opening a lab:</strong> ${esc(entry.predict)}</p>
<ul class="chapter-labs">${connections}</ul>
<p class="exercise"><strong>Experiment:</strong> ${esc(entry.try)}</p>
<p class="reflect"><strong>Explain the result:</strong> ${esc(entry.reflect)}</p>
<p class="coverage-boundary"><strong>Coverage boundary:</strong> ${esc(entry.limit)}</p>
${crossLinkHtml('bellare-rogaway', entry.id)}
<label class="checkpoint"><input type="checkbox" data-entry="${entry.id}" disabled> I explored this study stop</label>
</article>`;
}).join('\n');

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Bellare &amp; Rogaway, Introduction to Modern Cryptography — Reading Path · Crypto Lab</title>
<meta name="description" content="An independent companion to Bellare and Rogaway's free Introduction to Modern Cryptography class notes: ${chapterCount} chapters and ${appendixCount} appendices, catalog-backed Crypto Lab connections, original activities and explicit coverage limits.">
<link rel="canonical" href="https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/">
<link rel="stylesheet" href="../shared/workshop.css">
<link rel="stylesheet" href="../shared/reading-path.css">
<link rel="stylesheet" href="path.css">
<script type="module" src="app.mjs"></script>
${siteHeader.headExtrasFor(HEADER_FILE, 'Bellare & Rogaway reading companion')}
${siteHeader.assetsFor(HEADER_FILE).css}
${siteHeader.assetsFor(HEADER_FILE).js}
</head>
<body>
<a class="skip-link" href="#main">Skip to reading path</a>
${siteHeader.blockFor(HEADER_FILE)}
<div class="shell">
<nav class="topbar" aria-label="Other reading companions"><span class="topbar-label">Also read with</span><a href="../understanding-cryptography/">Understanding Cryptography path</a><a href="../modern-cryptography/">Katz–Lindell path</a><a href="../boneh-shoup/">Boneh–Shoup path</a><a href="../joy-of-cryptography/">Joy of Cryptography path</a><a href="../../teach/">For educators</a></nav>
<main id="main" class="reading-path">
<header class="reading-header">
<h1>Introduction to Modern Cryptography</h1>
<p>Mihir Bellare &amp; Phillip Rogaway · Class notes, 11 May 2005 · Free PDF</p>
<p class="companion-note">Independent companion · ${chapterCount} chapters + ${appendixCount} appendices · <a href="${notes}">The notes (PDF)</a> · <a href="${courseSlides}">Bellare’s current CSE 207 slides</a></p>
<p class="path-intro">These notes build cryptography from concrete security: an adversary with stated resources, a game it plays, and an advantage you can bound. Read, predict a number or an outcome, run the experiment, then explain what the measurement does and does not establish.</p>
<p class="small edition-note"><strong>Edition and numbering:</strong> Checked against the complete 283-page notes dated 11 May 2005, as hosted on Rogaway’s UC Davis course page; the copy on a Georgia Tech course page is byte-identical. Page numbers are the notes’ printed pages. The notes describe themselves as an evolving document with gaps: Chapter 8 has only an introduction, and Chapters 13 and 14 have only their titles. Those three stops are marked supplementary and point to Bellare’s slides where they exist. <a href="#sources-title">Check the edition sources</a>.</p>
<p class="small hoang-note">Hidden Bit and MAC Race also carry an exercise set adapted from V. T. Hoang’s CIS 5371 lecture notes (FSU), which build on these notes and Bellare’s lectures: <a href="../../teach/#hoang-exercises">printable worksheets, take-home Python kits and the paper → code → demo plan</a>.</p>
<p class="small draft-summary"><a href="${report}">Chapter map and gap report</a> · Lab links and titles come from the <a href="${sourceRepository}/blob/${branch}/CATALOG.md">catalog</a>.</p>
<nav class="chapter-toc" aria-label="Chapter contents"><ol>${entries.map(entry => `<li><a href="#${entry.id}"><span>${entry.kind === 'appendix' ? `App. ${entry.chapter}` : entry.chapter}</span> ${esc(entry.bookTitle)}</a></li>`).join('')}</ol></nav>
</header>

<section aria-labelledby="browse-title">
<h2 id="browse-title">Find your chapter</h2>
<div id="reader-controls" hidden>
<div class="filters">
<div><label for="search">Search topics or exhibits</label><input id="search" type="search" placeholder="Try: chapter 5, section 4.9, appendix A, CBC"></div>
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
<p>Read the indicated section of the notes. Before opening a lab, write down your prediction, as a number where the chapter gives you one. Change the named inputs, record the outcome, and explain both the result and the limits of the experiment.</p>
<p class="reading-loop">Read → predict → experiment → explain</p>
<p>This is an independent educational companion by Paul A. Clark, unaffiliated with Mihir Bellare, Phillip Rogaway, the University of California or the Georgia Institute of Technology. No author endorsement is implied. All activity prompts are original. No text, figures, theorems, problems or solutions from the notes are reproduced or rehosted.</p>
<h3>What the connection labels mean</h3>
<p><span class="badge direct">Direct connection</span> A lab addresses a selected idea, construction or attack in the reading. Its note and the stop’s coverage boundary state which part.</p>
<p><span class="badge modern">Modern counterpart</span> A different construction or a later standard illustrates a related idea. The lab note explains the distinction.</p>
<p><span class="badge intro">Introductory bridge</span> An intuition builder or partial connection. The missing operations, assumptions or reasoning remain reading work.</p>
<p><span class="badge supplement">Supplementary exploration</span> Labs for a chapter the 2005 notes leave unwritten. They are independent extensions, not coverage of missing text.</p>
<p>Each lab has its own connection label. The study-stop label describes its overall connection and controls filtering. None of these labels means complete chapter coverage.</p>
<p><strong>Security game lines:</strong> where a lab actually runs a security game for the chapter, the stop names the game in this companion’s own words and says which lab runs it. The game in the lab is that lab’s own implementation, not a transcription of the notes.</p>
<p><strong>Measurements are not proofs:</strong> a measured advantage is an estimate for one adversary over finitely many trials. The notes’ theorems bound every adversary with given resources; that is reading work, and the experiments are there to make the bound concrete.</p>
<p>Optional checkmarks record exploration, not mastery. Progress is separate from the other reading paths and stays in this browser when storage is available. If storage is unavailable, checkmarks still work for the current visit.</p>
</section>

<section class="panel sources" aria-labelledby="sources-title">
<h2 id="sources-title">Book, edition and sources</h2>
<p>Mihir Bellare and Phillip Rogaway. <cite>Introduction to Modern Cryptography</cite>. Class notes, 11 May 2005. © Mihir Bellare and Phillip Rogaway, 1997–2005.</p>
<ul class="source-links">
<li><a href="${notes}">Complete notes, 11 May 2005 (PDF, Rogaway’s UC Davis course page)</a></li>
<li><a href="${mirror}">Byte-identical copy (PDF, Georgia Tech course page)</a></li>
<li><a href="${course}">Bellare’s CSE 207 course page at UC San Diego</a> and its <a href="${courseSlides}">current slides</a></li>
<li><a href="https://cseweb.ucsd.edu/~mihir/cse207/slides/w-birthday.pdf">Bellare’s current appendix on the birthday problem (PDF)</a></li>
<li><a href="${report}">This path’s chapter map, coverage evidence and gap list</a></li>
</ul>
<p><strong>Edition check:</strong> On 7 December 2026 the chapter order, section numbers and page numbers on this page were checked against the complete 2005 PDF (283 pages). The two hosted copies have the same SHA-256 digest. Bellare’s current CSE 207 page links lecture slides; the separate per-chapter note files it once offered were not available when checked. The 2005 notes are therefore the complete text this page follows, and the slides are linked for the two unwritten chapters that have them.</p>
<p><strong>Gaps in the notes:</strong> the authors present the notes as a document in progress. Chapter 8 (Authenticated Encryption) stops after its opening paragraph; Chapters 13 (Authenticated Key Exchange) and 14 (The Asymptotic Approach) contain only their titles; Appendix B says it will be absorbed elsewhere. The supplementary stops say so on their cards.</p>
<p><strong>Rights:</strong> the notes carry the authors’ copyright and no open licence. This page only links to the author-hosted files. Links to the notes do not place them under this repository’s MIT licence.</p>
<p>Other current companions: <a href="../joy-of-cryptography/">The Joy of Cryptography</a>, which shares this book’s game-playing approach at an undergraduate level, <a href="../modern-cryptography/">Katz and Lindell</a>, <a href="../boneh-shoup/">Boneh and Shoup</a> and <a href="../understanding-cryptography/">Understanding Cryptography</a>. Each follows its own source and states its coverage limits.</p>
<p><a href="https://github.com/systemslibrarian/crypto-lab/issues/new">Suggest a correction</a> with the chapter, lab and claim that should change.</p>
</section>
<noscript><p class="notice">All ${count} study stops, their activities and lab links are available without JavaScript. Filtering and reading-progress checkmarks require JavaScript.</p></noscript>
</main>
<footer><a href="../../">Explore the full catalog</a> · <a href="${sourceRepository}/tree/${branch}/learn/bellare-rogaway">Source and teaching boundaries</a><p>So whether you eat or drink or whatever you do, do it all for the glory of God. — 1 Corinthians 10:31</p></footer>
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
  if (!fs.existsSync(output) || fs.readFileSync(output, 'utf8') !== html) throw new Error('Bellare–Rogaway path is stale; run node learn/bellare-rogaway/build.mjs');
  console.log(`Bellare–Rogaway reading path in sync: ${summary}.`);
} else {
  fs.writeFileSync(output, html);
  console.log(`Generated Bellare–Rogaway reading path: ${summary}.`);
}
}

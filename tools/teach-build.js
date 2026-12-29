#!/usr/bin/env node
/*
 * teach-build.js — generate the /teach/ pages from teach/_src/, plus the course-module
 * map in index.html that puts a "Course module" link under each module's cards.
 *
 * Run: node tools/teach-build.js check
 * Prevents: a generated teach page drifting from its source, and a hardcoded catalog count going stale
 * Reads: teach/_src — module JSON, worksheet Markdown, landing.html, challenges.html, challenge-start.json, site.json, evidence.json — plus index.html's cards, CITATION.cff, teach/LICENSE, the Challenge manifest/current coverage snapshot through challenge-discovery.js, and docs/challenge-verification.json for completed own Challenges
 *
 * Sources (hand-edited):
 *   teach/_src/modules/<id>.json            one file per course module
 *   teach/_src/worksheets/<id>/<name>.md    worksheet sources: front matter + a small Markdown subset
 *   teach/_src/landing.html                 the /teach/ prose, with <!-- teach:slot --> markers
 *   teach/_src/challenges.html              the /challenges/ prose, with <!-- challenges:slot --> markers
 *   teach/_src/challenge-start.json         the ordered Start here sequence on /challenges/
 *   teach/_src/site.json                    strings every page shares (the syllabus line, the hub URL)
 *   teach/_src/evidence.json                dated observations the privacy section is built from
 *   CITATION.cff                            author, version and date for every citation
 *   teach/LICENSE                           the licence the teaching materials are under
 *   index.html                              the cards: the title and live URL of every exhibit
 *
 * Generated (never hand-edit; rerun this instead):
 *   teach/index.html, teach/<id>/index.html, teach/<id>/<name>/index.html,
 *   teach/<id>/anchors.json, challenges/index.html, the COURSE_MODULES / VERIFIED_CHALLENGES block and the hero band's module
 *   links in index.html, and the three
 *   issue forms in .github/ISSUE_TEMPLATE/ (so their module dropdowns match the modules).
 *
 * Why the sources sit under an underscore folder: the hub is a legacy GitHub Pages
 * build, which runs Jekyll. Jekyll turns any .md with front matter into a themed
 * .html page and stops serving the .md, and it would do that to every worksheet.
 * It skips folders whose names start with "_", so the sources stay out of the site
 * and the raw-Markdown link on each worksheet page points at GitHub instead.
 *
 * Output is byte-identical wherever it runs: no clock, no locale-dependent sorting,
 * LF line endings. Every date on a page comes from a source file.
 *
 * Usage (from the repo root):
 *   node tools/teach-build.js         write every generated file
 *   node tools/teach-build.js check   exit 1 if a generated file differs from what its
 *                                     sources produce, a source fails validation, or
 *                                     the count lint fails
 *   node tools/teach-build.js lint    the count lint alone
 */
'use strict';
const cardReader = require('./card-reader.js');
const challengeDiscovery = require('./challenge-discovery.js');
const siteHeader = require('./site-header.js');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const TEACH = path.join(ROOT, 'teach');
const SRC = path.join(TEACH, '_src');
const CHALLENGES = path.join(ROOT, 'challenges');
const INDEX = path.join(ROOT, 'index.html');
const CFF = path.join(ROOT, 'CITATION.cff');
const TEACH_LICENSE = path.join(ROOT, 'teach', 'LICENSE');

const ROLES = ['intro', 'break-it', 'fix', 'extension'];
const ROLE_LABEL = { intro: 'Intro', 'break-it': 'Break it', fix: 'Fix', extension: 'Extension' };
const WORKSHEET_SECTIONS = ['Predict', 'Do', 'Record', 'Explain'];
const LAST_SECTION = ['Fix / Extend', 'Fix', 'Extend'];
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const BEGIN = '/* teach-build:begin */';
const END = '/* teach-build:end */';
const LIST_BEGIN = '<!-- teach-build:modules:begin -->';
const LIST_END = '<!-- teach-build:modules:end -->';

/* The count lint (1.7): a number in front of a catalog noun goes stale the day the
 * catalog changes. Compute it at generation time or leave it out. */
const COUNT_RE = /\d\s*(?:exhibits?|labs?|demos?|categor(?:y|ies)|paths?|modules?)\b/i;

const errors = [];
const fail = (msg) => errors.push(msg);

/* ---------- small helpers ---------- */

const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

/* `&amp;` LAST: decoding it first turns `&amp;lt;` into `<` (js/double-escaping). */
const decode = (s) => String(s)
  .replace(/&apos;/g, "'").replace(/&#39;/g, "'")
  .replace(/&quot;/g, '"').replace(/&rarr;/g, '→').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&amp;/g, '&');

/* Code-point order on a lowercased key: the same on every OS, unlike localeCompare. */
const byKey = (key) => (a, b) => {
  const x = key(a).toLowerCase(); const y = key(b).toLowerCase();
  return x < y ? -1 : x > y ? 1 : 0;
};

const read = (p) => fs.readFileSync(p, 'utf8');
const rel = (p) => path.relative(ROOT, p).split(path.sep).join('/');

/* ---------- sources ---------- */

function readCards() {
  const html = read(INDEX);
  /* Imported, not written here: this file's own rule pinned data-category before
     href and was the eighth such matcher in the fleet. See tools/card-reader.js. */
  const sharedRead = cardReader.readCards(html);
  if (sharedRead.hrefless.length) {
    console.error(cardReader.hreflessLine(sharedRead.hrefless));
    process.exit(1);
  }
  const cards = new Map();
  for (const m of sharedRead.cards) {
    cards.set(m.slug, { slug: m.slug, url: m.href, title: m.title ? decode(m.title) : m.slug, wip: m.wip });
  }
  if (!cards.size) fail('index.html: no cards found — has the card markup changed?');
  return cards;
}

function readCitation() {
  const text = read(CFF);
  const get = (key) => {
    const m = new RegExp('^' + key + ':\\s*"?([^"\\n]*)"?\\s*$', 'm').exec(text);
    return m ? m[1].trim() : '';
  };
  const family = /family-names:\s*"([^"]+)"/.exec(text);
  const given = /given-names:\s*"([^"]+)"/.exec(text);
  const c = {
    title: get('title'), version: get('version'), date: get('date-released'),
    url: get('url'), repo: get('repository-code'),
    family: family ? family[1] : '', given: given ? given[1] : '',
  };
  for (const k of ['title', 'version', 'date', 'url', 'family', 'given']) {
    if (!c[k]) fail(`CITATION.cff: missing ${k}`);
  }
  if (c.date && !DATE_RE.test(c.date)) fail('CITATION.cff: date-released must be YYYY-MM-DD');
  /* One source for the reuse terms: teach/LICENSE, which carries them in full. Not the
     `license:` in CITATION.cff — that describes the repository (MIT since 2026-10-02),
     and the teaching materials keep their own licence. Every page's footer and the
     landing page's Reuse section are written from this, so the terms cannot drift
     between them. A licence this generator cannot name is a failure, never a guess. */
  const LICENSES = {
    'CC-BY-4.0': {
      name: 'Creative Commons Attribution 4.0 International (CC BY 4.0)',
      short: 'CC BY 4.0',
      match: 'Creative Commons Attribution 4.0 International',
      url: 'https://creativecommons.org/licenses/by/4.0/',
      freedoms: 'copy, adapt, print and redistribute these materials, including commercially, as long as you give credit',
    },
  };
  const teachLicence = (fs.existsSync(TEACH_LICENSE) ? read(TEACH_LICENSE) : '').replace(/\s+/g, ' ');
  const licenceId = Object.keys(LICENSES).find((id) => teachLicence.includes(LICENSES[id].match));
  if (!licenceId) fail('teach/LICENSE: names no licence this generator knows how to describe');
  c.licenseInfo = licenceId ? LICENSES[licenceId] : null;
  c.year = c.date.slice(0, 4);
  /* The site's name, before any subtitle. The collection citation uses the full title,
     as Zenodo does; the attribution line teach/LICENSE prescribes, each exhibit's
     container and the WebSite name use this. */
  c.siteName = c.title.split(':')[0].trim();
  c.initials = c.given.split(/\s+/).map((w) => w[0] + '.').join(' ');
  return c;
}

function readJson(p) {
  try { return JSON.parse(read(p)); } catch (e) { fail(`${rel(p)}: ${e.message}`); return null; }
}

function checkDated(obj, where, extra) {
  if (obj === null) return;
  if (typeof obj !== 'object' || Array.isArray(obj)) { fail(`${where}: must be null or an object`); return; }
  if (!DATE_RE.test(obj.checked || '')) fail(`${where}.checked: must be a YYYY-MM-DD date`);
  if (extra) extra(obj);
}

function isStrList(v, min, max) {
  return Array.isArray(v) && v.length >= min && v.length <= max &&
    v.every((s) => typeof s === 'string' && s.trim() && !s.includes('\n'));
}

/* A note is a string or {text, …}; everything that reads notes goes through this. */
const noteText = (n) => (typeof n === 'string' ? n : (n && n.text) || '');

function readModules(cards) {
  const dir = path.join(SRC, 'modules');
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort();
  const modules = [];
  const unresolved = [];
  for (const f of files) {
    const where = `teach/_src/modules/${f}`;
    const m = readJson(path.join(dir, f));
    if (!m) continue;
    if (m.id !== f.replace(/\.json$/, '') || !/^[a-z0-9-]+$/.test(m.id)) fail(`${where}: id must match the file name`);
    if (!Number.isInteger(m.position)) fail(`${where}: position must be an integer`);
    for (const k of ['title', 'audience', 'course_fit']) {
      if (typeof m[k] !== 'string' || !m[k].trim()) fail(`${where}: ${k} must be a non-empty string`);
    }
    if (!isStrList(m.prerequisites, 1, 20)) fail(`${where}: prerequisites must be a list of one-line strings`);
    if (!isStrList(m.outcomes, 3, 5)) fail(`${where}: outcomes must be 3 to 5 one-line strings`);
    else m.outcomes.forEach((o, i) => {
      if (!o.startsWith('Students will be able to ')) fail(`${where}: outcome ${i + 1} must start "Students will be able to "`);
    });
    if (!isStrList(m.discussion_questions, 3, 5)) fail(`${where}: discussion_questions must be 3 to 5 one-line strings`);
    const notes = m.instructor_notes || {};
    /* An instructor note is either a plain string — a conceptual point, which nothing
       can re-derive — or an object carrying the same sentence plus how to re-check it.
       The split exists because a note that asserts something about a LIVE exhibit is a
       claim with an expiry date, and this file had been treating both kinds the same.
       On 2026-09-22 the symmetric module was still telling instructors to avoid WebKit
       for Padding Oracle, months after that stopped being true, because no check had
       ever read this key. A claim does not stop needing a re-derivation date by sitting
       under `instructor_notes` instead of under `support`. */
    for (const key of ['expected_observations', 'misconceptions', 'conceptual_answers']) {
      for (const [i, n] of (Array.isArray(notes[key]) ? notes[key] : []).entries()) {
        if (typeof n === 'string') continue;
        const at = `${where}: instructor_notes.${key}[${i}]`;
        if (!n || typeof n.text !== 'string' || !n.text.trim()) fail(`${at} must have a non-empty "text"`);
        const o = (n && n.observable) || {};
        if (!['text-present', 'text-absent', 'manual'].includes(o.kind)) {
          fail(`${at}.observable.kind must be "text-present", "text-absent" or "manual"`);
        }
        if (o.kind !== 'manual') {
          if (!n.exhibit) fail(`${at} needs "exhibit": which exhibit the claim is about`);
          if (typeof o.needle !== 'string' || !o.needle.trim()) fail(`${at}.observable.needle must be the text to look for`);
        } else if (!o.why || !o.cadence || !Number.isInteger(o.cadence_days)) {
          fail(`${at}.observable is manual, so it needs "why" it is not automated, a "cadence" in words, and "cadence_days" as an integer`);
        }
        if (!DATE_RE.test(n.rederived || '')) fail(`${at} needs "rederived": "YYYY-MM-DD" — when this was last checked against the live page`);
      }
    }
    for (const k of ['expected_observations', 'misconceptions', 'conceptual_answers']) {
      const texts = (Array.isArray(notes[k]) ? notes[k] : []).map(noteText);
      if (!isStrList(texts, 1, 30)) fail(`${where}: instructor_notes.${k} must be a list of notes`);
    }
    if (!Array.isArray(m.trimmed) || !m.trimmed.every((t) => t && typeof t.name === 'string' && typeof t.reason === 'string')) {
      fail(`${where}: trimmed must be a list of {name, reason}`);
    }
    /* The assessment artifact. Two sentences at most, because it is a thing a student
       hands in, not a rubric: the worksheets already say what to do, and this names
       which of what they produce is the submission. Held short in the validator so it
       cannot quietly grow into a second set of instructions. */
    const a = m.assessment || {};
    if (typeof a.name !== 'string' || !a.name.trim()) fail(`${where}: assessment.name must be a non-empty string`);
    if (typeof a.description !== 'string' || !a.description.trim()) fail(`${where}: assessment.description must be a non-empty string`);
    else {
      const sentences = a.description.trim().split(/(?<=[.?!])\s+/).filter(Boolean).length;
      if (sentences > 2) fail(`${where}: assessment.description must be one or two sentences, not ${sentences}`);
    }
    if (!DATE_RE.test(m.last_checked || '')) fail(`${where}: last_checked must be YYYY-MM-DD`);
    if (!Array.isArray(m.exhibits) || !m.exhibits.length) { fail(`${where}: exhibits must be a non-empty list`); continue; }
    const seen = new Set();
    m.exhibits.forEach((x, i) => {
      const w = `${where} exhibits[${i}]`;
      /* Optional, and checked when present: the date of the commit named just above it.
         An exhibit with a date is cited with its year; one without is cited with no year
         field at all, never "(n.d.)". */
      if (x.source_commit_date !== undefined && !DATE_RE.test(x.source_commit_date)) {
        fail(`${w}: source_commit_date must be YYYY-MM-DD`);
      }
      if (typeof x.name !== 'string' || !x.name) { fail(`${w}: name is required`); return; }
      if (seen.has(x.name)) fail(`${w}: ${x.name} is listed twice`);
      seen.add(x.name);
      x.slug = 'crypto-lab-' + x.name;
      x.card = cards.get(x.slug);
      if (!x.card) unresolved.push(`${m.id}: ${x.name}`);
      if (!ROLES.includes(x.role)) fail(`${w}: role must be one of ${ROLES.join(', ')}`);
      if (!Number.isInteger(x.minutes) || x.minutes <= 0) fail(`${w}: minutes must be a positive integer`);
      /* Which class meeting this exhibit belongs to. OPTIONAL: absence means the
         module states no boundary, and the nav then shows none.
         EXPLICIT, and never a running sum of minutes. Those figures exist to be
         recosted - they are re-derived against what a student actually does - so
         a boundary derived from them would move every time one exhibit was
         retimed, silently resequencing someone's course. */
      if (x.meeting !== undefined) {
        if (!Number.isInteger(x.meeting) || x.meeting < 1) fail(`${w}: meeting must be a positive integer`);
        else if (i > 0) {
          const prev = m.exhibits[i - 1].meeting;
          if (prev !== undefined && x.meeting < prev) {
            fail(`${w}: meeting ${x.meeting} follows meeting ${prev}; meetings cannot run backwards through the sequence`);
          }
        }
      }
      if (typeof x.students_do !== 'string' || !x.students_do.trim() || x.students_do.includes('\n')) fail(`${w}: students_do must be one line`);
      if (!/^[0-9a-f]{7,40}$/.test(x.source_commit || '')) fail(`${w}: source_commit must be a commit sha`);
      if (x.worksheet !== null && x.worksheet !== x.name) fail(`${w}: worksheet must be null or "${x.name}"`);
      checkDated(x.privacy, `${w}.privacy`, (p) => {
        if (!Array.isArray(p.other_origins) || !Array.isArray(p.storage) || !Array.isArray(p.cookies)) {
          fail(`${w}.privacy: needs other_origins, storage and cookies lists`);
        }
      });
      checkDated(x.support, `${w}.support`, (s) => {
        if (!Array.isArray(s.results) || !s.results.every((r) => r.engine && r.viewport && r.result)) {
          fail(`${w}.support: results must be a list of {engine, viewport, result, notes}`);
        }
        /* The module page publishes a summary, not the log. Anything that is not a clean pass
           therefore needs one instructor-facing line saying what to do about it; the per-engine
           detail stays in this file, which the page links to. */
        if ((s.results || []).some((r) => r.result !== 'pass') && !s.headline) {
          fail(`${w}.support: a result that is not "pass" needs a one-line "headline" for the module page`);
        }
        /* A recorded issue is a published claim about a lab, and it goes stale the same way
           a class-time figure does: on 2026-09-22, three of the four issues recorded here
           no longer matched the live page — two had been fixed and one had moved from about
           136px to about 92px. So a result that is not a pass carries the date it was last
           re-derived against the live page, and the page prints it beside the issue.
           `issue.kind` is what lets tools/teach-issues.js re-derive it without a human:
           `horizontal-overflow` carries the figure it should measure, and `manual` says
           plainly that no tool can check this one, rather than letting it pass unexamined. */
        for (const r of (s.results || []).filter((x) => x.result !== 'pass')) {
          if (!DATE_RE.test(r.rederived || '')) {
            fail(`${w}.support: the "${r.engine}" result is not a pass, so it needs "rederived": "YYYY-MM-DD" — the date it was last checked against the live page`);
          }
          const issue = r.issue || {};
          if (!['horizontal-overflow', 'manual'].includes(issue.kind)) {
            fail(`${w}.support: the "${r.engine}" result needs "issue": { "kind": "horizontal-overflow" | "manual", … } so it can be re-derived`);
          }
          if (issue.kind === 'horizontal-overflow' && !Number.isInteger(issue.overflow_px)) {
            fail(`${w}.support: the "${r.engine}" horizontal-overflow issue needs "overflow_px" as an integer`);
          }
        }
      });
      checkDated(x.run_specific_values, `${w}.run_specific_values`, (r) => {
        if (!['yes', 'partly', 'no'].includes(r.value)) fail(`${w}.run_specific_values.value must be yes, partly or no`);
        if (r.value !== 'no' && !r.source) fail(`${w}.run_specific_values.source must cite the line that makes values differ`);
      });
    });
    modules.push(m);
  }
  if (unresolved.length) fail('Exhibit names that match no card in index.html (not substituted):\n    ' + unresolved.join('\n    '));
  modules.sort((a, b) => (a.position - b.position) || (a.id < b.id ? -1 : 1));
  return modules;
}

/* Front matter: a strict YAML subset — `key: scalar`, `key: [a, b]`, or a key followed
 * by `  - item` lines. Anything else is an error rather than a guess. */
function parseFrontMatter(text, where) {
  const out = {};
  const lines = text.split('\n');
  let listKey = null;
  const scalar = (v) => {
    v = v.trim();
    if (/^"(?:[^"\\]|\\.)*"$/.test(v)) return JSON.parse(v);
    if (/^-?\d+$/.test(v)) return Number(v);
    if (/^[^"'\[\]{}#,]+$/.test(v)) return v;
    fail(`${where}: cannot read front-matter value ${v}`);
    return v;
  };
  for (const line of lines) {
    if (!line.trim()) continue;
    let m;
    if ((m = /^  - (.*)$/.exec(line)) && listKey) { out[listKey].push(scalar(m[1])); continue; }
    if ((m = /^([a-z_]+):\s*$/.exec(line))) { listKey = m[1]; out[listKey] = []; continue; }
    if ((m = /^([a-z_]+):\s*\[(.*)\]\s*$/.exec(line))) {
      listKey = null;
      out[m[1]] = m[2].trim() ? m[2].split(',').map(scalar) : [];
      continue;
    }
    if ((m = /^([a-z_]+):\s*(.+)$/.exec(line))) { listKey = null; out[m[1]] = scalar(m[2]); continue; }
    fail(`${where}: cannot read front-matter line: ${line}`);
  }
  return out;
}

function parseAnchor(a, where) {
  if (typeof a !== 'string') { fail(`${where}: anchor must be a string`); return null; }
  if (/^#[A-Za-z][\w:.-]*$/.test(a)) return { kind: 'id', value: a.slice(1) };
  const m = /^label:(.+)$/.exec(a);
  if (m && m[1].trim() === m[1]) return { kind: 'label', value: m[1] };
  fail(`${where}: anchor "${a}" must be "#element-id" or "label:Exact accessible name"`);
  return null;
}

function readWorksheets(modules) {
  const base = path.join(SRC, 'worksheets');
  const byModule = new Map(modules.map((m) => [m.id, m]));
  const worksheets = [];
  if (!fs.existsSync(base)) return worksheets;
  for (const modId of fs.readdirSync(base).sort()) {
    const dir = path.join(base, modId);
    if (!fs.statSync(dir).isDirectory()) continue;
    const mod = byModule.get(modId);
    for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.md')).sort()) {
      const where = `teach/_src/worksheets/${modId}/${f}`;
      const text = read(path.join(dir, f));
      const fm = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text);
      if (!fm) { fail(`${where}: must start with front matter between --- lines`); continue; }
      const meta = parseFrontMatter(fm[1], where);
      const name = f.replace(/\.md$/, '');
      if (!mod) { fail(`${where}: no module ${modId}`); continue; }
      const ex = mod.exhibits.find((x) => x.name === name);
      if (meta.exhibit !== name) fail(`${where}: exhibit must be ${name}`);
      if (meta.module !== modId) fail(`${where}: module must be ${modId}`);
      if (!ex) { fail(`${where}: ${name} is not an exhibit of module ${modId}`); continue; }
      if (ex.worksheet !== name) fail(`teach/_src/modules/${modId}.json: exhibit ${name} has a worksheet; set "worksheet": "${name}"`);
      if (!Number.isInteger(meta.minutes) || meta.minutes <= 0) fail(`${where}: minutes must be a positive integer`);
      /* The module page prints the exhibit's minutes and sums them for the module's class
         time; the worksheet page prints its own. Nothing compared them until 2026-09-22, so
         the two could drift apart and both look authoritative. They are one figure. */
      if (ex && Number.isInteger(ex.minutes) && ex.minutes !== meta.minutes) {
        fail(`${where}: minutes is ${meta.minutes} but teach/_src/modules/${modId}.json gives ${name} ${ex.minutes} — they are the same figure and must agree`);
      }
      /* An empty list is allowed and means what it says: this worksheet's class sequence
         serves none of the module's outcomes. The module data then has to say what it does
         instead, so the gap is recorded rather than implied. */
      if (!Array.isArray(meta.outcomes) ||
          !meta.outcomes.every((n) => Number.isInteger(n) && n >= 1 && n <= mod.outcomes.length)) {
        fail(`${where}: outcomes must list module outcome numbers (1 to ${mod.outcomes.length}), or be empty`);
      }
      if (Array.isArray(meta.outcomes) && !meta.outcomes.length && !(ex && ex.outcome_note)) {
        fail(`teach/_src/modules/${modId}.json: ${name} serves no outcome, so its exhibit entry needs an "outcome_note" saying what it does in class`);
      }
      if (!/^[0-9a-f]{7,40}$/.test(String(meta.source_commit || ''))) fail(`${where}: source_commit must be the lab commit the worksheet was checked against`);
      if (!DATE_RE.test(String(meta.checked || ''))) fail(`${where}: checked must be YYYY-MM-DD`);
      if (!Array.isArray(meta.anchors) || !meta.anchors.length) fail(`${where}: anchors must list every control a step names`);
      const anchors = (meta.anchors || []).map((a) => parseAnchor(a, where)).filter(Boolean);
      const body = renderWorksheetBody(fm[2], where);
      worksheets.push({ module: mod, exhibit: ex, name, meta, anchors, body, source: `teach/_src/worksheets/${modId}/${f}` });
    }
  }
  for (const m of modules) {
    for (const x of m.exhibits) {
      if (x.worksheet && !worksheets.find((w) => w.module === m && w.name === x.name)) {
        fail(`teach/_src/modules/${m.id}.json: ${x.name} names a worksheet but teach/_src/worksheets/${m.id}/${x.name}.md does not exist`);
      }
    }
  }
  return worksheets;
}

/* ---------- the Markdown subset worksheets are written in ----------
 * ## and ### headings, paragraphs, "- " and "1. " lists (one level), pipe tables,
 * "> " notes, and inline `code`, **bold**, *italic* and [links](https://...).
 * Anything else — raw HTML, images, code fences — is refused, so a worksheet
 * cannot quietly render differently from how its raw .md reads. */
function inline(s, where) {
  if (/<|!\[/.test(s)) fail(`${where}: raw HTML and images are not supported: ${s}`);
  const codes = [];
  let t = s.replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000`; });
  t = esc(t);
  t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => {
    if (!/^https:\/\//.test(url)) fail(`${where}: links must be https:// URLs: ${url}`);
    return `<a href="${url}">${label}</a>`;
  });
  t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  t = t.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  return t.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codes[Number(i)])}</code>`);
}

function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function renderWorksheetBody(md, where) {
  const lines = md.split('\n');
  const out = [];
  const found = [];
  let section = null;
  let i = 0;
  let tableNo = 0;
  const answerable = () => section && section !== 'record' && section !== 'do';
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    let m;
    if ((m = /^(#{2,3}) (.+)$/.exec(line))) {
      const level = m[1].length;
      const text = m[2].trim();
      if (level === 2) {
        if (section) out.push('</section>');
        found.push(text);
        section = slugify(text) === 'fix-extend' || text === 'Fix' || text === 'Extend' ? 'fix' : slugify(text);
        out.push(`<section class="ws-sec ws-sec--${section}" aria-labelledby="ws-${section}">`);
        out.push(`<h2 id="ws-${section}">${inline(text, where)}</h2>`);
      } else {
        out.push(`<h3>${inline(text, where)}</h3>`);
      }
      i++;
      continue;
    }
    if (/^(#|####|```|<|!\[)/.test(line)) { fail(`${where}: unsupported Markdown: ${line}`); i++; continue; }
    if (line.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) rows.push(lines[i++]);
      if (rows.length < 2 || !/^\|(\s*:?-{3,}:?\s*\|)+\s*$/.test(rows[1])) {
        fail(`${where}: a table needs a header row and a |---| separator row`);
        continue;
      }
      const cells = (r) => r.replace(/^\|/, '').replace(/\|\s*$/, '').split('|').map((c) => c.trim());
      const head = cells(rows[0]);
      tableNo++;
      out.push(`<div class="ws-table" role="region" tabindex="0" aria-label="${esc(`Record table ${tableNo}: ${head.join(', ')}`)}">`);
      out.push('<table>');
      out.push('<thead><tr>' + head.map((h) => `<th scope="col">${inline(h, where)}</th>`).join('') + '</tr></thead>');
      out.push('<tbody>');
      for (const r of rows.slice(2)) {
        const c = cells(r);
        if (c.length !== head.length) fail(`${where}: table row has ${c.length} cells, header has ${head.length}: ${r}`);
        out.push('<tr>' + c.map((v, k) => (k === 0 && v
          ? `<th scope="row">${inline(v, where)}</th>`
          : v ? `<td>${inline(v, where)}</td>` : '<td class="ws-blank"><span class="visually-hidden">blank for your answer</span></td>')).join('') + '</tr>');
      }
      out.push('</tbody></table></div>');
      continue;
    }
    if (/^(- |\d+\. )/.test(line)) {
      const ordered = /^\d+\. /.test(line);
      const items = [];
      while (i < lines.length && (ordered ? /^\d+\. /.test(lines[i]) : lines[i].startsWith('- '))) {
        let item = lines[i].replace(ordered ? /^\d+\. / : /^- /, '');
        i++;
        while (i < lines.length && /^ {2,}\S/.test(lines[i])) item += ' ' + lines[i++].trim();
        items.push(item);
      }
      const tag = ordered ? 'ol' : 'ul';
      const cls = answerable() ? ' class="ws-answer"' : '';
      out.push(`<${tag}${cls}>` + items.map((it) => `<li>${inline(it, where)}</li>`).join('') + `</${tag}>`);
      continue;
    }
    if (line.startsWith('> ')) {
      const para = [];
      while (i < lines.length && lines[i].startsWith('> ')) para.push(lines[i++].slice(2));
      out.push(`<aside class="ws-note"><p>${inline(para.join(' '), where)}</p></aside>`);
      continue;
    }
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,}|\||- |\d+\. |> |```|<|!\[)/.test(lines[i])) para.push(lines[i++].trim());
    out.push(`<p>${inline(para.join(' '), where)}</p>`);
  }
  if (section) out.push('</section>');
  const want = WORKSHEET_SECTIONS.join(' → ') + ' → Fix / Extend';
  const okOrder = found.length === 5 &&
    WORKSHEET_SECTIONS.every((s, k) => found[k] === s) && LAST_SECTION.includes(found[4]);
  if (!okOrder) fail(`${where}: sections must be exactly ${want} (found: ${found.join(' → ') || 'none'})`);
  return out.join('\n');
}

/* Minutes are class time, and every page states what that covers in the same words:
   Predict is answered before the exhibit is opened, so it is reading rather than lab
   time, and Explain is a debrief the instructor leads rather than written work in the
   room. Both change the number materially, so neither is left to be inferred. */
const CLASS_TIME_NOTE = 'Predict is pre-class reading and Explain is a spoken debrief';

function classTime(minutes) {
  return `About ${minutes} minutes of class time; ${CLASS_TIME_NOTE}`;
}

/* The line a faculty member keeps on an adapted worksheet. */
function attributionLine(cff, site) {
  return `${cff.siteName} teaching materials by ${cff.given} ${cff.family}, ${cff.licenseInfo.short} — ${site.hub_url}teach/`;
}

function licenceFoot(cff, site) {
  if (!cff.licenseInfo) return '';
  return `<p class="t-foot-licence">Teaching materials: <a href="${cff.licenseInfo.url}">${esc(cff.licenseInfo.short)}</a>. `
    + `You may ${esc(cff.licenseInfo.freedoms)}. When you adapt one, keep this line on it: `
    + `<span class="t-attrib">${esc(attributionLine(cff, site))}</span></p>`;
}

/* ---------- page chrome ---------- */

const FAVICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%23162b2a'/%3E%3Ctext x='16' y='22' font-family='monospace' font-size='14' font-weight='700' text-anchor='middle' fill='%234dcfb0'%3ECL%3C/text%3E%3C/svg%3E";

function page({ depth, title, description, canonical, date, author, crumbs, main, jsonld, licence, teachBase, head = [], scripts = [] }) {
  const up = teachBase || (depth ? '../'.repeat(depth) : './');
  const hub = '../'.repeat(depth + 1);
  const slash = date.replace(/-/g, '/');
  const meta = [
    `<meta name="description" content="${esc(description)}">`,
    `<link rel="canonical" href="${esc(canonical)}">`,
    `<link rel="icon" type="image/svg+xml" href="${FAVICON}">`,
    `<link rel="stylesheet" href="${up}teach.css">`,
    '<link rel="schema.DC" href="http://purl.org/dc/elements/1.1/">',
    `<meta name="DC.title" content="${esc(title)}">`,
    `<meta name="DC.creator" content="${esc(author)}">`,
    `<meta name="DC.date" content="${date}">`,
    `<meta name="DC.identifier" content="${esc(canonical)}">`,
    '<meta name="DC.publisher" content="Crypto Lab">',
    '<meta name="DC.type" content="InteractiveResource">',
    '<meta name="DC.language" content="en">',
    `<meta name="citation_title" content="${esc(title)}">`,
    `<meta name="citation_author" content="${esc(author)}">`,
    `<meta name="citation_publication_date" content="${slash}">`,
    `<meta name="citation_public_url" content="${esc(canonical)}">`,
  ];
  if (jsonld) meta.push(`<script type="application/ld+json">\n${JSON.stringify(jsonld, null, 2).replace(/</g, '\\u003c')}\n</script>`);
  /* The shared site header (tools/site-header.js) is the same on every hub
     page; the breadcrumb stays below it, because it is this page's own place
     in the teaching layer rather than site navigation. The brand moved into
     the shared header, so the crumb bar no longer repeats it. */
  const file = new URL(canonical).pathname.replace(/^\//, '') + 'index.html';
  const assets = siteHeader.assetsFor(file);
  if (siteHeader.hasMarkdown(file)) meta.push('<link rel="alternate" type="text/markdown" href="index.md" title="This page as Markdown (for LLMs)">');
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, k) => ({ '@type': 'ListItem', position: k + 1, name: c.label, item: c.href ? new URL(c.href, canonical).href : canonical })),
  };
  meta.push(`<script type="application/ld+json">${JSON.stringify(breadcrumb).replace(/</g, '\\u003c')}</script>`);
  meta.push(assets.css, assets.js, ...head);
  const trail = crumbs.map((c, k) => (k === crumbs.length - 1
    ? `<li><span aria-current="page">${esc(c.label)}</span></li>`
    : `<li><a href="${c.href}">${esc(c.label)}</a></li>`)).join('');
  return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} — Crypto Lab</title>
${meta.join('\n')}
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
${siteHeader.blockFor(file)}
<div class="t-top">
  <nav class="t-crumbs" aria-label="Breadcrumb"><ol>${trail}</ol></nav>
</div>
<main id="main" class="t-main">
${main}
</main>
<footer class="t-foot">
  <p class="t-foot-links"><a href="${hub}">Crypto Lab catalog</a> · <a href="${up}">Teach with Crypto Lab</a> · <a href="https://github.com/systemslibrarian/crypto-lab">Source on GitHub</a></p>
  ${licence || ''}
  <blockquote class="t-quote"><p>So whether you eat or drink or whatever you do, do it all for the glory of God.</p><cite>1 Corinthians 10:31</cite></blockquote>
</footer>
<script src="${up}teach.js"></script>
${scripts.map((s) => `${s}\n`).join('')}</body>
</html>
`;
}

/* ---------- citations ---------- */

function authorName(cff) { return `${cff.family}, ${cff.given}`; }

function apaCollection(cff) {
  return `${cff.family}, ${cff.initials} (${cff.year}). <em>${esc(cff.title)}</em> (Version ${esc(cff.version)}) [Computer software]. ${esc(cff.url)}`;
}

/* BibTeX goes inside a <pre>: escape it as HTML, then put the accessed-date span back. */
const ACCESSED = '\u0001ACCESSED\u0001';
const bibHtml = (text) => esc(text).split(ACCESSED).join('<span data-accessed="iso">[date accessed]</span>');
/* Backslash FIRST, or an input backslash survives as an active TeX command and
   the escapes added after it become its arguments (CodeQL js/incomplete-sanitization). */
/* ONE PASS, because sequential replaces reprocess their own output. The first
   attempt escaped the backslash to a TeX command ending in braces and then
   stripped braces, removing the ones it had just inserted; escaping the other
   specials afterwards would have hit that backslash again. A single replace
   with a function never re-scans what it wrote, so braces are dropped first
   and each remaining special is escaped exactly once. */
const bibText = (s) => String(s)
  .replace(/[{}]/g, '')
  .replace(/[\\&%#_$~^]/g, (c) => (c === '\\' ? '\\textbackslash{}' : `\\${c}`));

function bibCollection(cff) {
  return bibHtml([
    `@misc{${cff.family.toLowerCase()}_crypto_lab_${cff.year},`,
    `  author       = {${bibText(cff.family)}, ${bibText(cff.given)}},`,
    `  title        = {${bibText(cff.title)}},`,
    `  year         = {${cff.year}},`,
    `  version      = {${bibText(cff.version)}},`,
    `  howpublished = {\\url{${cff.url}}},`,
    `  note         = {Accessed ${ACCESSED}}`,
    '}',
  ].join('\n'));
}

/* No year field, and deliberately not "(n.d.)".
   "(n.d.)" is a claim: it says no date exists for this work. One does - each exhibit is
   a living page with a history - this collection just does not publish a per-exhibit
   publication date that would be true of the build a reader is looking at. Asserting
   the absence of something that exists is worse than omitting a field, so the field is
   omitted and the retrieval date carries the "which version" job, which is the job it
   is for. */
/* An exhibit's year is the year of the lab commit the worksheet was checked against -
   the build a reader is actually looking at - and nothing else. An exhibit whose commit
   date is not recorded gets no year rather than a guess or an "(n.d.)". */
const exhibitYear = (x) => (x.source_commit_date ? x.source_commit_date.slice(0, 4) : '');

function apaExhibit(cff, card, year) {
  return `${cff.family}, ${cff.initials} ${year ? `(${esc(year)}). ` : ''}<em>${esc(card.title)}</em> [Interactive teaching demonstration]. ${esc(cff.siteName)}. `
    + `Retrieved <span data-accessed="apa">[date accessed]</span>, from ${esc(card.url)}`;
}

function bibExhibit(cff, card, year) {
  const key = `${cff.family.toLowerCase()}_${card.slug.replace(/^crypto-lab-/, '').replace(/[^a-z0-9]+/g, '_')}`;
  return bibHtml([
    `@misc{${key},`,
    `  author       = {${bibText(cff.family)}, ${bibText(cff.given)}},`,
    `  title        = {${bibText(card.title)}},`,
    ...(year ? [`  year         = {${bibText(year)}},`] : []),
    `  howpublished = {\\url{${card.url}}},`,
    `  note         = {${bibText(cff.siteName)}. Accessed ${ACCESSED}}`,
    '}',
  ].join('\n'));
}

/* ---------- /teach/<module>/ ---------- */

const minutesOf = (m, core) => m.exhibits.filter((x) => (x.role === 'extension') !== core).reduce((s, x) => s + x.minutes, 0);

function list(items, cls) {
  return `<ul${cls ? ` class="${cls}"` : ''}>` + items.map((s) => `<li>${esc(s)}</li>`).join('') + '</ul>';
}

function notChecked() {
  return '<span class="t-pending">Not yet checked. This is filled in when the module’s worksheets are written.</span>';
}

/* What an instructor acts on: which engines were checked, whether it holds at phone
   width, the date, and anything that is not a clean pass — one short line each. The
   per-engine detail, the transfer sizes and the source lines behind every verdict stay
   in the module's data file, which this block links to. */
function checksBlock(m, site) {
  const checked = m.exhibits.filter((x) => x.support);
  const dates = [...new Set(checked.map((x) => x.support.checked))].sort();
  const engines = [...new Set(checked.flatMap((x) => x.support.results.map((r) => r.engine.split(' ')[0])))];
  const supportExceptions = checked.filter((x) => x.support.results.some((r) => r.result !== 'pass'));
  const privacyChecked = m.exhibits.filter((x) => x.privacy);
  const privacyExceptions = privacyChecked.filter((x) => x.privacy.other_origins.length || x.privacy.cookies.length || x.privacy.headline);
  const dataUrl = `https://github.com/${site.repo}/blob/${site.branch}/teach/_src/modules/${m.id}.json`;
  const list2 = (items) => `<ul>${items.map((s) => `<li>${s}</li>`).join('')}</ul>`;

  if (!checked.length && !privacyChecked.length) {
    return `<p>${notChecked()}</p>\n<p>The worksheet drift check reads this module’s <a href="anchors.json">anchors manifest</a>.</p>`;
  }
  const support = checked.length
    ? `<p><strong>Browser support.</strong> Every exhibit in this module, and every step of its worksheet, was run in `
      + `${listSentence(engines)} at a desktop width and at a phone width (1280 by 720 and 390 by 720), `
      + `checked ${dates.join(' and ')}.`
      + (supportExceptions.length ? ` ${supportExceptions.length === 1 ? 'One exhibit needs a word of warning' : 'Some exhibits need a word of warning'}:` : ' No exhibit had a problem at either width.')
      + `</p>`
      + (supportExceptions.length ? list2(supportExceptions.map((x) => {
        const on = rederivedOn(x);
        return `<strong>${esc(x.card.title)}</strong> — ${esc(x.support.headline)}`
          + (on.length ? ` <span class="t-dated">Last re-derived against the live page ${esc(on.join(' and '))}.</span>` : '');
      })) : '')
    : '';
  const privacy = privacyChecked.length
    ? `<p><strong>Privacy.</strong> Opening these exhibits sends nothing to anyone but the site they are served from: `
      + `no exhibit sets a cookie, and none stores anything beyond the setting that pins its dark theme.`
      + (privacyExceptions.length ? ` The exception${privacyExceptions.length === 1 ? '' : 's'}:` : '')
      + `</p>`
      + (privacyExceptions.length ? list2(privacyExceptions.map((x) => `<strong>${esc(x.card.title)}</strong> — ${esc(x.privacy.headline || ('loads a web font from ' + x.privacy.other_origins.join(' and ')))}`)) : '')
    : '';
  return `${support}\n${privacy}\n<p><a href="${dataUrl}">Detailed check results</a> — engine versions, every step run, transfer sizes, and the source line behind each run-specific verdict. The worksheet drift check reads this module’s <a href="anchors.json">anchors manifest</a>.</p>`;
}

/* A note that asserts something about a live exhibit carries the date it was last
   checked against one, printed where the note is read rather than in a table
   elsewhere: the reader deciding whether to trust it is the reader looking at it. */
function notesList(items) {
  return `<ul>${(items || []).map((n) => {
    const text = esc(noteText(n));
    const on = typeof n === 'string' ? '' : n.rederived;
    return `<li>${text}${on ? ` <span class="t-dated">Re-derived against the live page ${esc(on)}.</span>` : ''}</li>`;
  }).join('')}</ul>`;
}

/* "a, b and c" */
function listSentence(items) {
  if (items.length < 2) return esc(items[0] || '');
  return esc(items.slice(0, -1).join(', ')) + ' and ' + esc(items[items.length - 1]);
}

/* The "Ready to teach" block: what an instructor needs in order to decide whether
   this module fits their next class, derived entirely from the module file. No field
   in it is written by hand, so nothing here can drift from the checks further down
   the page — the Checks section below stays the full record, and this is a reading
   of it.

   What it deliberately does not say: that a module works in engines nobody ran, or
   on hardware nobody tested. The engines named are the engines with a recorded
   result, the widths named are the widths those results were taken at, and an
   exhibit with a recorded issue is named rather than averaged away. */
/* The date the issues recorded against an exhibit were last checked against the live
   page — not the date the exhibit was first observed. The two drift apart, and it is
   the re-derivation date that says whether a published issue still describes the lab. */
const rederivedOn = (x) => [...new Set(((x.support || {}).results || [])
  .filter((r) => r.result !== 'pass').map((r) => r.rederived).filter(Boolean))].sort();

function readyBlock(m, core, ext) {
  const results = m.exhibits.flatMap((x) => ((x.support || {}).results || []).map((r) => ({ x, r })));
  const engines = [...new Set(results.map(({ r }) => r.engine))].sort();
  const widths = results.map(({ r }) => r.viewport).join(' ');
  const where = [/1280/.test(widths) ? 'desktop width' : '', /390/.test(widths) ? 'phone width' : '']
    .filter(Boolean).join(' and ');

  const seen = new Map();
  for (const { x, r } of results.filter(({ r }) => r.result !== 'pass')) {
    if (!seen.has(x.card.title)) seen.set(x.card.title, new Set());
    seen.get(x.card.title).add(r.engine);
  }
  const issues = [...seen]
    .map(([title, engs]) => `${esc(title)} (${listSentence([...engs].sort().map(esc))})`)
    .join('; ');
  /* A recorded issue is a claim about a lab, and it goes stale the way any other
     published figure does, so the block prints when it was last checked rather than
     leaving a reader to assume it is current. */
  const rederived = [...new Set(m.exhibits.flatMap(rederivedOn))].sort();

  const sheets = m.exhibits.filter((x) => x.worksheet)
    .map((x) => `<a href="${x.name}/">${esc(x.card.title)}</a>`).join(' · ');

  return `
<section class="t-ready" aria-labelledby="ready">
<h2 id="ready">Ready to teach</h2>
<dl class="t-ready-list">
  <div><dt>Class time</dt><dd>About ${core} minutes for the core sequence${ext ? `, plus about ${ext} minutes of extension` : ''}. ${esc(CLASS_TIME_NOTE.charAt(0).toUpperCase() + CLASS_TIME_NOTE.slice(1))}.</dd></div>
  <div><dt>Checked in</dt><dd>${listSentence(engines.map(esc))}${where ? `, at ${where}` : ''}.</dd></div>
  <div><dt>Known issues</dt><dd>${issues
    ? `${issues}. <a href="#readiness">What the checks found</a>. <span class="t-dated">Last re-derived against the live page ${esc(rederived.join(' and '))}.</span>`
    : `None recorded in <a href="#readiness">the checks below</a>.`}</dd></div>
  <div class="t-fact-wide"><dt>Worksheets</dt><dd>${sheets || 'None written yet.'}</dd></div>
</dl>
</section>
`;
}

function modulePage(m, cff, site, worksheets) {
  const canonical = `${site.hub_url}teach/${m.id}/`;
  const core = minutesOf(m, true);
  const ext = minutesOf(m, false);
  const rows = m.exhibits.map((x) => {
    const ws = worksheets.find((w) => w.module === m && w.name === x.name);
    /* What students do is a sentence, not a field: it gets its own full-width row rather
       than a column that squeezes it to a few words a line. */
    /* The title now addresses the TEACH page when there is one. A syllabus link
       should land a student on the worksheet that frames the exhibit, not on the
       raw lab; the live lab keeps its own marked outbound link in the nav row. */
    const head = ws ? `<a href="${x.name}/">${esc(x.card.title)}</a>` : `<a href="${esc(x.card.url)}">${esc(x.card.title)}</a>`;
    return `<tr><th scope="row" rowspan="3">${head}</th>`
      + `<td>${ROLE_LABEL[x.role]}</td><td>${x.minutes} min</td>`
      + `<td>${ws ? `<a href="${x.name}/">Worksheet<span class="visually-hidden"> for ${esc(x.card.title)}</span></a>` : '<span class="t-pending">Not yet written</span>'}</td></tr>`
      + `\n<tr class="t-row-note"><td colspan="3">${esc(x.students_do)}</td></tr>`
      /* The citation sits beside the exhibit it cites, rather than in a list further
         down that a reader has to match back up by title. */
      + `\n<tr class="t-row-nav"><td colspan="3">${exhibitNav(m, x, worksheets, { onWorksheet: false, compact: true })}</td></tr>`
      + `\n<tr class="t-row-cite" id="cite-${esc(x.card.slug)}"><td colspan="3">`
      + `<span class="t-cite-label">Cite this exhibit:</span> <span class="t-cite">${apaExhibit(cff, x.card, exhibitYear(x))}</span>`
      + `</td></tr>`;
  }).join('\n');
  const differ = m.exhibits.filter((x) => x.run_specific_values && x.run_specific_values.value === 'yes');
  const bibs = m.exhibits.map((x) => bibExhibit(cff, x.card, exhibitYear(x))).join('\n\n');
  const trimmed = m.trimmed.length
    ? `<section aria-labelledby="trimmed"><h2 id="trimmed">Left out of this sequence</h2>${list(m.trimmed.map((t) => `${t.name}: ${t.reason}`))}</section>`
    : '';
  const jsonld = {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: m.title,
    description: m.course_fit,
    url: canonical,
    inLanguage: 'en',
    learningResourceType: 'Course module',
    educationalUse: 'Classroom instruction',
    audience: { '@type': 'EducationalAudience', educationalRole: 'student', audienceType: m.audience },
    competencyRequired: m.prerequisites,
    teaches: m.outcomes,
    timeRequired: `PT${core}M`,
    isAccessibleForFree: true,
    author: { '@type': 'Person', name: `${cff.given} ${cff.family}` },
    dateModified: m.last_checked,
    isPartOf: { '@type': 'WebSite', name: cff.siteName, url: site.hub_url },
    hasPart: m.exhibits.map((x) => ({ '@type': 'LearningResource', name: x.card.title, url: x.card.url, learningResourceType: 'Interactive demonstration' })),
  };
  const main = `
<header class="t-hero">
  <p class="t-eyebrow">Course module</p>
  <h1>${esc(m.title)}</h1>
  <p class="t-lede">${esc(m.course_fit)}</p>
</header>

<dl class="t-facts">
  <div${m.audience.length > 80 ? ' class="t-fact-wide"' : ''}><dt>Audience</dt><dd>${esc(m.audience)}</dd></div>
  <div><dt>Class time</dt><dd>About ${core} minutes of class time for the core sequence${ext ? `, plus about ${ext} minutes of extension` : ''}. ${esc(CLASS_TIME_NOTE.charAt(0).toUpperCase() + CLASS_TIME_NOTE.slice(1))}.${m.time_note ? ` ${esc(m.time_note)}` : ''}</dd></div>
  <div><dt>Last checked</dt><dd>${esc(m.last_checked)}</dd></div>
</dl>

${readyBlock(m, core, ext)}
<section aria-labelledby="prereq"><h2 id="prereq">Prerequisites</h2>${list(m.prerequisites)}</section>

<section aria-labelledby="outcomes"><h2 id="outcomes">Learning outcomes</h2>
<ol>${m.outcomes.map((o) => `<li>${esc(o)}</li>`).join('')}</ol>
${meetingOutcomes(m, worksheets)}</section>

<section aria-labelledby="sequence"><h2 id="sequence">Sequence</h2>
${m.exhibits.filter((x) => x.outcome_note || x.time_note).map((x) => [x.time_note, x.outcome_note].filter(Boolean)
    .map((note) => `<p class="t-outcome-note"><strong>${esc(x.card.title)}:</strong> ${esc(note)}</p>`).join('\n')).join('\n')}
<p>Each exhibit opens in its own site. Roles: <strong>Intro</strong> builds the idea, <strong>Break it</strong> has students cause the failure, <strong>Fix</strong> shows the construction that holds, and <strong>Extension</strong> is optional depth.</p>
<div class="t-table" role="region" tabindex="0" aria-label="Module sequence">
<table>
<thead><tr><th scope="col">Exhibit</th><th scope="col">Role</th><th scope="col">Time</th><th scope="col">Worksheet</th></tr></thead>
<tbody>
${rows}
</tbody>
</table>
</div>
${differ.length ? `<p class="t-callout">In ${differ.map((x) => esc(x.card.title)).join(', ')}, keys or inputs are generated fresh for each run, so your values will differ from your classmates’.</p>` : ''}
<p class="no-print"><a class="t-btn t-btn--ghost" href="print/">Hand-out: every worksheet in this module, in sequence order</a></p>
</section>

<section aria-labelledby="assess"><h2 id="assess">What students hand in</h2>
<p><strong>${esc(m.assessment.name)}.</strong> ${esc(m.assessment.description)}</p>
<p>It is drawn from what the worksheets already produce, so it adds no new task. Values differ from run to run, so there is no key to mark against: what a marker is reading is whether each claim is tied to something the student recorded, and whether the reasoning from it holds.</p>
</section>
${trimmed}
<section aria-labelledby="discuss"><h2 id="discuss">Discussion questions</h2>
<ol>${m.discussion_questions.map((q) => `<li>${esc(q)}</li>`).join('')}</ol></section>

<section aria-labelledby="notes"><h2 id="notes">Instructor notes</h2>
<p>These notes are public, and they are conceptual on purpose: they describe what students should notice and why, never the specific values a run produces.</p>
<h3>Expected observations</h3>${notesList(m.instructor_notes.expected_observations)}
<h3>Common misconceptions</h3>${notesList(m.instructor_notes.misconceptions)}
<h3>Conceptual answers</h3>${notesList(m.instructor_notes.conceptual_answers)}
</section>

<section aria-labelledby="readiness"><h2 id="readiness">Checks</h2>
${checksBlock(m, site)}
</section>

<section aria-labelledby="syllabus"><h2 id="syllabus">For your syllabus</h2>
${syllabusBlock(site, 'module-syllabus', canonical)}
</section>

<section aria-labelledby="cite"><h2 id="cite">How to cite this module’s exhibits</h2>
<p>Each exhibit's citation is in the Sequence table above, in that exhibit's own row. Exhibits change as they are improved, so the retrieval date is what says which version you used; it is filled in from your device's clock when the page loads.</p>
<details><summary>BibTeX</summary><pre class="t-pre">${bibs}</pre></details>
<p>To cite the whole collection, see <a href="../#cite">How to cite</a>.</p>
</section>
`;
  return page({
    depth: 1, title: m.title, description: m.course_fit, canonical, date: m.last_checked,
    author: authorName(cff), jsonld,
    crumbs: [{ label: 'Crypto Lab', href: '../../' }, { label: 'Teach', href: '../' }, { label: m.title }],
    main,
    licence: licenceFoot(cff, site),
  });
}

/* The syllabus line now carries an ADDRESS, and it is the teach page rather than
   the lab. What an instructor pastes into a syllabus should land a student on
   the worksheet that frames the exhibit; the live lab is one marked link away
   from there. Without a url this block copied a sentence and no destination. */
function syllabusBlock(site, id, url) {
  return `<div class="t-syllabus">
<p id="${id}" class="t-syllabus-line">${esc(site.syllabus_line)}${url ? ` ${esc(url)}` : ''}</p>
<button type="button" class="t-btn" data-copy="${id}">Copy syllabus line</button>
<span class="t-copy-status" role="status" aria-live="polite"></span>
</div>`;
}

/* ---------- /teach/<module>/<exhibit>/ ---------- */

/** The short nav carried by every worksheet and every sequence row.
 *
 * Position is the exhibit's place in the published sequence. A MEETING BOUNDARY
 * is shown only where the `meeting` field says there is one - never worked out
 * from a running total of minutes, because those minutes are re-derived whenever
 * an exhibit is recosted and a boundary computed from them would move with them.
 *
 * Previous and next stay inside /teach/. Only "exhibit" leaves for the live lab,
 * and it is marked as leaving.
 */
/** Which outcomes each meeting finishes — DERIVED, not asserted.
 *
 * Read from the worksheets' own `outcomes` tags grouped by each exhibit's
 * `meeting`, so the claim on the module page cannot drift from what the
 * worksheets say they serve. An outcome is listed under the LAST meeting that
 * serves it, because that is where a student finishes it; listing it under the
 * first would promise it complete before it is.
 *
 * Returns nothing when a module declares fewer than two meetings. A module with
 * no stated boundary has no split to report, and inventing one would be the page
 * claiming a structure its sources do not have.
 */
function meetingOutcomes(m, worksheets) {
  const meetings = [...new Set(m.exhibits.map((x) => x.meeting).filter((n) => n !== undefined))].sort((a, b) => a - b);
  if (meetings.length < 2) return '';
  const last = new Map();
  for (const x of m.exhibits) {
    if (x.meeting === undefined) continue;
    const ws = worksheets.find((w) => w.module === m && w.name === x.name);
    if (!ws) continue;
    for (const n of ws.meta.outcomes || []) last.set(n, Math.max(last.get(n) || 0, x.meeting));
  }
  const rows = meetings.map((mt) => {
    const nums = [...last.entries()].filter(([, v]) => v === mt).map(([k]) => k).sort((a, b) => a - b);
    const names = m.exhibits.filter((x) => x.meeting === mt).map((x) => x.card.title);
    return `<li><strong>Meeting ${mt}</strong> — ${esc(names.join(', '))}: `
      + (nums.length
        ? `finishes ${nums.length === 1 ? 'outcome' : 'outcomes'} ${nums.join(', ')}`
        : 'finishes no outcome on its own')
      + '</li>';
  }).join('');
  return `<h3>Which meeting finishes which outcome</h3>
<ul class="t-meeting-outcomes">${rows}</ul>
<p>Taken from each worksheet's own outcome tags, grouped by the meeting its exhibit sits in. An outcome is listed where a student finishes it, not where it is first met.</p>`;
}

function exhibitNav(m, x, worksheets, { onWorksheet, compact }) {
  const seq = m.exhibits;
  const i = seq.indexOf(x);
  const hasWs = (e) => !!worksheets.find((w) => w.module === m && w.name === e.name);
  const prev = i > 0 ? seq[i - 1] : null;
  const next = i + 1 < seq.length ? seq[i + 1] : null;
  const href = (e) => (onWorksheet ? `../${e.name}/` : `${e.name}/`);
  const link = (e, label) => (e && hasWs(e)
    ? `<a href="${href(e)}">${label}</a>`
    : `<span class="t-exnav-off">${label}</span>`);
  const boundary = (e) => (e && e.meeting !== undefined && x.meeting !== undefined && e.meeting !== x.meeting
    ? ` <span class="t-exnav-meeting">(meeting ${e.meeting})</span>` : '');
  const self = onWorksheet
    ? '<span class="t-exnav-here" aria-current="page">worksheet</span>'
    : (hasWs(x) ? `<a href="${x.name}/">worksheet</a>` : '<span class="t-exnav-off">worksheet</span>');
  /* In a sequence ROW the first two lines are the row itself - the table already
     has an Exhibit column, a Role column and a Time column - so the compact form
     carries the position and the links and repeats nothing. It is also narrower,
     which matters: the full form held the table open past the viewport at 390px. */
  const where = `<p class="t-exnav-where"><a href="${onWorksheet ? '../' : './'}">${esc(m.title)}</a> · exhibit ${i + 1} of ${seq.length}${x.meeting !== undefined ? ` · meeting ${x.meeting}` : ''}</p>`;
  const what = `<p class="t-exnav-what">${esc(x.card.title)} · ${ROLE_LABEL[x.role]} · ~${x.minutes} min</p>`;
  return `<nav class="t-exnav${compact ? ' t-exnav-compact' : ''}" aria-label="Exhibit navigation for ${esc(x.card.title)}">
${compact ? `<p class="t-exnav-where">Exhibit ${i + 1} of ${seq.length}${x.meeting !== undefined ? ` · meeting ${x.meeting}` : ''}</p>` : `${where}\n${what}`}
<ul class="t-exnav-links">
<li>${prev ? `${link(prev, compact ? '← previous' : `← ${esc(prev.card.title)}`)}${boundary(prev)}` : '<span class="t-exnav-off">← start</span>'}</li>
<li>${self}</li>
<li><a href="${esc(x.card.url)}" target="_blank" rel="noopener">exhibit <span aria-hidden="true">↗</span><span class="visually-hidden"> (opens the live lab in a new tab)</span></a></li>
<li>${next ? `${link(next, compact ? 'next →' : `${esc(next.card.title)} →`)}${boundary(next)}` : '<span class="t-exnav-off">end →</span>'}</li>
</ul>
</nav>`;
}

function worksheetPage(w, cff, site, worksheets) {
  const m = w.module;
  const x = w.exhibit;
  const canonical = `${site.hub_url}teach/${m.id}/${w.name}/`;
  const raw = `https://raw.githubusercontent.com/${site.repo}/${site.branch}/${w.source}`;
  const blob = `https://github.com/${site.repo}/blob/${site.branch}/${w.source}`;
  const served = w.meta.outcomes.map((n) => `<li>${esc(m.outcomes[n - 1])}</li>`).join('');
  const differ = x.run_specific_values && x.run_specific_values.value === 'yes'
    ? '<p class="t-callout">Keys or inputs in this exhibit are generated fresh for each run, so your values will differ from your classmates’.</p>' : '';
  const title = `Worksheet: ${x.card.title}`;
  const main = `
<header class="t-hero">
  <p class="t-eyebrow">Worksheet · <a href="../">${esc(m.title)}</a></p>
  <h1>${esc(title)}</h1>
</header>
${exhibitNav(m, x, worksheets, { onWorksheet: true })}

<dl class="t-facts">
  <div><dt>Exhibit</dt><dd><a href="${esc(x.card.url)}">${esc(x.card.title)}</a></dd></div>
  <div><dt>Time</dt><dd>${esc(classTime(w.meta.minutes))}</dd></div>
  <div><dt>Checked against</dt><dd>Lab commit <code>${esc(w.meta.source_commit)}</code> on ${esc(w.meta.checked)}</dd></div>
</dl>

<section aria-labelledby="serves"><h2 id="serves">Outcomes this worksheet serves</h2>${served
    ? `<ul>${served}</ul>`
    : `<p>None of this module's outcomes are served by this worksheet's class sequence.${x.outcome_note ? ` ${esc(x.outcome_note)}` : ''}</p>`}</section>

<div class="t-actions no-print">
  <button type="button" class="t-btn" data-print>Print / save as PDF</button>
  <a class="t-btn t-btn--ghost" href="${raw}">Raw Markdown to edit</a>
  <a class="t-btn t-btn--ghost" href="${blob}">View source on GitHub</a>
  <a class="t-btn t-btn--ghost" href="../print/">Hand-out for the whole module</a>
</div>

<div class="ws-student print-only" aria-hidden="true"><span>Name</span><span>Date</span></div>
${differ}
<div class="ws-body">
${w.body}
</div>

<p class="t-disclaimer">${esc(site.syllabus_line)}</p>
`;
  return page({
    depth: 2, title, description: `A Predict, Do, Record, Explain worksheet for the ${x.card.title} exhibit.`,
    canonical, date: w.meta.checked, author: authorName(cff),
    crumbs: [{ label: 'Crypto Lab', href: '../../../' }, { label: 'Teach', href: '../../' }, { label: m.title, href: '../' }, { label: x.card.title }],
    main,
    licence: licenceFoot(cff, site),
  });
}

/* The module hand-out: every worksheet of a module on one page, in the order the
   sequence runs them, so an instructor prints once instead of once per worksheet.
   It carries no new writing - each worksheet's body is the same body its own page
   renders, from the same source - so there is nothing here to drift away from them. */
function modulePrintPage(m, cff, site, worksheets) {
  const canonical = `${site.hub_url}teach/${m.id}/print/`;
  const ordered = m.exhibits
    .map((x) => ({ x, w: worksheets.find((w) => w.module === m && w.name === x.name) }))
    .filter((e) => e.w);
  const items = ordered.map(({ x, w }) => `
<article class="ws-handout" aria-labelledby="h-${esc(w.name)}">
  <h2 id="h-${esc(w.name)}">${esc(x.card.title)}</h2>
  <dl class="t-facts">
    <div><dt>Exhibit</dt><dd><a href="${site.hub_url}teach/${m.id}/${x.name}/">${esc(x.card.title)}</a>`
      + ` <span class="t-print-live">live exhibit: ${esc(x.card.url)}</span></dd></div>
    <div><dt>Time</dt><dd>${esc(classTime(w.meta.minutes))}</dd></div>
    <div><dt>Checked against</dt><dd>Lab commit <code>${esc(w.meta.source_commit)}</code> on ${esc(w.meta.checked)}</dd></div>
  </dl>
  <div class="ws-student print-only" aria-hidden="true"><span>Name</span><span>Date</span></div>
  <div class="ws-body">
${w.body}
  </div>
</article>`).join('\n');
  const main = `
<header class="t-hero">
  <p class="t-eyebrow">Hand-out · <a href="../">${esc(m.title)}</a></p>
  <h1>${esc(m.title)}: worksheets</h1>
  <p class="t-lede">Every worksheet in this module, in the order the sequence runs them. Each one starts on its own page when printed.</p>
</header>

<div class="t-actions no-print">
  <button type="button" class="t-btn" data-print>Print / save as PDF</button>
  <a class="t-btn t-btn--ghost" href="../">Back to the module</a>
</div>

${items}

<p class="t-disclaimer">${esc(site.syllabus_line)}</p>
`;
  return page({
    depth: 2, title: `${m.title}: worksheets`,
    description: `Every worksheet in the ${m.title} module, in sequence order, for printing as one hand-out.`,
    canonical, date: m.last_checked, author: authorName(cff),
    crumbs: [{ label: 'Crypto Lab', href: '../../../' }, { label: 'Teach', href: '../../' }, { label: m.title, href: '../' }, { label: 'Hand-out' }],
    main,
    licence: licenceFoot(cff, site),
  });
}

function anchorsManifest(m, worksheets, site) {
  const mine = worksheets.filter((w) => w.module === m);
  return JSON.stringify({
    module: m.id,
    title: m.title,
    about: 'The controls each worksheet names, by exhibit. Generated by tools/teach-build.js from the worksheet front matter; a lab whose build removes one of these breaks that worksheet.',
    worksheets: mine.map((w) => ({
      exhibit: w.name,
      repo: `systemslibrarian/${w.exhibit.slug}`,
      url: w.exhibit.card.url,
      worksheet: `${site.hub_url}teach/${m.id}/${w.name}/`,
      source_commit: String(w.meta.source_commit),
      checked: w.meta.checked,
      anchors: w.anchors,
    })),
  }, null, 2) + '\n';
}

/* ---------- /teach/ ---------- */

function landingPage(modules, worksheets, cards, cff, site, evidence, discovery) {
  let src = read(path.join(SRC, 'landing.html'));
  const slots = {
    modules: () => modules.map((m) => {
      const core = minutesOf(m, true);
      const names = m.exhibits.map((x) => esc(x.card.title) + (x.role === 'extension' ? ' <span class="t-tag">extension</span>' : '')).join(' · ');
      const written = worksheets.filter((w) => w.module === m).map((w) => esc(w.exhibit.card.title));
      return `<li class="t-module">
<h3><a href="${m.id}/">${esc(m.title)}</a></h3>
<p>${esc(m.course_fit)}</p>
<p class="t-meta"><strong>Audience:</strong> ${esc(m.audience)}<br><strong>Exhibits:</strong> ${names}<br><strong>Class time:</strong> about ${core} minutes for the core sequence<br><strong>Worksheets:</strong> ${written.length ? written.join(' · ') : 'in preparation'}</p>
</li>`;
    }).join('\n'),
    challenges: () => challengeDiscovery.kindSummary(discovery.owners),
    'hidden-bit-lab-link': () => challengeDiscovery.exerciseLabLink(discovery.owners, 'hidden-bit', 'https://systemslibrarian.github.io/crypto-lab-hidden-bit/#student-adversary'),
    'mac-race-lab-link': () => challengeDiscovery.exerciseLabLink(discovery.owners, 'mac-race', 'https://systemslibrarian.github.io/crypto-lab-mac-race/#attack-challenge'),
    syllabus: () => syllabusBlock(site, 'syllabus-line', `${site.hub_url}teach/`),
    'hub-observed': () => observedList(evidence.hub),
    'teach-observed': () => observedList(evidence.teach),
    exception: () => {
      const e = evidence.exception;
      const card = cards.get(e.exhibit);
      if (!card) { fail(`teach/_src/evidence.json: exception exhibit ${e.exhibit} has no card`); return ''; }
      return `<p><a href="${esc(card.url)}">${esc(card.title)}</a> is the exception the catalog itself names: its card says it has a live backend. `
        + `When its page loads it contacts <code>${esc(e.server_origin)}</code> (${esc(e.on_load)}), and the numbers you encrypt are sent there as ciphertext, with a public evaluation key, for the server to add. `
        + `<span class="t-dated">Observed ${esc(e.observed)} in ${esc(e.engine)}; server address read from ${esc(e.source)}.</span></p>`;
    },
    'cite-collection': () => `<p class="t-cite">${apaCollection(cff)}</p>
<pre class="t-pre">${bibCollection(cff)}</pre>`,
    /* A picker, not a list, and it uses <details> rather than script: one flat run of
       every exhibit in the catalog is a wall to scroll past, and a reader wants one
       citation. Grouped by the initial of the title because that is a property of the
       exhibit itself - a taxonomy would need maintaining, and would go stale. */
    'cite-exhibits': () => {
      /* The year, where one is recorded, comes from the module that pins the exhibit's
         commit. An exhibit no module pins has no commit recorded here, so no year. */
      const years = new Map();
      for (const m of modules) for (const x of m.exhibits) {
        const y = exhibitYear(x);
        if (y) years.set(x.card.slug, y);
      }
      const all = [...cards.values()].sort(byKey((c) => c.title));
      const groups = new Map();
      for (const c of all) {
        const key = /^[a-z]/i.test(c.title) ? c.title[0].toUpperCase() : '#';
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(c);
      }
      /* The summary lists the titles it holds. Without them this renders as 24
         identical collapsed rows reading "Titles beginning A" ... "Titles
         beginning Z" -- a wall of closed boxes that say nothing about whether
         the thing you want is inside, so a reader has to open all 24 to find
         one citation.

         The titles and NOT a count, deliberately: the count lint rejects
         "N exhibits" in generated output because a typed count and a computed
         one look identical on the page, and that guard is worth more than the
         number. The titles carry the same information and are the thing a
         reader is actually scanning for. */
      return [...groups].map(([key, items]) => `<details class="t-details t-pick">`
        + `<summary>Titles beginning ${esc(key)}`
        + `<span class="t-pick-titles">${esc(items.map((c) => c.title).join(' · '))}</span></summary>`
        + `<ul class="t-cites">${items.map((c) => `<li><p class="t-cite">${apaExhibit(cff, c, years.get(c.slug))}</p></li>`).join('\n')}</ul>`
        + `</details>`).join('\n');
    },
    'licence-terms': () => {
      if (!cff.licenseInfo) { fail('teach/LICENSE: no licence, so the reuse terms cannot be stated'); return ''; }
      return `<p>The module pages, worksheets and instructor notes here are published under the `
        + `<a href="${cff.licenseInfo.url}">${esc(cff.licenseInfo.name)}</a>. You may ${esc(cff.licenseInfo.freedoms)}: `
        + `print a worksheet for a class, rewrite it for your own students, translate it, or build it into a course pack.</p>`
        + `<p>To give credit, keep a line like this one on anything you adapt:</p>`
        + `<p class="t-attrib-block"><span class="t-attrib">${esc(attributionLine(cff, site))}</span></p>`
        + `<p>This covers the teaching materials only. Each demonstration keeps the licence in its own repository, and the `
        + `<a href="https://github.com/${site.repo}/blob/${site.branch}/teach/LICENSE">full licence text</a> sits beside these pages.</p>`;
    },
    'citation-file': () => `<a href="https://github.com/${site.repo}/blob/${site.branch}/CITATION.cff">CITATION.cff</a>`,
  };
  const used = new Set();
  src = src.replace(/<!-- teach:([a-z-]+) -->/g, (all, name) => {
    if (!slots[name]) { fail(`teach/_src/landing.html: unknown slot ${name}`); return all; }
    used.add(name);
    return slots[name]();
  });
  for (const k of Object.keys(slots)) if (!used.has(k)) fail(`teach/_src/landing.html: slot <!-- teach:${k} --> is missing`);
  return page({
    depth: 0, title: 'Teach with Crypto Lab',
    description: 'Course modules, worksheets, citation and privacy notes for instructors using Crypto Lab exhibits in class.',
    canonical: `${site.hub_url}teach/`, date: cff.date, author: authorName(cff),
    crumbs: [{ label: 'Crypto Lab', href: '../' }, { label: 'Teach' }],
    main: src.trimEnd(),
    licence: licenceFoot(cff, site),
  });
}

/* /challenges/: the learner's page. It lives outside teach/ because it is not
   for instructors, and is built here because the verified set, the page shell
   and the /teach/ summary that links to it are all here. */
function challengesPage(cff, site, discovery) {
  const { owners, manifest } = discovery;
  const start = readJson(path.join(SRC, 'challenge-start.json')) || { steps: [] };
  const groups = challengeDiscovery.byKind(owners);
  const levels = ['Beginner', 'Intermediate', 'Advanced'].filter((level) => owners.some((lab) => lab.level === level));
  const slots = {
    total: () => (owners.length ? `There are ${owners.length} to choose from.` : ''),
    toc: () => groups.map(({ kind }) => `    <li><a href="#challenge-kind-${kind.toLowerCase()}">${kind}</a></li>`).join('\n'),
    start: () => challengeDiscovery.startMarkup(owners, start.steps, new Set(manifest.labs.map((lab) => lab.id))),
    /* Hidden until challenges.js runs: without script the whole list shows. */
    filter: () => `<div class="ch-filter" role="group" aria-label="Filter Challenges by level" data-level-filter hidden>
<button type="button" data-level="" aria-pressed="true">All levels (${owners.length})</button>
${levels.map((level) => `<button type="button" data-level="${level}" aria-pressed="false">${level} (${owners.filter((lab) => lab.level === level).length})</button>`).join('\n')}
</div>
<p class="visually-hidden" role="status" data-level-status></p>`,
    list: () => challengeDiscovery.groupedMarkup(owners),
  };
  const used = new Set();
  let main;
  try {
    main = read(path.join(SRC, 'challenges.html')).replace(/<!-- challenges:([a-z-]+) -->/g, (all, name) => {
      if (!slots[name]) { fail(`teach/_src/challenges.html: unknown slot ${name}`); return all; }
      used.add(name);
      return slots[name]();
    });
  } catch (error) { fail(error.message); return ''; }
  for (const k of Object.keys(slots)) if (!used.has(k)) fail(`teach/_src/challenges.html: slot <!-- challenges:${k} --> is missing`);
  return page({
    depth: 0, teachBase: '../teach/', title: 'Challenges',
    description: 'Write short Python programs in your browser that recover secrets, forge messages and tell ciphers from random bytes. Start with a short ordered sequence, or pick by task and level.',
    canonical: `${site.hub_url}challenges/`, date: cff.date, author: authorName(cff),
    crumbs: [{ label: 'Crypto Lab', href: '../' }, { label: 'Challenges' }],
    main: main.trimEnd(),
    head: ['<link rel="stylesheet" href="challenges.css">'],
    scripts: ['<script src="challenges.js"></script>'],
  });
}

function observedList(o) {
  if (!o) return '<p class="t-pending">Not yet observed.</p>';
  const origins = o.other_origins.length
    ? '<ul>' + o.other_origins.map((x) => `<li><code>${esc(x.origin)}</code> — ${esc(x.what)}</li>`).join('') + '</ul>'
    : '<p>No requests to any other origin.</p>';
  return `<p><strong>${esc(o.label)}</strong> <span class="t-dated">Observed ${esc(o.observed)} in ${esc(o.engine)}. ${esc(o.method)}</span></p>
${origins}
<ul>
<li>Cookies: ${o.cookies.length ? o.cookies.map(esc).join(', ') : 'none set'}</li>
<li>Browser storage: ${o.storage.length ? o.storage.map(esc).join(', ') : 'none used'}</li>
<li>Scripts from other origins: ${o.external_scripts.length ? o.external_scripts.map(esc).join(', ') : 'none'}</li>
</ul>`;
}

/* ---------- .github/ISSUE_TEMPLATE: the three forms /teach/ links to ----------
 * Generated so the module dropdowns list exactly the modules that exist. */

const LEVELS = ['Secondary school', 'Community or technical college', 'Undergraduate, lower division',
  'Undergraduate, upper division', 'Graduate', 'Professional or continuing education', 'Other'];
const ISSUE_HEADER = '# GENERATED by tools/teach-build.js. Edit the form there, then rerun it.\n';
const y = (s) => JSON.stringify(s);
const opts = (list, pad) => list.map((o) => `${pad}- ${y(o)}`).join('\n');

function issueForms(modules) {
  const titles = modules.map((m) => m.title);
  const courseUse = `${ISSUE_HEADER}name: Using Crypto Lab in a course
description: Tell us where and how you use Crypto Lab in teaching. Nothing is listed publicly unless you tick the box.
title: "[Course use] "
body:
  - type: markdown
    attributes:
      value: |
        Thank you for telling us. Please leave out student names and any other personal information about students.
  - type: input
    id: institution
    attributes:
      label: Institution
    validations:
      required: true
  - type: input
    id: course
    attributes:
      label: Course
      description: Course name or number, if you would like to share it.
  - type: dropdown
    id: level
    attributes:
      label: Course level
      options:
${opts(LEVELS, '        ')}
    validations:
      required: true
  - type: dropdown
    id: module
    attributes:
      label: Module
      multiple: true
      options:
${opts([...titles, 'Individual exhibits, not a module'], '        ')}
    validations:
      required: true
  - type: input
    id: term
    attributes:
      label: Term
      placeholder: "Spring 2027"
    validations:
      required: true
  - type: textarea
    id: how
    attributes:
      label: How you use it
      description: Optional. Which exhibits, and whether in class, as homework or as a demonstration.
  - type: checkboxes
    id: listing
    attributes:
      label: Public listing
      options:
        - label: It is OK to list this institution and course publicly as using Crypto Lab.
          required: false
`;
  const problem = `${ISSUE_HEADER}name: Teaching material problem
description: A worksheet step that no longer matches its exhibit, an error in a module page, or an accessibility barrier.
title: "[Teaching material] "
labels: ["bug"]
body:
  - type: dropdown
    id: kind
    attributes:
      label: What kind of problem
      options:
        - "A worksheet step no longer matches its exhibit"
        - "An error in a module page or worksheet"
        - "Accessibility barrier"
        - "Privacy concern"
        - "Something else"
    validations:
      required: true
  - type: input
    id: page
    attributes:
      label: Page or exhibit
      description: The address of the teaching page or exhibit.
    validations:
      required: true
  - type: dropdown
    id: module
    attributes:
      label: Module
      options:
${opts([...titles, 'Not about a module'], '        ')}
  - type: input
    id: environment
    attributes:
      label: Browser, device and assistive technology
      description: For example the browser and its version, and a screen reader or magnifier if you use one.
  - type: textarea
    id: what
    attributes:
      label: What happened
    validations:
      required: true
  - type: textarea
    id: expected
    attributes:
      label: What you expected
`;
  const request = `${ISSUE_HEADER}name: Request a module
description: Ask for a course module on a topic you teach.
title: "[Module request] "
labels: ["enhancement"]
body:
  - type: input
    id: course
    attributes:
      label: Course
      description: The course the module would serve.
    validations:
      required: true
  - type: dropdown
    id: level
    attributes:
      label: Course level
      options:
${opts(LEVELS, '        ')}
    validations:
      required: true
  - type: textarea
    id: topics
    attributes:
      label: Topics
      description: What students should come away able to do, and any exhibits you already have in mind.
    validations:
      required: true
  - type: input
    id: term
    attributes:
      label: Term
      placeholder: "Spring 2027"
  - type: textarea
    id: notes
    attributes:
      label: Anything else
`;
  const dir = path.join(ROOT, '.github', 'ISSUE_TEMPLATE');
  return [
    [path.join(dir, 'course-use.yml'), courseUse],
    [path.join(dir, 'teaching-material-problem.yml'), problem],
    [path.join(dir, 'request-a-module.yml'), request],
  ];
}

/* ---------- index.html: the card-to-module map ---------- */

function courseModulesBlock(modules, owners) {
  const lines = modules.map((m) => `      { id: ${JSON.stringify(m.id)}, title: ${JSON.stringify(m.title)}, slugs: [${m.exhibits.map((x) => JSON.stringify(x.slug)).join(', ')}] }`);
  return `${BEGIN}\n    var COURSE_MODULES = [\n${lines.join(',\n')}\n    ];\n    var VERIFIED_CHALLENGES = ${challengeDiscovery.catalogScript(owners)};\n    ${END}`;
}

/* The "Teaching with Crypto Lab" band under the hero: one link per module. */
function bandModulesBlock(modules) {
  const items = modules.map((m) => `            <li><a href="teach/${m.id}/">${esc(m.title)}</a></li>`);
  return `${LIST_BEGIN}\n          <ul class="teach-band-modules" aria-label="Course modules">\n${items.join('\n')}\n          </ul>\n          ${LIST_END}`;
}

function withBandModules(html, modules) {
  const a = html.indexOf(LIST_BEGIN);
  const b = html.indexOf(LIST_END);
  if (a === -1 || b === -1 || b < a) {
    fail('index.html: the teach-build:modules markers are missing — the band\'s module links cannot be generated.');
    return html;
  }
  return html.slice(0, a) + bandModulesBlock(modules) + html.slice(b + LIST_END.length);
}

function withCourseModules(html, modules, owners) {
  const a = html.indexOf(BEGIN);
  const b = html.indexOf(END);
  if (a === -1 || b === -1 || b < a) {
    fail('index.html: the teach-build:begin / teach-build:end markers are missing — the card chips cannot be generated.');
    return html;
  }
  return html.slice(0, a) + courseModulesBlock(modules, owners) + html.slice(b + END.length);
}

/* ---------- lint ---------- */

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true }).sort((x, y) => (x.name < y.name ? -1 : 1))) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}

function lint() {
  const problems = [];
  if (!fs.existsSync(TEACH)) return problems;
  for (const f of walk(TEACH)) {
    if (!/\.(html|md|json|css|js|txt)$|LICENSE$/.test(f)) continue;
    read(f).split('\n').forEach((line, k) => {
      const m = COUNT_RE.exec(line);
      if (m) problems.push(`${rel(f)}:${k + 1}: "${m[0]}" — a hardcoded catalog count; compute it or leave it out`);
    });
  }
  return problems;
}

/* ---------- main ---------- */

function build() {
  const cards = readCards();
  let discovery;
  try { discovery = challengeDiscovery.readDiscovery(ROOT); }
  catch (error) { fail(error.message); }
  const cff = readCitation();
  const site = readJson(path.join(SRC, 'site.json')) || {};
  const evidence = readJson(path.join(SRC, 'evidence.json')) || {};
  const modules = readModules(cards);
  const worksheets = readWorksheets(modules);
  const files = new Map();
  if (errors.length) return { files, modules };
  files.set(path.join(TEACH, 'index.html'), landingPage(modules, worksheets, cards, cff, site, evidence, discovery));
  files.set(path.join(CHALLENGES, 'index.html'), challengesPage(cff, site, discovery));
  for (const m of modules) {
    files.set(path.join(TEACH, m.id, 'index.html'), modulePage(m, cff, site, worksheets));
    files.set(path.join(TEACH, m.id, 'print', 'index.html'), modulePrintPage(m, cff, site, worksheets));
    files.set(path.join(TEACH, m.id, 'anchors.json'), anchorsManifest(m, worksheets, site));
  }
  for (const w of worksheets) files.set(path.join(TEACH, w.module.id, w.name, 'index.html'), worksheetPage(w, cff, site, worksheets));
  for (const [p, body] of issueForms(modules)) files.set(p, body);
  files.set(INDEX, withBandModules(withCourseModules(read(INDEX), modules, discovery.owners), modules));
  return { files, modules };
}

/* Generated files that no source produces any more: index.html / anchors.json under
 * teach/, outside _src/. Hand-written assets (teach.css, teach.js, LICENSE) are not touched. */
function strays(files) {
  return walk(TEACH).filter((f) => !f.startsWith(SRC + path.sep) && f !== path.join(TEACH, 'index.html') &&
    /(^|[\\/])(index\.html|anchors\.json)$/.test(f) && !files.has(f));
}

function main() {
  const mode = process.argv[2] || 'write';
  if (mode === 'lint') {
    const p = lint();
    p.forEach((x) => console.error(x));
    console.log(p.length ? `Count lint: ${p.length} problem(s).` : 'Count lint: clean.');
    process.exit(p.length ? 1 : 0);
  }
  const { files, modules } = build();
  if (errors.length) {
    errors.forEach((e) => console.error('ERROR ' + e));
    process.exit(1);
  }
  const stale = strays(files);
  if (mode === 'check') {
    const differ = [...files].filter(([p, body]) => !fs.existsSync(p) || read(p) !== body).map(([p]) => rel(p));
    const problems = lint();
    differ.forEach((p) => console.error(`OUT OF DATE ${p}`));
    stale.forEach((p) => console.error(`STALE ${rel(p)} — no source generates it any more`));
    problems.forEach((p) => console.error(`COUNT ${p}`));
    if (differ.length || stale.length || problems.length) {
      console.error('Run: node tools/teach-build.js   (then commit the result; never hand-edit generated files)');
      process.exit(1);
    }
    console.log(`Teach pages in sync: ${modules.length} module(s), ${files.size} generated file(s); count lint clean.`);
    return;
  }
  if (mode !== 'write') { console.error(`Unknown mode ${mode}. Use: check | lint`); process.exit(2); }
  let wrote = 0;
  for (const [p, body] of files) {
    if (fs.existsSync(p) && read(p) === body) continue;
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, body);
    wrote++;
    console.log(`wrote ${rel(p)}`);
  }
  for (const p of stale) { fs.unlinkSync(p); console.log(`removed ${rel(p)} (no source generates it)`); }
  const problems = lint();
  problems.forEach((p) => console.error(`COUNT ${p}`));
  console.log(`${wrote} file(s) written, ${files.size - wrote} unchanged.` + (problems.length ? ' Count lint FAILED.' : ''));
  if (problems.length) process.exit(1);
}

main();

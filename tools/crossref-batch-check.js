#!/usr/bin/env node
/*
 * crossref-batch-check.js — verify one research batch's DOI metadata in one run.
 * Run: node tools/crossref-batch-check.js <batch.json> --json <evidence.json>
 * Prevents: guessed or drifted citation metadata passing review, and a Crossref 404 being misreported before the required DataCite fallback
 * Reads: the caller's research-batch JSON; https://api.crossref.org/works/<doi>; https://api.datacite.org/dois/<doi> after a Crossref 404; stable official URLs are recorded but not fetched
 * The input accounts for DOI and official-no-DOI sources; DOI rows call Crossref first and DataCite only on a Crossref 404.
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const DOI = /^10\.\d{4,9}\/\S+$/i;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const FIELDS = ['title', 'authors', 'venue', 'volume', 'issue', 'pages', 'year'];
const wait = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

function text(value) {
  return String(value ?? '')
    .replace(/<[^>]*>/g, '')
    .replaceAll('&amp;', '&').replaceAll('&lt;', '<').replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"').replaceAll('&#39;', "'")
    .normalize('NFKC').replace(/\s+/g, ' ').trim();
}

function authorName(author) {
  return text(author.name || [author.given, author.family].filter(Boolean).join(' '));
}

function years(message) {
  const out = new Set();
  for (const key of ['published-print', 'published-online', 'published', 'issued']) {
    const value = message[key]?.['date-parts']?.[0]?.[0];
    if (Number.isInteger(value)) out.add(value);
  }
  return [...out];
}

function normalizeRecord(message) {
  return {
    doi: text(message.DOI).toLowerCase(),
    title: text(message.title?.[0]),
    authors: (message.author || []).map(authorName),
    venue: text(message['container-title']?.[0]) || null,
    volume: text(message.volume) || null,
    issue: text(message.issue) || null,
    pages: text(message.page) || null,
    years: years(message),
  };
}

function normalizeDataCiteRecord(attributes) {
  const container = attributes.container || {};
  const firstPage = text(container.firstPage);
  const lastPage = text(container.lastPage);
  return {
    doi: text(attributes.doi).toLowerCase(),
    title: text(attributes.titles?.[0]?.title),
    authors: (attributes.creators || []).map((creator) => text(
      [creator.givenName, creator.familyName].filter(Boolean).join(' ') || creator.name,
    )),
    venue: text(container.title) || null,
    volume: text(container.volume) || null,
    issue: text(container.issue) || null,
    pages: firstPage && lastPage ? `${firstPage}-${lastPage}` : firstPage || lastPage || null,
    years: Number.isInteger(attributes.publicationYear) ? [attributes.publicationYear] : [],
  };
}

function validateBatch(batch) {
  const errors = [];
  const need = (condition, message) => { if (!condition) errors.push(message); };
  need(batch?.schemaVersion === 1, 'schemaVersion must be 1.');
  need(typeof batch?.batch === 'string' && batch.batch.length > 0, 'batch needs a name.');
  need(DATE.test(batch?.checkedOn || ''), 'checkedOn must be YYYY-MM-DD.');
  need(Array.isArray(batch?.papers) && batch.papers.length > 0, 'papers must be a non-empty array.');
  const identities = new Set();
  const perLab = new Map();
  for (const [index, paper] of (batch?.papers || []).entries()) {
    const label = `papers[${index}]`;
    need(/^[a-z0-9-]+$/.test(paper.lab || ''), `${label}.lab must be a stable lab id.`);
    need(typeof paper.paperId === 'string' && paper.paperId.length > 0, `${label}.paperId is required.`);
    const identity = `${paper.lab}/${paper.paperId}`;
    perLab.set(paper.lab, (perLab.get(paper.lab) || 0) + 1);
    need(!identities.has(identity), `${identity} is duplicated.`); identities.add(identity);
    const hasDoi = typeof paper.doi === 'string'; const hasOfficial = typeof paper.officialUrl === 'string';
    need(hasDoi !== hasOfficial, `${identity} needs exactly one DOI or official URL.`);
    if (hasDoi) {
      need(DOI.test(paper.doi), `${identity} has an invalid DOI.`);
      const expected = paper.expected || {};
      need(typeof expected.title === 'string' && expected.title.length > 0, `${identity} needs the Crossref title.`);
      need(Array.isArray(expected.authors) && expected.authors.length > 0, `${identity} needs ordered Crossref authors.`);
      need(typeof expected.venue === 'string' || expected.venue === null, `${identity} venue must be a string or null.`);
      need(Number.isInteger(expected.year) || expected.year === null, `${identity} year must be an integer or null.`);
      for (const field of ['volume', 'issue', 'pages']) need(typeof expected[field] === 'string' || expected[field] === null, `${identity} ${field} must be a string or null.`);
      const missing = new Set(paper.crossrefMissing || []);
      for (const field of missing) need(FIELDS.includes(field), `${identity} has unknown crossrefMissing field ${field}.`);
      for (const field of ['venue', 'volume', 'issue', 'pages', 'year']) if (expected[field] === null) need(missing.has(field), `${identity} must explain missing ${field} in crossrefMissing.`);
      need(!missing.has('title') && !missing.has('authors'), `${identity} cannot cite a DOI whose title or authors are unavailable.`);
      if (missing.has('venue')) need(typeof paper.officialVerification === 'string' && paper.officialVerification.length > 0, `${identity} needs an official verification note for the missing Crossref venue.`);
    } else {
      try { need(new URL(paper.officialUrl).protocol === 'https:', `${identity} official URL must use HTTPS.`); }
      catch { need(false, `${identity} official URL is invalid.`); }
      need(typeof paper.officialVerification === 'string' && paper.officialVerification.length > 0, `${identity} needs an official verification note.`);
    }
  }
  for (const [lab, count] of perLab) need(count <= 5, `${lab} selects ${count} primary sources; the per-lab cap is 5.`);
  return errors;
}

function compare(paper, record) {
  const errors = [];
  const expected = paper.expected;
  const sameText = (a, b) => text(a) === text(b);
  if (record.doi !== paper.doi.toLowerCase()) errors.push(`DOI differs: ${record.doi}`);
  if (!sameText(record.title, expected.title)) errors.push(`title differs: ${record.title}`);
  if (JSON.stringify(record.authors.map(text)) !== JSON.stringify(expected.authors.map(text))) errors.push(`authors differ: ${record.authors.join('; ')}`);
  if (expected.venue === null ? record.venue !== null : !sameText(record.venue, expected.venue)) errors.push(`venue differs: ${record.venue}`);
  for (const field of ['volume', 'issue', 'pages']) {
    if (expected[field] === null ? record[field] !== null : !sameText(record[field], expected[field])) errors.push(`${field} differs: ${record[field]}`);
  }
  if (expected.year === null ? record.years.length !== 0 : !record.years.includes(expected.year)) errors.push(`year differs: ${record.years.join(', ') || 'missing'}`);
  return errors;
}

async function fetchWork(doi, fetchImpl = globalThis.fetch, pause = wait) {
  const url = `https://api.crossref.org/works/${encodeURIComponent(doi)}`;
  for (let attempt = 1; attempt <= 3; attempt++) {
    const response = await fetchImpl(url, { headers: { Accept: 'application/json', 'User-Agent': 'crypto-lab-rollout/1.0 (https://github.com/systemslibrarian/crypto-lab)' } });
    if (response.ok) return normalizeRecord((await response.json()).message);
    if (attempt === 3 || (response.status !== 429 && response.status < 500)) {
      const error = new Error(`Crossref returned ${response.status}.`);
      error.status = response.status;
      throw error;
    }
    await pause(attempt * 500);
  }
  throw new Error('Crossref retry loop ended unexpectedly.');
}

async function fetchDataCiteWork(doi, fetchImpl = globalThis.fetch, pause = wait) {
  const url = `https://api.datacite.org/dois/${encodeURIComponent(doi)}`;
  for (let attempt = 1; attempt <= 3; attempt++) {
    const response = await fetchImpl(url, { headers: { Accept: 'application/vnd.api+json', 'User-Agent': 'crypto-lab-rollout/1.0 (https://github.com/systemslibrarian/crypto-lab)' } });
    if (response.ok) return normalizeDataCiteRecord((await response.json()).data.attributes);
    if (attempt === 3 || (response.status !== 429 && response.status < 500)) {
      const error = new Error(`DataCite returned ${response.status}.`);
      error.status = response.status;
      throw error;
    }
    await pause(attempt * 500);
  }
  throw new Error('DataCite retry loop ended unexpectedly.');
}

async function checkBatch(batch, options = {}) {
  const schemaErrors = validateBatch(batch);
  if (schemaErrors.length) return { batch: batch?.batch || null, checkedOn: batch?.checkedOn || null, status: 'FAILED', failures: schemaErrors, papers: [] };
  const papers = [];
  let doiIndex = 0;
  for (const paper of batch.papers) {
    if (paper.officialUrl) {
      papers.push({ lab: paper.lab, paperId: paper.paperId, officialUrl: paper.officialUrl, status: 'OFFICIAL', note: paper.officialVerification });
      continue;
    }
    if (doiIndex > 0) await (options.pauseBetween || wait)(options.interRequestMs ?? 1100);
    doiIndex += 1;
    try {
      let registry = 'Crossref';
      let record;
      try {
        record = await fetchWork(paper.doi, options.fetchImpl, options.pause);
      } catch (error) {
        if (error.status !== 404) throw error;
        registry = 'DataCite';
        record = await fetchDataCiteWork(paper.doi, options.dataCiteFetchImpl || options.fetchImpl, options.pause);
      }
      const errors = compare(paper, record);
      papers.push({ lab: paper.lab, paperId: paper.paperId, doi: paper.doi.toLowerCase(), status: errors.length ? 'FAILED' : 'VERIFIED', registry, errors, [registry.toLowerCase()]: record });
    } catch (error) {
      papers.push({ lab: paper.lab, paperId: paper.paperId, doi: paper.doi.toLowerCase(), status: 'FAILED', errors: [error.message] });
    }
  }
  const failures = papers.flatMap((paper) => paper.status === 'FAILED' ? [`${paper.lab}/${paper.paperId}: ${paper.errors.join('; ')}`] : []);
  return { batch: batch.batch, checkedOn: batch.checkedOn, status: failures.length ? 'FAILED' : 'VERIFIED', failures, papers };
}

function parseArgs(argv) {
  let input = null; let output = null;
  for (let index = 0; index < argv.length; index++) {
    if (argv[index] === '--json' && argv[index + 1]) output = path.resolve(argv[++index]);
    else if (!input) input = path.resolve(argv[index]);
    else throw new Error(`Unknown option ${argv[index]}.`);
  }
  if (!input || !output) throw new Error('Use: node tools/crossref-batch-check.js <batch.json> --json <evidence.json>');
  return { input, output };
}

async function main(argv) {
  const { input, output } = parseArgs(argv);
  const batch = JSON.parse(fs.readFileSync(input, 'utf8'));
  const report = await checkBatch(batch);
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, `${JSON.stringify(report, null, 2)}\n`);
  for (const paper of report.papers) console.log(`${paper.status} ${paper.lab}/${paper.paperId}${paper.doi ? ` ${paper.doi}` : ''}`);
  for (const failure of report.failures) console.error(`FAIL ${failure}`);
  console.log(`${report.status}: ${report.papers.length} papers checked in batch ${report.batch}.`);
  return report.status === 'VERIFIED' ? 0 : 1;
}

module.exports = { DOI, DATE, FIELDS, text, authorName, years, normalizeRecord, normalizeDataCiteRecord, validateBatch, compare, fetchWork, fetchDataCiteWork, checkBatch, parseArgs, main };
if (require.main === module) main(process.argv.slice(2)).then((code) => { process.exitCode = code; }).catch((error) => { console.error(error.message); process.exitCode = 1; });

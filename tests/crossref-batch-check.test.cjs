'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const checker = require('../tools/crossref-batch-check.js');

function fixture() {
  return {
    schemaVersion: 1, batch: 'fixture', checkedOn: '2026-12-11', papers: [
      { lab: 'hidden-bit', paperId: 'P1', doi: '10.1000/example', expected: { title: 'A Title', authors: ['A. Author', 'B. Writer'], venue: 'Proceedings', volume: '4', issue: null, pages: '1-9', year: 2026 }, crossrefMissing: ['issue'] },
      { lab: 'hidden-bit', paperId: 'P2', officialUrl: 'https://example.test/paper', officialVerification: 'Publisher page and saved first page agree.' },
    ],
  };
}

function response(message, status = 200) {
  return { ok: status >= 200 && status < 300, status, json: async () => ({ message }) };
}

function dataCiteResponse(attributes, status = 200) {
  return { ok: status >= 200 && status < 300, status, json: async () => ({ data: { attributes } }) };
}

test('one batch accounts for DOI and official sources and verifies ordered metadata', async () => {
  const batch = fixture();
  const report = await checker.checkBatch(batch, { fetchImpl: async () => response({ DOI: '10.1000/example', title: ['A Title'], author: [{ given: 'A.', family: 'Author' }, { given: 'B.', family: 'Writer' }], 'container-title': ['Proceedings'], volume: '4', page: '1-9', issued: { 'date-parts': [[2026]] } }), pause: async () => {}, interRequestMs: 0 });
  assert.equal(report.status, 'VERIFIED');
  assert.deepEqual(report.papers.map((paper) => paper.status), ['VERIFIED', 'OFFICIAL']);
});

test('citation drift fails with the actual mismatched field', async () => {
  const report = await checker.checkBatch(fixture(), { fetchImpl: async () => response({ DOI: '10.1000/example', title: ['Wrong'], author: [{ given: 'A.', family: 'Author' }], 'container-title': ['Elsewhere'], volume: '4', page: '1-9', issued: { 'date-parts': [[2025]] } }), pause: async () => {}, interRequestMs: 0 });
  assert.equal(report.status, 'FAILED');
  assert.match(report.failures[0], /title differs/);
  assert.match(report.failures[0], /authors differ/);
  assert.match(report.failures[0], /year differs/);
});

test('missing fields need an explicit Crossref-missing declaration', () => {
  const batch = fixture(); delete batch.papers[0].crossrefMissing;
  assert(checker.validateBatch(batch).some((error) => error.includes('missing issue')));
});

test('the batch schema enforces the five-primary-source cap per lab', () => {
  const batch = fixture();
  const original = batch.papers[0];
  batch.papers = Array.from({ length: 6 }, (_, index) => ({ ...structuredClone(original), paperId: `P${index}` }));
  assert(checker.validateBatch(batch).some((error) => error.includes('selects 6 primary sources')));
});

test('a missing Crossref venue requires an explicit declaration and official-source note', async () => {
  const batch = fixture();
  batch.papers[0].expected.venue = null;
  batch.papers[0].crossrefMissing = ['venue', 'issue'];
  assert(checker.validateBatch(batch).some((error) => error.includes('official verification note')));
  batch.papers[0].officialVerification = 'The saved publication cover supplies the venue omitted by Crossref.';
  const report = await checker.checkBatch(batch, { fetchImpl: async () => response({ DOI: '10.1000/example', title: ['A Title'], author: [{ given: 'A.', family: 'Author' }, { given: 'B.', family: 'Writer' }], volume: '4', page: '1-9', issued: { 'date-parts': [[2026]] } }), pause: async () => {}, interRequestMs: 0 });
  assert.equal(report.status, 'VERIFIED');
});

test('transient Crossref failures retry but a permanent client failure does not', async () => {
  let calls = 0;
  const record = await checker.fetchWork('10.1000/example', async () => { calls += 1; return calls < 3 ? response({}, 429) : response({ DOI: '10.1000/example', title: ['A'], author: [], 'container-title': ['V'] }); }, async () => {});
  assert.equal(calls, 3); assert.equal(record.title, 'A');
  await assert.rejects(() => checker.fetchWork('10.1000/example', async () => response({}, 404), async () => {}), /404/);
});

test('a Crossref 404 falls back to DataCite and records the registry used', async () => {
  const batch = fixture();
  batch.papers[0].expected.venue = null;
  batch.papers[0].expected.volume = null;
  batch.papers[0].expected.pages = null;
  batch.papers[0].crossrefMissing = ['venue', 'volume', 'issue', 'pages'];
  batch.papers[0].officialVerification = 'The official preprint record supplies the publication context.';
  const report = await checker.checkBatch(batch, {
    fetchImpl: async () => response({}, 404),
    dataCiteFetchImpl: async (url) => {
      assert.match(url, /^https:\/\/api\.datacite\.org\/dois\//);
      return dataCiteResponse({ doi: '10.1000/example', titles: [{ title: 'A Title' }], creators: [{ givenName: 'A.', familyName: 'Author' }, { givenName: 'B.', familyName: 'Writer' }], publicationYear: 2026, container: {} });
    },
    pause: async () => {}, interRequestMs: 0,
  });
  assert.equal(report.status, 'VERIFIED');
  assert.equal(report.papers[0].registry, 'DataCite');
  assert.equal(report.papers[0].datacite.doi, '10.1000/example');
});

test('DataCite is not queried for Crossref errors other than 404', async () => {
  let dataCiteCalls = 0;
  const report = await checker.checkBatch(fixture(), {
    fetchImpl: async () => response({}, 400),
    dataCiteFetchImpl: async () => { dataCiteCalls += 1; return dataCiteResponse({}); },
    pause: async () => {}, interRequestMs: 0,
  });
  assert.equal(report.status, 'FAILED');
  assert.equal(dataCiteCalls, 0);
  assert.match(report.failures[0], /Crossref returned 400/);
});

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

test('one batch accounts for DOI and official sources and verifies ordered metadata', async () => {
  const batch = fixture();
  const report = await checker.checkBatch(batch, { fetchImpl: async () => response({ DOI: '10.1000/example', title: ['A Title'], author: [{ given: 'A.', family: 'Author' }, { given: 'B.', family: 'Writer' }], 'container-title': ['Proceedings'], volume: '4', page: '1-9', issued: { 'date-parts': [[2026]] } }), pause: async () => {} });
  assert.equal(report.status, 'VERIFIED');
  assert.deepEqual(report.papers.map((paper) => paper.status), ['VERIFIED', 'OFFICIAL']);
});

test('citation drift fails with the actual mismatched field', async () => {
  const report = await checker.checkBatch(fixture(), { fetchImpl: async () => response({ DOI: '10.1000/example', title: ['Wrong'], author: [{ given: 'A.', family: 'Author' }], 'container-title': ['Elsewhere'], volume: '4', page: '1-9', issued: { 'date-parts': [[2025]] } }), pause: async () => {} });
  assert.equal(report.status, 'FAILED');
  assert.match(report.failures[0], /title differs/);
  assert.match(report.failures[0], /authors differ/);
  assert.match(report.failures[0], /year differs/);
});

test('missing fields need an explicit Crossref-missing declaration', () => {
  const batch = fixture(); delete batch.papers[0].crossrefMissing;
  assert(checker.validateBatch(batch).some((error) => error.includes('missing issue')));
});

test('transient Crossref failures retry but a permanent client failure does not', async () => {
  let calls = 0;
  const record = await checker.fetchWork('10.1000/example', async () => { calls += 1; return calls < 3 ? response({}, 429) : response({ DOI: '10.1000/example', title: ['A'], author: [], 'container-title': ['V'] }); }, async () => {});
  assert.equal(calls, 3); assert.equal(record.title, 'A');
  await assert.rejects(() => checker.fetchWork('10.1000/example', async () => response({}, 404), async () => {}), /404/);
});

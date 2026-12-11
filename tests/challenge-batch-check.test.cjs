'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { validateBatch, parseArgs } = require('../tools/challenge-batch-check.js');

const commit = 'a'.repeat(40);
function manifest() {
  return { labs: [
    { id: 'tier-a', tier: 'A', challenge: { state: 'completed' }, reading: { state: 'completed' }, accuracy: { state: 'blocked' }, verifiedBuild: { commit } },
    { id: 'tier-c', tier: 'C', challenge: { state: 'not-applicable' }, reading: { state: 'completed' }, accuracy: { state: 'completed' }, verifiedBuild: { commit: 'b'.repeat(40) } },
  ] };
}

test('a batch pins exact tier and deployed commit with final independent tracks', () => {
  const batch = { schemaVersion: 1, batch: 'fixture', labs: [{ id: 'tier-a', tier: 'A', commit }, { id: 'tier-c', tier: 'C', commit: 'b'.repeat(40) }] };
  assert.deepEqual(validateBatch(batch, manifest()), []);
});

test('batch validation fails closed on substitutions and incomplete tracks', () => {
  const batch = { schemaVersion: 1, batch: 'fixture', labs: [{ id: 'tier-a', tier: 'B', commit: 'c'.repeat(40) }, { id: 'missing', tier: 'A', commit }] };
  const errors = validateBatch(batch, manifest());
  assert(errors.some((error) => error.includes('tier differs')));
  assert(errors.some((error) => error.includes('commit differs')));
  assert(errors.some((error) => error.includes('absent')));
  const incomplete = manifest(); incomplete.labs[0].reading.state = 'planned'; incomplete.labs[0].accuracy.state = 'planned';
  assert.equal(validateBatch({ schemaVersion: 1, batch: 'x', labs: [{ id: 'tier-a', tier: 'A', commit }] }, incomplete).length, 2);
});

test('wait bounds are explicit and narrowing has no hidden default file', () => {
  assert.deepEqual(parseArgs(['batch.json', '--wait-minutes', '0']), { input: require('node:path').resolve('batch.json'), output: null, waitMinutes: 0 });
  assert.throws(() => parseArgs(['batch.json', '--wait-minutes', '61']), /0\.\.60/);
});

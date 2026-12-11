// Pure arithmetic/branch checks. Does not invoke a browser, build, or test suite.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire, stripTypeScriptTypes } from 'node:module';
import { fileURLToPath } from 'node:url';
import { resolve, join } from 'node:path';

if (process.argv.length !== 4) throw new Error('Usage: node review-acceptance-portable.mjs /absolute/checkout-with-playwright /absolute/new-receipt.json');
const receiptPath = resolve(process.argv[3]);
if (receiptPath === fileURLToPath(new URL('./acceptance-review.json', import.meta.url))) throw new Error('Keep the historical receipt unchanged; choose a new output path.');
const require = createRequire(join(resolve(process.argv[2]), 'package.json'));
const { expect } = require('@playwright/test');
const source = readFileSync(new URL('./acceptance.ts', import.meta.url), 'utf8');
const javascript = stripTypeScriptTypes(source, { mode: 'strip' })
  .replace(/^import \{ expect \} from '@playwright\/test';\s*$/m, '')
  .replace(/^export /gm, '');
const helpers = new Function('expect', `${javascript}\nreturn { referencePlan, zeroControlPlan, independentWilson, assertObservedBatch };`)(expect);
const fixtures = JSON.parse(readFileSync(new URL('./arithmetic-fixtures.json', import.meta.url), 'utf8'));
const checks = [];
const check = (name, run) => { run(); checks.push({ name, passed: true }); };

for (const batch of fixtures.rows) {
  check(`Wilson(${batch.wins}, ${batch.completed}) matches independently computed Python values`, () => {
    const [low, high] = helpers.independentWilson(batch.wins, batch.completed);
    assert.ok(Math.abs(low - batch.low) < 1e-14);
    assert.ok(Math.abs(high - batch.high) < 1e-14);
    helpers.assertObservedBatch(batch, { trials: batch.completed, minimumWins: batch.wins, maximumWins: batch.wins }, 'independent arithmetic fixture');
  });
}

const surfaces = [
  ['browser', 600, 93, 200], ['unit', 800, 136, 191],
  ['kit', 600, 93, 194], ['cli', 600, 93, 200],
];
for (const [surface, trials, minimum, ordinaryMinimum] of surfaces) {
  check(`${surface}: A8 predeclared one-sided plan`, () => {
    assert.deepEqual(helpers.referencePlan('A8', surface), { trials, minimumWins: minimum, maximumWins: trials });
  });
  for (const ref of ['M1', 'A4']) {
    check(`${surface}: ${ref} preserves its original near-certain integer gate`, () => {
      assert.deepEqual(helpers.referencePlan(ref, surface), { trials: 200, minimumWins: ordinaryMinimum, maximumWins: 200 });
    });
  }
  check(`${surface}: ordinary zero control keeps N200`, () => {
    assert.deepEqual(helpers.zeroControlPlan('A4', surface), { trials: 200, minimumWins: 0, maximumWins: 0 });
  });
  check(`${surface}: A8 zero control keeps its surface-specific N`, () => {
    assert.deepEqual(helpers.zeroControlPlan('A8', surface), { trials: surface === 'kit' ? 600 : 200, minimumWins: 0, maximumWins: 0 });
  });
}

for (const [n, minimum] of [[600, 93], [800, 136]]) {
  const lower = fixtures.rows.find((row) => row.completed === n && row.wins === minimum);
  const below = fixtures.rows.find((row) => row.completed === n && row.wins === minimum - 1);
  const full = fixtures.rows.find((row) => row.completed === n && row.wins === n);
  const plan = { trials: n, minimumWins: minimum, maximumWins: n };
  check(`N${n}: accepts the exact integer minimum`, () => helpers.assertObservedBatch(lower, plan, 'at boundary'));
  check(`N${n}: rejects one fewer win`, () => assert.throws(() => helpers.assertObservedBatch(below, plan, 'below boundary')));
  check(`N${n}: accepts all wins under a lower-bound claim`, () => helpers.assertObservedBatch(full, plan, 'above stated lower bound'));
}

const healthy = fixtures.rows.find((row) => row.completed === 600 && row.wins === 150);
const plan = helpers.referencePlan('A8', 'browser');
for (const [name, patch] of [
  ['incomplete trial count', { completed: 599 }],
  ['actual runtime error', { errors: 1 }],
  ['fractional wins', { wins: 150.5 }],
  ['incorrect success', { success: 0.251 }],
  ['incorrect Wilson lower endpoint', { low: healthy.low + 0.001 }],
  ['incorrect Wilson upper endpoint', { high: healthy.high + 0.001 }],
]) check(`rejects ${name}`, () => assert.throws(() => helpers.assertObservedBatch({ ...healthy, ...patch }, plan, name)));

const result = {
  scope: 'Bounded pure arithmetic and branch review; no browser, build, oracle or experimental run',
  helper: fileURLToPath(new URL('./acceptance.ts', import.meta.url)),
  helperSha256: createHash('sha256').update(source).digest('hex'),
  fixtureSha256: createHash('sha256').update(readFileSync(new URL('./arithmetic-fixtures.json', import.meta.url))).digest('hex'),
  passed: checks.length,
  checks,
};
writeFileSync(receiptPath, JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify({ scope: result.scope, passed: result.passed }));

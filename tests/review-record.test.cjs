/**
 * The automatic-advance guard on the review fields, in BOTH directions.
 *
 * A guard that only ever passes is indistinguishable from no guard, so the rule is
 * asserted on data that must pass and on data that must fail.
 *
 *   ADVANCE-CLAIMS-REVIEW  a pin whose own reason records an automatic advance must
 *                          keep reviewedCommit behind commit.
 *
 * A review by a person or by an AI-assisted reader may move `reviewed` and
 * `reviewedCommit`; the owner removed the person-only rule (MACHINE-SET-REVIEW-FIELD)
 * on 30 December 2026, and the last test keeps it removed.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const ROOT = path.join(__dirname, '..');
const TOOL = path.join(ROOT, 'tools', 'review-record.js');
const { pinFindings } = require('../tools/review-record.js');

const SHA_A = 'a'.repeat(40);
const SHA_B = 'b'.repeat(40);
const ADVANCED = 'Pin advanced aaaaaaaaaaaa..bbbbbbbbbbbb by tools/catalog-evidence.js auto-advance --write, not by a person: 2 file(s) changed.';

test('an automatically advanced pin whose reviewedCommit stays behind passes', () => {
  const table = { 'crypto-lab-x': { commit: SHA_B, reviewed: '2026-11-05', reviewedCommit: SHA_A, reason: ADVANCED } };
  assert.deepEqual(pinFindings(table), []);
});

test('an automatically advanced pin whose reviewedCommit is the advanced commit FAILS', () => {
  const table = { 'crypto-lab-x': { commit: SHA_B, reviewed: '2026-11-19', reviewedCommit: SHA_B, reason: ADVANCED } };
  const found = pinFindings(table);
  assert.equal(found.length, 1);
  assert.equal(found[0].rule, 'ADVANCE-CLAIMS-REVIEW');
  assert.match(found[0].why, /a review read bytes the advance chose/);
});

test('an automatically advanced pin with no reviewedCommit at all FAILS', () => {
  const table = { 'crypto-lab-x': { commit: SHA_B, reviewed: '2026-11-05', reason: ADVANCED } };
  assert.match(pinFindings(table)[0].why, /must also record the commit the last review read/);
});

test('a re-pin by a review, human or AI-assisted, may move both review fields', () => {
  const table = {
    'crypto-lab-x': {
      commit: SHA_B, reviewed: '2026-12-30', reviewedCommit: SHA_B,
      reason: 'Re-pinned at the deployed main commit bbbb, replacing the aaaa pin. Re-read on 2026-12-30 (AI-assisted).',
    },
  };
  assert.deepEqual(pinFindings(table), []);
});

test('the rule holds over the real pin table', () => {
  const live = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'catalog-reviewed.json'), 'utf8'));
  const advanced = Object.values(live).filter((e) => /auto-advance --write/.test(String(e.reason || '')));
  /* A review re-pin replaces an advance's reason, so this count falls as labs are
     re-read; the control needs only some advances to judge. */
  assert.ok(advanced.length > 0, 'this control needs at least one automatic advance to judge');
  assert.deepEqual(pinFindings(live).map((f) => f.slug), []);
});

const cli = (args, cwd = ROOT) => spawnSync(process.execPath, [TOOL, ...args], { cwd, encoding: 'utf8' });

function scratch(table) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'review-record-'));
  fs.mkdirSync(path.join(dir, 'tools'));
  fs.writeFileSync(path.join(dir, 'tools', 'catalog-reviewed.json'),
    typeof table === 'string' ? table : `${JSON.stringify(table, null, 2)}\n`);
  return dir;
}

test('the CLI exits 0 on a clean table', () => {
  const dir = scratch({ x: { commit: SHA_B, reviewedCommit: SHA_A, reason: ADVANCED } });
  const r = cli(['check', '--repo', dir]);
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /ADVANCE-CLAIMS-REVIEW/);
  assert.match(r.stdout, /still records the commit its last review read/);
});

test('the CLI exits 1 and names the lab', () => {
  const dir = scratch({ x: { commit: SHA_B, reviewedCommit: SHA_B, reason: ADVANCED } });
  const r = cli(['check', '--repo', dir]);
  assert.equal(r.status, 1, r.stdout);
  assert.match(r.stdout, /ADVANCE-CLAIMS-REVIEW {4}x/);
  assert.match(r.stdout, /set reviewedCommit back/);
});

test('an unreadable pin table is COULD NOT LOOK rather than zero findings', () => {
  const dir = scratch('{ not json');
  const r = cli(['check', '--repo', dir]);
  assert.notEqual(r.status, 0, r.stdout);
  assert.match(r.stdout + r.stderr, /COULD NOT LOOK/);
});

test('an unknown mode is refused rather than silently treated as check', () => {
  const r = cli(['verify']);
  assert.equal(r.status, 2);
  assert.match(r.stderr, /unknown mode/);
});

test('a workflow runs it on pull_request', () => {
  const wf = fs.readFileSync(path.join(ROOT, '.github', 'workflows', 'review-record.yml'), 'utf8');
  assert.match(wf, /^on:[\s\S]*?^ {2}pull_request:/m, 'it must run on pull_request');
  assert.match(wf, /node tools\/review-record\.js check/);
});

test('the person-only rule stays removed', () => {
  const src = fs.readFileSync(TOOL, 'utf8');
  assert.doesNotMatch(src, /function commitFindings|isMachineCommit/,
    'the owner removed MACHINE-SET-REVIEW-FIELD on 30 December 2026');
});

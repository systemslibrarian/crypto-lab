#!/usr/bin/env node
/*
 * challenge-batch-check.js — wait once and verify one deployed rollout batch.
 * Run: node tools/challenge-batch-check.js <batch.json> [--wait-minutes N] [--json report.json]
 * Prevents: a batch report accepting a missing, duplicate, wrong-tier or unpinned lab, or recording success before the reviewed Pages bytes and UI are live
 * Reads: the caller's batch JSON; tools/challenge-manifest.json and its current map inputs through challenge-check.js; each listed lab's live GitHub Pages HTML and pinned assets in Chromium
 * This is additive: challenge-check.js remains the non-narrowable whole-fleet gate.
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { checkLive, browserLaunchOptions, readCurrentInputs } = require('./challenge-check.js');

const SHA = /^[0-9a-f]{40}$/;
const wait = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

function validateBatch(batch, manifest) {
  const errors = [];
  const need = (condition, message) => { if (!condition) errors.push(message); };
  need(batch?.schemaVersion === 1, 'schemaVersion must be 1.');
  need(typeof batch?.batch === 'string' && batch.batch.length > 0, 'batch needs a name.');
  need(Array.isArray(batch?.labs) && batch.labs.length > 0, 'labs must be a non-empty array.');
  const index = new Map((manifest?.labs || []).map((lab) => [lab.id, lab])); const seen = new Set();
  for (const row of batch?.labs || []) {
    need(/^[a-z0-9-]+$/.test(row.id || ''), 'Each row needs a stable lab id.');
    need(!seen.has(row.id), `${row.id} is duplicated.`); seen.add(row.id);
    const lab = index.get(row.id);
    need(Boolean(lab), `${row.id} is absent from the fleet manifest.`);
    if (!lab) continue;
    need(row.tier === lab.tier, `${row.id} tier differs from the fleet manifest.`);
    need(SHA.test(row.commit || '') && row.commit === lab.verifiedBuild?.commit, `${row.id} commit differs from the verified build pin.`);
    need(lab.reading?.state === 'completed', `${row.id} Further reading is not completed.`);
    need(['completed', 'blocked'].includes(lab.accuracy?.state), `${row.id} Accuracy pass lacks a final disposition.`);
    need(lab.tier === 'C' ? lab.challenge?.state === 'not-applicable' : lab.challenge?.state === 'completed', `${row.id} Challenge state is not final for Tier ${lab.tier}.`);
  }
  return errors;
}

function parseArgs(argv) {
  let input = null; let output = null; let waitMinutes = 20;
  for (let index = 0; index < argv.length; index++) {
    if (argv[index] === '--json' && argv[index + 1]) output = path.resolve(argv[++index]);
    else if (argv[index] === '--wait-minutes' && argv[index + 1]) waitMinutes = Number(argv[++index]);
    else if (!input) input = path.resolve(argv[index]);
    else throw new Error(`Unknown option ${argv[index]}.`);
  }
  if (!input || !Number.isFinite(waitMinutes) || waitMinutes < 0 || waitMinutes > 60) throw new Error('Use: node tools/challenge-batch-check.js <batch.json> [--wait-minutes 0..60] [--json report.json]');
  return { input, output, waitMinutes };
}

async function inspect(browser, manifest, rows) {
  const results = [];
  for (const row of rows) {
    const lab = manifest.labs.find((candidate) => candidate.id === row.id);
    console.log(`READ batch live: ${lab.url} (${lab.id})`);
    try { results.push({ id: lab.id, tier: lab.tier, commit: row.commit, ok: true, observations: await checkLive(browser, manifest, lab) }); }
    catch (error) { results.push({ id: lab.id, tier: lab.tier, commit: row.commit, ok: false, error: error.message }); }
  }
  return results;
}

async function main(argv) {
  const root = path.resolve(__dirname, '..'); const args = parseArgs(argv);
  const batch = JSON.parse(fs.readFileSync(args.input, 'utf8')); const { manifest } = readCurrentInputs(root);
  const schemaErrors = validateBatch(batch, manifest);
  let report = { recordedAt: new Date().toISOString(), batch: batch.batch, status: schemaErrors.length ? 'FAILED' : 'PENDING', failures: schemaErrors, labs: [] };
  if (!schemaErrors.length) {
    const deadline = Date.now() + args.waitMinutes * 60_000; let attempt = 0;
    const { chromium } = require('playwright');
    const browser = await chromium.launch(browserLaunchOptions());
    try {
      do {
        attempt += 1; console.log(`Batch live attempt ${attempt}.`);
        report.labs = await inspect(browser, manifest, batch.labs);
        report.failures = report.labs.filter((lab) => !lab.ok).map((lab) => `${lab.id}: ${lab.error}`);
        if (!report.failures.length) break;
        if (Date.now() >= deadline) break;
        console.log(`WAIT 15 seconds: ${report.failures.length} lab(s) are not serving the pinned build yet.`);
        await wait(Math.min(15_000, Math.max(0, deadline - Date.now())));
      } while (Date.now() <= deadline);
    } finally { await browser.close(); }
    report.recordedAt = new Date().toISOString(); report.attempts = attempt; report.status = report.failures.length ? 'FAILED' : 'VERIFIED';
  }
  if (args.output) { fs.mkdirSync(path.dirname(args.output), { recursive: true }); fs.writeFileSync(args.output, `${JSON.stringify(report, null, 2)}\n`); }
  for (const failure of report.failures) console.error(`FAIL ${failure}`);
  console.log(`${report.status}: ${report.labs.filter((lab) => lab.ok).length}/${batch.labs?.length || 0} batch labs verified live.`);
  return report.status === 'VERIFIED' ? 0 : 1;
}

module.exports = { SHA, validateBatch, parseArgs, inspect, main };
if (require.main === module) main(process.argv.slice(2)).then((code) => { process.exitCode = code; }).catch((error) => { console.error(error.message); process.exitCode = 1; });

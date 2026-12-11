#!/usr/bin/env node
/**
 * Read-only Hidden candidate/live probe. Does not change any map or manifest.
 * --local-preview starts the existing production preview and the browser inside
 * this same process/network namespace; it never builds the lab.
 * Live mode requires an actual successful deploy workflow-run JSON and the
 * extracted production artifact reviewed for that run. Retain the artifact's
 * download provenance separately: local directory names do not prove origin.
 */
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { spawn } from 'node:child_process';
import { readFileSync, readdirSync, lstatSync, mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const options = {};
for (let index = 2; index < process.argv.length; index++) {
  const key = process.argv[index];
  if (key === '--local-preview') options.local = true;
  else if (['--lab-root', '--checker', '--profile', '--artifact-dir', '--commit', '--package-commit', '--ci-run-json', '--output'].includes(key)) {
    assert.ok(process.argv[index + 1] && !process.argv[index + 1].startsWith('--'), `${key} needs a value`);
    options[key.slice(2)] = process.argv[++index];
  } else throw new Error(`Unknown option ${key}`);
}
for (const key of ['lab-root', 'checker', 'artifact-dir', 'commit', 'package-commit', 'output']) assert.ok(options[key], `Missing --${key}`);
for (const key of ['commit', 'package-commit']) assert.match(options[key], /^[0-9a-f]{40}$/);
const here = dirname(fileURLToPath(import.meta.url));
const profilePath = resolve(options.profile ?? join(here, 'hidden-profile.json'));
const profile = JSON.parse(readFileSync(profilePath, 'utf8'));
assert.equal(profile.url, 'https://systemslibrarian.github.io/crypto-lab-hidden-bit/');
const labRoot = resolve(options['lab-root']);
const artifact = resolve(options['artifact-dir']);
const checkerPath = resolve(options.checker);
const require = createRequire(join(labRoot, 'package.json'));
const checker = require(checkerPath);
const { chromium } = require('playwright');
const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex');
const fileList = (directory, prefix = '') => readdirSync(directory).sort().flatMap((name) => {
  const file = join(directory, name), info = lstatSync(file), relative = prefix + name;
  assert.ok(!info.isSymbolicLink(), `Artifact must not escape through symlink ${relative}`);
  return info.isDirectory() ? fileList(file, relative + '/') : [relative];
});
const expectedAssets = fileList(artifact).map((path) => {
  assert.match(path, /^(?:[A-Za-z0-9._-]+\/)*[A-Za-z0-9._-]+$/);
  assert.ok(!path.split('/').includes('..'));
  return { path, sha256: sha256(readFileSync(join(artifact, path))) };
});
assert.ok(expectedAssets.some((row) => row.path === 'index.html'));
assert.ok(expectedAssets.some((row) => /^assets\/index-[^/]+\.js$/.test(row.path)));
for (const path of profile.requiredRuntimePaths) assert.ok(expectedAssets.some((row) => row.path === path), `Missing expected runtime asset ${path}`);

let ciRun = null;
if (!options.local) {
  assert.ok(options['ci-run-json'], 'Live mode requires the actual successful workflow run JSON');
  ciRun = JSON.parse(readFileSync(resolve(options['ci-run-json']), 'utf8'));
  assert.equal(ciRun.head_sha, options.commit);
  assert.equal(ciRun.status, 'completed');
  assert.equal(ciRun.conclusion, 'success');
  assert.equal(ciRun.head_branch, 'main');
  assert.equal(ciRun.path, '.github/workflows/deploy.yml');
  assert.equal(ciRun.repository?.full_name, 'systemslibrarian/crypto-lab-hidden-bit');
  assert.ok(Number.isInteger(ciRun.id) && Number.isInteger(ciRun.run_attempt));
}

const release = { id: profile.componentRelease, packageRepo: 'crypto-lab-hidden-bit', packageCommit: options['package-commit'], pyodideVersion: profile.pyodideVersion };
const base = options.local ? 'http://127.0.0.1:4667/crypto-lab-hidden-bit/' : profile.url;
const report = {
  scope: options.local ? 'LOCAL production candidate; no deployment or completion certification' : 'LIVE observations for one explicit candidate; full rollout remains separately gated',
  observedAt: new Date().toISOString(),
  candidateCommit: options.commit, release, base,
  checkerSha256: sha256(readFileSync(checkerPath)),
  profileSha256: sha256(readFileSync(profilePath)),
  ciRun: ciRun && { id: ciRun.id, runAttempt: ciRun.run_attempt, headSha: ciRun.head_sha, conclusion: ciRun.conclusion, url: ciRun.html_url },
  artifactDirectory: artifact,
  artifactProvenanceLimit: 'The caller supplies the reviewed extracted build. Retain its actual CI download provenance separately; this probe proves byte equality, not the origin of a local directory.',
  observations: [], assets: [], passed: false,
};
let server, browser, context;
let serverOutput = '';
const delay = (ms) => new Promise((done) => setTimeout(done, ms));

async function navigate(page, suffix = '') {
  await page.goto('about:blank');
  const response = await page.goto(base + suffix, { waitUntil: 'load', timeout: 60_000 });
  assert.ok(response?.ok(), `${base + suffix}: HTTP ${response?.status()}`);
}

async function measure(page, source) {
  await page.locator('#student-code').fill(source);
  await page.locator('#student-trials').fill('10');
  await page.locator('#student-run').click();
  await page.waitForFunction(() => ['complete', 'error'].includes(document.querySelector('#student-state')?.dataset.state), null, { timeout: 180_000 });
  return page.locator('#challenge').evaluate((panel) => ({
    state: panel.querySelector('#student-state').dataset.state,
    runId: panel.querySelector('#student-state').dataset.runId,
    message: panel.querySelector('#student-state').innerText,
    completed: Number(panel.querySelector('#student-completed').textContent),
    wins: Number(panel.querySelector('#student-wins').textContent),
    errors: Number(panel.querySelector('#student-errors').textContent),
    success: panel.querySelector('#student-success').getAttribute('data-value'),
    advantage: panel.querySelector('#student-advantage')?.getAttribute('data-value'),
    low: panel.querySelector('#student-interval').getAttribute('data-low'),
    high: panel.querySelector('#student-interval').getAttribute('data-high'),
  }));
}

function verifyTenKnownWins(batch) {
  assert.equal(batch.state, 'complete');
  assert.match(batch.runId, /^[0-9a-f-]{36}$/);
  assert.equal(batch.completed, 10);
  assert.equal(batch.errors, 0);
  assert.equal(batch.wins, 10);
  assert.equal(Number(batch.success), 1);
  assert.equal(Number(batch.advantage), 1);
  // Success Wilson at W=N is [N/(N+z^2), 1]. Hidden displays the signed
  // advantage interval, so both endpoints use the affine map p -> 2p-1.
  const z = 1.959963984540054;
  assert.ok(Math.abs(Number(batch.low) - (20 / (10 + z * z) - 1)) < 1e-12);
  assert.ok(Math.abs(Number(batch.high) - 1) < 1e-12);
}

try {
  if (options.local) {
    server = spawn(process.execPath, [join(labRoot, 'node_modules/vite/bin/vite.js'), 'preview', '--host', '127.0.0.1', '--port', '4667', '--strictPort'], { cwd: labRoot, stdio: ['ignore', 'pipe', 'pipe'] });
    server.stdout.on('data', (value) => { serverOutput = (serverOutput + value).slice(-12_000); });
    server.stderr.on('data', (value) => { serverOutput = (serverOutput + value).slice(-12_000); });
    let ready = false;
    for (let count = 0; count < 100; count++) {
      if (server.exitCode !== null) throw new Error(`Preview exited early: ${serverOutput}`);
      try { ready = (await fetch(base, { signal: AbortSignal.timeout(1000) })).ok; } catch { /* allow bounded startup */ }
      if (ready) break;
      await delay(200);
    }
    assert.ok(ready, `Production preview did not start: ${serverOutput}`);
  }
  browser = await chromium.launch(checker.browserLaunchOptions());
  context = await browser.newContext({ serviceWorkers: 'block', reducedMotion: 'reduce' });
  const page = await context.newPage();
  const pageErrors = [], requests = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));
  page.on('request', (request) => requests.push({ url: request.url(), type: request.resourceType() }));

  await navigate(page);
  report.observations.push({ type: 'reading-initial', observation: await checker.checkReading(page, profile) });
  await checker.checkCallout(page, profile, null);
  assert.equal(await page.locator('#challenge').isVisible(), false);
  assert.equal(await page.locator('#tab-cpa').getAttribute('aria-selected'), 'true');
  report.observations.push({ type: 'initial-tabs', challengeHidden: true, initialTab: 'tab-cpa', separateDemoFullSwitch: false });
  for (const anchor of ['challenge', ...profile.legacyAnchors]) {
    await navigate(page, '#' + anchor);
    await checker.checkOwnPanel(page, profile, release);
    const hidden = await page.locator('[role="tabpanel"]').evaluateAll((nodes) => nodes.filter((node) => node.hidden).map((node) => ({ id: node.id, display: getComputedStyle(node).display })));
    assert.equal(hidden.length, 8);
    assert.ok(hidden.every((node) => node.display === 'none'));
    report.observations.push({ type: 'direct-anchor', requested: anchor, resolved: new URL(page.url()).hash, hiddenPanels: hidden });
  }
  await navigate(page);
  await page.locator('.challenge-callout a').click();
  await checker.checkOwnPanel(page, profile, release);
  report.observations.push({ type: 'callout-activation', passed: true });
  for (const anchor of ['challenge', ...profile.legacyAnchors]) {
    await navigate(page);
    await page.evaluate((value) => { location.hash = value; }, anchor);
    await checker.checkOwnPanel(page, profile, release);
    report.observations.push({ type: 'same-document-anchor', requested: anchor, resolved: new URL(page.url()).hash });
  }
  for (const colorScheme of ['light', 'dark']) {
    await page.emulateMedia({ colorScheme });
    report.observations.push({ type: 'reading-with-challenge', colorScheme, observation: await checker.checkReading(page, profile) });
  }
  const runtimeRequest = (url) => /\/pyodide\//.test(url) || /\/assets\/runtime-[^/]+\.js(?:\?|$)/.test(url);
  assert.deepEqual(requests.filter((request) => runtimeRequest(request.url)), []);
  report.observations.push({ type: 'lazy-runtime', requestsBeforeFirstRun: 0 });

  // Verify exact served bytes against the caller's reviewed artifact, including
  // HTML, entry/deferred chunks, all runtime assets, kit, worksheets and fonts.
  for (const asset of expectedAssets) {
    const url = new URL(asset.path, base).href;
    const response = await context.request.get(url, { timeout: 60_000, headers: { 'Cache-Control': 'no-cache' } });
    assert.ok(response.ok(), `${url}: HTTP ${response.status()}`);
    const observed = sha256(await response.body());
    assert.equal(observed, asset.sha256, `Served bytes differ: ${asset.path}`);
    report.assets.push({ ...asset, url });
  }

  await page.locator('#student-exercise').selectOption('ror-xor-chain');
  const h8 = await page.locator('#student-card').innerText();
  assert.match(h8, /encryption of random plaintext/);
  assert.match(h8, /instead compares real ciphertext with uniform ciphertext strings/);
  await page.locator('#student-exercise').selectOption('ror-dcm-v2');
  const h15 = await page.locator('#student-card').innerText();
  assert.match(h15, /advantage at least 1\/4/);
  assert.match(h15, /success probability at least 5\/8/);
  assert.match(h15, /alignment occurs with probability exactly 1\/4/);
  assert.match(h15, /off-alignment successes are not excluded/);
  assert.match(h15, /randomized per-message seed variant/);
  assert.match(h15, /safe sequential-IV variants/);
  report.observations.push({ type: 'corrected-reading-and-lower-bound-claims', h8, h15 });

  await page.locator('#student-exercise').selectOption('prf-xor-key');
  const source = 'def adversary(oracle) -> int:\n    zero = bytes(16)\n    ones = bytes([255]) * 16\n    a = oracle.f(zero)\n    b = oracle.f(ones)\n    return int(bytes(x ^ y for x, y in zip(a, b)) == ones)\n';
  const first = await measure(page, source);
  report.observations.push({ type: 'actual-synchronous-python-oracle-run', prediction: 'H1 succeeds with probability 1 - 2^-129; ten independent smoke trials, not a re-estimate of the theorem', ...first });
  verifyTenKnownWins(first);
  const afterRun = requests.filter((request) => /\/pyodide\//.test(request.url));
  assert.ok(afterRun.length >= 5);
  const actualRuntimePaths = [...new Set(afterRun.map((request) => {
    const url = new URL(request.url), expected = new URL(base);
    assert.equal(url.origin, expected.origin, 'Runtime used a foreign origin');
    assert.ok(url.pathname.startsWith(expected.pathname + 'pyodide/'), 'Runtime escaped the Pages lab base');
    return url.pathname.slice(expected.pathname.length);
  }))].sort();
  assert.deepEqual(actualRuntimePaths, [...profile.requiredRuntimePaths].sort());
  report.observations.push({ type: 'actual-runtime-loading', paths: actualRuntimePaths, declaredVersion: await page.locator('#challenge').getAttribute('data-pyodide-version') });

  const failure = await measure(page, 'def adversary(oracle) -> int:\n    raise RuntimeError("live verification deliberate exception")\n');
  report.observations.push({ type: 'deliberate-student-exception', ...failure });
  assert.equal(failure.state, 'error');
  assert.equal(failure.completed, 0);
  assert.equal(failure.wins, 0);
  assert.equal(failure.errors, 1);
  assert.match(failure.message, /live verification deliberate exception/);
  const retry = await measure(page, source);
  report.observations.push({ type: 'working-retry-fresh-run-id', ...retry });
  verifyTenKnownWins(retry);
  assert.notEqual(retry.runId, first.runId);
  assert.notEqual(retry.runId, failure.runId);

  for (const path of ['worksheets/', 'worksheets/instructor.html']) {
    await navigate(page, path);
    const section = page.locator('.ws-reading');
    await section.waitFor({ state: 'visible' });
    assert.equal((await section.locator('h2').innerText()).trim(), 'Further reading');
    assert.equal(await section.locator('ul.ws-links').getAttribute('data-component-release'), release.id);
    assert.deepEqual(await section.locator('.ws-doi').allTextContents(), profile.worksheetDoiOrder.map((doi) => 'doi:' + doi));
    assert.equal(await section.evaluate((node) => node.parentElement.lastElementChild === node), true);
    report.observations.push({ type: 'worksheet-reading', path, lastSection: true, release: release.id });
  }
  assert.deepEqual(pageErrors, []);
  assert.equal(sha256(readFileSync(checkerPath)), report.checkerSha256, 'Checker changed during the probe');
  report.pageErrors = pageErrors;
  report.candidateBuild = { commit: options.commit, assets: expectedAssets };
  report.passed = true;
} catch (error) {
  report.failure = error.stack ?? String(error);
  process.exitCode = 1;
} finally {
  if (context) await context.close();
  if (browser) await browser.close();
  if (server && server.exitCode === null && server.signalCode === null) {
    server.kill('SIGTERM');
    for (let count = 0; count < 30 && server.exitCode === null && server.signalCode === null; count++) await delay(100);
    if (server.exitCode === null && server.signalCode === null) server.kill('SIGKILL');
  }
  const output = resolve(options.output);
  report.finishedAt = new Date().toISOString();
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify({ scope: report.scope, candidateCommit: report.candidateCommit, passed: report.passed, observations: report.observations.length, verifiedAssets: report.assets.length, output, failure: report.failure }));
}

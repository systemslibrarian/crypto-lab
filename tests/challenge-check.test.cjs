/*
 * Run: node --test tests/challenge-check.test.cjs
 * Reads: the immutable initial inventory and current map through the checker; canonical catalog reader
 * Prevents: denominator shrinkage, completion relabelling, release substitution, independent-track conflation, and unpinned citations passing the fleet gate
 *
 * These are schema/decision fixtures. Synthetic commits and DOM observations
 * below are never deployment evidence and never enter the production manifest.
 */
'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const c = require('../tools/challenge-check.js');

test('browser transport stays unchanged unless a proxy is explicitly configured', () => {
  assert.deepEqual(c.browserLaunchOptions({}), {});
  assert.deepEqual(c.browserLaunchOptions({ HTTPS_PROXY: 'http://unselected.invalid:8080' }), {});
  assert.deepEqual(c.browserLaunchOptions({ CRYPTO_LAB_BROWSER_PROXY: 'http://proxy.example:8080' }), { proxy: { server: 'http://proxy.example:8080' } });
});

test('browser proxy preserves host and authentication without disabling certificate checks', () => {
  assert.deepEqual(c.browserLaunchOptions({ CRYPTO_LAB_BROWSER_PROXY: 'https://user%40example:synthetic%3Apassword@proxy.example:8443/' }), {
    proxy: { server: 'https://proxy.example:8443', username: 'user@example', password: 'synthetic:password' },
  });
  assert.deepEqual(c.browserLaunchOptions({ CRYPTO_LAB_BROWSER_PROXY: 'socks5://[::1]:1080' }), { proxy: { server: 'socks5://[::1]:1080' } });
  assert.deepEqual(c.browserLaunchOptions({ CRYPTO_LAB_BROWSER_PROXY: 'http://:synthetic@proxy.example' }), { proxy: { server: 'http://proxy.example', username: '', password: 'synthetic' } });
});

test('invalid proxy settings fail with an explanation that does not disclose the supplied URL', () => {
  for (const setting of ['not-a-url', 'ftp://secret@proxy.example', 'http://proxy.example/path', 'http://proxy.example/?secret=1', 'http://proxy.example/#secret', 'http://user%ZZ:secret@proxy.example']) {
    assert.throws(() => c.browserLaunchOptions({ CRYPTO_LAB_BROWSER_PROXY: setting }), (error) => {
      assert.match(error.message, /^CRYPTO_LAB_BROWSER_PROXY must be/);
      assert.ok(!error.message.includes(setting));
      assert.ok(!error.message.includes('secret'));
      return true;
    });
  }
});

// The override permits testing this proposal without copying it into the hub.
// It exists only in this test harness, never in the production checker CLI.
const hub = process.env.CHALLENGE_CHECK_TEST_HUB_ROOT || path.resolve(__dirname, '..');
const inventoryText = fs.readFileSync(path.join(hub, 'docs/challenge-baseline-inventory.json'), 'utf8');
const originalRows = c.parseCoverage(fs.readFileSync(path.join(hub, 'docs/challenge-coverage.md'), 'utf8'));
const { readCards } = require(path.join(hub, 'tools/card-reader.js'));
const cards = readCards(fs.readFileSync(path.join(hub, 'index.html'), 'utf8')).cards.map(({ slug, href }) => ({ slug, href, block: '' }));
const columns = ['Lab', 'Level', 'Kind', 'Task', 'Success check', 'Target', 'Browser', 'Effort', 'Overlaps', 'Stable ID', 'Ownership', 'UI kind', 'Tier', 'Tier basis', 'Challenge status', 'Further reading', 'Accuracy pass'];
const clone = (value) => structuredClone(value);

function refreshMap(input) {
  const cell = (value) => String(value).replaceAll('|', '\\|');
  const row = (values) => `| ${values.map(cell).join(' | ')} |`;
  input.mapText = row(columns) + '\n' + row(columns.map(() => '---')) + '\n' + input.mapRows.map((lab) => row([
    `[${lab.title}](${lab.url})`, lab.level, lab.mapKind, 'Fixture objective', 'Fixture success', 'toy', 'OK', 'S', '',
    lab.id, lab.ownership, lab.uiKind || (lab.mapKind === 'NONE' ? '—' : 'pending-review'), lab.tier, lab.tierBasis, lab.challenge, lab.reading, lab.accuracy,
  ])).join('\n') + '\n';
  input.manifest.scope.mapBlob = c.blobId(input.mapText);
}

function fixture() {
  const inventory = JSON.parse(inventoryText);
  const legacy = new Set(inventory.repositories.filter((lab) => lab.recorded_existing_implementation).map((lab) => lab.slug));
  const mapRows = clone(originalRows).map((row) => ({ ...row, uiKind: null,
    ownership: row.mapKind === 'NONE' ? 'none' : legacy.has(row.repo) ? 'own; contract review pending' : 'pending-review',
    challenge: row.mapKind === 'NONE' ? 'not-applicable' : legacy.has(row.repo) ? 'legacy-awaiting-migration' : 'planned',
    reading: 'planned', accuracy: 'planned',
  }));
  const labs = mapRows.map((row) => ({ ...row,
    challenge: { state: row.challenge, legacyAnchors: null, blocker: null },
    reading: { state: row.reading, sectionSelector: null, papers: [], blocker: null },
    accuracy: { state: row.accuracy, sectionKey: row.id, blocker: null }, navigation: null, verifiedBuild: null, componentRelease: null,
  }));
  const input = { manifest: { schemaVersion: 1, scope: { denominator: c.DENOMINATOR, mapBlob: '', baselineInventorySha256: c.sha256(inventoryText) },
    releasePolicy: { approvedTarget: null, migration: null }, releases: [], labs },
    mapRows, mapText: '', inventory, inventoryText, cards: clone(cards), accuracyText: '', previousManifests: [],
  };
  refreshMap(input);
  return input;
}

function record(input, id = 'hidden-bit') { return input.manifest.labs.find((lab) => lab.id === id); }
function state(input, id, track, value) {
  record(input, id)[track].state = value;
  input.mapRows.find((lab) => lab.id === id)[track] = value;
  refreshMap(input);
}
function field(input, id, key, value) {
  record(input, id)[key] = value;
  input.mapRows.find((lab) => lab.id === id)[key] = value;
  refreshMap(input);
}
function release(id, digit) { return { id, packageRepo: 'crypto-lab-hidden-bit', packageCommit: digit.repeat(40), pyodideVersion: '314.0.8' }; }
function build() { return { commit: 'b'.repeat(40), assets: [
  { path: 'index.html', sha256: 'c'.repeat(64) }, { path: 'assets/index-fixture.js', sha256: 'd'.repeat(64) },
] }; }
function navigation() { return { layout: 'tabs', heroSelector: '.cl-hero', tabSelector: '#tab-student', exhibitsSelector: null, views: [], fullViewActiveSelector: null }; }
function owner(input, id = 'hidden-bit') {
  const lab = record(input, id);
  field(input, id, 'ownership', 'own'); field(input, id, 'uiKind', 'Distinguish'); state(input, id, 'challenge', 'completed');
  if (!input.manifest.releases.length) input.manifest.releases.push(release('fixture-r1', 'a'));
  input.manifest.releasePolicy.approvedTarget = 'fixture-r1';
  lab.componentRelease = 'fixture-r1'; lab.challenge.legacyAnchors = ['student-adversary', 'attack-challenge'];
  lab.navigation = navigation(); lab.verifiedBuild = build();
  return lab;
}
function reading(input, id = 'hidden-bit') {
  const lab = record(input, id);
  state(input, id, 'reading', 'completed'); lab.navigation ??= navigation(); lab.verifiedBuild = build();
  if (!input.manifest.releases.length) input.manifest.releases.push(release('fixture-r1', 'a'));
  input.manifest.releasePolicy.approvedTarget = 'fixture-r1'; lab.componentRelease = 'fixture-r1';
  lab.reading.sectionSelector = '#lecture-reading';
  lab.reading.papers = [{ paperId: 'FIXTURE-PAPER', doi: '10.1137/0217022', officialUrl: null, crossrefCheckedOn: '2026-12-10' }];
  return lab;
}
function accuracy(input, id = 'hidden-bit', disposition = 'no-change', resolution = 'reason: checked against the cited source.') {
  state(input, id, 'accuracy', 'completed');
  input.accuracyText += `\n<!-- accuracy-lab: ${id} -->\n## ${record(input, id).title}\n\n| Finding | Claim / location | Paper / section | Disposition | Resolution |\n|---|---|---|---|---|\n| F1 | Fixture checked claim | Fixture source, section 2 | ${disposition} | ${resolution} |\n`;
}
function code(input, expected) {
  const result = c.validate(input);
  assert.ok(result.errors.some((error) => error.code === expected), `${expected} absent from ${JSON.stringify(result.errors)}`);
  return result;
}
function valid(input) { const result = c.validate(input); assert.deepEqual(result.errors, []); return result; }

test('the complete initial denominator passes as PARTIAL without certifying the 19 legacy panels', () => {
  const input = fixture(); const result = valid(input); const summary = c.summarise(input.manifest, result);
  assert.equal(summary.scope, 302); assert.equal(summary.status, 'PARTIAL');
  assert.deepEqual(summary.tiers, { A: 175, B: 62, C: 65 });
  assert.equal(summary.tracks.challenge.states['legacy-awaiting-migration'], 19);
  assert.equal(summary.tracks.challenge.outstanding.length, 237);
  assert.equal(summary.tracks.reading.outstanding.length, 302); assert.equal(summary.tracks.accuracy.outstanding.length, 302);
});

test('the tightened tier proposal accounts for every row and Tier C is exactly NONE', () => {
  const input = fixture();
  assert.equal(input.manifest.labs.length, 302);
  assert.equal(input.manifest.labs.filter((lab) => lab.tier === 'A').length, 175);
  assert.equal(input.manifest.labs.filter((lab) => lab.tier === 'B').length, 62);
  assert(input.manifest.labs.filter((lab) => lab.mapKind === 'SCENARIO').every((lab) => lab.tier === 'B'));
  assert.deepEqual(input.manifest.labs.filter((lab) => lab.tier === 'B' && lab.mapKind === 'GAME-SEARCH').map((lab) => lab.id), [
    'bitcoin-wallet', 'corrupted-oracle', 'dkg-gate', 'downgrade-wire', 'drbg-arena', 'lfsr-forge', 'next-number', 'puf-gate', 'traitor-trace', 'vrf-gate',
  ]);
  assert.deepEqual(input.manifest.labs.filter((lab) => lab.tier === 'B' && lab.mapKind === 'CONSTRUCT').map((lab) => lab.id), [
    'chain-of-trust', 'shamir-gate', 'signed-bytes', 'vss-gate', 'circuit-gate', 'byzantine-broadcast', 'mds-forge',
  ]);
  assert.deepEqual(input.manifest.labs.filter((lab) => lab.tier === 'C').map((lab) => lab.id), input.manifest.labs.filter((lab) => lab.mapKind === 'NONE').map((lab) => lab.id));
});

test('the published Tier A rationale lists every Tier A ID exactly once with its win-condition reason', () => {
  const coverage = fs.readFileSync(path.join(hub, 'docs/challenge-coverage.md'), 'utf8');
  const section = /### Tier A IDs and win-condition reasons\n\n([\s\S]*?)\n## Kinds/.exec(coverage)?.[1];
  assert.ok(section);
  const entries = [...section.matchAll(/^- `([a-z0-9-]+)` — (Distinguishing win|Forgery\/integrity win|Recovery win|Collision\/preimage win): (.+)$/gm)];
  const expected = originalRows.filter((lab) => lab.tier === 'A').map((lab) => lab.id);
  assert.deepEqual(entries.map((entry) => entry[1]), expected);
  assert.equal(new Set(entries.map((entry) => entry[1])).size, expected.length);
  assert(entries.every((entry) => entry[3].trim().length > 0));
});

test('unknown tiers and tier/basis substitutions fail closed', () => {
  const unknown = fixture(); field(unknown, 'hidden-bit', 'tier', 'D'); code(unknown, 'TIER');
  const wrongC = fixture(); field(wrongC, 'hidden-bit', 'tier', 'C'); field(wrongC, 'hidden-bit', 'tierBasis', 'no Challenge'); code(wrongC, 'TIER-C');
  const wrongB = fixture(); field(wrongB, 'bitcoin-wallet', 'tierBasis', 'key / secret recovery'); code(wrongB, 'TIER-B');
});

for (const source of ['manifest', 'map', 'inventory', 'catalog']) test(`a missing ${source} row cannot shrink the denominator`, () => {
  const input = fixture();
  if (source === 'manifest') input.manifest.labs.pop();
  if (source === 'map') { input.mapRows.pop(); refreshMap(input); }
  if (source === 'inventory') input.inventory.repositories.pop();
  if (source === 'catalog') input.cards.pop();
  code(input, 'DENOMINATOR');
});
test('the denominator is the immutable 269-row baseline plus only the additions the checker itself names', () => {
  assert.equal(c.BASELINE_DENOMINATOR, 269);
  assert.deepEqual([...c.ADDITIONS], ['predicate-gate', 'circuit-gate', 'quantum-link', 'structured-vs-unstructured-lattices', 'random-planes', 'structure-lens', 'end-to-end-explained', 'password-strength', 'authenticator-app', 'inside-sha3', 'wiretap-channel', 'oidc-login', 'tuf-update', 'timestamp-chain', 'secure-aggregation', 'code-design-atlas', 'storage-audit', 'vault-recovery', 'byzantine-broadcast', 'advantage-lens', 'kdm-gate', 'key-evolve', 'mds-forge', 'privacy-lens', 'gmw-gate', 'poseidon-forge', 'fair-exchange', 'proxy-sign', 'kpd-grid', 'key-hierarchy', 'logic-lock', 'rfid-tag-break', '5g-aka']);
  assert.equal(c.DENOMINATOR, c.BASELINE_DENOMINATOR + c.ADDITIONS.length);
  const input = fixture(); assert.equal(input.inventory.repositories.length, c.BASELINE_DENOMINATOR);
  for (const id of c.ADDITIONS) assert.ok(input.manifest.labs.some((lab) => lab.id === id), id);
  valid(input);
});
test('a declared addition already in the baseline inventory fails closed', () => {
  const input = fixture(); input.inventory.repositories[0] = { ...input.inventory.repositories[0], slug: 'crypto-lab-predicate-gate' };
  code(input, 'ADDITION-IN-BASELINE');
});
test('a lab outside the baseline that the checker does not name cannot join the scope', () => {
  const input = fixture(); const lab = record(input, 'predicate-gate');
  const fake = { ...clone(lab), id: 'unnamed-lab', repo: 'crypto-lab-unnamed-lab' };
  input.manifest.labs[input.manifest.labs.indexOf(lab)] = fake;
  code(input, 'SCOPE-JOIN');
});
test('changing the declared denominator does not redefine the gate', () => { const input = fixture(); input.manifest.scope.denominator = 268; code(input, 'DENOMINATOR'); });
test('duplicate stable IDs do not substitute for a missing lab', () => { const input = fixture(); input.manifest.labs[1].id = input.manifest.labs[0].id; code(input, 'DUPLICATE-ID'); });
test('the exact map revision is required', () => { const input = fixture(); input.mapText += '\nRevision changed\n'; code(input, 'MAP-REVISION'); });
test('rewriting the initial inventory and its manifest digest is rejected', () => {
  const input = fixture(); input.inventoryText += '\n'; input.manifest.scope.baselineInventorySha256 = c.sha256(input.inventoryText); code(input, 'BASELINE-REVISION');
});
test('an initial implementation cannot be reclassified as planned', () => { const input = fixture(); state(input, 'hidden-bit', 'challenge', 'planned'); code(input, 'LEGACY-RELABEL'); });
test('a previously completed track cannot become planned after intermediate blocked snapshots', () => {
  const input = fixture(); accuracy(input); input.previousManifests.push(clone(input.manifest));
  state(input, 'hidden-bit', 'accuracy', 'blocked'); record(input).accuracy.blocker = 'decision needed'; input.previousManifests.push(clone(input.manifest), clone(input.manifest));
  state(input, 'hidden-bit', 'accuracy', 'planned'); code(input, 'COMPLETION-RELABEL');
});
test('a completed regression may be explicitly blocked without erasing it', () => {
  const input = fixture(); accuracy(input); input.previousManifests.push(clone(input.manifest));
  state(input, 'hidden-bit', 'accuracy', 'blocked'); record(input).accuracy.blocker = 'The source disagrees; decision required.';
  const summary = c.summarise(input.manifest, valid(input)); assert.equal(summary.tracks.accuracy.states.blocked, 1); assert.equal(summary.status, 'PARTIAL');
});
test('blocked states require their actual blocker', () => { const input = fixture(); state(input, 'hidden-bit', 'challenge', 'blocked'); code(input, 'BLOCKER'); });
test('Find is not a sixth UI kind', () => { const input = fixture(); field(input, 'hidden-bit', 'uiKind', 'Find'); code(input, 'UI-KIND'); });
test('NONE exempts only the Challenge track', () => {
  const input = fixture(); const lab = input.manifest.labs.find((item) => item.mapKind === 'NONE');
  state(input, lab.id, 'reading', 'not-applicable'); code(input, 'STATE');
});
test('completion in reading does not certify the independent Challenge or accuracy track', () => {
  const input = fixture(); reading(input); const summary = c.summarise(input.manifest, valid(input));
  assert.equal(summary.tracks.reading.states.completed, 1); assert.equal(summary.tracks.challenge.states.completed, 0); assert.equal(summary.tracks.accuracy.states.completed, 0);
});
test('reading completion in a NONE lab still requires reviewed page navigation', () => {
  const input = fixture(); const id = input.manifest.labs.find((item) => item.mapKind === 'NONE').id;
  reading(input, id); record(input, id).navigation = null; code(input, 'NAVIGATION');
});
test('reading-only consumers also require the immutable shared-component release', () => {
  const input = fixture(); const id = input.manifest.labs.find((item) => item.mapKind === 'NONE').id;
  reading(input, id); record(input, id).componentRelease = null; code(input, 'LAB-RELEASE');
});
test('declaring only one of Demo and Full lab is not an adequate view check', () => {
  const input = fixture(); reading(input); record(input).navigation.views = [{ name: 'Demo', selector: '#demo' }]; code(input, 'VIEW-CONTROLS');
});
test('a completed owner needs a reviewed contract, immutable release and build identity', () => {
  const input = fixture(); owner(input); valid(input);
  record(input).componentRelease = null; code(input, 'LAB-RELEASE');
});
test('a moving package reference is rejected even when the release label looks stable', () => {
  const input = fixture(); owner(input); input.manifest.releases[0].packageCommit = 'main'; code(input, 'RELEASE-PIN');
});
test('a Pyodide range is not an exact runtime pin', () => {
  const input = fixture(); owner(input); input.manifest.releases[0].pyodideVersion = '^314.0.8'; code(input, 'PYODIDE-PIN');
});
test('release metadata cannot be rewritten under an existing identifier', () => {
  const input = fixture(); owner(input); input.previousManifests.push(clone(input.manifest)); input.manifest.releases[0].packageCommit = 'e'.repeat(40); code(input, 'RELEASE-REWRITTEN');
});
test('JSON property order does not change an immutable release pin', () => {
  const input = fixture(); owner(input); input.previousManifests.push(clone(input.manifest));
  const current = input.manifest.releases[0]; input.manifest.releases[0] = { pyodideVersion: current.pyodideVersion, packageCommit: current.packageCommit, packageRepo: current.packageRepo, id: current.id };
  valid(input);
});
test('recorded release history cannot be deleted', () => {
  const input = fixture(); input.previousManifests.push({ releases: [release('fixture-old', 'e')], labs: [] }); code(input, 'RELEASE-DELETED');
});
test('older completed deployments require an explicit migration and remain outstanding migrations', () => {
  const input = fixture(); owner(input); input.manifest.releases.push(release('fixture-r2', 'e')); input.manifest.releasePolicy.approvedTarget = 'fixture-r2';
  code(input, 'UNDECLARED-MIGRATION'); input.manifest.releasePolicy.migration = { id: 'fixture-migration', target: 'fixture-r2', from: ['fixture-r1'] };
  const result = valid(input); assert.deepEqual(result.migrations, [{ id: 'hidden-bit', recorded: 'fixture-r1', target: 'fixture-r2' }]);
  assert.equal(c.summarise(input.manifest, result).fleetComplete, false);
});
test('the reviewed HTML and shaped entry chunk must both be pinned', () => {
  const input = fixture(); owner(input); record(input).verifiedBuild.assets.shift(); code(input, 'HTML-PIN');
  record(input).verifiedBuild = build(); record(input).verifiedBuild.assets[1].path = 'assets/main-fixture.js'; code(input, 'ENTRY-CHUNK');
});
test('asset pins cannot escape the lab base by traversal or encoded traversal', () => {
  for (const assetPath of ['../another-lab/index.html', '/assets/index.js', '%2e%2e/index.html', 'https://example.org/index.js']) {
    const input = fixture(); owner(input); record(input).verifiedBuild.assets.push({ path: assetPath, sha256: 'a'.repeat(64) }); code(input, 'ASSET-PIN');
  }
});
test('link owners must be direct own assignments; chains and cycles both fail', () => {
  const input = fixture(); field(input, 'blind-relay', 'ownership', 'link: card-trick'); field(input, 'card-trick', 'ownership', 'link: hidden-bit'); code(input, 'LINK-OWNER');
  field(input, 'card-trick', 'ownership', 'link: blind-relay'); code(input, 'LINK-OWNER');
});
test('a link-only entry cannot be complete before its owner', () => {
  const input = fixture(); field(input, 'blind-relay', 'ownership', 'link: hidden-bit'); state(input, 'blind-relay', 'challenge', 'completed');
  record(input, 'blind-relay').navigation = navigation(); record(input, 'blind-relay').verifiedBuild = build(); code(input, 'OWNER-NOT-COMPLETE');
  owner(input); valid(input);
});
test('pending and link-only cards cannot carry an own-Challenge badge', () => {
  const input = fixture(); input.cards.find((card) => card.slug === 'crypto-lab-blind-relay').block = '<span class="challenge-badge">Challenge</span>';
  code(input, 'UNVERIFIED-BADGE'); owner(input); field(input, 'blind-relay', 'ownership', 'link: hidden-bit'); code(input, 'UNVERIFIED-BADGE');
});
test('completed reading requires at least one pinned paper and a verified DOI check date', () => {
  const input = fixture(); reading(input); record(input).reading.papers = []; code(input, 'READING-PINS');
  reading(input); record(input).reading.papers[0].crossrefCheckedOn = null; code(input, 'CROSSREF-DATE');
});
test('a paper must pin exactly one DOI or official no-DOI destination', () => {
  const input = fixture(); reading(input); record(input).reading.papers[0].officialUrl = 'https://example.org/paper'; code(input, 'PAPER-DESTINATION');
});

function observed(lab) {
  const links = lab.reading.papers.filter((paper) => paper.doi).map((paper) => ({ href: `https://doi.org/${paper.doi}`, text: `doi:${paper.doi}` }));
  return { componentRelease: lab.componentRelease, outsideMain: true, inDisclosure: false, afterMain: true, beforeFooter: true, heading: 'Further reading',
    rows: lab.reading.papers.map((paper) => ({ id: paper.paperId, links: paper.doi ? [{ href: `https://doi.org/${paper.doi}`, text: `doi:${paper.doi}` }] : [{ href: paper.officialUrl, text: 'Official source (no DOI)' }] })), doiLinks: links };
}
test('reading observations compare exact DOI href, visible text, order and corresponding paper', () => {
  const input = fixture(); const lab = reading(input); const good = observed(lab); c.validateReadingObservation(good, lab);
  const wrongText = clone(good); wrongText.doiLinks[0].text = 'doi:10.9999/wrong'; assert.throws(() => c.validateReadingObservation(wrongText, lab), /READING-DOIS/);
  const extra = clone(good); extra.doiLinks.push({ href: 'https://doi.org/10.9999/extra', text: 'doi:10.9999/extra' }); assert.throws(() => c.validateReadingObservation(extra, lab), /READING-DOIS/);
  const orphan = clone(good); orphan.rows[0].links = []; assert.throws(() => c.validateReadingObservation(orphan, lab), /READING-PAPER-DOI/);
});
test('a completed reading section needs its own actual shared renderer release marker', () => {
  const input = fixture(); const lab = reading(input);
  for (const value of [undefined, 'fixture-other-release']) {
    const wrong = observed(lab); wrong.componentRelease = value;
    assert.throws(() => c.validateReadingObservation(wrong, lab), /READING-RELEASE/);
  }
});
test('reading cannot hide in main or a disclosure', () => {
  const input = fixture(); const lab = reading(input);
  for (const change of [{ outsideMain: false }, { inDisclosure: true }, { afterMain: false }, { beforeFooter: false }]) assert.throws(() => c.validateReadingObservation({ ...observed(lab), ...change }, lab), /READING-PLACEMENT/);
});
test('a genuine no-DOI paper requires its official link and visible qualification', () => {
  const input = fixture(); const lab = reading(input); lab.reading.papers[0] = { paperId: 'FIXTURE-RFC', doi: null, officialUrl: 'https://www.rfc-editor.org/rfc/rfc8439', crossrefCheckedOn: null };
  valid(input); c.validateReadingObservation(observed(lab), lab);
  const wrong = observed(lab); wrong.rows[0].links[0].text = 'Paper'; assert.throws(() => c.validateReadingObservation(wrong, lab), /READING-OFFICIAL/);
});
function standardReading(input, id = 'hidden-bit') {
  const lab = reading(input, id);
  Object.assign(lab.reading, { format: c.PAGE_STANDARD, sectionSelector: '#further-reading', rendererSha256: c.PAGE_STANDARD_READING.rendererSha256, papers: [
    { paperId: 'FIXTURE-PAPER', label: 'Original paper', doi: '10.1137/0217022', officialUrl: null, crossrefCheckedOn: '2026-12-10' },
    { paperId: 'FIXTURE-ATTACK', label: 'Attack paper', doi: '10.1007/3-540-46035-7_35', officialUrl: null, openAlexCheckedOn: '2026-12-23' },
    { paperId: 'FIXTURE-WEB', label: 'Specification', doi: null, officialUrl: 'https://www.example.org/spec', linkText: 'Official source (no DOI)' },
    { paperId: 'FIXTURE-EPRINT', label: 'Preprint', doi: null, officialUrl: 'https://eprint.iacr.org/2020/243', linkText: 'IACR ePrint 2020/243' },
    { paperId: 'FIXTURE-SECONDARY', label: 'Secondary explanation', doi: null, officialUrl: 'https://www.example.org/article', linkText: 'An article' },
  ] });
  return lab;
}
function observedStandard(lab) {
  const link = (paper) => (paper.doi ? { href: `https://doi.org/${paper.doi}`, text: `doi:${paper.doi}` } : { href: paper.officialUrl, text: paper.linkText });
  return { intro: c.PAGE_STANDARD_READING.intro, outsideMain: true, inDisclosure: false, afterMain: true, beforeFooter: true, heading: 'Further reading',
    rows: lab.reading.papers.map((paper) => ({ label: `${paper.label}.`, links: [link(paper)] })), doiLinks: lab.reading.papers.filter((paper) => paper.doi).map(link) };
}
test('the page-standard renderer pin is the published standard file and its own intro', () => {
  const file = fs.readFileSync(path.resolve(__dirname, '../docs/rollout-2026-12/reading-sync.mjs'), 'utf8');
  assert.equal(c.sha256(file), c.PAGE_STANDARD_READING.rendererSha256);
  assert.ok(file.includes(`const intro = '${c.PAGE_STANDARD_READING.intro}';`));
});
test('a page-standard section passes only with every pinned label, link text, address and order', () => {
  const input = fixture(); const lab = standardReading(input); valid(input);
  const good = observedStandard(lab); c.validateReadingObservation(good, lab);
  const fails = (change, expected) => { const wrong = clone(good); change(wrong); assert.throws(() => c.validateReadingObservation(wrong, lab), expected); };
  fails((o) => { o.intro = undefined; }, /READING-RENDERER/);
  fails((o) => { o.heading = 'Reading'; }, /READING-HEADING/);
  for (const change of [{ outsideMain: false }, { inDisclosure: true }, { afterMain: false }, { beforeFooter: false }]) fails((o) => Object.assign(o, change), /READING-PLACEMENT/);
  fails((o) => { o.rows.reverse(); }, /READING-PAPERS/);
  fails((o) => { o.rows.pop(); }, /READING-PAPERS/);
  fails((o) => { o.rows.push({ label: 'Unpinned.', links: [] }); }, /READING-PAPERS/);
  fails((o) => { o.rows[1].label = 'Another paper.'; }, /READING-PAPERS/);
  fails((o) => { o.rows[1].links[0].text = 'doi:10.9999/wrong'; }, /READING-ENTRY-LINK/);
  fails((o) => { o.rows[1].links = []; }, /READING-ENTRY-LINK/);
  fails((o) => { o.rows[1].links.push({ href: 'https://example.org/', text: 'extra' }); }, /READING-ENTRY-LINK/);
  fails((o) => { o.rows[2].links[0].text = 'Paper'; }, /READING-ENTRY-LINK/);
  fails((o) => { o.rows[3].links[0].href = 'https://eprint.iacr.org/2020/244'; }, /READING-ENTRY-LINK/);
  fails((o) => { o.doiLinks.push({ href: 'https://doi.org/10.9999/extra', text: 'doi:10.9999/extra' }); }, /READING-DOIS/);
});
test('a page-standard record needs its format, renderer, section, labels and one named registry date', () => {
  const change = (edit, expected) => { const input = fixture(); const lab = standardReading(input); edit(lab.reading, lab.reading.papers); code(input, expected); };
  change((r) => { r.format = 'other'; }, 'READING-FORMAT');
  change((r) => { r.rendererSha256 = 'f'.repeat(64); }, 'READING-RENDERER');
  change((r) => { r.sectionSelector = '#lecture-reading'; }, 'READING-SELECTOR');
  change((r, p) => { p[0].label = ''; }, 'READING-LABEL');
  change((r, p) => { p[0].crossrefCheckedOn = null; }, 'CROSSREF-DATE');
  change((r, p) => { p[1].openAlexCheckedOn = 'today'; }, 'REGISTRY-DATE');
  change((r, p) => { p[1].crossrefCheckedOn = '2026-12-23'; }, 'REGISTRY-DATE');
  change((r, p) => { p[2].linkText = 'Paper'; }, 'READING-LINK-TEXT');
  change((r, p) => { p[3].linkText = 'IACR ePrint 2020/244'; }, 'READING-LINK-TEXT');
  change((r, p) => { p[4].label = 'Explanation'; }, 'READING-LINK-TEXT');
});
test('an older shared-package record cannot use the page-standard allowances', () => {
  const input = fixture(); const lab = reading(input);
  delete lab.reading.papers[0].crossrefCheckedOn; lab.reading.papers[0].openAlexCheckedOn = '2026-12-23'; code(input, 'CROSSREF-DATE');
  const marked = observed(lab); marked.componentRelease = undefined; marked.intro = c.PAGE_STANDARD_READING.intro;
  assert.throws(() => c.validateReadingObservation(marked, lab), /READING-RELEASE/);
});
test('accuracy completion cannot use another lab section or an empty table', () => {
  const input = fixture(); state(input, 'hidden-bit', 'accuracy', 'completed'); code(input, 'ACCURACY');
  input.accuracyText = '<!-- accuracy-lab: hidden-bit -->\n## Hidden Bit\n\n## MAC Race\n| Finding | Claim / location | Paper / section | Disposition | Resolution |\n|---|---|---|---|---|\n| F1 | Other claim | Other source | no-change | reason: Other lab |\n'; code(input, 'ACCURACY');
});
test('every accuracy finding must have a final disposition', () => { const input = fixture(); accuracy(input, 'hidden-bit', 'pending', 'Awaiting review.'); code(input, 'FINDING-NOT-FINAL'); });
test('a fixed finding requires the full fixing commit', () => {
  const input = fixture(); accuracy(input, 'hidden-bit', 'fixed', 'commit: abc1234'); code(input, 'FIX-COMMIT');
  input.accuracyText = input.accuracyText.replace('abc1234', 'f'.repeat(40)); valid(input);
});
test('no-change needs a recorded reason', () => { const input = fixture(); accuracy(input, 'hidden-bit', 'no-change', 'Looks fine.'); code(input, 'NO-CHANGE-REASON'); });
test('blocked findings need the decision and prevent overall completion', () => {
  const input = fixture(); accuracy(input, 'hidden-bit', 'blocked', 'Pending.'); code(input, 'BLOCKED-DECISION');
  input.accuracyText = input.accuracyText.replace('Pending.', 'decision: Confirm which published bound applies.');
  const result = valid(input); assert.equal(result.decisions.length, 1); assert.equal(c.summarise(input.manifest, result).fleetComplete, false);
});
test('parser handles escaped pipes without changing the declared table width', () => { assert.deepEqual(c.cells('| a \\| b | c |'), ['a | b', 'c']); });

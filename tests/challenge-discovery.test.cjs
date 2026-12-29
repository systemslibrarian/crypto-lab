'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const c = require('../tools/challenge-check.js');
const d = require('../tools/challenge-discovery.js');
const ROOT = path.resolve(__dirname, '..');
const CHECKER_SHA = '9'.repeat(64); // Test-only source identity, never a live report.
const clone = (value) => JSON.parse(JSON.stringify(value));

function refresh(input) {
  const row = (items) => '| ' + items.map((value) => String(value).replaceAll('|', '\\|')).join(' | ') + ' |';
  const headers = ['Lab', 'Level', 'Kind', 'Task', 'Success check', 'Target', 'Browser', 'Effort', 'Overlaps', 'Stable ID', 'Ownership', 'UI kind', 'Tier', 'Tier basis', 'Challenge status', 'Further reading', 'Accuracy pass'];
  input.mapText = row(headers) + '\n' + row(headers.map(() => '---')) + '\n' + input.mapRows.map((lab) => row([
    `[${lab.title}](${lab.url})`, lab.level, lab.mapKind, 'Fixture task', 'Fixture success', 'toy', 'OK', 'S', '',
    lab.id, lab.ownership, lab.uiKind || (lab.mapKind === 'NONE' ? '—' : 'pending-review'), lab.tier, lab.tierBasis, lab.challenge, lab.reading, lab.accuracy,
  ])).join('\n') + '\n';
  input.mapRows = c.parseCoverage(input.mapText);
  input.manifest.scope.mapBlob = c.blobId(input.mapText);
  input.manifestText = JSON.stringify(input.manifest, null, 2) + '\n';
}

function fixture() {
  // Read through the real canonical reader, then reset to an explicit synthetic
  // initial state. Growing production completion never changes test eligibility.
  const input = clone(c.readCurrentInputs(ROOT));
  const existing = new Set(input.inventory.repositories.filter((lab) => lab.recorded_existing_implementation).map((lab) => lab.slug));
  for (const lab of input.manifest.labs) {
    const map = input.mapRows.find((row) => row.id === lab.id);
    const none = lab.mapKind === 'NONE';
    lab.ownership = none ? 'none' : existing.has(lab.repo) ? 'own; contract review pending' : 'pending-review';
    lab.uiKind = null;
    lab.challenge = { state: none ? 'not-applicable' : existing.has(lab.repo) ? 'legacy-awaiting-migration' : 'planned', legacyAnchors: null, blocker: null };
    lab.reading = { state: 'planned', sectionSelector: null, papers: [], blocker: null };
    lab.accuracy = { state: 'planned', sectionKey: lab.id, blocker: null };
    lab.componentRelease = null; lab.verifiedBuild = null; lab.navigation = null;
    Object.assign(map, { ownership: lab.ownership, uiKind: null, challenge: lab.challenge.state, reading: 'planned', accuracy: 'planned' });
  }
  input.manifest.releases = []; input.manifest.releasePolicy = { approvedTarget: null, migration: null };
  input.cards.forEach((card) => { card.block = ''; }); input.accuracyText = '';
  refresh(input); return input;
}

function record(input, id = 'hidden-bit') { return input.manifest.labs.find((lab) => lab.id === id); }
function state(input, id, value) { record(input, id).challenge.state = value; input.mapRows.find((lab) => lab.id === id).challenge = value; refresh(input); }
function owner(input, id = 'hidden-bit', kind = 'Distinguish') {
  const lab = record(input, id); const map = input.mapRows.find((row) => row.id === id);
  lab.ownership = map.ownership = 'own'; lab.uiKind = map.uiKind = kind; lab.componentRelease = 'fixture-r1';
  lab.navigation = { layout: 'tabs', heroSelector: '.hero', tabSelector: '#tab-challenge', views: [], fullViewActiveSelector: null };
  lab.challenge.legacyAnchors = ['student-adversary', 'attack-challenge'];
  lab.verifiedBuild = { commit: 'b'.repeat(40), assets: [{ path: 'index.html', sha256: 'c'.repeat(64) }, { path: 'assets/index-fixture.js', sha256: 'd'.repeat(64) }] };
  input.manifest.releases = [{ id: 'fixture-r1', packageRepo: 'crypto-lab-hidden-bit', packageCommit: 'a'.repeat(40), pyodideVersion: '314.0.8' }];
  input.manifest.releasePolicy.approvedTarget = 'fixture-r1'; state(input, id, 'completed'); return lab;
}
function proof(input) {
  return { fixtureOnly: true, scope: c.DENOMINATOR, recordedAt: '2026-12-10T12:00:00Z', status: 'PARTIAL', failures: [],
    manifestSha256: c.sha256(input.manifestText), mapBlob: c.blobId(input.mapText), checkerSha256: CHECKER_SHA,
    live: input.manifest.labs.filter((lab) => lab.challenge.state === 'completed' || lab.reading.state === 'completed').map((lab) => ({ id: lab.id, ok: true, observations: [
      { track: 'challenge', ownership: lab.ownership === 'own' ? 'own' : 'link', liveUrl: `${lab.url}#challenge`, release: lab.componentRelease },
      ...lab.verifiedBuild.assets.map((asset) => ({ track: 'build', url: new URL(asset.path, lab.url).href, sha256: asset.sha256, commit: lab.verifiedBuild.commit })),
    ] })),
  };
}
function select(input, report) { return d.selectVerifiedOwn(input, report, CHECKER_SHA); }

test('all initial legacy implementations stay out of discovery, with no report required', () => {
  const input = fixture(); assert.equal(input.manifest.labs.filter((lab) => lab.challenge.state === 'legacy-awaiting-migration').length, 19);
  assert.deepEqual(select(input, null), []); assert.deepEqual(d.catalogData([]), []);
  assert.match(d.groupedMarkup([]), /rollout is in progress/);
});
test('a completed flag without its actual live evidence cannot publish a badge', () => {
  const input = fixture(); owner(input); assert.throws(() => select(input, null), /successful full-scope/);
});
test('a successful partial-rollout report can verify its one owning Challenge', () => {
  const input = fixture(); owner(input); const owners = select(input, proof(input));
  assert.equal(owners.length, 1); assert.equal(owners[0].id, 'hidden-bit'); assert.equal(owners[0].kind, 'Distinguish');
});
test('completed link-only entries never acquire their owner’s badge', () => {
  const input = fixture(); owner(input);
  const link = record(input, 'blind-relay'); const map = input.mapRows.find((row) => row.id === link.id);
  link.ownership = map.ownership = 'link: hidden-bit'; link.navigation = clone(record(input).navigation); link.verifiedBuild = clone(record(input).verifiedBuild);
  state(input, link.id, 'completed'); assert.deepEqual(select(input, proof(input)).map((lab) => lab.id), ['hidden-bit']);
});
test('a recorded regression removes eligibility while retaining the manifest row', () => {
  const input = fixture(); owner(input); state(input, 'hidden-bit', 'in-progress');
  assert.deepEqual(select(input, null), []); assert.equal(input.manifest.labs.length, c.DENOMINATOR);
});
test('a missing row cannot reduce the discovery denominator', () => {
  const input = fixture(); input.manifest.labs.pop(); refresh(input); assert.throws(() => select(input, null), /DENOMINATOR/);
});
for (const field of ['manifestSha256', 'mapBlob', 'checkerSha256']) test(`a stale ${field} cannot certify the current discovery set`, () => {
  const input = fixture(); owner(input); const report = proof(input); report[field] = '0'.repeat(field === 'mapBlob' ? 40 : 64);
  assert.throws(() => select(input, report), /does not describe|different checker/);
});
test('failed reports and a narrowed scope cannot publish a new owner', () => {
  const input = fixture(); owner(input);
  const failed = proof(input); failed.failures.push({ code: 'LIVE-ASSERTION' }); assert.throws(() => select(input, failed), /successful full-scope/);
  const narrowed = proof(input); narrowed.scope = 1; assert.throws(() => select(input, narrowed), /successful full-scope/);
});
test('missing, duplicate and failed live rows all fail the complete-report check', () => {
  const input = fixture(); owner(input);
  for (const mutate of [(r) => r.live.pop(), (r) => r.live.push(clone(r.live[0])), (r) => { r.live[0].ok = false; }]) {
    const report = proof(input); mutate(report); assert.throws(() => select(input, report), /every claimed-complete live lab/);
  }
});
test('an owner needs the matching panel release and canonical live destination', () => {
  const input = fixture(); owner(input);
  for (const value of ['fixture-r2', null]) { const report = proof(input); report.live[0].observations[0].release = value; assert.throws(() => select(input, report), /matching live owning panel/); }
  const report = proof(input); report.live[0].observations[0].liveUrl = record(input).url; assert.throws(() => select(input, report), /matching live owning panel/);
});
test('a verified full-view query may identify the same direct Challenge destination', () => {
  const input = fixture(); owner(input); const report = proof(input);
  report.live[0].observations[0].liveUrl = `${record(input).url}?mode=lab#challenge`;
  assert.equal(select(input, report).length, 1);
  for (const liveUrl of [
    'https://example.test/crypto-lab-hidden-bit/?mode=lab#challenge',
    `${record(input).url}other/?mode=lab#challenge`,
    `${record(input).url}?mode=lab#student-adversary`,
    'not a URL',
  ]) {
    const invalid = proof(input); invalid.live[0].observations[0].liveUrl = liveUrl;
    assert.throws(() => select(input, invalid), /matching live owning panel/);
  }
});
test('every reviewed asset must be present with its actual hash and commit', () => {
  const input = fixture(); owner(input); const report = proof(input); report.live[0].observations[1].sha256 = '0'.repeat(64);
  assert.throws(() => select(input, report), /does not match reviewed asset/);
});
test('declared migrations preserve verified old owners without pretending the fleet is complete', () => {
  const input = fixture(); owner(input);
  input.manifest.releases.push({ id: 'fixture-r2', packageRepo: 'crypto-lab-hidden-bit', packageCommit: 'e'.repeat(40), pyodideVersion: '314.0.8' });
  input.manifest.releasePolicy = { approvedTarget: 'fixture-r2', migration: { id: 'fixture-migration', target: 'fixture-r2', from: ['fixture-r1'] } };
  refresh(input); assert.equal(select(input, proof(input)).length, 1);
  assert.equal(c.summarise(input.manifest, c.validate(input)).fleetComplete, false);
});
test('catalog and teaching use the same verified set, ordered by map then grouped by the five kinds', () => {
  const input = fixture(); owner(input, 'mac-race', 'Forge'); owner(input, 'hidden-bit'); owner(input, 'aes-modes');
  const owners = select(input, proof(input)); assert.deepEqual(owners.map((lab) => lab.id), ['aes-modes', 'hidden-bit', 'mac-race']);
  assert.deepEqual(d.catalogData(owners).map((lab) => lab.url), owners.map((lab) => lab.url));
  const markup = d.groupedMarkup(owners); assert.ok(markup.indexOf('challenge-kind-distinguish') < markup.indexOf('challenge-kind-forge'));
  assert.equal((markup.match(/href="[^"]+#challenge"/g) || []).length, 3); assert.doesNotMatch(markup, /challenge-kind-recover/);
});
test('each kind runs from the easiest level up, and the teaching summary counts the same groups', () => {
  const lab = (id, kind, level) => ({ id, title: id, url: `https://example.test/${id}/`, kind, level });
  const owners = [lab('a', 'Forge', 'Advanced'), lab('b', 'Forge', 'Beginner'), lab('c', 'Forge', 'Intermediate'), lab('d', 'Forge', 'Beginner')];
  assert.deepEqual(d.byKind(owners).map((group) => group.members.map((x) => x.id)), [['b', 'd', 'c', 'a']]);
  assert.match(d.kindSummary(owners), /id="challenge-kind-forge"><a href="..\/challenges\/#challenge-kind-forge">Forge<\/a> \(4\)/);
  assert.throws(() => d.byKind([lab('e', 'Forge', 'Expert')]), /unknown level/);
});
test('Start here keeps its order, leaves out an unverified lab and refuses an unknown one', () => {
  const owners = [{ id: 'a', title: 'A', url: 'https://example.test/a/', kind: 'Recover', level: 'Beginner' }, { id: 'b', title: 'B', url: 'https://example.test/b/', kind: 'Forge', level: 'Beginner' }];
  const step = (id) => ({ id, task: 'Task.', practice: 'a loop' });
  const known = new Set(['a', 'b', 'c']);
  const markup = d.startMarkup(owners, [step('b'), step('c'), step('a')], known);
  assert.deepEqual([...markup.matchAll(/href="([^"]+)"/g)].map((m) => m[1]), ['https://example.test/b/#challenge', 'https://example.test/a/#challenge']);
  assert.throws(() => d.startMarkup(owners, [step('nope')], known), /not in the Challenge manifest/);
  assert.throws(() => d.startMarkup(owners, [step('a'), step('a')], known), /listed twice/);
});
test('HTML and script data escape text; paper/source strings cannot become markup', () => {
  const owners = [{ id: 'test', title: '<script>bad</script>', url: 'https://example.test/<x>/', kind: 'Build', level: 'Beginner' }];
  assert.doesNotMatch(d.catalogScript(owners), /</); const markup = d.groupedMarkup(owners);
  assert.match(markup, /&lt;script&gt;/); assert.doesNotMatch(markup, /<script>/);
});
test('worksheet links retain published legacy destinations until that owner is verified', () => {
  const input = fixture(); const previous = 'https://systemslibrarian.github.io/crypto-lab-hidden-bit/#student-adversary';
  assert.match(d.exerciseLabLink([], 'hidden-bit', previous), /#student-adversary/);
  owner(input); assert.match(d.exerciseLabLink(select(input, proof(input)), 'hidden-bit', previous), /#challenge/);
});

#!/usr/bin/env node
/*
 * challenge-check.js — check declared rollout states against the complete map and live sites.
 * Run: node tools/challenge-check.js [--final] [--json <path>]
 * Prevents: a checked deployed subset, missing manifest rows, or legacy panels being reported as a completed fleet
 * Reads: docs/challenge-coverage.md, docs/challenge-baseline-inventory.json, tools/challenge-manifest.json, index.html through card-reader.js, docs/accuracy-findings.md, prior committed manifest versions, its own source for the report fingerprint, and only claimed-complete labs' LIVE Pages HTML/assets in Chromium
 *
 * Planned work is reported, not tested as though its panel already existed.
 * No --only, --skip, alternate manifest or alternate production URL option is
 * provided. --final additionally requires every required track to be complete.
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { execFileSync } = require('node:child_process');
const { classify: classifyTier } = require('./challenge-tier-policy.js');

/* The rollout was approved at 269 labs, frozen in the immutable baseline
   inventory. Labs carded after that baseline join the denominator only by
   being named here, in the checker, so no manifest, map or inventory edit can
   widen or shrink the gate on its own. An addition must be absent from the
   baseline inventory and is never a recorded legacy implementation.
     2026-12-17  predicate-gate, circuit-gate (carded after the baseline).
     2026-12-28  quantum-link, structured-vs-unstructured-lattices, random-planes,
                 structure-lens, end-to-end-explained, password-strength,
                 authenticator-app.
     2026-12-29  inside-sha3.
     2027-01-01  wiretap-channel, oidc-login, tuf-update, timestamp-chain,
                 secure-aggregation, code-design-atlas, storage-audit,
                 vault-recovery, byzantine-broadcast, advantage-lens, kdm-gate,
                 key-evolve, mds-forge, privacy-lens, gmw-gate, poseidon-forge,
                 fair-exchange, proxy-sign, kpd-grid, key-hierarchy, logic-lock,
                 rfid-tag-break, 5g-aka. */
const BASELINE_DENOMINATOR = 269;
const ADDITIONS = Object.freeze(['predicate-gate', 'circuit-gate', 'quantum-link', 'structured-vs-unstructured-lattices', 'random-planes', 'structure-lens', 'end-to-end-explained', 'password-strength', 'authenticator-app', 'inside-sha3', 'wiretap-channel', 'oidc-login', 'tuf-update', 'timestamp-chain', 'secure-aggregation', 'code-design-atlas', 'storage-audit', 'vault-recovery', 'byzantine-broadcast', 'advantage-lens', 'kdm-gate', 'key-evolve', 'mds-forge', 'privacy-lens', 'gmw-gate', 'poseidon-forge', 'fair-exchange', 'proxy-sign', 'kpd-grid', 'key-hierarchy', 'logic-lock', 'rfid-tag-break', '5g-aka']);
const DENOMINATOR = BASELINE_DENOMINATOR + ADDITIONS.length;
const INITIAL_IMPLEMENTATIONS = 19;
const INITIAL_INVENTORY_SHA256 = 'f7c662a80baa45e329739eeedfdefe7abf13571867b4bc7a7e68eda988d07f41';
const TRACKS = ['challenge', 'reading', 'accuracy'];
const STATES = {
  challenge: ['planned', 'legacy-awaiting-migration', 'in-progress', 'blocked', 'completed', 'not-applicable'],
  reading: ['planned', 'completed-pending-recheck', 'in-progress', 'blocked', 'completed'],
  accuracy: ['planned', 'in-progress', 'blocked', 'completed'],
};
const KINDS = ['Distinguish', 'Forge', 'Recover', 'Predict', 'Build'];
const TIERS = ['A', 'B', 'C'];
const TIER_BASES = ['distinguishing attack', 'forgery / integrity attack', 'key / secret recovery', 'collision / preimage attack', 'other Challenge', 'no Challenge'];
const PARTS = ['title', 'goal', 'intro', 'reference', 'editor', 'execution', 'results', 'solution', 'share', 'kit'];
const JS_EXCEPTIONS = new Set(['aes-modes', 'nonce-collision', 'format-ward', 'salamander']);
const WORKSHEET_EXCEPTIONS = new Set(['hidden-bit', 'mac-race']);
/* Two published formats of the Further reading section. Labs on the older page
   layout render it with the shared package, which marks its list with the
   component release and each entry with its Paper ID. Labs on the page standard
   (docs/rollout-2026-12/PAGE-STANDARD.md, READING.md) generate it from
   src/reading.json with scripts/reading-sync.mjs, a byte-identical file in every
   lab, which writes no markers. There the renderer's digest, its fixed intro and
   every entry's exact label, link text and address take the markers' place. */
const PAGE_STANDARD = 'page-standard';
const READING_FORMATS = ['shared-package', PAGE_STANDARD];
const PAGE_STANDARD_READING = Object.freeze({
  sectionSelector: '#further-reading',
  rendererSha256: 'ce958281403541caa2c45bbb18375b236d7f7ce6b52bdfa081ec8d7de04b95f9',
  intro: 'The research papers and specifications behind this lab: where each construction comes from, the attacks and analyses that test it, and the standards it follows. Each note says what that source adds to this lab.',
});
const SECONDARY_LABEL = 'Secondary explanation';
const readingFormat = (lab) => lab.reading?.format ?? 'shared-package';
/** The link a page-standard entry must show for its pinned source. */
const pinnedLink = (paper) => (paper.doi ? { href: `https://doi.org/${paper.doi}`, text: `doi:${paper.doi}` } : { href: paper.officialUrl, text: paper.linkText });
/** A source without a DOI says so, or names the very ePrint report it links to. */
const statesNoDoi = (paper) => /no DOI/i.test(paper.linkText || '') || (/^IACR ePrint \d{4}\/\d+$/.test(paper.linkText || '') && paper.officialUrl === `https://eprint.iacr.org/${paper.linkText.slice('IACR ePrint '.length)}`);
const SHA = /^[0-9a-f]{40}$/;
const SHA256 = /^[0-9a-f]{64}$/;
const sha256 = (value) => createHash('sha256').update(value).digest('hex');
const blobId = (value) => createHash('sha1').update(`blob ${Buffer.byteLength(value)}\0`).update(value).digest('hex');
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const ownerOf = (value) => value === 'none' ? { mode: 'none' }
  : value === 'pending-review' ? { mode: 'pending' }
  : value === 'own' || value === 'own; contract review pending' ? { mode: 'own', reviewed: value === 'own' }
  : /^link: [a-z0-9-]+$/.test(value || '') ? { mode: 'link', id: value.slice(6) }
  : { mode: 'invalid' };

/** Markdown cells use the table's normal escaped-pipe convention. */
function cells(line) {
  const out = []; let value = ''; let escaped = false;
  for (const char of line.trim().slice(1, -1)) {
    if (escaped) { value += char; escaped = false; }
    else if (char === '\\') escaped = true;
    else if (char === '|') { out.push(value.trim()); value = ''; }
    else value += char;
  }
  if (escaped) value += '\\';
  out.push(value.trim());
  return out;
}

function parseCoverage(text) {
  const lines = text.split(/\r?\n/);
  const header = lines.findIndex((line) => line.startsWith('| Lab | Level | Kind |'));
  if (header < 0) throw new Error('MAP-SCHEMA: the coverage table is missing.');
  const expected = ['Lab', 'Level', 'Kind', 'Task', 'Success check', 'Target', 'Browser', 'Effort', 'Overlaps', 'Stable ID', 'Ownership', 'UI kind', 'Tier', 'Tier basis', 'Challenge status', 'Further reading', 'Accuracy pass'];
  if (!same(cells(lines[header]), expected)) throw new Error('MAP-SCHEMA: unexpected coverage columns.');
  const rows = [];
  for (const line of lines.slice(header + 2)) {
    if (!line.startsWith('|')) break;
    const values = cells(line);
    if (values.length !== expected.length) throw new Error(`MAP-SCHEMA: expected 17 cells, found ${values.length}.`);
    const link = /^\[([^\]]+)\]\((https:\/\/systemslibrarian\.github\.io\/([^/]+)\/)\)(?: †)?$/.exec(values[0]);
    if (!link) throw new Error(`MAP-LINK: invalid lab link ${values[0]}`);
    rows.push({ id: values[9], repo: link[3], title: link[1], url: link[2], order: rows.length + 1,
      level: values[1], mapKind: values[2], ownership: values[10], uiKind: ['—', 'pending-review'].includes(values[11]) ? null : values[11],
      tier: values[12], tierBasis: values[13], challenge: values[14], reading: values[15], accuracy: values[16] });
  }
  return rows;
}

/** Final dispositions come from the document itself, not a second finding list. */
function accuracyFindings(text, id) {
  const marker = `<!-- accuracy-lab: ${id} -->`;
  const start = text.indexOf(marker);
  if (start < 0) throw new Error(`ACCURACY-SECTION: missing ${marker}`);
  const rest = text.slice(start + marker.length);
  const title = /^\s*## [^\n]+\r?\n/.exec(rest);
  if (!title) throw new Error(`ACCURACY-SECTION: ${id} needs its own second-level heading immediately after the marker.`);
  const body = rest.slice(title[0].length);
  const next = body.search(/(?:^## )|(?:<!-- accuracy-lab: [a-z0-9-]+ -->)/m);
  const section = next < 0 ? body : body.slice(0, next);
  const lines = section.split(/\r?\n/);
  const headers = ['Finding', 'Claim / location', 'Paper / section', 'Disposition', 'Resolution'];
  const positions = lines.flatMap((line, index) => line.startsWith('|') && same(cells(line), headers) ? [index] : []);
  const tableStarts = lines.flatMap((line, index) => line.startsWith('|') && !lines[index - 1]?.startsWith('|') ? [index] : []);
  const header = positions[0] ?? -1;
  if (header < 0) throw new Error(`ACCURACY-SCHEMA: ${id} has no explicit disposition table.`);
  if (positions.length !== 1 || tableStarts.length !== 1) throw new Error(`ACCURACY-SCHEMA: ${id} must have one complete disposition table; do not leave other findings outside it.`);
  const rows = [];
  for (const line of lines.slice(header + 2)) {
    if (!line.startsWith('|')) break;
    const row = cells(line);
    if (row.length !== 5) throw new Error(`ACCURACY-SCHEMA: ${id} has a malformed finding row.`);
    rows.push({ id: row[0], claim: row[1], paper: row[2], state: row[3], resolution: row[4] });
  }
  if (!rows.length) throw new Error(`ACCURACY-EMPTY: ${id} has no recorded checked claim, including no-change findings.`);
  return rows;
}

function validate(input) {
  const { manifest, mapRows, inventory, cards, mapText, inventoryText, accuracyText, previousManifests = [] } = input;
  const errors = []; const decisions = []; const migrations = [];
  const need = (condition, code, message, lab = null) => { if (!condition) errors.push({ code, lab, message }); };
  need(manifest.schemaVersion === 1, 'MANIFEST-SCHEMA', 'Expected schemaVersion 1.');
  const labs = Array.isArray(manifest.labs) ? manifest.labs : [];
  const baseline = Array.isArray(inventory.repositories) ? inventory.repositories : [];
  need(manifest.scope?.denominator === DENOMINATOR, 'DENOMINATOR', `The approved rollout denominator is ${DENOMINATOR}.`);
  for (const [name, rows] of [['manifest', labs], ['coverage map', mapRows], ['canonical catalog cards', cards]]) {
    need(rows.length === DENOMINATOR, 'DENOMINATOR', `${name}: expected ${DENOMINATOR}, found ${rows.length}.`);
  }
  need(baseline.length === BASELINE_DENOMINATOR, 'DENOMINATOR', `baseline inventory: expected ${BASELINE_DENOMINATOR}, found ${baseline.length}.`);
  for (const id of ADDITIONS) need(!baseline.some((row) => row.slug === `crypto-lab-${id}`), 'ADDITION-IN-BASELINE', `${id} is declared a post-baseline addition but is already in the baseline inventory.`, id);
  need(manifest.scope?.mapBlob === blobId(mapText), 'MAP-REVISION', 'The manifest does not identify this exact coverage-map blob.');
  need(manifest.scope?.baselineInventorySha256 === INITIAL_INVENTORY_SHA256 && sha256(inventoryText) === INITIAL_INVENTORY_SHA256, 'BASELINE-REVISION', 'The immutable initial inventory digest changed.');
  const map = new Map(mapRows.map((row) => [row.id, row]));
  const registry = new Map(labs.map((row) => [row.id, row]));
  const base = new Map(baseline.map((row) => [row.slug, row]));
  const catalog = new Map(cards.map((row) => [row.slug, row]));
  for (const [name, index, rows] of [['map', map, mapRows], ['manifest', registry, labs], ['inventory', base, baseline], ['catalog', catalog, cards]]) {
    need(index.size === rows.length, 'DUPLICATE-ID', `${name} contains duplicate identifiers.`);
  }
  need(baseline.filter((row) => row.recorded_existing_implementation).length === INITIAL_IMPLEMENTATIONS,
    'LEGACY-DENOMINATOR', 'The initial 19 existing implementations must remain in the inventory.');
  const releases = new Map((manifest.releases || []).map((release) => [release.id, release]));
  need(releases.size === (manifest.releases || []).length, 'RELEASE-DUPLICATE', 'Release identifiers must be unique.');
  for (const release of releases.values()) {
    need(typeof release.id === 'string' && release.id.length > 0 && release.id !== 'latest', 'RELEASE-ID', 'A release needs a stable identifier.');
    need(release.packageRepo === 'crypto-lab-hidden-bit' && SHA.test(release.packageCommit || ''), 'RELEASE-PIN', `${release.id}: pin the full package Git SHA.`);
    need(/^\d+\.\d+\.\d+$/.test(release.pyodideVersion || ''), 'PYODIDE-PIN', `${release.id}: pin an exact Pyodide version.`);
    for (const previous of previousManifests) {
      const prior = previous.releases?.find((item) => item.id === release.id);
      if (prior) need(['id', 'packageRepo', 'packageCommit', 'pyodideVersion'].every((key) => prior[key] === release[key]), 'RELEASE-REWRITTEN', `${release.id}: published release metadata is immutable; assign a new release ID.`, null);
    }
  }
  for (const previous of previousManifests) for (const prior of previous.releases || []) need(releases.has(prior.id), 'RELEASE-DELETED', `Retain recorded release ${prior.id}, including during migrations.`);
  const target = manifest.releasePolicy?.approvedTarget;
  if (target !== null) need(releases.has(target), 'TARGET-RELEASE', 'The approved target must name an immutable published release.');
  const migration = manifest.releasePolicy?.migration;
  if (migration !== null && migration !== undefined) {
    need(typeof migration.id === 'string' && migration.id.length > 0 && migration.target === target && Array.isArray(migration.from), 'MIGRATION-SCHEMA', 'A declared migration needs an id, target and prior-release list.');
    for (const id of migration.from || []) need(releases.has(id), 'MIGRATION-RELEASE', `Migration refers to unknown release ${id}.`);
  }
  for (const lab of labs) {
    const added = ADDITIONS.includes(lab.id);
    const expected = map.get(lab.id); const card = catalog.get(lab.repo);
    const old = added ? { slug: lab.repo, recorded_existing_implementation: false } : base.get(lab.repo);
    need(!!expected && !!old && !!card, 'SCOPE-JOIN', 'Every manifest lab must occur in the map, initial inventory (or the declared post-baseline additions) and catalog.', lab.id);
    if (!expected || !old || !card) continue;
    for (const key of ['repo', 'title', 'url', 'order', 'level', 'mapKind', 'ownership', 'uiKind', 'tier', 'tierBasis']) {
      need(lab[key] === expected[key], 'MAP-DRIFT', `${key} disagrees with the coverage map.`, lab.id);
    }
    need(lab.repo === `crypto-lab-${lab.id}` && card.href === lab.url, 'IDENTITY', 'Stable ID, repository and catalog live URL must agree.', lab.id);
    need(lab.uiKind === null || KINDS.includes(lab.uiKind), 'UI-KIND', 'Use only Distinguish, Forge, Recover, Predict or Build.', lab.id);
    need(TIERS.includes(lab.tier), 'TIER', 'Use only tier A, B or C.', lab.id);
    need(TIER_BASES.includes(lab.tierBasis), 'TIER-BASIS', 'Use a declared tier basis.', lab.id);
    need((lab.tier === 'C') === (lab.mapKind === 'NONE'), 'TIER-C', 'Tier C is exactly the no-Challenge population.', lab.id);
    need(lab.tier !== 'B' || lab.tierBasis === 'other Challenge', 'TIER-B', 'Tier B is reserved for Challenges whose win condition is not a Tier A cryptographic attack.', lab.id);
    need(lab.tier !== 'C' || lab.tierBasis === 'no Challenge', 'TIER-C-BASIS', 'Tier C rows use the no-Challenge basis.', lab.id);
    need(lab.tier !== 'A' || ['distinguishing attack', 'forgery / integrity attack', 'key / secret recovery', 'collision / preimage attack'].includes(lab.tierBasis), 'TIER-A-BASIS', 'Tier A needs its attack-win-condition reason.', lab.id);
    const classified = classifyTier({ id: lab.id, mapKind: lab.mapKind });
    need(lab.tier === classified.tier && lab.tierBasis === classified.tierBasis, 'TIER-POLICY', 'Tier must follow the declared Challenge win-condition policy.', lab.id);
    const ownership = ownerOf(lab.ownership);
    need(ownership.mode !== 'invalid', 'OWNERSHIP', 'Ownership is own, link: <stable-id>, none or pending-review.', lab.id);
    for (const track of TRACKS) {
      need(STATES[track].includes(lab[track]?.state), 'STATE', `Unknown ${track} state.`, lab.id);
      need(lab[track]?.state === expected[track], 'MAP-STATE', `${track} disagrees with its own map column.`, lab.id);
      if (lab[track]?.state === 'blocked') need(typeof lab[track].blocker === 'string' && lab[track].blocker.trim(), 'BLOCKER', `${track} needs its exact blocker/decision.`, lab.id);
    }
    need((lab.mapKind === 'NONE') === (ownership.mode === 'none') && (ownership.mode === 'none') === (lab.challenge?.state === 'not-applicable'),
      'NONE-ACCOUNTING', 'NONE applies only to Challenge; reading and accuracy remain required.', lab.id);
    if (old.recorded_existing_implementation) need(!['planned', 'not-applicable'].includes(lab.challenge?.state), 'LEGACY-RELABEL', 'A recorded implementation cannot be relabelled as unbuilt/planned.', lab.id);
    for (const previous of previousManifests) {
      const prior = previous.labs?.find((row) => row.id === lab.id);
      for (const track of TRACKS) if (prior?.[track]?.state === 'completed') {
        need(['completed', 'in-progress', 'blocked'].includes(lab[track]?.state), 'COMPLETION-RELABEL', `${track} was completed; a regression must remain in-progress or blocked.`, lab.id);
      }
    }
    if (ownership.mode === 'link') {
      const owner = registry.get(ownership.id);
      need(ownership.id !== lab.id && !!owner && ownerOf(owner.ownership).mode === 'own', 'LINK-OWNER', 'A link must reach a direct owning lab, never a chain, cycle or absent owner.', lab.id);
      if (lab.challenge?.state === 'completed') need(owner?.challenge?.state === 'completed', 'OWNER-NOT-COMPLETE', 'The direct owner must be verified complete before its link is complete.', lab.id);
    }
    if (lab.challenge?.state === 'completed' || lab.reading?.state === 'completed') {
      const nav = lab.navigation;
      need(['tabs', 'sections'].includes(nav?.layout) && Array.isArray(nav?.views), 'NAVIGATION', 'Declare tabs/sections and all applicable Demo/Full-lab controls for every completed live track.', lab.id);
      if (Array.isArray(nav?.views) && nav.views.length) need(nav.views.length === 2 && same(nav.views.map((view) => view.name), ['Demo', 'Full lab']) && nav.views.every((view) => typeof view.selector === 'string' && view.selector) && typeof nav.fullViewActiveSelector === 'string' && nav.fullViewActiveSelector, 'VIEW-CONTROLS', 'Record both Demo and Full-lab controls and the active Full-lab state selector.', lab.id);
    }
    if ((ownership.mode === 'own' && lab.challenge?.state === 'completed') || lab.reading?.state === 'completed') {
      need(releases.has(lab.componentRelease) && target !== null, 'LAB-RELEASE', 'A completed owner or reading section needs its recorded immutable shared-component release and an approved target.', lab.id);
    }
    if (lab.verifiedBuild && lab.componentRelease && lab.componentRelease !== target) {
      migrations.push({ id: lab.id, recorded: lab.componentRelease, target });
      need(migration?.target === target && migration.from?.includes(lab.componentRelease), 'UNDECLARED-MIGRATION', 'An older recorded deployment is valid only during a declared migration.', lab.id);
    }
    if (lab.challenge?.state === 'completed') {
      need(['own', 'link'].includes(ownership.mode), 'COMPLETE-OWNERSHIP', 'Complete Challenges require an explicit reviewed ownership assignment.', lab.id);
      need(!!lab.navigation?.heroSelector, 'NAVIGATION', 'Record the actual hero selector used for the callout check.', lab.id);
      if (ownership.mode === 'own') {
        need(ownership.reviewed && KINDS.includes(lab.uiKind), 'CONTRACT-REVIEW', 'Resolve ownership and actual UI kind before completion.', lab.id);
        need(Array.isArray(lab.challenge.legacyAnchors) && new Set(lab.challenge.legacyAnchors).size === lab.challenge.legacyAnchors.length && lab.challenge.legacyAnchors.every((anchor) => ['student-adversary', 'attack-challenge'].includes(anchor)), 'LEGACY-ANCHORS', 'List the applicable published legacy anchors explicitly, without duplicates.', lab.id);
        if (old.recorded_existing_implementation) need(lab.challenge.legacyAnchors?.length > 0, 'LEGACY-ANCHORS', 'A legacy implementation needs its reviewed published destinations.', lab.id);
        const nav = lab.navigation;
        if (nav?.layout === 'tabs') need(typeof nav.tabSelector === 'string' && nav.tabSelector, 'TAB-SELECTOR', 'A tabbed Challenge needs its actual tab selector.', lab.id);
        if (nav?.layout === 'sections') need(typeof nav.exhibitsSelector === 'string' && nav.exhibitsSelector, 'SECTION-SELECTOR', 'A section-based Challenge needs the selector covering all exhibit sections.', lab.id);
      }
    }
    if (lab.reading?.state === 'completed') {
      need(typeof lab.reading.sectionSelector === 'string' && lab.reading.sectionSelector, 'READING-SELECTOR', 'Record the actual Further reading section.', lab.id);
      const format = readingFormat(lab); const standard = format === PAGE_STANDARD;
      need(READING_FORMATS.includes(format), 'READING-FORMAT', 'Use shared-package or page-standard.', lab.id);
      if (standard) {
        need(lab.reading.sectionSelector === PAGE_STANDARD_READING.sectionSelector, 'READING-SELECTOR', `The page standard puts Further reading in ${PAGE_STANDARD_READING.sectionSelector}.`, lab.id);
        need(lab.reading.rendererSha256 === PAGE_STANDARD_READING.rendererSha256, 'READING-RENDERER', 'Record the digest of the lab’s scripts/reading-sync.mjs; it must be the standard file, unchanged.', lab.id);
      }
      need(Array.isArray(lab.reading.papers) && lab.reading.papers.length > 0, 'READING-PINS', 'Completed reading needs a nonempty ordered paper list.', lab.id);
      const ids = new Set();
      for (const paper of lab.reading.papers || []) {
        need(typeof paper.paperId === 'string' && paper.paperId && !ids.has(paper.paperId), 'PAPER-ID', 'Each paper needs a unique Master Catalog ID.', lab.id); ids.add(paper.paperId);
        need(Boolean(paper.doi) !== Boolean(paper.officialUrl), 'PAPER-DESTINATION', 'Pin either a DOI or a stable official URL for a genuine no-DOI paper.', lab.id);
        if (paper.doi) {
          need(/^10\.\d{4,9}\/\S+$/.test(paper.doi), 'DOI-PIN', 'Invalid pinned DOI.', lab.id);
          // Papers added on the page standard were checked against OpenAlex, and the record says so; every DOI names one registry and its date.
          if (standard && paper.openAlexCheckedOn !== undefined) need(/^\d{4}-\d{2}-\d{2}$/.test(paper.openAlexCheckedOn || '') && !paper.crossrefCheckedOn, 'REGISTRY-DATE', 'Record one registry and its check date: Crossref or OpenAlex.', lab.id);
          else need(/^\d{4}-\d{2}-\d{2}$/.test(paper.crossrefCheckedOn || ''), 'CROSSREF-DATE', 'Record the Crossref check date.', lab.id);
        } else need(/^https:\/\//.test(paper.officialUrl || ''), 'OFFICIAL-URL', 'No-DOI papers require a stable HTTPS official source.', lab.id);
        if (standard) {
          need(typeof paper.label === 'string' && paper.label.trim() === paper.label && paper.label, 'READING-LABEL', 'Pin each entry’s visible label.', lab.id);
          if (!paper.doi) need(typeof paper.linkText === 'string' && paper.linkText && (paper.label === SECONDARY_LABEL || statesNoDoi(paper)), 'READING-LINK-TEXT', 'Pin the visible link text; it must say there is no DOI or name the linked ePrint report, unless the entry is labelled a secondary explanation.', lab.id);
        }
      }
    }
    if (lab.accuracy?.state === 'completed') {
      need(lab.accuracy.sectionKey === lab.id, 'ACCURACY-IDENTITY', 'The accuracy section key must be the stable lab ID.', lab.id);
      try {
        const findings = accuracyFindings(accuracyText, lab.id); const seen = new Set();
        for (const finding of findings) {
          need(finding.id && !seen.has(finding.id) && finding.claim && finding.paper, 'FINDING-SCHEMA', 'Each finding needs a unique ID, checked claim/location and paper/section.', lab.id); seen.add(finding.id);
          need(['fixed', 'blocked', 'no-change'].includes(finding.state), 'FINDING-NOT-FINAL', `${finding.id} is not in a final disposition.`, lab.id);
          if (finding.state === 'fixed') need(/\bcommit:\s*(?:https:\/\/github\.com\/systemslibrarian\/[^/]+\/commit\/)?[0-9a-f]{40}\b/.test(finding.resolution), 'FIX-COMMIT', `${finding.id} needs its immutable fixing commit.`, lab.id);
          if (finding.state === 'no-change') need(/^reason:\s*\S/.test(finding.resolution), 'NO-CHANGE-REASON', `${finding.id} needs its reason.`, lab.id);
          if (finding.state === 'blocked') {
            need(/^decision:\s*\S/.test(finding.resolution), 'BLOCKED-DECISION', `${finding.id} needs the exact decision.`, lab.id);
            decisions.push({ lab: lab.id, finding: finding.id, decision: finding.resolution });
          }
        }
      } catch (error) { errors.push({ code: 'ACCURACY', lab: lab.id, message: error.message }); }
    }
    if (lab.challenge?.state === 'completed' || lab.reading?.state === 'completed') {
      const build = lab.verifiedBuild;
      need(SHA.test(build?.commit || '') && Array.isArray(build?.assets) && build.assets.length > 0, 'LIVE-BUILD-PIN', 'Completed live work needs the reviewed lab commit and exact served asset hashes.', lab.id);
      for (const asset of build?.assets || []) need(typeof asset.path === 'string' && /^(?:[A-Za-z0-9._-]+\/)*[A-Za-z0-9._-]+$/.test(asset.path) && !asset.path.split('/').includes('..') && SHA256.test(asset.sha256 || ''), 'ASSET-PIN', 'Asset paths must stay under this lab base and hashes must be SHA-256.', lab.id);
      need(new Set((build?.assets || []).map((asset) => asset.path)).size === (build?.assets || []).length, 'ASSET-DUPLICATE', 'Reviewed asset paths must be unique.', lab.id);
      need(build?.assets?.some((asset) => asset.path === 'index.html'), 'HTML-PIN', 'Pin the deployed index.html as well as its referenced assets.', lab.id);
      if (ownership.mode === 'own' && lab.challenge?.state === 'completed') need(build?.assets?.some((asset) => /^assets\/index-[^/]+\.js$/.test(asset.path)), 'ENTRY-CHUNK', 'The reviewed live owner must retain an index-<hash>.js entry.', lab.id);
    }
    const badge = /class="[^"]*\bchallenge-badge\b/.test(card.block || '');
    if (badge) need(ownership.mode === 'own' && lab.challenge?.state === 'completed', 'UNVERIFIED-BADGE', 'Only a verified completed owner may carry a Challenge catalog badge.', lab.id);
  }
  return { errors, decisions, migrations };
}

function summarise(manifest, validation) {
  const labs = Array.isArray(manifest.labs) ? manifest.labs : [];
  const tiers = Object.fromEntries(TIERS.map((tier) => [tier, labs.filter((lab) => lab.tier === tier).length]));
  const tracks = Object.fromEntries(TRACKS.map((track) => [track, {
    denominator: DENOMINATOR,
    states: Object.fromEntries(STATES[track].map((state) => [state, labs.filter((lab) => lab[track]?.state === state).length])),
    outstanding: labs.filter((lab) => !['completed', ...(track === 'challenge' ? ['not-applicable'] : [])].includes(lab[track]?.state))
      .map((lab) => ({ id: lab.id, state: lab[track]?.state || 'invalid', blocker: lab[track]?.blocker || null })),
  }]));
  const fleetComplete = validation.errors.length === 0 && validation.decisions.length === 0 && validation.migrations.length === 0
    && TRACKS.every((track) => tracks[track].outstanding.length === 0);
  return { scope: DENOMINATOR, tiers, tracks, decisions: validation.decisions, migrations: validation.migrations,
    failures: validation.errors, fleetComplete, status: validation.errors.length ? 'FAILED' : fleetComplete ? 'COMPLETE' : 'PARTIAL' };
}

function insist(condition, code, message) { if (!condition) throw new Error(`${code}: ${message}`); }

function validateReadingObservation(observation, lab) {
  const standard = readingFormat(lab) === PAGE_STANDARD;
  if (standard) insist(observation.intro === PAGE_STANDARD_READING.intro, 'READING-RENDERER', 'The live section does not carry the standard renderer’s intro.');
  else insist(observation.componentRelease === lab.componentRelease, 'READING-RELEASE', 'The live shared reading renderer differs from the recorded immutable component release.');
  insist(observation.outsideMain && !observation.inDisclosure && observation.afterMain && observation.beforeFooter, 'READING-PLACEMENT', 'Reading must be visible outside main, after exhibits and before the footer.');
  insist(observation.heading === 'Further reading', 'READING-HEADING', 'The heading is exactly Further reading.');
  if (standard) {
    insist(same(observation.rows.map((row) => row.label), lab.reading.papers.map((paper) => `${paper.label}.`)), 'READING-PAPERS', 'Visible entry labels/order differ from the pinned list.');
    insist(observation.rows.every((row, index) => same(row.links, [pinnedLink(lab.reading.papers[index])])), 'READING-ENTRY-LINK', 'Each entry must show exactly its own pinned link, with the pinned text.');
  } else insist(same(observation.rows.map((row) => row.id), lab.reading.papers.map((paper) => paper.paperId)), 'READING-PAPERS', 'Visible paper IDs/order differ from the pinned list.');
  const expectedDois = lab.reading.papers.filter((paper) => paper.doi).map((paper) => ({ href: `https://doi.org/${paper.doi}`, text: `doi:${paper.doi}` }));
  insist(same(observation.doiLinks, expectedDois), 'READING-DOIS', 'DOI hrefs, visible doi: text and pinned order must match exactly.');
  for (const [index, paper] of lab.reading.papers.entries()) {
    if (paper.doi) insist(observation.rows[index].links.some((link) => link.href === `https://doi.org/${paper.doi}` && link.text === `doi:${paper.doi}`), 'READING-PAPER-DOI', 'Each DOI must belong to its corresponding pinned paper row.');
    else if (!standard) insist(observation.rows[index].links.some((link) => link.href === paper.officialUrl && /no DOI/i.test(link.text)), 'READING-OFFICIAL', 'A no-DOI paper must show its pinned official source and no-DOI qualification.');
  }
}

/** This function runs in the real page; visibility checks also use Playwright. */
async function checkReading(page, lab) {
  const section = page.locator(lab.reading.sectionSelector);
  await section.waitFor({ state: 'visible', timeout: 20000 });
  insist(await section.count() === 1, 'READING-COUNT', 'Expected exactly one Further reading section.');
  insist(await section.locator('h2').count() === 1 && await section.locator('h2').isVisible(), 'READING-HEADING', 'The Further reading heading must be visible.');
  const standard = readingFormat(lab) === PAGE_STANDARD;
  const items = section.locator(standard ? 'li' : 'li[data-paper-id]');
  insist(await items.count() > 0, 'READING-EMPTY', 'The visible reading list needs at least one entry.');
  insist(await items.count() === await section.locator('li').count(), 'READING-UNPINNED-PAPER', 'Every displayed reading entry must carry its pinned Paper ID.');
  for (const item of await items.all()) insist(await item.isVisible(), 'READING-HIDDEN-PAPER', 'Each pinned paper must be visible without opening a disclosure.');
  const observation = await section.evaluate((node, pageStandard) => ({
    outsideMain: !node.closest('main'), inDisclosure: !!node.closest('details'),
    heading: node.querySelector('h2')?.textContent.trim(),
    ...(pageStandard ? { intro: node.querySelector('h2 + p')?.textContent.trim() } : { componentRelease: node.querySelector('ul.reading-list')?.dataset.componentRelease }),
    rows: [...node.querySelectorAll(pageStandard ? 'li' : 'li[data-paper-id]')].map((li) => ({ ...(pageStandard ? { label: li.querySelector('strong')?.textContent.trim() } : { id: li.dataset.paperId }),
      links: [...li.querySelectorAll('a[href]')].map((a) => ({ href: a.href, text: a.innerText.trim() })) })),
    doiLinks: [...node.querySelectorAll('a[href^="https://doi.org/"]')].map((a) => ({ href: a.href, text: a.innerText.trim() })),
    afterMain: !!document.querySelector('main') && !!(node.compareDocumentPosition(document.querySelector('main')) & Node.DOCUMENT_POSITION_PRECEDING),
    beforeFooter: !!document.querySelector('footer') && !!(node.compareDocumentPosition(document.querySelector('footer')) & Node.DOCUMENT_POSITION_FOLLOWING),
  }), standard);
  validateReadingObservation(observation, lab);
  return observation;
}

async function checkCallout(page, lab, owner) {
  const hero = page.locator(lab.navigation.heroSelector);
  insist(await hero.count() === 1, 'HERO', 'The recorded hero selector must resolve exactly once.');
  const callout = page.locator('.challenge-callout');
  insist(await callout.count() === 1 && await callout.isVisible(), 'CALLOUT', 'The single Challenge callout must be visible.');
  insist(await callout.locator('a').count() === 1, 'CALLOUT-LINK', 'The callout needs one direct destination.');
  insist(await hero.evaluate((node) => node.nextElementSibling?.classList.contains('challenge-callout')), 'CALLOUT-ORDER', 'The callout must be directly below the hero.');
  const href = await callout.locator('a').getAttribute('href');
  const target = owner ? `${owner.url}#challenge` : '#challenge';
  insist(href === target, 'CALLOUT-DESTINATION', `Expected ${target}.`);
  const text = (await callout.innerText()).trim();
  insist(text === (owner ? `🎯 Challenge — try it in ${owner.title} →` : '🎯 Challenge — write your own attack in Python and measure it →'), 'CALLOUT-TEXT', 'The standard callout text differs.');
}

async function checkOwnPanel(page, lab, release, route = 'unspecified route') {
  // A hash-only click dispatches `hashchange` after the browser has made the
  // target visible. Labs with Demo / Full-lab views use that event to switch
  // depth and canonicalise legacy anchors. Some also keep a chapter marker in
  // the URL while a smooth scroll crosses the document, so observe the settled
  // navigation instead of sampling an event turn or an intermediate chapter.
  await page.waitForURL((url) => url.hash === '#challenge', { timeout: 20000 });
  if (lab.navigation.views.length) {
    await page.locator(lab.navigation.fullViewActiveSelector).waitFor({ state: 'visible', timeout: 20000 });
  }
  const panel = page.locator('#challenge');
  await panel.waitFor({ state: 'visible', timeout: 20000 });
  insist(await panel.count() === 1, 'PANEL-COUNT', 'Exactly one #challenge is required.');
  // Several labs reveal the final exhibit before their shared workspace has
  // hydrated. Wait for the first shared part so a fast hash navigation cannot
  // misreport an empty heading or badge as a deployed regression.
  await panel.locator('[data-challenge-part="title"]').waitFor({ state: 'visible', timeout: 20000 });
  const navigationSettled = await page.evaluate(() => new Promise((resolve) => {
    const deadline = performance.now() + 20000; let previousY = Number.NaN; let stableFrames = 0;
    const sample = () => {
      const y = window.scrollY;
      if (window.location.hash === '#challenge' && (Number.isNaN(previousY) || Math.abs(y - previousY) < 0.5)) stableFrames++;
      else stableFrames = 0;
      previousY = y;
      if (stableFrames >= 6) resolve({ ok: true, hash: window.location.hash, scrollY: y });
      else if (performance.now() >= deadline) resolve({ ok: false, hash: window.location.hash, scrollY: y });
      else requestAnimationFrame(sample);
    };
    sample();
  }));
  insist(navigationSettled.ok, 'CHALLENGE-ANCHOR', `${route} did not settle at #challenge (ended at ${navigationSettled.hash || '(no hash)'}, scrollY ${navigationSettled.scrollY}).`);
  insist(new URL(page.url()).hash === '#challenge', 'CHALLENGE-ANCHOR', 'Navigation must finish at #challenge.');
  insist((await panel.locator('h2').allTextContents()).length === 1 && (await panel.locator('h2').innerText()).trim() === 'Challenge', 'CHALLENGE-HEADING', 'The heading is exactly Challenge.');
  insist((await panel.locator('.challenge-kind').innerText()).trim() === lab.uiKind, 'CHALLENGE-KIND', 'The initial kind badge differs from the reviewed map.');
  insist((await panel.locator('.challenge-level').innerText()).trim() === lab.level, 'CHALLENGE-LEVEL', 'The level badge differs from the map.');
  insist(await panel.getAttribute('data-runner-release') === release.id && await panel.getAttribute('data-pyodide-version') === release.pyodideVersion, 'LIVE-RELEASE', 'The live declared runner or Pyodide release differs from the recorded immutable release.');
  insist(await panel.getAttribute('data-language') === 'python', 'PYTHON-DEFAULT', 'Python must be selected initially.');
  const parts = await panel.locator('[data-challenge-part]').evaluateAll((nodes) => nodes.map((node) => node.dataset.challengePart));
  insist(same(parts, PARTS), 'CONTROL-ORDER', 'Shared controls differ from the fixed standard order.');
  insist(await panel.locator('#student-code').evaluate((node) => node.tagName === 'TEXTAREA'), 'EDITOR', 'The editor must be a real textarea.');
  insist(await panel.locator('[data-challenge-part="reference"]').evaluate((node) => node.tagName === 'DETAILS'), 'QUICK-REFERENCE', 'The Python quick reference must be a disclosure.');
  insist(await panel.locator('[data-challenge-part="solution"]').evaluate((node) => node.tagName === 'DETAILS'), 'SOLUTION', 'Show solution must be a disclosure.');
  insist(await panel.locator('[data-challenge-part="execution"] #student-trials').count() === 1 && await panel.locator('[data-challenge-part="execution"] #student-run').count() === 1, 'EXECUTION', 'The execution group needs the shared trials and Run controls.');
  insist(await panel.locator('[data-challenge-part="kit"] a[href]').count() === 1, 'PYTHON-KIT', 'The shared kit control needs its actual download link.');
  insist(await panel.locator('#student-state').getAttribute('role') === 'status' && await panel.locator('#student-state').getAttribute('aria-live') === 'polite', 'STATUS', 'Results must be a polite live status region.');
  const language = panel.locator('#student-language');
  if (JS_EXCEPTIONS.has(lab.id)) {
    insist(await language.count() === 1, 'LANGUAGE-EXCEPTION', 'This reviewed reference retains its language toggle.');
    insist(same(await language.locator('input').evaluateAll((nodes) => nodes.map((node) => node.value)), ['python', 'javascript']), 'LANGUAGE-CHOICES', 'Retain Python first and the JavaScript compatibility option.');
    insist(await language.locator('input[value="python"]').isChecked(), 'LANGUAGE-DEFAULT', 'Python is the default.');
    insist(await language.evaluate((node) => {
      const panel = node.closest('#challenge'); const reference = panel.querySelector('[data-challenge-part="reference"]'); const editor = panel.querySelector('#student-code');
      return !!(reference.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING) && !!(node.compareDocumentPosition(editor) & Node.DOCUMENT_POSITION_FOLLOWING);
    }), 'LANGUAGE-ORDER', 'The toggle belongs after the quick reference and before the editor.');
  } else insist(await language.count() === 0, 'PYTHON-ONLY', 'This lab has no JavaScript-toggle exception.');
  if (WORKSHEET_EXCEPTIONS.has(lab.id)) insist(await panel.locator('[data-challenge-part="kit"]').evaluate((node) => node.nextElementSibling?.id === 'student-worksheets'), 'WORKSHEET-ORDER', 'Worksheet links belong immediately after the kit link.');
  const nav = lab.navigation;
  if (nav.layout === 'tabs') {
    const tab = page.locator(nav.tabSelector);
    insist(await tab.evaluate((node) => {
      const controlledId = node.getAttribute('aria-controls');
      const controlled = controlledId ? document.getElementById(controlledId) : null;
      const challenge = document.getElementById('challenge');
      return node.getAttribute('aria-selected') === 'true'
        && !!controlled && !!challenge
        && (controlled === challenge || controlled.contains(challenge));
    }), 'TAB-ACTIVATION', 'Deep links must activate a tab whose declared controlled region is Challenge or contains it.');
    // Existing exhibit tabs retain their visible ordinal (for example 09).
    // Validate the authored accessible label, not CSS text-transform (some
    // lab themes render the same "Challenge" text in uppercase).
    // The page standard's strip number is aria-hidden, so it is no part of the
    // tab's name and is left out before the same rule is applied.
    insist(/^(?:\d+\s+)?Challenge$/.test((await tab.evaluate((node) => {
      const copy = node.cloneNode(true); copy.querySelectorAll('[aria-hidden="true"]').forEach((part) => part.remove()); return copy.textContent;
    })).trim()), 'TAB-LABEL', 'The actual tab must be named Challenge, apart from its existing exhibit ordinal.');
    insist(await tab.evaluate((node) => [...node.closest('[role="tablist"]').querySelectorAll('[role="tab"]')].at(-1) === node), 'LAST-TAB', 'Challenge must be the last tab.');
  } else {
    insist(await page.locator(nav.exhibitsSelector).evaluateAll((nodes) => nodes.length > 0 && nodes.at(-1).id === 'challenge'), 'LAST-EXHIBIT', 'Challenge must be the final exhibit section.');
  }
  insist(await panel.evaluate((node) => !!document.querySelector('footer') && !!(node.compareDocumentPosition(document.querySelector('footer')) & Node.DOCUMENT_POSITION_FOLLOWING)), 'PANEL-PLACEMENT', 'Challenge belongs before the footer.');
  if (nav.views.length) insist(await page.locator(nav.fullViewActiveSelector).isVisible(), 'FULL-VIEW', 'Challenge navigation must activate the recorded Full-lab state.');
}

async function navigate(page, url) {
  // A hash-only page.goto is same-document navigation and returns null. Start
  // from a blank document so direct published-link checks prove fresh loads.
  await page.goto('about:blank', { waitUntil: 'load', timeout: 60000 });
  const response = await page.goto(url, { waitUntil: 'load', timeout: 60000 });
  insist(response?.ok(), 'LIVE-HTTP', `${url} returned ${response?.status() ?? 'no response'}.`);
}

async function checkLive(browser, manifest, lab) {
  const context = await browser.newContext(); const page = await context.newPage();
  const observations = []; const pyodideRequests = [];
  page.on('request', (request) => { if (/\/pyodide\//.test(request.url())) pyodideRequests.push(request.url()); });
  try {
    await navigate(page, lab.url);
    const own = ownerOf(lab.ownership); const nav = lab.navigation;
    if (lab.reading.state === 'completed') {
      observations.push({ track: 'reading', view: 'initial', observation: await checkReading(page, lab) });
      for (const view of nav?.views || []) {
        await navigate(page, lab.url); await page.locator(view.selector).click();
        observations.push({ track: 'reading', view: view.name, observation: await checkReading(page, lab) });
      }
    }
    if (lab.challenge.state === 'completed') {
      const owner = own.mode === 'link' ? manifest.labs.find((row) => row.id === own.id) : null;
      if (owner) {
        for (const view of [null, ...nav.views]) {
          await navigate(page, lab.url); if (view) await page.locator(view.selector).click();
          await checkCallout(page, lab, owner);
          insist(await page.locator('#challenge, [data-challenge-part]').count() === 0 && await page.locator('.challenge-kind, .challenge-badge').count() === 0, 'LINK-ONLY-PANEL', 'A link-only lab must not grow a local panel or Challenge badge.');
          // The exact href is already asserted. A direct visit accommodates
          // normal and target=_blank links without imposing a tab policy.
          await navigate(page, `${owner.url}#challenge`);
          insist(new URL(page.url()).href === `${owner.url}#challenge`, 'OWNER-LINK', 'The callout must navigate directly to its owning lab.');
          await checkOwnPanel(page, owner, manifest.releases.find((release) => release.id === owner.componentRelease), `${lab.id} ${view?.name || 'initial'} owner link`);
          observations.push({ track: 'challenge', ownership: 'link', view: view?.name || 'initial', target: page.url(), ownerRelease: owner.componentRelease });
        }
      } else {
        const release = manifest.releases.find((item) => item.id === lab.componentRelease);
        // Fresh direct loads prove published URLs work without a prior click.
        for (const anchor of ['challenge', ...lab.challenge.legacyAnchors]) {
          await navigate(page, `${lab.url}#${anchor}`);
          await checkOwnPanel(page, lab, release, `direct #${anchor}`);
        }
        for (const view of [null, ...nav.views]) {
          await navigate(page, lab.url); if (view) await page.locator(view.selector).click();
          await checkCallout(page, lab, null); await page.locator('.challenge-callout a').click();
          await checkOwnPanel(page, lab, release, `${view?.name || 'initial'} callout`);
          for (const anchor of ['challenge', ...lab.challenge.legacyAnchors]) {
            await navigate(page, lab.url); if (view) await page.locator(view.selector).click();
            await page.evaluate((hash) => { location.hash = hash; }, anchor);
            await checkOwnPanel(page, lab, release, `${view?.name || 'initial'} location.hash #${anchor}`);
          }
        }
        observations.push({ track: 'challenge', ownership: 'own', liveUrl: page.url(), release: lab.componentRelease });
      }
      insist(pyodideRequests.length === 0, 'LAZY-PYODIDE', 'Navigation must not download Python before the first Run.');
    }
    for (const asset of lab.verifiedBuild.assets) {
      const url = new URL(asset.path, lab.url).href;
      const response = await context.request.get(url, { timeout: 60000, headers: { 'Cache-Control': 'no-cache' } });
      insist(response.ok(), 'LIVE-ASSET', `${url} returned ${response.status()}.`);
      const observed = sha256(await response.body());
      insist(observed === asset.sha256, 'LIVE-BUILD', `Served asset differs from the reviewed build at ${lab.verifiedBuild.commit}: ${url}`);
      observations.push({ track: 'build', url, sha256: observed, commit: lab.verifiedBuild.commit });
    }
    return observations;
  } finally { await context.close(); }
}

function previousManifests(root) {
  const relative = 'tools/challenge-manifest.json';
  insist(execFileSync('git', ['rev-parse', '--is-shallow-repository'], { cwd: root, encoding: 'utf8' }).trim() === 'false', 'FULL-HUB-CHECKOUT', 'Use a full hub checkout so previous completion and release records are retained.');
  // All retained history matters: two intermediate blocked commits must not
  // make a formerly completed implementation appear safe to relabel planned.
  const commits = execFileSync('git', ['log', '--format=%H', '--', relative], { cwd: root, encoding: 'utf8' }).trim().split(/\s+/).filter(Boolean);
  return commits.map((commit) => JSON.parse(execFileSync('git', ['show', `${commit}:${relative}`], { cwd: root, encoding: 'utf8' })));
}

/** Current snapshot shared with deterministic discovery generation. */
function readCurrentInputs(root) {
  const read = (name) => fs.readFileSync(path.join(root, name), 'utf8');
  const mapText = read('docs/challenge-coverage.md'); const inventoryText = read('docs/challenge-baseline-inventory.json');
  const manifestText = read('tools/challenge-manifest.json');
  const { readCards, hreflessLine } = require(path.join(root, 'tools/card-reader.js'));
  const catalog = readCards(read('index.html'));
  if (catalog.hrefless.length) throw new Error(hreflessLine(catalog.hrefless));
  return { manifest: JSON.parse(manifestText), manifestText, mapRows: parseCoverage(mapText), mapText,
    inventory: JSON.parse(inventoryText), inventoryText, cards: catalog.cards,
    accuracyText: read('docs/accuracy-findings.md') };
}

function readInputs(root) {
  return { ...readCurrentInputs(root), previousManifests: previousManifests(root) };
}

function browserLaunchOptions(env = process.env) {
  const setting = env.CRYPTO_LAB_BROWSER_PROXY;
  if (!setting) return {};
  // Some execution environments require their supplied egress proxy. This
  // changes only transport: normal certificate checks and all live assertions
  // remain enabled. Never echo a proxy URL, which may contain credentials.
  try {
    const url = new URL(setting);
    if (!['http:', 'https:', 'socks5:'].includes(url.protocol)
        || !url.hostname || !['', '/'].includes(url.pathname) || url.search || url.hash) throw new Error();
    return { proxy: { server: `${url.protocol}//${url.host}`,
      ...(url.username || url.password ? { username: decodeURIComponent(url.username), password: decodeURIComponent(url.password) } : {}) } };
  } catch {
    throw new Error('CRYPTO_LAB_BROWSER_PROXY must be an HTTP, HTTPS or SOCKS5 proxy origin, without a path, query or fragment.');
  }
}

async function main(argv) {
  const root = path.resolve(__dirname, '..');
  let jsonPath = null; let final = false;
  for (let index = 0; index < argv.length; index++) {
    if (argv[index] === '--final') final = true;
    else if (argv[index] === '--json' && argv[index + 1]) jsonPath = path.resolve(argv[++index]);
    else throw new Error(`Unknown option ${argv[index]}. Use --final and/or --json <path>.`);
  }
  console.log(`READ map: ${path.join(root, 'docs/challenge-coverage.md')}`);
  console.log(`READ manifest: ${path.join(root, 'tools/challenge-manifest.json')}`);
  const input = readInputs(root); const validation = validate(input); const live = [];
  if (!validation.errors.length) {
    const due = input.manifest.labs.filter((lab) => lab.challenge.state === 'completed' || lab.reading.state === 'completed');
    if (due.length) {
      const { chromium } = require('playwright'); const browser = await chromium.launch(browserLaunchOptions());
      try {
        for (const lab of due) {
          console.log(`READ live: ${lab.url} (${lab.id})`);
          try { live.push({ id: lab.id, ok: true, observations: await checkLive(browser, input.manifest, lab) }); }
          catch (error) { validation.errors.push({ code: 'LIVE-ASSERTION', lab: lab.id, message: error.message }); live.push({ id: lab.id, ok: false, error: error.message }); }
        }
      } finally { await browser.close(); }
    }
  }
  const report = { recordedAt: new Date().toISOString(), proxyConfigured: Boolean(process.env.CRYPTO_LAB_BROWSER_PROXY), mapBlob: blobId(input.mapText),
    manifestSha256: sha256(input.manifestText), checkerSha256: sha256(fs.readFileSync(__filename)),
    ...summarise(input.manifest, validation), live };
  console.log(`\nTIERS — A ${report.tiers.A}; B ${report.tiers.B}; C ${report.tiers.C}`);
  for (const track of TRACKS) {
    const block = report.tracks[track];
    console.log(`\n${track.toUpperCase()} — denominator ${block.denominator}`);
    for (const [state, count] of Object.entries(block.states)) console.log(`  ${state}: ${count}`);
    for (const row of block.outstanding) console.log(`  OUTSTANDING ${row.id}: ${row.state}${row.blocker ? ` — ${row.blocker}` : ''}`);
  }
  for (const row of report.migrations) console.log(`MIGRATION ${row.id}: ${row.recorded} -> ${row.target}`);
  for (const row of report.decisions) console.log(`DECISION ${row.lab}/${row.finding}: ${row.decision}`);
  for (const failure of report.failures) console.error(`FAIL ${failure.code}${failure.lab ? ` ${failure.lab}` : ''}: ${failure.message}`);
  console.log(`\n${report.status}: ${live.length} claimed-complete live sites checked; ${report.failures.length} required failures. A deployed-subset pass is not fleet completion.`);
  if (jsonPath) { fs.mkdirSync(path.dirname(jsonPath), { recursive: true }); fs.writeFileSync(jsonPath, JSON.stringify(report, null, 2) + '\n'); }
  return report.failures.length || (final && !report.fleetComplete) ? 1 : 0;
}

module.exports = { PAGE_STANDARD, PAGE_STANDARD_READING, DENOMINATOR, BASELINE_DENOMINATOR, ADDITIONS, KINDS, TIERS, TIER_BASES, STATES, PARTS, ownerOf, cells, blobId, sha256, parseCoverage, accuracyFindings, validate, summarise, validateReadingObservation, checkReading, checkCallout, checkOwnPanel, checkLive, readCurrentInputs, readInputs, browserLaunchOptions, main };
if (require.main === module) main(process.argv.slice(2)).then((code) => { process.exitCode = code; }).catch((error) => { console.error(error.message); process.exitCode = 1; });

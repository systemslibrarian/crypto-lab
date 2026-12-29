/*
 * challenge-discovery.js — the verified own-Challenge set used by the catalog, /challenges/ and /teach/.
 * Not runnable. Imported by teach-build.js and its focused tests.
 * Reads: the current full snapshot through challenge-check.js; docs/challenge-verification.json when an owner is claimed complete; the checker source fingerprint
 *
 * A completed map flag is a declaration. The matching successful live report is
 * what permits publishing its own-Challenge badge. No fetch or clock enters a
 * generated page, and incomplete/link-only entries never enter the set.
 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const checker = require('./challenge-check.js');

const REPORT = 'docs/challenge-verification.json';
const DESCRIPTION = {
  Distinguish: 'Guess a hidden bit using the game’s permitted oracle queries.',
  Forge: 'Create a fresh forgery accepted by the game.',
  Recover: 'Recover the key, plaintext or secret named in the task.',
  Predict: 'Make a prediction, run the experiment and explain the result.',
  Build: 'Construct an input that meets the task’s stated condition.',
};
const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const insist = (condition, message) => { if (!condition) throw new Error(`CHALLENGE-DISCOVERY: ${message}`); };

function isDirectChallengeUrl(observed, configured) {
  try {
    const actual = new URL(observed);
    const expected = new URL(configured);
    // A lab may retain a view-selection query while its deep-link handler
    // reveals Challenge. The checker has already proved that view and panel;
    // discovery still requires the configured site and the final anchor.
    return actual.origin === expected.origin && actual.pathname === expected.pathname && actual.hash === '#challenge';
  } catch {
    return false;
  }
}

function selectVerifiedOwn(input, report, checkerSha256) {
  const checked = checker.validate(input);
  insist(checked.errors.length === 0, checked.errors.map((error) => `${error.code}${error.lab ? ` ${error.lab}` : ''}: ${error.message}`).join('\n'));
  const candidates = input.manifest.labs.filter((lab) => lab.ownership === 'own' && lab.challenge.state === 'completed');
  if (!candidates.length) return [];
  insist(report && report.scope === checker.DENOMINATOR && Array.isArray(report.failures) && report.failures.length === 0, `A successful full-scope ${REPORT} is required before publishing a completed owner.`);
  insist(report.manifestSha256 === checker.sha256(input.manifestText) && report.mapBlob === checker.blobId(input.mapText), 'The live report does not describe the current exact manifest/map. Rerun challenge-check with --json docs/challenge-verification.json.');
  insist(report.checkerSha256 === checkerSha256, 'The live report was produced by a different checker revision. Rerun the full checker.');
  insist(typeof report.recordedAt === 'string' && Number.isFinite(Date.parse(report.recordedAt)), 'The live report needs its actual observation time.');
  const due = input.manifest.labs.filter((lab) => lab.challenge.state === 'completed' || lab.reading.state === 'completed');
  const live = Array.isArray(report.live) ? report.live : [];
  const byId = new Map(live.map((lab) => [lab.id, lab]));
  insist(byId.size === live.length && live.length === due.length && due.every((lab) => byId.get(lab.id)?.ok === true), 'The live report must include every claimed-complete live lab without omissions, duplicates or failures.');
  for (const lab of candidates) {
    const observations = byId.get(lab.id).observations || [];
    insist(observations.some((item) => item.track === 'challenge' && item.ownership === 'own' && isDirectChallengeUrl(item.liveUrl, lab.url) && item.release === lab.componentRelease), `${lab.id}: the report has no matching live owning panel.`);
    for (const asset of lab.verifiedBuild.assets) {
      const url = new URL(asset.path, lab.url).href;
      insist(observations.some((item) => item.track === 'build' && item.url === url && item.sha256 === asset.sha256 && item.commit === lab.verifiedBuild.commit), `${lab.id}: the live report does not match reviewed asset ${asset.path}.`);
    }
  }
  return candidates.sort((a, b) => a.order - b.order).map((lab) => ({ id: lab.id, repo: lab.repo, title: lab.title, url: lab.url, kind: lab.uiKind, level: lab.level, order: lab.order }));
}

function readDiscovery(root) {
  // This does not replace the full checker: its report can only be produced by
  // the full-history live command. A normal shallow CI checkout may reproduce
  // deterministic discovery from that exact committed report and snapshot.
  const input = checker.readCurrentInputs(root);
  const hasCompletedOwner = input.manifest.labs.some((lab) => lab.ownership === 'own' && lab.challenge.state === 'completed');
  let report = null;
  if (hasCompletedOwner) {
    const file = path.join(root, REPORT);
    insist(fs.existsSync(file), `Missing ${REPORT}; verify the live owners before publishing their discovery entries.`);
    report = JSON.parse(fs.readFileSync(file, 'utf8'));
  }
  const checkerSha = checker.sha256(fs.readFileSync(path.join(root, 'tools/challenge-check.js')));
  return { owners: selectVerifiedOwn(input, report, checkerSha), manifest: input.manifest };
}

function catalogData(owners) {
  return owners.map((lab) => ({ url: lab.url, kind: lab.kind }));
}

function catalogScript(owners) {
  // JSON is an expression inside an HTML script. Escape its closing-tag starter.
  return JSON.stringify(catalogData(owners)).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
}

const EMPTY = '<p class="t-pending">The Challenge rollout is in progress. Verified Challenges will appear here as they are added.</p>';
const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
const kindId = (kind) => `challenge-kind-${kind.toLowerCase()}`;

/* The kinds that have a verified owner, each with its members from the easiest
   level up. Sorting is stable, so map order holds within a level. */
function byKind(owners) {
  for (const lab of owners) insist(LEVELS.includes(lab.level), `${lab.id}: unknown level ${lab.level}.`);
  return checker.KINDS.map((kind) => ({
    kind,
    members: owners.filter((lab) => lab.kind === kind).sort((a, b) => LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level)),
  })).filter((group) => group.members.length);
}

/* The full list, on /challenges/. */
function groupedMarkup(owners) {
  if (!owners.length) return EMPTY;
  return byKind(owners).map(({ kind, members }) => {
    const id = kindId(kind);
    return `<section class="t-challenge-group" aria-labelledby="${id}"><h3 id="${id}">${kind}</h3><p>${DESCRIPTION[kind]}</p><ul class="t-challenge-links">${members.map((lab) => `<li data-level="${esc(lab.level)}"><a href="${esc(lab.url)}#challenge">${esc(lab.title)}</a> <span class="t-tag">${esc(lab.level)}</span></li>`).join('\n')}</ul></section>`;
  }).join('\n');
}

/* The short form, on /teach/: one line per kind, linking to its list. The ids
   are the ones the full list had when it was on that page, so old links land. */
function kindSummary(owners) {
  if (!owners.length) return EMPTY;
  return `<ul class="t-challenge-kinds">${byKind(owners).map(({ kind, members }) => `<li id="${kindId(kind)}"><a href="../challenges/#${kindId(kind)}">${kind}</a> (${members.length}): ${DESCRIPTION[kind]}</li>`).join('\n')}</ul>`;
}

/* The ordered Start here sequence. An id outside the manifest is a mistake in
   the source; a real lab that is not verified right now is only left out. */
function startMarkup(owners, steps, knownIds) {
  const seen = new Set();
  for (const step of steps) {
    insist(knownIds.has(step.id), `teach/_src/challenge-start.json: ${step.id} is not in the Challenge manifest.`);
    insist(!seen.has(step.id), `teach/_src/challenge-start.json: ${step.id} is listed twice.`);
    insist(step.task && step.practice, `teach/_src/challenge-start.json: ${step.id} needs a task and a practice line.`);
    seen.add(step.id);
  }
  const live = steps.map((step) => ({ step, lab: owners.find((owner) => owner.id === step.id) })).filter(({ lab }) => lab);
  if (!live.length) return EMPTY;
  return `<ol class="ch-start">${live.map(({ step, lab }) => `<li><h3><a href="${esc(lab.url)}#challenge">${esc(lab.title)}</a> <span class="t-tag">${esc(lab.level)}</span></h3><p>${esc(step.task)}</p><p class="t-meta"><strong>${esc(lab.kind)}.</strong> You practice ${esc(step.practice)}.</p></li>`).join('\n')}</ol>`;
}

function exerciseLabLink(owners, id, existingUrl) {
  const owner = owners.find((lab) => lab.id === id);
  return `<a href="${esc(owner ? `${owner.url}#challenge` : existingUrl)}">the lab</a>`;
}

module.exports = { REPORT, isDirectChallengeUrl, selectVerifiedOwn, readDiscovery, catalogData, catalogScript, byKind, groupedMarkup, kindSummary, startMarkup, exerciseLabLink };

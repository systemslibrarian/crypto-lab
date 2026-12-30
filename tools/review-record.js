#!/usr/bin/env node
/*
 * review-record.js — an automatic pin advance must not look like a review.
 *
 * Run: node tools/review-record.js check
 * Prevents: tools/catalog-evidence.js auto-advance --write moving `reviewedCommit` to
 *   the commit it advanced to, which would make a pin that nobody read look reviewed
 * Reads: tools/catalog-reviewed.json
 *
 * WHAT THE TWO FIELDS RECORD
 *
 * `reviewed` is the date of the last source review of a lab and `reviewedCommit` is
 * the commit that review read. A review may be done by a person or by an AI-assisted
 * reader; the pin's `reason` and `note` say which. Either kind of review may move
 * both fields. (Until 30 December 2026 a second rule, MACHINE-SET-REVIEW-FIELD, let
 * only a person move them and failed any Claude-made commit that did. The owner
 * removed that rule on 30 December 2026.)
 *
 * THE ONE RULE
 *
 *   ADVANCE-CLAIMS-REVIEW   a pin whose own `reason` records an automatic advance
 *                           (`auto-advance --write`) must carry a `reviewedCommit`
 *                           that is BEHIND `commit`. An automatic advance reads
 *                           nothing: it moves `commit` past changes that touch no
 *                           anchored line, and `reviewedCommit` keeps the commit the
 *                           last review read.
 *
 * `autoAdvanceWrite` sets `reviewedCommit` once, on a pin's first advance, to the value
 * `commit` held before that advance. That write preserves the last review; it does not
 * claim one.
 *
 * USAGE
 *   node tools/review-record.js check            exit 1 on any finding
 *   node tools/review-record.js check --repo <dir>  judge another checkout
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { noteUnread, formatUnread, failOnUnread, unreadExitCode, markUnreadPrinted } = require('./three-way.js');

failOnUnread();

const TABLE_REL = 'tools/catalog-reviewed.json';

/* The sentence autoAdvanceWrite writes into `reason`, and the only automatic-advance
   marker there is. Keyed on the COMMAND rather than on prose around it. */
const MACHINE_ADVANCE = /auto-advance --write/;

const short = (sha) => (typeof sha === 'string' && sha.length >= 12 ? sha.slice(0, 12) : String(sha));

/** Pins whose own reason records an automatic advance but whose reviewedCommit does
 *  not stay behind the commit that advance moved to. */
function pinFindings(table) {
  const out = [];
  for (const [slug, e] of Object.entries(table)) {
    if (!e || typeof e !== 'object') continue;
    if (!MACHINE_ADVANCE.test(String(e.reason || ''))) continue;
    const rc = e.reviewedCommit;
    if (!/^[0-9a-f]{40}$/.test(String(rc || ''))) {
      out.push({ rule: 'ADVANCE-CLAIMS-REVIEW', slug,
        why: `its reason records an automatic advance, so it must also record the commit the last review read; reviewedCommit is ${rc === undefined ? 'absent' : JSON.stringify(rc)}` });
      continue;
    }
    if (rc === e.commit) {
      out.push({ rule: 'ADVANCE-CLAIMS-REVIEW', slug,
        why: `its reason records an automatic advance to ${short(e.commit)} and reviewedCommit is that same commit, so the entry says a review read bytes the advance chose` });
    }
  }
  return out;
}

function main(argv = process.argv.slice(2)) {
  const ri = argv.indexOf('--repo');
  const repo = ri >= 0 && argv[ri + 1] ? path.resolve(argv[ri + 1]) : path.join(__dirname, '..');
  const tablePath = path.join(repo, TABLE_REL);

  console.log(`review-record — ${repo}`);

  let pins = [];
  try {
    const table = JSON.parse(fs.readFileSync(tablePath, 'utf8'));
    const advanced = Object.values(table).filter((e) => e && typeof e === 'object' && MACHINE_ADVANCE.test(String(e.reason || ''))).length;
    pins = pinFindings(table);
    console.log(`  ADVANCE-CLAIMS-REVIEW  ${advanced} automatically advanced pin(s) of ${Object.keys(table).length} judged, ${pins.length} finding(s).`);
  } catch (e) {
    noteUnread('review-record', TABLE_REL, e);
    console.log('  ADVANCE-CLAIMS-REVIEW  the pin table could not be read; see COULD NOT LOOK below.');
  }

  if (pins.length) {
    console.log(`\nFINDINGS (${pins.length}) — an automatic advance has claimed a review.`);
    for (const f of pins) {
      console.log(`  ADVANCE-CLAIMS-REVIEW    ${f.slug}`);
      console.log(`      ${f.why}`);
    }
    console.log('\nThe fix: set reviewedCommit back to the commit the last review read.');
  } else {
    console.log('\nEvery automatically advanced pin still records the commit its last review read.');
  }

  const block = formatUnread('review-record');
  if (block) { console.error(`\n${block}`); markUnreadPrinted(); }
  return unreadExitCode(pins.length ? 1 : 0);
}

if (require.main === module) {
  const mode = process.argv[2];
  if (mode && mode !== 'check' && !mode.startsWith('--')) {
    console.error(`review-record: unknown mode ${JSON.stringify(mode)}. Usage: node tools/review-record.js check`);
    process.exit(2);
  }
  process.exit(main());
}

module.exports = { pinFindings, main, MACHINE_ADVANCE, TABLE_REL };

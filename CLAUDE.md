# CLAUDE.md

> **Trigger phrase: "add new demo"** (also: "add a new demo", "new demo"). When the user says any of these followed by a GitHub repo URL, slug, or description, execute the "Adding a new demo" workflow below end-to-end without further prompting unless required info is missing. Do not commit or push — finish the edits, run the self-check plus `node tools/readme-sync.js check`, `node tools/corpus-sync.js check`, `node tools/concept-sync.js check`, and `node tools/theme-sync.js check`, and report back so the user can review the diff.

This is the source for **Crypto Lab** (https://crypto-lab.systemslibrarian.dev/) — a single-page static site (`index.html` + `README.md`) deployed via GitHub Pages from `main`.

The catalog has three navigation layers and they all live in `index.html`:

- **Learning Paths** (top): curated, ordered journeys — `LEARNING_PATHS` in the JS IIFE.
- **Section H2 dividers**: curriculum-ordered section breaks within the grid — `SECTIONS` + `TITLE_TO_SECTION` in the JS IIFE.
- **Filter chips**: cross-cutting tags — `CATEGORIES` in the JS IIFE, applied to cards via `data-category`.

Two cross-cutting tags (`FOUNDATIONS`, `REAL-WORLD SYSTEMS`) are applied at runtime via `FOUNDATIONS_TITLES` and `REAL_WORLD_TITLES` arrays, so you don't repeat them in every card's `data-category`.

`index.html` is the single source of truth. Four maintainer-facing files derive from it and
each has a checker that fails when it drifts:

| File | Holds | Checker |
|---|---|---|
| `README.md` | Learning Paths / All Demos tables | `node tools/readme-sync.js check` |
| `README.md` | the "Maintaining the fleet" table | `node tools/tools-sync.js check` |
| `../crypto-counsel/corpus.json` | RAG snapshot of every card | `node tools/corpus-sync.js check` |
| `concept-coverage.md` | the catalog mapped onto ~48 concepts; the gap list | `node tools/concept-sync.js check` |
| `CATALOG.md` | the algorithm-level view: reverse index, standards bodies, overlaps | `node tools/catalog-sync.js check` |

`CATALOG.md` answers the one question the cards cannot: *which labs implement
ML-KEM?* The chips look like they should answer it and cannot — there are 696
distinct chips across 228 cards, so a chip search returns the labs that happened
to spell it your way and looks complete while doing it. The card schema therefore
carries six more fields (`data-implements`, `data-references`, `data-attacks`,
`data-standards`, `data-implementation`, `data-overlaps`), and the first five are
DERIVED from each lab's own source by `node tools/catalog-evidence.js write` —
never hand-written. Source shapes the scanner cannot establish have a pinned,
human-reviewed supplement in `tools/catalog-reviewed.json`; the writer applies it
only at the recorded lab commit. `data-overlaps` is the exception: how two labs differ is not
derivable from either one, so it is judged, hand-written, and left alone by the
writer.

Attack names in biographies, explicit negations, assurance limits, or risk prose
are not demonstrations. The scanner filters clear contexts; ambiguous cases use
current-source exclusions in `tools/catalog-reviewed.json`. Review removals apply
to both implementation and attack credits, and `catalog-sync check` checks both.
Do not replace the stale-review guard with a timestamp or apply exclusions to an
unread current revision. Run `node --test tests/catalog-teaching-scope.test.cjs`
after changing this classification; its positive controls preserve real exhibits.

**Every implemented algorithm carries a `file:line` anchor, and a claim without
one fails `catalog-sync check`.** The anchor is what stops the index becoming a
grep: every one of these labs is ABOUT cryptography, so every algorithm name
appears in every lab that discusses it. `crypto-lab-hqc-timing` is the case to
keep in mind — it is entirely about HQC's decoder and implements neither HQC nor
a decoder, as its own README says outright ("an abstract timing model — not a
real BCH decoder"). Under a grep it is an HQC implementation. A lab whose
implementations are not derivable is **UNKNOWN**, which is not "implements
nothing". A source-reviewed lab that implements no named algorithm is **N/A**;
its reason and inspected commit travel with the generated catalog entry.

**Implementation and coverage are separate.** `UNKNOWN` means no named algorithm
was derived and no source review resolved the miss. `N/A` requires a source review
of the actual lab at a pinned commit; it means no named algorithm in this index,
not that the lab does no useful computation. `NOT-SCANNED` means the algorithm
lives in source the scanner has not read. A lab may implement known algorithms
and still be partially unread; the remaining language and count live in
`data-unscanned`. A reviewed source commit that changes must be reviewed again
before `catalog-evidence.js` will write its card. Opaque third-party WASM remains
explicitly partial even when its TypeScript caller proves which algorithm it invokes.

**The chip rule.** A card may name an algorithm its lab does not implement, and
where it names it decides whether that is honest. In the DESCRIPTION it is always
fine: prose has verbs, and "an attack ON HQC" cannot be misread as a build claim.
In a CHIP it is not, because a chip is the card's claim about its own stack and
has no verb to qualify it — unless the chip is MARKED, saying what it means in
its own vocabulary instead of borrowing the implementation one: `vs. HQC` names a
target, `Toy-Scale Only` and `Modelled Decode Time` name a fidelity.
`node tools/catalog-sync.js chips` applies it. It is **not** wired into `check`,
because the rule is only as good as the scanner's recall — every algorithm the
scanner misses becomes a card falsely accused of overclaiming.

**That is measured rather than asserted.** `node tools/catalog-recall.js` scores
the scanner against `tools/fixtures/catalog/recall.json`, twelve labs whose truth
was established by reading each README's claims and confirming them in that lab's
own source — never from the scanner's own output, which would measure nothing and
report 100%. Two numbers, never averaged, because they fail for different reasons
and are fixed by different work:

- **recall 89.1%** (57 of 64) — of what a lab implements AND the vocabulary can
  name, how much the detection shapes find.
- **coverage 94.1%** (64 of 68) — of everything a lab implements, how much the
  vocabulary can name at all.

On 2026-11-22 both denominators fell by one, because a fixture entry expected
Ed25519 of a lab that does not implement it. Recall's numerator did not move
(57/65 → 57/64). Coverage's numerator fell with its denominator (65/69 → 64/68)
because coverage's numerator **is** recall's denominator — the count of
in-vocabulary implementations. So recall rose without the scanner finding anything
new, which is exactly the shape to be suspicious of — the reason it is not the
suspicious case is in the Today paragraph, and it is that a source review had
ruled the credit out two weeks earlier.

The fixture is grown **as the work goes, not when the gate is in reach** — one
assembled to clear a threshold measures the threshold. It went 12 → 20 labs
before any of the fixes below, and recall fell 92.6% → 91.1% on the larger
sample, which is what an honest extension is free to do. Round 2 also changed the
sampling method to sha1(slug) order, because the original interval sampling is
not stable under growth: change the count and every pick moves, so a bigger
fixture would not contain the smaller one.

It measures recall, **not precision**: the fixture is a verified subset, so a find
it does not name is outside its scope rather than wrong. Precision comes from the
other direction — sampling anchors and reading the lines they point at.

**The gate criterion is written down instead of re-argued:** the chip rule may
become a failing check at **recall ≥ 88% over ≥ 20 fixture labs**, with every
known miss class closed or explicitly exempted — all three conditions, checked by
the tool, because reporting MET on the two that are easy to compute would be the
same quiet substitution this whole apparatus exists to catch.

**The bar was 95% and moved to 88% on 2026-09-24, and the reason travels with the
number.** 95% was set before anyone had looked at what the misses actually were.
Measuring them showed the residue is labs whose source never writes the
algorithm's name in executable code — a class no name-based scanner can close
without reading comments as implementations, which would hand back the very false
claims four cards were just corrected for. It is a bar changed because the
measurement taught us something, not because a run would not pass; from outside
those look identical unless the reason is recorded, so it is recorded in
`catalog-recall.js` beside the constant. **The floor moved with it to 88%: raised
when recall improves, never lowered again. Moving it a second time is the
maintainer's call, not a tool's and not an agent's.**

Today: **recall 89.1% (57 of 64), 21 labs ok, all five miss classes resolved —
MET,** and `catalog-recall check` exits 0 in the daily fleet job. **The floor was
NOT moved and the baseline was NOT re-recorded to get there**, which is the part
that matters, because both were available and both were refused.

This line read 87.7% and NOT MET from 2026-11-20 to 2026-11-22, and what cleared
it was a correction to the FIXTURE's own expectation rather than anything about
the scanner. The entry for `crypto-lab-frozen-heart` expected Ed25519 and its own
`how` note said why — "imports RistrettoPoint and ed25519 from @noble/curves" —
and both halves of that had become false: `group.ts:22` imports only
`ristretto255`, `RistrettoPoint` at `:27` is a local alias, and no Ed25519
signature operation exists in `src/`. A source review had already ruled the credit
out on 2026-11-09. So the fixture and the review disagreed and the review was
right; removing the expectation takes the denominator to 64 and recall to 89.1%,
above the unchanged 0.88. **Note what this does and does not settle: it restores
the coincidence of the two numbers rather than separating them.**

The red it replaced was itself honest, and the reason is still worth carrying.
**The lost find was removed BY A PERSON:** kem-trap's Fujisaki-Okamoto transform,
ruled out on 2026-11-09 — the pin's own note records that the derivation HAD
anchored it, at `src/ui/lab.ts:16`, and that the credit was removed because no
executing line names the transform. So recall was charged for a decision the owner
made, which is the measurement working rather than the scanner losing anything,
and the run says so in those words instead of asserting "something that used to be
found is no longer found".

Every one of the seven current misses is classified from the scanner's own output
and the pin table: **1 reviewed removal, 6 in declared exempted classes, and NONE
in the only class that might be a detection gap (`not-named`)** — 3 comment-only
(accumulator RSA, commit-gate P-256, ggh-trapdoor Babai rounding), 2
reference-only (hqc-timing-break Repetition code, air-stream AES-CTR), 1
protocol-partial (blind-hello TLS 1.3). The removal is kem-trap's. Frozen-heart's
Ed25519 was the second removal while the fixture still expected it; it is now no
miss at all, because nothing expects what the lab does not implement.

**The floor is NOT raised to 89.1%, and that is a reading of the rule above rather
than an omission.** "Raised when recall improves" is about the scanner improving;
here the numerator never moved and a false expectation left the denominator. A
floor lifted on a removal would make the next honest fixture extension fail, which
is the reverse of what growing the fixture is for. Raising it is the maintainer's
call, as moving it always is.

**The mechanism defect that red exposed is FIXED as of 2026-11-23, and both gates
now hold at once.** `check` used to gate on an absolute bar alone, so it could not
express a DROP: it stayed red for as long as recall sat under the bar, whatever
moved, including a find a person deliberately ruled out. One constant was doing
two jobs and its own first line admitted it — *"the floor a regression is measured
against, and the bar the gate is set at"*.

```
FLOOR    88%     an absolute bar. Below it fails, whatever the history.
DROP     57/64   the last recorded measurement. Below it fails, however far
                 above the floor it sits.
```

Both are checked, both are printed on every run — passing runs included, because
the reason they came apart unnoticed is that only one was ever printed. **Keeping
the floor absolute is what answers #532's own objection:** a baseline that is the
*sole* gate is a number a re-record can move, and a re-record is cheaper than a
scanner fix. That is why #519's "make BASELINE the only gate" was closed unmerged
on 2026-11-22 and this is not it — a re-record can lower what the drop gate
compares against and still cannot take recall under 88% without failing.

A re-record carries `previous`, `why`, `on` and `where`, so it is legible as a
re-record rather than as a measurement. The failure text names the one wrong
remedy — re-recording the baseline to clear a DROP — because it is the cheapest
one available. One test per gate, each being the case the other gate cannot
catch: above the floor but dropped must fail, below the floor with no drop must
fail (`tests/catalog-recall-two-gates.test.cjs`). The older assertion that
*"nothing may gate on the baseline"* is now wrong and was changed rather than
deleted, with the reason in place, in `tests/catalog-recall-drop.test.cjs`.
Moving the 88% bar remains the maintainer's call, not a tool's and not an agent's.

Met was permission, not obligation, and that still holds for the gate: turning
the chip rule into a failing check would redden CI on the 23 chips across 19 labs
it still flags, so dispositioning those comes first and the decision is the
maintainer's.

**Those 23 have now been dispositioned, in `audits/CHIP-DISPOSITION-2026-10-20.md`,
by reading each lab's source for the OPERATIONS rather than for the name. The
result argues against switching the gate on: NONE of the 23 is a demonstrable
card defect.** Twelve name something the lab really implements where no anchor is
derivable — `rsBerlekampMassey` does not contain the string "Reed-Solomon", and
`crypto-lab-accumulator` turned out to carry a real RSA accumulator (`modPow`
×13, `hashToPrime`) behind a card credited only with a Merkle tree. One is a
granularity mismatch (`AES-256-GCM` against a credited `AES-GCM`), one a
primitive executed by a dependency (`bcrypt-forge` runs the real EksBlowfish
schedule inside `bcryptjs`), and three are honestly qualified in words the marker
vocabulary does not contain — `Shor Estimates` names a fidelity in plain English
and `estimates` is not in the list.

**The finding with the longest reach is a limitation of the rule, and it was
reached by getting it wrong first.** Judging each flagged chip ALONE — which is
what the tool does — produced six cards that looked like they claimed
constructions they do not build. Reading the whole chip SET, which is what a
visitor reads, overturned five: `zk-arena` already chips **Comparison** beside
`zk-STARK`, `isogeny-gate` chips **Castryck-Decru** beside `SIDH` (the attack
that broke it, discussed in the same source file that implements CSIDH), and
`pq-families`' flagged `Isogeny` is one of five sibling FAMILY names. So **a
card's marker is frequently a different chip in the same set, and a per-chip rule
cannot see it.** That applies to every future card, not only these three, and it
is the question to settle before the gate rather than after.

**Do not clear class A with reviewed anchors.** It looks like the established
mechanism and it is the one route that must not be taken: an anchor resolves only
if the term is named on the line, by the path, or by a declared structure, and
none of those twelve implementation lines name their algorithm. The only lines
that would resolve are the COMMENTS — and crediting an implementation to a
comment is exactly what this file refuses, since closing that class by reading
comments as implementations "would hand back the very false claims four cards
were just corrected for". The honest options are a declared entailment relation
(CKKS and BFV *are* RLWE schemes; HQC's decoder *is* concatenated RS + RM; GGH
decryption *is* Babai round-off) or a named exemption of the kind NOT-SCANNED
already has.

Five classes, in `catalog-recall.js` with what closes each:

- **vocabulary** — CLOSED ON THE SAMPLE, and **the sample was never the fleet**.
  This read "CLOSED for the sampled labs by `catalog-evidence.js gaps`" until
  2026-09-29, which was true and was read as more than it said. `gaps` is a
  REPORT someone has to open, and the claim rested on 20 labs. An audit of
  Chinese-standard coverage then found **ZUC absent from the vocabulary
  entirely**: `crypto-lab-air-stream` hand-rolls it in `src/zuc/zuc.ts`, depends
  on `@li0ard/zuc` and chips `ZUC`, and because no term could NAME it the card
  was **neither credited with it nor judged by the chip rule** — invisible in
  both directions, on a lab the sample never reached. A missing term is not a
  neutral absence; it is a card whose strongest claim nothing is checking.
  What closes the class is a CHECK rather than a sample: `node
  tools/catalog-sync.js vocab` (folded into `catalog-sync check`) fails on any
  chip no term names whose lab **depends on a package of that name**, across all
  208 cards. It also fails a term whose own NAME does not match its own pattern
  — SM2, SM3, SM4 and ARIA were all in that state, so the chip rule silently
  judged none of those cards — and any alternative that credits an algorithm on
  a **package name alone**: `\bsm-?crypto\b` on SM2 did exactly that, and
  `crypto-lab-world-hashes`, which imports only `sm3`, was published as
  implementing SM2 with the import line as its anchor. On its first run the
  check found a second real gap, **Kupyna**, by the same evidence. The
  dependency-backed rule is the one that fails; "every chip must resolve" was
  measured first and rejected (400 distinct chips match no term across 191
  labs, almost all concepts like `Lattice` or standards like `FIPS 203`), and
  the module-backed variant (73 findings) is a report, not a gate. The three
  non-algorithm survivors are declared in `tools/catalog-chip-exempt.json`.
- **protocol-identity** — PARTLY closed by the `protocol` shape, which fires when
  a lab declares **two** of a protocol's own message structures with no dominant
  non-verb prefix; four labs qualify. **The residue is EXEMPTED, not chased.** A
  lab naming only one — `blind-hello` builds real TLS ClientHello structures and
  names no second TLS message — is recorded as `protocol-partial` and treated by
  the chip rule as no finding: a shape that declines to claim must decline to
  accuse, or the scanner's caution becomes the card's fault.

  **Do not reopen this by writing a looser shape.** Three were tried and each was
  measured: substring matching on structure names gave 38 findings that were
  mostly nonsense (`Envelope` put OPAQUE on an ECIES lab, `LeafNode` put MLS on
  an LMS hash tree); single-structure matching claimed TLS for an SSH lab and for
  an SRP file whose author borrowed the name; two structures with a *unanimous*
  prefix still passed `pake-gate`. And keying on the repo slug — the obvious idea
  — would have had `crypto-lab-hqc-timing` claiming HQC, which is the exact false
  claim four cards were just corrected for. A rule that invents an HQC claim is
  worse than one that misses blind-hello's TLS. The variants and what each
  produced are in `catalog-recall.js` under `doNotReopen`, printed on every run.
- **unnamed-implementation** — IRREDUCIBLE, the real ceiling, and now **named
  and exempted the way NOT-SCANNED is**. Five of the six current misses are labs
  that compute an algorithm and never write its name in executable code:
  `commit-gate` does P-256 arithmetic and names the curve only in a comment
  beside it. `catalog-evidence` records this as `comment-only` — the name is in
  this lab's own **code files** and never in anything that executes — and the
  chip rule treats it as no finding, so no accusation. **The boundary is narrow
  on purpose: a name in a README or a UI STRING does not exempt**, because that
  is a lab talking about an algorithm rather than code annotated with it.
  Including strings was tried and took the rule from 28 violations to 1, since
  these labs build their interfaces out of template literals full of algorithm
  names. With comments alone it removes four genuine cannot-tell cases and leaves
  the rule its teeth.
- **non-typescript** — handled by NOT-SCANNED and exempted by the rule.
- **vendored** — an anchor into a minified line proves nothing, so these are
  unjudgeable rather than absent.

`catalog-recall.js check` runs daily and fails on a DROP below the floor, so a
scanner change that quietly stops finding things turns something red.

Anchors are line numbers and line numbers rot, so
`node tools/catalog-evidence.js verify` re-opens every one against the clones
and fails on any that no longer resolves. It also compares every pinned source
review with its cloned lab's current HEAD, including reviewed N/A labs without
anchors, and fails when a reviewed clone is missing or its pin is stale. Re-read
the changed lab before updating a pin; a passing anchor alone does not prove the
review still covers its source. It runs in the daily fleet job, since
its answer changes when a LAB changes rather than when this repo does.

Eleven more checkers guard the sibling demo repos, and the fleet itself, rather than
a file derived from `index.html`:

| Invariant | Checker |
|---|---|
| every lab pins exactly one theme, and none ships a toggle | `node tools/theme-sync.js check` |
| every lab's live site is built from the sha on its `main` | `node tools/deploy-sync.js check` |
| every lab that exists on GitHub has a card here | `node tools/fleet-sync.js check` |
| the gate a Dependabot bump merges against is the gate the deploy runs | `node tools/gate-sync.js check` |
| once a bump has merged itself, the deploy dispatch cannot be skipped in silence | `node tools/dispatch-sync.js check` |
| the paragraph saying why that dispatch exists is one text fleet-wide | `node tools/dispatch-comment-sync.js check` |
| every clause of that paragraph is still TRUE of the fleet it is written into | `node tools/dispatch-claims.js check` |
| every lab that owes a dispatch is still present, and still classifiable | `node tools/dispatch-census.js check` |
| what actually protects each lab's default branch, asked of BOTH endpoints | `node tools/protection-census.js` |
| every lab serves its Playwright suite on its own port, with `--strictPort` | `node tools/port-sync.js check` |
| every card's dates still match the lab they describe | `node tools/lab-dates.js check` |

`dispatch-claims` and `dispatch-census` are also folded into `dispatch-sync check`,
so the fast loop does not grow a command. Run them directly when the answer matters on
its own — after editing `CANONICAL`, or after cloning or removing a lab.
(`protection-census` is not folded into any other checker's `check`: it needs the
network, and it answers a question no other checker asks. It does run daily, as one of
`fleet-check.js`'s `CHECKERS` — see the `requires` note below.)

**README.md's "Maintaining the fleet" table is generated, and its text lives in the
tools.** Each row comes out of the tool it describes: the command from that file's
`Run:` header line, the failure from its `Prevents:` line, and the cadence from the
workflow JOB that runs it — per job, not per workflow, because `teach.yml` triggers on
pull_request, push and a daily cron while its jobs are gated to different subsets, and
reading the workflow's triggers gave `teach-drift` "every PR and push" when it only ever
runs daily. Never hand-edit the block; run `node tools/tools-sync.js`, and if a row is
wrong, fix the header rather than the README — the header is the source.

A tracked tool with a `Run:` line and no `Prevents:` line **fails the check**, and so
does one with no `Reads:` line. That is the point of both: the sentence saying which
failure a checker exists to prevent is the one worth having, the sentence naming what it
opens is the one a reader needs before judging what it concluded, and this is the only
thing that makes anyone write either. `Reads:` is deliberately NOT in the generated
table — it is for the person checking a checker, and that reader is in the source rather
than in the README. The table lists
tracked tools only, and names any untracked file in `tools/` in a footnote, so an
absence is never read as a claim that nothing else is there.

`protection-census` answers one question and is READ-ONLY by construction: it issues
GETs and has no write path, because a census that could edit access control would be a
worse problem than the one it reports. It exists because
`/branches/{branch}/protection` is **blind to repository rulesets** and answers 404 for
a ruleset-protected branch with the same body it uses for an unprotected one. On
2026-09-21 `crypto-lab-privacy-pass` was recorded as unprotected on the strength of
that 404 — through three drafts of a lane brief and two corrections to its protection
table — while in fact carrying an active ruleset requiring `build` and
`verdict-coverage` with no bypass actors, making it the **strictest** branch in the
fleet: it binds admins, which the `enforce_admins: false` labs do not. So a 404 from
one endpoint never produces `none`; only both endpoints answering cleanly, both saying
no, does. Anything else — an error, a rate limit, a missing repo, an unparseable body —
is **UNREAD and fails the run**, because "could not look" must never read as "nothing
there". `classic+ruleset` is reported as its own state rather than folded into either,
for the same reason. Its denominator is declared, not discovered: the labs pinned in
`tools/dispatch-census.json`. Surveyed 2026-10-20 across all 234: 3 classic, 1 ruleset,
230 none, 0 UNREAD, in 23 seconds — the run that verified the scheduling credential
before it was wired in. The one ruleset is `crypto-lab-privacy-pass`, the lab this
checker exists for: its classic endpoint answers 404 "Branch not protected" while its
rules endpoint returns `required_status_checks`, `deletion` and `non_fast_forward`. The
previous survey (2026-09-22, 204 labs: 3 classic, 1 ruleset, 200 none) named the same
four labs, so the 30 labs added since all carry `none`.

`deploy-sync`, `fleet-sync` and `protection-census` are the three checkers here that
need the network and `gh`; each takes 20 to 30 seconds for the whole fleet, so none of
them is part of the fast loop. **Run them after any cross-repo pass, after anything that touches a
workflow, and after building a lab.**

**Nine checkers also run daily on their own**, through `.github/workflows/fleet.yml`
and `tools/fleet-check.js`: `fleet-sync`, `deploy-sync`, `gate-sync`, `dispatch-sync`,
`theme-sync`, `catalog-evidence verify`, `catalog-recall check`, `lab-dates check` and
`protection-census`. `catalog-evidence`, `catalog-recall` and `lab-dates` read the
sibling clones rather than GitHub, and belong to the group for the same reason — their
answers change when a LAB changes, not when this repo does. This sentence said five
until 2026-09-27, when a depth audit asked whether the manual-versus-scheduled count was
stale; it was, and by the additions made in this repository. The generated table in
`README.md` was right throughout, which is the argument for generating it.

**`protection-census` was the ninth, and joined on 2026-10-20 when its credential was
created.** It had been out for a token reason rather than a design one:
`secrets.GITHUB_TOKEN` is scoped to the repository the workflow runs in, so reading a
sibling repo's branch protection answers `403 Resource not accessible by integration`,
and the first scheduled run reported UNREAD for all 204 labs and filed it as a failure.
It now reads `secrets.FLEET_READ_TOKEN`, a fine-grained PAT covering every
`crypto-lab-*` repo with one permission — **Administration: Read-only**, which is where
both branch protection and rulesets live, and which is all a read-only census needs. A
classic PAT would work but wants `repo`, far broader than reading protection.

**It is wired through `requires`, which is the part worth not undoing.** A checker in
`CHECKERS` may declare a credential it needs; `fleet-check.js` runs it WITH that
credential (everything else in the job authenticates as `GITHUB_TOKEN`, which is the
right token for reading public sibling data and filing the issue, and is exactly the
token that 403s here), and reports it as **NOT RUN** when the secret is absent — a third
state, neither passing nor failing. The distinction is which subject the run cannot
speak about: **no credential means it never asked**, which is a configuration gap in this
repository, so reporting it as 234 UNREAD labs would restore the original false alarm
against the wrong subject; **a credential that no longer works means it asked and was
refused**, which is a real failure about real labs and stays loud. A fine-grained PAT
EXPIRES, so the second case will come — rotate the secret, do not mute the checker.
`node tools/fleet-check.js --selftest` asserts both directions of both halves, including
that a checker declaring nothing keeps the ambient token: a guard that fired in both
states would be as useless as none. They are the group whose answers change without
anyone committing here — a lab can start serving a stale build, be published with no
card, or have its branch protection altered on a day this repo sees no activity — and
until 2026-09-23 every one of them ran only when somebody remembered. Five labs sat live
and uncatalogued, and sixteen repositories had no topics, because nothing asked.

Four things about that runner are deliberate and worth not undoing. **Every checker runs
even after one fails**, so a single failure cannot hide the other eight. **One issue per
run** names every checker that failed, because six issues a week is how people learn to
close them unread. **An open issue is reused and updated**, so the "failing since" date
keeps counting instead of resetting each run — a failure that has stood for a month is the
thing worth seeing. And since 2026-11-23 it **closes its own issue on a green run**, by
owner instruction.

That last one is a reversal, and the argument it reverses was a good one, so it is recorded
rather than overwritten. This read *"it closes nothing: a checker passing once is not the
same as a problem being dealt with, and that judgement is a person's"*, and the cost of
acting on it got measured: **#235 stood open for 33 days and collected 34 weekly "still
failing" comments**, and what it was reporting was the refusal queue — a list this file
itself declares known-open and not a blocker. An issue nobody can close without a
fleet-wide decision is one everybody scrolls past, which is the *same* failure the
one-issue-per-run rule above exists to prevent, arriving from the other end.

What the old behaviour was protecting survives in the close comment, which states what a
green run does and does not establish — a queue someone cleared and a queue that is empty
this week read identically to this job — and says that the next failure opens a **fresh**
issue rather than reopening the closed one. So the run-to-run "failing since" continuity is
given up deliberately, in writing, instead of disappearing for someone to notice later. A
close that fails leaves the issue open and does **not** redden the run: the subject of this
job is the fleet, not this repository's issue tracker. `fleet-check.js --selftest` asserts
both directions, because a version that closed the issue on *every* run would pass the
green case alone — and would close the issue reporting the failure.

Running it by hand is still right after a cross-repo pass. Daily is the floor, not the
cadence you should rely on — and it is daily rather than weekly because of what weekly
cost on 2026-11-05: thirteen labs regained the `gh pr view` re-query when a campaign's
2026-10-23 branches were merged on 11-03 and 11-04, the sweep's last run was 11-02, and
its next was 11-09. `dispatch-sync` would have caught every one of them; it had simply
not looked yet. The reasoning is in `fleet.yml`'s own header.

`fleet-sync` exists because every other checker in this repo compares the catalog
to something derived FROM the catalog. `readme-sync`, `corpus-sync` and
`concept-sync` all read the cards, so a lab with no card is missing from all three
*consistently* and every one of them stays green — the catalog cannot notice a demo
it was never told about. On 2026-09-09 four labs were live with no card, no corpus
entry and no concept-coverage line: `lattice-builder` (live since 2026-08-25),
`covert-channel-studio` (2026-09-06), `ggh-trapdoor` and `factor-forge`. Every
checker was green throughout, and `concept-coverage.md` — the file whose entire job
is answering "is anything missing?" — was answering it wrongly. `fleet-sync` asks
GitHub instead, and it also reports labs with no repo description, which drift the
same silent way.

It treats a repo as a demo when its default branch has an `index.html` anywhere in
the tree (the root in most labs, `demos/<slug>/index.html` in the older ones), which
is what exempts `crypto-lab-blind-oracle-api` — a headless Rust backend, not a
browser demo — without a hand-maintained list. **Run on 2026-09-22 it reported no open
items:** every live lab has a card (`crypto-lab-ghost-commit`, long the one exception,
is now carded) and every card has a live repo.

`deploy-sync` exists because this fleet's real failure mode is not a file disagreeing
with another file — it is `main` disagreeing with what is actually served, and that
never turns anything red. On 2026-08-20 nine labs were serving a build older than
their `main` with every checker green. Four separate bugs produced that, each
invisible: a merge made with `GITHUB_TOKEN` raises no push event so `deploy.yml`
never ran; the explicit dispatch that fixed it lacked `actions: write` and 403'd
into a `|| echo "::warning::"`; the deploy job was gated `== 'push'` which also
skips `workflow_dispatch`; and in labs where build and deploy are one job, gating
that job off for pull requests silently disabled the gate itself. A run that is
`cancelled`, or `success` with its deploy job `skipped`, does not count as shipped
— those are precisely the shapes that hid all four.

`gate-sync` asks `deploy-sync`'s question one step earlier: not whether the live site
matches `main`, but whether anything could land on `main` that `main`'s own deploy
would refuse to ship. A lab can be perfectly current today and still be shaped so the
next grouped bump stops it shipping. The shape is auto-merge in one workflow and the
Pages deploy in another, where only the deploy's workflow runs the browser gate — so
a bump clears the lighter of the two, merges itself, and the heavier one fails
afterwards on the merge commit, where no pull request is watching. `crypto-lab-e91`
drifted exactly that way and was found stale on 2026-09-08; nineteen labs had the
same shape. It also catches the four silent non-deploys `deploy-sync` can only see
after the fact — `== 'push'` gating, a fused build-and-deploy gated off for pull
requests, a dispatch that 403s without `actions: write`, and a `gh workflow run`
naming a file this repo does not have. **The contract it encodes is
`audits/_MASTER-TEMPLATE.md` §6.1–6.2, not this file**; the fix is always one
workflow with one gate job that both `deploy` and `dependabot-auto-merge` name in
`needs:`, since `needs:` cannot cross files.

It is local-only and fast, so unlike `deploy-sync` and `fleet-sync` it belongs in the
fast loop. It reads workflows structurally rather than by grep, because 178 files in
this fleet carry the comment *"without it gh workflow run 403s"* and grep finds a
dispatch in repos whose only dispatch is a sentence about one. A workflow it cannot
parse is reported as **unparsed and fails** — never skipped, because a checker that
cannot read a file must not call it clean. Failures are the invariant itself and
anything that has already disabled a gate; warnings are shapes that still ship today
but are one edit from failing (two equal gates in separate files, an unscoped
`cancel-in-progress` group on a workflow that has no `pull_request` trigger *yet*).

**It finds a lab's deploy job by the publisher action that job uses**, and until
2026-09-10 the only publisher it knew was the literal `actions/deploy-pages`.
`crypto-lab-dilithium-reject` and `crypto-lab-elgamal-plain` published with
`peaceiris/actions-gh-pages@v4` at the time, so they had no deploy job as far as the
checker was concerned — not exempt from one rule, invisible to all of them, counted in the
placid-looking *"3 with no Pages deploy"* line. Behind that skip both were already
broken: each auto-merges with `gh pr merge --squash` and dispatches nothing, so the
`GITHUB_TOKEN` merge raises no push event and `on: push` never fires, and each still
carries the `actions: write   # required by the deploy dispatch` comment naming a
dispatch that was never written. Making them visible moved the fleet from 193 judged
labs / 15 failing to 195 / 17, with no other lab's output changing by a byte.

The publisher set is now `PAGES_PUBLISHERS` in that file. Two of its five entries
were in use when it was written — `actions/deploy-pages` in 193 workflow files,
`peaceiris/actions-gh-pages` in two, surveyed across all 248 on 2026-09-10; the other
three are there so a lab adopting one gets judged rather than skipped.

**Both labs have since migrated, and the publisher count is now ONE.** Re-derived
2026-10-06 from the `uses:` lines on each repo's own `origin/main` rather than from
this paragraph: `actions/deploy-pages` in **227** repos, `peaceiris/actions-gh-pages`
in **zero**. `crypto-lab-elgamal-plain` moved in its #17 (`6d5f308`) and
`crypto-lab-dilithium-reject` in its #18 (`c73dcd1`), both on 2026-10-01, each to
`actions/upload-pages-artifact` + `actions/deploy-pages`; each lab's `deploy.yml`
opens with a comment saying what it used to do and why that broke. One repo has no
publisher and is read as having none — `crypto-lab-blind-oracle-api`, the Rust
service with no page — and **three are UNREAD rather than counted as non-users**:
`crypto-lab-lfsr-forge`, `crypto-lab-rsa-small-roots` and `crypto-lab-sat-break`
are empty repositories with no `origin/main`, so nothing was looked at and nothing
may be concluded.

**`peaceiris/actions-gh-pages` stays in `PAGES_PUBLISHERS` at zero users, and that
is the point of the set.** It is there so a lab ADOPTING a publisher gets judged by
every rule rather than skipped by all of them. Deleting the entry because nobody
uses it today would rebuild the exact blindness described above, and would do it at
the moment the evidence for keeping it looks weakest.
 A publisher
outside that set is still not recognised, so one further rule closes the loop:
**DEPLOY-UNRECOGNISED** fails a lab that auto-merges, has no publisher the checker
knows, *and* whose repo slug a card in `index.html` links to as a live github.io page
— the card being the evidence that a deploy exists to be judged. It is keyed on the
card because a lab genuinely can publish nothing: `crypto-lab-blind-oracle-api` is a
Rust service with no page and no card, and remains a fair skip. The rule matches no
lab today; it exists so the next new publisher cannot arrive unseen. The skipped labs
are now listed by name too — the bare count is what hid these two.

`port-sync` guards the thing every mutation check in this fleet rests on. Playwright's
`reuseExistingServer: !process.env.CI` means a local run that finds something already
listening on its port USES it, so two labs sharing a port can have a test pass against a
different lab's server, or — during a §4.1c mutation check — against an **unmutated
checkout still running from a previous run**. That reads as "the mutation was not caught"
and sends someone to fix a check that works. `--strictPort` is the other half: without it
Playwright silently takes the next free port, so the collision stops being visible and the
config stops describing what actually ran. The registry is `tools/playwright-ports.json`.

**Do not take a port from the master template's sample config.** It shows `4173` in three
places and then forbids it 80 lines later ("Never the Vite default 4173"), and a third
sample uses `4283`, which is outside the 4600–4700 range the rule states. Measured
2026-10-02: **36 labs are on 4173**, nine pairs share a port, and 26 labs with a Playwright
config are absent from the registry. Ask the tool, not the prose — `node
tools/port-sync.js` reports and re-pins; the template now points at it instead of
restating a range and a census that rot.

`lab-dates` puts a month on every card — when the lab was added, and when its DEMO last
changed — so a reader can see what is new without reading commit logs, and the catalog can be
ordered newest-first. The whole design turns on one measurement, and the obvious field is the
wrong one: on 2026-10-02 **217 of the 219 lab repositories had been pushed within seven days**,
almost all of them grouped Dependabot bumps this fleet merges automatically. A card built on
`pushed_at` would read "Updated Oct 2026" on nearly every card and carry no information while
looking like it carried the most useful information on the page. `crypto-lab-schnorr-forge` is
the case to hold: pushed 2026-10-01, last changed anything a visitor can see 2026-08-15.

So "updated" is the newest commit that touched the demo, and it is defined by EXCLUSION —
lockfiles, workflows, tests and **all markdown** are not the demo. Markdown is excluded for two
reasons, and the weaker one is the usual drift argument: a scheduled task refreshes these
READMEs on its own. The stronger one is that a card links to the lab's PAGE, so a file the
built site never serves did not change what a visitor sees. Checked before excluding it: three
labs keep a `.md` under `src/`, and no lab imports markdown into its source. Inclusion was
tried first (`README.md` + `src/`, the pair `catalog-evidence` uses) and rejected because it
misses `demos/<slug>/src`, `web-demo/src`, `crates/`, `native/` and `wasm/` — a lab with an
unusual layout would have shown its creation date forever, which is this repository's recurring
shape.

Three things about it are deliberate. A date that cannot be derived is **absent**, not guessed:
no attribute is written, the card renders no line, and `check` names the lab — the same rule the
teaching layer applies to citation years. A **shallow clone is refused by the writer as well as
the checker**, because `git log` in a `--depth 1` clone answers confidently and wrongly, and a
wrong date in a card is indistinguishable from a right one downstream; `crypto-lab-webauthn` was
exactly that case on the first run. And the attributes go **after** the `href` on each card,
because `readme-sync` and `catalog-sync` both match `data-category="…" href="…"` adjacent — the
first version inserted before the href and took `catalog-sync` to "0 cards" and `readme-sync` to
"Featured slug has no card", two generators quietly describing an empty catalog.

`dispatch-sync` asks the one question `gate-sync` cannot reach: not whether the
gate is wired right, but whether — once a bump **has** merged itself — the
`gh workflow run` that ships it can fail without saying so. The construct it exists
to end asked the API a second time (`gh pr view "$PR_URL" ... | grep -q MERGED`)
about a merge that had already happened in the previous step. Any failure of that
question — a rate limit, a 5xx, a token that lost scope, the PR object not yet
consistent — produces no output, `grep -q` matches nothing, the `if` takes the else
branch, and the step exits 0 having printed **nothing**: not even the
`|| echo "::warning::"`, because the `gh workflow run` it guards was never reached.
Adding `shell: bash` does not fix it and is worse than doing nothing because it
looks like one — inside an `if` condition a failing pipeline takes the else branch
with or without `pipefail`, and `set -e` is exempt there by POSIX. Measured a no-op
in 183 of 183 steps. The fix is to stop asking: the merge command's own exit status
sets a shell flag and the dispatch reads the flag.

It asserts that **shape**, never a literal, because the labs that shipped the idiom
first each wrote it differently and all of them are correct. Local-only and fast, so
it belongs in the fast loop.

`dispatch-comment-sync` owns the one thing `dispatch-sync` deliberately cannot
judge: the paragraph above that dispatch explaining why the line is there. It is the
only thing in the file that answers *"why dispatch, when there is an `on: push`
deploy right above?"* — and the answer is that a `GITHUB_TOKEN` merge raises no push
event, so that dispatch is the only thing that ships the bump. Deleting the
paragraph and deleting the line it defends are the same edit six months apart. On
2026-09-10 the fleet carried **36 wordings** of it; that was not agent drift, it
pre-dated the auto-merge rewrite and had accumulated over months of one-lab-at-a-time
edits, with nothing comparing any copy to any other. The generator now writes one
canonical text into all 195 sites and `check` fails on any that differs, so the next
variant turns something red instead of waiting to be noticed.

It reads **two shapes**, because the fleet has two: 194 labs put the dispatch inside
the merge step's own run script with the rationale directly above that line, and
`crypto-lab-attribute-gate` uses the cross-step shape `dispatch-sync` also accepts —
flag exported to `$GITHUB_ENV`, a separate step guarding on `if: env.merged` with a
one-line `run:` — where the rationale sits above that step's `- name:`, outside any
block scalar. Reading only the first shape covered 194 of 195 and said nothing about
the 195th. It also matches the dispatch **as a command, never as text**: 178 files in
this fleet carry `actions: write   # … without it gh workflow run 403s`, and a loose
match finds that line first, in the permissions block, far above the real dispatch.

It normalises **one paragraph** and nothing else. Per-repo comment paragraphs are
preserved verbatim — the dispatch-filename note (the fleet dispatches `deploy.yml`,
`pages.yml`, `deploy-pages.yml` *and* `ci.yml`, so that note is true of one repo and
false of the next) and the flag-mechanism note six labs carry above the rationale. A
comment block where zero or two paragraphs make the no-push-event argument is
**refused, not guessed at**, and still fails `check`. So is a block whose closing
claim is buried mid-line with prose after it, because the split that keeps that prose
is line-granular and would otherwise drop it. An absent block **fails and is
restored**: treating absence as clean would make the checker silent about exactly
the state that precedes the failure. After the first pass 36 distinct blocks became
**19** — one shared by 171 labs, one by the six that also explain the flag, one by
two labs, and 16 one-offs. All 19 contain the identical canonical paragraph; the
residue is entirely per-repo paragraphs kept on purpose. No executable line changed:
the 13 distinct executable bodies hash identically before and after.

**One wording fleet-wide is a bigger lever than 36 wrong ones, and it needed a
second guard.** Normalising that paragraph traded 36 small wrongnesses for one
wording with a 195-repo blast radius, and nothing bound the wording to the facts it
asserts. On 2026-09-10 an audit inverted its load-bearing clause — *"a
workflow_dispatch through the API is not suppressed"* → *"is suppressed too"*, which
is false and destroys the reasoning the whole mechanism rests on — and watched what
happened: `dispatch-proof.js` printed **"37 passed, 0 failed", exit 0**.
`dispatch-sync check` went red, but only because the 195 repos still held the OLD
text, and its remedy line said `Fix with: node tools/dispatch-comment-sync.js`.
Following that instruction writes the false sentence into ~195 repos, after which
every gate is green and the fleet documents the opposite of how it works.

`dispatch-claims.js` closes that. It reads `CANONICAL`, extracts each factual clause
as a **proposition with a polarity**, re-derives the same proposition from the
fleet's own YAML, and fails when the two disagree. The distinction that matters: it
fails on a clause that becomes **false**, not one that changes **wording**. Reword
*"is not suppressed"* to *"is honoured"* and it stays green; invert it and it fails,
naming the clause and the evidence against it. A check that pinned the literal would
be the frozen-prose failure one layer up — it would force the sentence to stay the
same rather than stay true. It is deliberately honest about its own reach: whether
GitHub really suppresses the push event of a `GITHUB_TOKEN` merge is platform
behaviour, is **not** derivable from this fleet, and is printed as UNBOUND on every
run rather than counted as checked. What *is* derived for that clause is its
corollary — that no dispatch target has another trigger that would ship the merge
anyway — and its polarity, by coherence with that derivation.

The gate re-derivation behind *"the same gate-then-deploy pipeline"* **follows
reusable-workflow calls**. `crypto-lab-pake-gate`'s deploy job needs `build`, and
`build` is nothing but `uses: ./.github/workflows/browser-gate.yml`; a walk that
stopped at the calling job would find no commands there, call that lab ungated, and
report a **true** sentence false — inviting someone to "fix" it. 195/195 targets gate
before they publish: 186 through `needs:`, 8 by fused step order, 1 through that
reusable call.

The writer is guarded at the point of use as well: `node tools/dispatch-comment-sync.js`
now **refuses to write** while any clause is false, and its remedy line in
`dispatch-sync` says what the writer *does* — propagates `CANONICAL` into ~195 repos —
because a bare "fix with" is the exact place the false-sentence path is entered.

**A lab can also leave in silence, and that is the same defect one layer down.**
Every count these checkers print is a count of labs they managed to **recognise**.
An adversarial audit found three ways a lab drops out with exit 0: the auto-merge
merging with `gh api -X PUT repos/.../merge` instead of `gh pr merge` (the job stops
being an auto-merge job); the workflow's job map indented **four** spaces — valid
YAML, jobs intact, GitHub runs it, and `jobBlocks` requires exactly two; and the
`gh workflow run` line deleted while the paragraph defending it stays, taking the
site count 195 → 194. This is the third instance of one defect in this fleet — a
checker that cannot see, reporting clean. `gate-sync` missed `peaceiris` publishers;
`gate-sync` never opened uncloned labs; now this. The shared shape is a denominator
that is **discovered** rather than declared.

`tools/dispatch-census.json` declares it: every lab, and what each one owes. A lab
that stops matching its pinned row is a NAMED failure — `MISSING-JOB`,
`MISSING-SITE`, `NOT-CLONED`, `UNPINNED-LAB`, `COUNT` — and a lab holding a
Dependabot merge the checker cannot judge is `UNRECOGNISED`, by kind
(`MERGE-NOT-RECOGNISED`, `JOB-MAP-UNREADABLE`, `RATIONALE-WITHOUT-DISPATCH`). **A
drop in the denominator is now as loud as a drift in the numerator.** Adding or
removing a lab therefore requires re-pinning: `node tools/dispatch-census.js write`,
then read the diff — that file is the only thing that remembers a lab used to be
here.

**Depth of assurance is audited, and the audit is generated.** `audits/DEPTH-AUDIT-2026-09-25.md`
and its follow-up read the fleet by hand and are the reason `tools/depth-audit.js` can be
narrow. Both stated their own limit: source-scan coverage is not dimension coverage, most
labs carried `?` on the dimensions that weigh most, and neither would rank from partial
scores. The generator derives those dimensions from an export of each remote default
branch in `.scratch/` — never from the local clones, which carry uncommitted work — and
records the sha so every anchor points at the commit that was read.

It reuses the hand audit's published rubric rather than inventing a second scale:
**T** ground truth 4, **I** independent check 4, **C** displayed claim 2, **N** negative
test 2, **G** deploy gate 2, **H** limits 1.

**A dimension that cannot discriminate does not stay in the score.** `C` first credited the
PRESENCE of a `claims.spec.` file, and measuring it settled the matter: every lab with such
a file was credited and every lab without one was not, so the column ranked nothing and
inflated every score it appeared in. It now requires an assertion whose expected side is an
EXPRESSION rather than a literal — a panel asserted to read `"0 hex digits differ"` is
checked against a sentence someone typed, while one asserted equal to `digestBefore` is
checked against the computation. Three false-credit shapes had to be excluded to make that
test honest: an array of string literals, a trailing `{ timeout: … }` option read as an
expected value, and argument capture that stops at the first `)` — which in
`toContainText('… reproduce asconEncrypt() exactly')` sits inside the string and leaves an
unterminated literal that reads as an expression. A `?` is excluded from BOTH the earned and the
assessed weight, so an unknown is never averaged into a score. The seventh dimension —
whether a test step runs and reports zero tests — is credited only on OBSERVED run output,
which files cannot show; the generator reports the structural hazard instead and leaves the
observed answer to the evidence that can establish it.

**It is calibrated against the hand audit rather than trusted.** Scoring the seven labs
that audit named as references reproduced three of them on the first pass, and the
disagreements were definitional, not arithmetic: this tool marks a dimension `0` where a
careful reader left it `?`, and `0` is the stronger claim. The report carries that
comparison, because a derivation that quietly disagrees with a careful hand read is worth
seeing rather than tuning away. Two bugs came out of it — a fixture file named
`vectors.ts` was never read because the path pattern wanted `vectors` as a whole directory,
and the shared lexer was called with the view that blanks string contents, which hid every
import path, test name and hex vector in the fleet.

**What `+` on ground truth does not establish**: that the values were copied from the
publication rather than reproduced from a validated implementation. `crypto-lab-kem-trap`
is the case to know — its vectors file cites FIPS 203 and ACVP beside pinned hex and says
in its own header that the bytes come from `@noble/post-quantum`, "which passes the NIST
ACVP ML-KEM test suite". A strong provenance chain, and not a published vector.

**A runnable tool is not necessarily a routine checker.** The generated README table
lists commands with declared inputs and purposes; its footnote names support modules
without standalone commands. Renderers and the migration helper now declare their
invocations too, so table membership must not be read as live-fleet coverage. Read
`docs/maintenance-coverage.md` for each tool's disposition and its header for the
specific inputs and effects. The three below are here because their REASONING is
worth carrying, not because they are the whole set:


| File | What it is |
|---|---|
| `tools/transform.mjs` | the rewriter that moved ~179 labs onto the flag idiom. Kept because it is the only precise statement of what was done to them. It **refuses rather than guesses** on any job that does not match the old construct exactly. |
| `tools/dispatch-proof.js` | the evidence for both of the above, re-runnable: the validator passes the nine reference labs, fails the old construct, the transform turns one into the other and is idempotent, the injected `gh pr view` fault ships nothing under the old shape and ships under the new, the paragraph's claims are re-derived over all 230 live dispatch sites (A5) and **bound to that derivation clause by clause** (A7), and the permanent mutation set is replayed (M). 71 checks. |
| `tools/dispatch-mutations.js` | the permanent mutation set, replayed on every proof run. Nine edits that MUST be caught and named: three that make a clause of `CANONICAL` false, three that make a lab vanish from the checkers, **M9, a clause reworded outside the polarity vocabulary, which must fail CLOSED**, **M7, a rewording that stays true and must stay green** — the control that stops the clause binding from degenerating into a wording pin — and **M8, the derivation itself going blind**, because every clause is supported by the *absence* of counter-evidence and a walk that saw nothing would report all three true over nothing. Fixtures live in `tools/fixtures/dispatch/mutations/`. Each mutation also asserts the unmutated baseline is clean, so a mutation that fails on both sides is reported as proving nothing rather than counted. **That control has now fired.** On 2026-10-15 the fleet mutations and R1 were proving nothing at all: `sibling-labs.js`'s canonical-identity rule keeps only a repository SOURCE, the fixtures were bare directory trees, and a fixture that cannot be enumerated is not a smaller fleet but NO fleet — the baseline read `{labs:0, autoMergeJobs:0, dispatchSites:0}` and all four reported "no failures at all — the lab vanished in silence". 14 of 71 checks. `git init` on the fixture is the fix, deliberately through the production discovery rule rather than by loosening it. Without the baseline assertion this would have read as eight green mutations. |

`transform.mjs` and `dispatch-comment-sync.js` had a real conflict, and the split is
worth knowing: **transform.mjs owns the executable lines and each repo's own
specifics** (dispatch filename, `|| echo` suffix, retry count, `env:`, indentation);
**dispatch-comment-sync.js owns the rationale paragraph's text.** transform.mjs used
to re-home every comment line verbatim, the rationale included, which would
re-scatter on the next repo it touched exactly what the normaliser had just unified —
arriving as drift that looked like a legitimate transform. It now calls
`normaliseBlock()` from dispatch-comment-sync for that block, so the two emit the
paragraph from one definition and cannot disagree. `dispatch-proof.js` A3b fails if
that narrowing is ever undone.

`concept-coverage.md` is the only gap list. Several older analysis files that used to sit in
this root — `futuredemos.md`, `CARD-AUDIT.md`, `CARD-ACCURACY-FINDINGS.md`,
`HEADER-ROLLOUT-TODO.md`, `PROMPT-standardize-parts-A-D.md` — were snapshots that the
generators and checkers above now supersede, and were deleted rather than left to be mistaken
for current. They remain in git history if a historical read is needed.

---

## Adding a new demo

When the user says "add a new demo" or drops a new repo URL, do all of these:

### 1. Add a card to `index.html`

Insert the card block inside `<div class="project-grid">`, just before its closing `</div>`. The JS reorders cards into sections at runtime, so position within the grid doesn't matter — only `data-section` (auto-assigned from `TITLE_TO_SECTION`).

```html
<a class="project-card" data-category="CATEGORY [| SECONDARY]" href="https://systemslibrarian.github.io/crypto-lab-<slug>/" target="_blank" rel="noopener" style="--accent: #COLOR;">
  <div class="card-kicker">SHORT KICKER</div>
  <div class="project-title">DEMO NAME</div>
  <div class="project-copy">ONE-SENTENCE EXPLANATION — under ~36 words, no fluff.</div>
  <div class="project-meta">
    <div class="stack">
      <span class="chip">PRIMITIVE A</span>
      <span class="chip">PRIMITIVE B</span>
      <span class="chip">PRIMITIVE C</span>
      <span class="chip">PRIMITIVE D</span>
    </div>
    <span class="arrow">&rarr;</span>
  </div>
</a>
```

If the live demo page is not yet deployed, add `wip-card` to the class and a badge:

```html
<a class="project-card wip-card" data-category="..." ...>
  <span class="wip-card-badge">WIP</span>
  ...
</a>
```

**Valid `data-category` values** (one or more, separated by ` | `):
`FOUNDATIONS`, `ENCRYPTION`, `SIGNATURES`, `KEY EXCHANGE`, `PROTOCOLS`, `MPC & THRESHOLD`, `PRIVACY`, `ZERO-KNOWLEDGE`, `HOMOMORPHIC`, `HASHING & KDFS`, `RANDOMNESS`, `POST-QUANTUM`, `ATTACKS`, `REAL-WORLD SYSTEMS`, `STEGANOGRAPHY`, `HISTORICAL`.

Do **not** put `FOUNDATIONS` or `REAL-WORLD SYSTEMS` directly in `data-category` — add the title to `FOUNDATIONS_TITLES` / `REAL_WORLD_TITLES` instead (step 2c).

**Accent color** — rotate so neighboring cards differ:
- `#35d6bb` (teal)
- `#ffb84d` (amber)
- `#ff6b7f` (crimson)
- `#9f88ff` (violet)

**The card's accent and the LAB's accent are two different things, deliberately.** The four
colours above are a property of the GRID — they exist so neighbouring cards differ, judged at
4, 2 and 1 columns. A lab's own `--accent` is a property of that lab's identity, and labs keep
theirs: `bitcoin-script` is Bitcoin orange `#f7931a`, `phantom-vault` is `#3d8ef8`. **There is
no fleet convergence, and a sweep that imposed one would be a regression.**

The rule is narrower and it is the one that can actually be checked: **every lab defines
`--accent` on `:root`.** A lab that defines none is not neutral — the fleet top bar reads
`var(--accent, #35d6bb)` in three places, so an undefined token paints the bar teal whatever
the card says.

Surveyed live across all 208 carded labs on 2026-09-30, reading the computed value off each
served page rather than parsing CSS:

| | |
|---|---|
| define `--accent` with an off-palette identity colour | **131** — deliberate, leave them |
| define one of the four, matching their card | 11 |
| define one of the four, a DIFFERENT one from their card | 10 — drift, worth fixing |
| define none, so the top bar falls back to teal | **55** |
| …of those 55, whose card is NOT teal | **40** — a visible disagreement |

So 11 of 208 agree with their card, and that is fine. The 40 are the ones that read as a
mistake rather than a choice, and the 10 are the only genuine drift.

### 2. Wire the demo into the JS maps (same `<script>` IIFE)

**a.** Add the demo's exact title to `TITLE_TO_SECTION` with one of these section ids:

| section id | covers |
|---|---|
| `foundations` | hashes, MACs, KDFs, RNG, ECC basics, commitments, secret sharing, password hashing |
| `symmetric` | block/stream ciphers, AES modes, AEAD, lightweight crypto |
| `public-key` | RSA, ECDSA, Ed25519, BLS, IBE, hash-based sigs, blind/ring sigs |
| `key-exchange` | DH/ECDH, X3DH, Noise, MLS, Kerberos, PKI, OPAQUE, WebAuthn, envelope KMS |
| `privacy` | ZK, FHE/HE, MPC, PIR, ORAM, PSI, threshold decryption/signing |
| `post-quantum` | PQ KEMs, PQ sigs, hybrids, migration planners, quantum algorithms (Shor/Grover/BB84) |
| `cryptanalysis` | attacks, side-channels, padding/timing oracles, fault injection, protocol composition flaws |
| `historical` | historical ciphers, steganography |

**b.** If the demo is a foundational primitive (a building block other things use): add the title to `FOUNDATIONS_TITLES`. The JS auto-appends `FOUNDATIONS` to its `data-category`.

**c.** If the demo is a deployed, named, real-world protocol (TLS, Kerberos, PKI, Signal stack, KMS, WebAuthn, etc.): add the title to `REAL_WORLD_TITLES`. The JS auto-appends `REAL-WORLD SYSTEMS`.

### 3. Regenerate `README.md`'s tables

The All Demos table is **generated from the cards**, with the ` *(WIP)*` suffix
derived from the card class. It mirrors the live catalog: one table per `SECTIONS` entry, in the page's own order,
each row carrying the card's description, its live demo, its source repo and its
chips, between the `readme-sync:all-demos` markers. A card missing from
`TITLE_TO_SECTION` fails the run. Never hand-edit the rows; after any card change run:

```
node tools/readme-sync.js
```

`node tools/readme-sync.js check` verifies parity without writing; `.github/workflows/readme-sync.yml` runs it in CI.

### 4. (Optional) Add to a Learning Path

If the demo fits the Developer / Cryptanalyst / Post-Quantum / Key Exchange journeys, add `{ title: 'Demo Name' }` at the right step position inside the matching `LEARNING_PATHS` entry. The JS auto-detects WIP from the card class — no separate `wip: true` needed when the card exists. The README's Learning Paths table is generated from this array — rerun `node tools/readme-sync.js` after any path change.

### 5. Verify

```
python -m http.server 8765
```

Open `http://localhost:8765/` and confirm:
- New card appears in the intended section (search by demo name in the filter input).
- Each `data-category` chip filters the card in.
- `node tools/readme-sync.js check` reports the README tables in sync.
- `node tools/theme-sync.js check` reports the new lab pinning one theme with no toggle.
  It reads **every** page in the lab, not just the root `index.html` — a sub-page that boots
  from `localStorage` or `prefers-color-scheme` instead of pinning a literal will fail it.

Then check the demo repo itself carries its dependency automation, because a lab without it
opens **one pull request per dependency, forever** — ungrouped, this fleet reached 1,461 open
PRs across 176 repos:

```
test -f ../crypto-lab-<slug>/.github/dependabot.yml && grep -q npm-minor-and-patch ../crypto-lab-<slug>/.github/dependabot.yml && echo "grouping OK"
grep -rq 'dependabot/fetch-metadata' ../crypto-lab-<slug>/.github/workflows/ && echo "auto-merge OK"
grep -rq 'pull_request' ../crypto-lab-<slug>/.github/workflows/ && echo "PR gate OK"
grep -rq 'workflow_dispatch' ../crypto-lab-<slug>/.github/workflows/ && echo "dispatch OK"
```

All four are required and all four are specified in `audits/_MASTER-TEMPLATE.md` §6.1–6.2.
The last one is not optional bookkeeping: a merge made with `secrets.GITHUB_TOKEN` raises no
push event, so without an explicit dispatch the bump lands on `main` and the live site keeps
serving the old build with nothing going red to say so.

Those greps only prove the pieces are present, not that they are wired to each other, so
finish with `node tools/gate-sync.js` and confirm the new lab is not named in the report.

A newly cloned lab also has to be **pinned**, or `dispatch-sync check` fails it as
`UNPINNED-LAB` — deliberately, because the same silence that hides a new lab hides a
departed one. Run `node tools/dispatch-census.js write` and read the diff: one added row
is right, a removed row is a lab that stopped being seen.
Grep says `workflow_dispatch` is somewhere in the repo; `gate-sync` says the auto-merge
actually dispatches a file that exists, with the permission to do it, after clearing the
same gate the deploy depends on. **Read the report rather than the exit code while the
fleet-wide fix is still landing** — `check` exits 1 on any lab, not just yours.

Then `node tools/dispatch-sync.js check`, which judges the auto-merge step from the
inside: the new lab must set a flag from the merge's own exit status and read it
before dispatching, never re-query with `gh pr view`. That run also reports whether
the new lab's dispatch carries the canonical rationale paragraph; if it does not,
`node tools/dispatch-comment-sync.js` writes it. Copy the merge step from
`crypto-lab-attestation-gate` and change only the dispatched filename to the one the
new lab actually has.

A self-check script lives at the end of this file — copy it into a `node -e "..."` invocation to verify title coverage.

### 6. Sync the crypto-counsel corpus

The **crypto-counsel** chatbot (sibling repo, `../crypto-counsel`) embeds a snapshot
of every demo card in its `corpus.json` as `demo_crypto_lab_<slug>` entries. That
snapshot does **not** update itself — a new demo here is invisible to the chatbot
until its corpus entry is added. So for each new demo:

1. Generate a skeleton seeded from the demo's README:

   ```
   node tools/corpus-sync.js gen <slug> "<Demo Name>"
   ```

2. Fill in the `TODO` prose (What It Is, When to Use It, the Live Demo paragraph),
   grounded in the demo's README — match the house style of existing entries
   (4-6 sentence "What It Is"; three "Use it to/for …, because …" bullets plus one
   "Do not use it …, because it is a demo app and does not provide hardened
   operational controls."; Live Demo link pointing at the demo's own Pages site,
   `https://systemslibrarian.github.io/crypto-lab-<slug>/`).

   Use that github.io form, **not** `https://crypto-lab.systemslibrarian.dev/<slug>/`.
   The dev domain serves this catalog page; per-demo subpaths under it 404. Earlier
   versions of this file specified the dev-domain form, which is how 242 dead Live
   Demo links accumulated across the corpus before being repointed. Every card's slug
   is under the `crypto-lab-` prefix; the two github.io projects outside it, `snow2`
   and `crypto-compare`, are linked from Related Projects rather than carded (Snow 2
   moved there on 2026-09-22). Still take the URL from the card's `href` in
   `index.html` rather than assembling it.

3. Append the finished `{ "id": …, "text": …, "reviewed": null }` object to the
   corpus array in `../crypto-counsel/corpus.json` (it is minified, single-line,
   no trailing newline — preserve that), and bump the counts in that repo's
   `README.md` (total entries, "N crypto-lab demo cards", and the
   `Demo slugs (N)` list — that list carries EVERY `demo_*` slug, so it includes
   the standalone `snow2` and is one longer than the card count).

   **`reviewed` is required and `gen` now emits it.** crypto-counsel's
   `scripts/validate.mjs` fails a demo record that has no `reviewed` field, and
   `null` is its own value for prose never checked back against its lab — not a
   placeholder waiting for a date. Six consecutive cardings shipped without it,
   because this checklist did not mention it and `corpus-sync.js gen` did not
   emit it; `corpus-sync check` compared slug SETS and so reported
   `Missing from corpus (0)` throughout, and the omission surfaced only in the
   other repository's CI. Both halves are fixed: `gen` emits the field, and
   `corpus-sync check` now also names any record short a required one.

4. Re-derive the catalog OVERVIEW records, a different subject from the
   per-demo entries and the one thing here that was still kept by hand:

   ```
   node tools/corpus-sync.js overview --write
   ```

   The chatbot's account of what the catalog CONTAINS is a FAMILY of records:
   `crypto_lab_readme` holds the section index and Related Projects, and
   `crypto_lab_<section>_readme` holds one line per card for that section, in
   the README's order, carrying the README's Primitives cell verbatim. Never
   edit those lines by hand.

   **It is split because one record could not be read.** Hand-kept, it had
   drifted — on 2026-11-17 **36 of 258 lines named chips their card does not
   carry** and one named the wrong kicker, with every check above it green,
   because slug parity cannot see what a line SAYS. Generating it fixed that
   and exposed the larger defect: at 25,619 chars it was two and a half times
   `getContext()`'s `MAX_DOCUMENT = 10000` in crypto-counsel's `index.html`, so
   **154 of its 258 lines never reached the model** — the record whose whole job
   is saying what the catalog holds was answering about the first third of it,
   and the `[Incomplete excerpt]` warning was the only sign. Measured before
   and after on the same three questions: "Which catalog section is Attestation
   Gate in?" retrieved no catalog record at all and never put that line in the
   context; it now retrieves `crypto_lab_key_exchange_readme` first, whole.

   `check` fails on drift in any record of the family **and on any record over
   the cap**, which is 9000 rather than 10000 on purpose: `MAX_DOCUMENT` caps
   one document while `MAX_CONTEXT = 24000` is shared across up to five, so the
   third or later document can be handed less. The margin keeps a record whole
   wherever `MAX_DOCUMENT` binds; it is not a promise about a crowded context,
   which is a property of the context and not of the record. The sibling's
   `scripts/validate.mjs` checks the same limit against its own constant, so
   neither side can drift from the number it describes.

   The chips keep the README's ` · ` separator rather than being re-joined with
   `, `. `What Is PQC` is why: its chip `Size, Not Strength` contains a comma,
   so the re-joined line read as five chips where the card carries four.

   Records are named after the page's `SECTIONS` **id**, never the label: a
   label can be reworded, and a corpus id is a schema the sibling's validator
   and its `sourceChipHref` link rules both key on.

   **`Related Projects:` is deliberately NOT derived, and that is a constraint
   rather than an omission.** The hub README writes Crypto Compare as
   `https://systemslibrarian.github.io/crypto-compare/`, and crypto-counsel's
   `validate.mjs` fails any github.io URL in corpus prose that is not the live
   site of a corpus DEMO — which that one is not. Copying those lines verbatim
   would turn a green run here into a red one next door, so the record keeps the
   `crypto-compare.systemslibrarian.dev` form and the four lines are hand-kept
   against the README's facts. Two of them had drifted and were corrected on
   2026-11-17 (Cipher Museum read "Thirteen halls, 140 exhibits" where the
   README says "Thirteen halls plus the Foundations Annex, 174 exhibits"; Crypto
   Compare read "PQ-safe" for "PQ-Safe"). The other two were byte-identical.

   **Write the corpus with `JSON.stringify`, never Python's `json.dumps`.**
   `ensure_ascii` defaults to TRUE, so a Python rewrite turns every em dash and
   `·` into a `\uXXXX` escape — 2,743 of them in one pass on 2026-11-17, which
   is the same defect that broke the byte-faithfulness guard once before. The
   tool writes it correctly; the hazard is a hand edit in between.

5. Confirm parity:

   ```
   node tools/corpus-sync.js check
   ```

   A clean run prints `Missing from corpus (0): []`, `Stale in corpus (0): []`,
   `Records missing a required field (0): []` and
   `Catalog overview record drifted (0): []` — the last one covers every record
   in the family, its order, and its size.

Do not append `TODO` placeholder text to the live corpus — refine the prose first.

### 7. File the demo under its concept in `concept-coverage.md`

`concept-coverage.md` maps the catalog onto the ~48 distinct *ideas* cryptography is built
from, so "what's left to build?" is a lookup rather than an audit. It is idea-level where the
card kickers are artifact-level, and it is the file that answers **is anything missing?** A
demo that ships without being filed there silently invalidates its gap list.

For each new demo:

1. Find the concept it teaches and add the exact card title to that concept's citation line
   (the `·`-separated run directly under the `**N. Concept — \`STATUS\`**` header). Only that
   first paragraph is parsed as citations — later paragraphs are commentary.
2. Re-check the concept's status: a `GAP` or `PARTIAL` may now be `COVERED`. If the demo
   closes a gap listed in the **Gap summary** table, remove that row.
3. **Append** a version note at the top of the file, saying what changed, and update the
   "**Catalogued total: N.**" line near the end: `concept-sync check` fails when it
   disagrees with the number of cards.

   The version notes are **append-only paragraphs**. Add a new `*Version N — …*` paragraph
   after the last one; never edit an existing note to mention your change. Each note is the
   record of one decision and the reasoning that stood behind it at the time, and a note
   rewritten to cover a later change stops being that. This is a rule because it has been
   broken here: a "bump the version note" reading took it as an instruction to overwrite,
   and one edit replaced Version 6's multi-paragraph account of closing the last five gaps
   with a sentence about a different demo. Nothing in the file or its checker noticed —
   `concept-sync` verifies citations against cards and is blind to the prose around them.
4. Confirm parity:

   ```
   node tools/concept-sync.js check
   ```

   A clean run prints `Cited but no card (0)` and `Carded but unmapped (0)`.

### 7b. Date the new card

```
node tools/lab-dates.js
```

Reads the new repo's `created_at` and its newest commit that touched the demo, writes both as
`data-added` / `data-updated` on the card, and re-pins `tools/lab-dates.json`. Without it the
card carries no dates, sorts last under "Newest added" — which is exactly backwards for the
newest lab in the catalog — and `lab-dates check` fails it as carded but unpinned.

### 8. Regenerate the teaching layer

`teach/index.html` carries a generated APA citation for **every catalogued demo**, so a new
card puts that page out of date and `node tools/teach-build.js check` — which runs in CI —
fails on the missing entry. It is not obvious from the card edit: nothing under `teach/`
mentions the new lab, and the demo has no worksheet of its own.

```
node tools/teach-build.js
```

The new citation carries **no year field**, and specifically not `(n.d.)` — a demo with no
`source_commit_date` in the record has no date on *this* side, which is a different claim
from asserting none exists. See "The teaching layer" below for why that distinction is
load-bearing.

If a demo is built but its card is not landing yet, cite it as
`*Name (built, uncatalogued)*` — `concept-sync` treats that as known backlog rather than a
dangling citation. Clear the marker when the card ships.

### 8b. Regenerate What's new and the machine-readable copies

```
node tools/news-build.js       # the catalog's What's new block, news/index.html, news/feed.xml
node tools/findability.js      # head title/description/JSON-LD, index.md, llms-full.txt, sitemap.xml
node tools/knowledge-map-sync.js write   # LAST: it pins a hash of index.html, which the two above rewrite
```

A new card is a new What's new item (from its `data-added-on`, so run 7b first) and moves
the lab count in the catalog's `<title>` and description. All three have `check` modes in
`readme-sync.yml`. The shared site header on every hub page is `tools/site-header.js`;
a new hub page goes in its `PAGES` list, or is written by a generator that calls `blockFor()`.

If nothing in the map fits the demo, say so rather than forcing a placement — that is a real
signal the taxonomy needs a boundary moved, which is the user's call.

---

## Other maintenance

**Add/reorder filter chips** — edit `CATEGORIES` array. Curriculum order is the visual order. Two-row chip bar splits at `Math.ceil(length/2)`, so length 16 = 8 per row.

**Add a curriculum section** — add an entry to `SECTIONS`, a matching `<a href="#section-<id>" data-target="<id>">Label</a>` in `<nav class="section-nav">`, and update all card titles' `TITLE_TO_SECTION` entries to the new id where appropriate.

**Add a learning path** — add an entry to `LEARNING_PATHS` with `id`, `label`, `blurb`, `steps`. Keep `steps` ≤ ~12 for readability. CSS auto-collapses to one column under 1120px.

**Themes — one per lab, pinned, no toggle.** Dark everywhere, except
`quantum-vault-kpqc`, which is light on purpose.

The fleet used to ship a light palette and a header toggle. The toggle persisted
its choice, so one past click pinned a returning visitor to light forever, and the
light palettes read badly. Both were removed: each lab stamps `data-theme` on
`<html>` and pins it before first paint with a literal, overwriting any stored
preference rather than reading one.

`quantum-vault-kpqc` pins **light**. Its warm hanji (한지) paper palette with
Korean-flag navy/red accents is the intended, culturally-aware look for a demo of
Korean post-quantum cryptography, and it is also the palette that passes its axe
gate — the dark one has known failures on four controls. **A fleet-wide dark sweep
must skip it.** This is not a straggler to clean up; it was flattened once already
by a sweep that looked locally correct in all 175 repos at once.

Two checks defend this, and they catch different things:

- `node tools/theme-sync.js check` reads **every visitable page** in every lab from here —
  not just the repo-root `index.html`. It used to read only the first one it found, and
  that is precisely what hid `zk-proof-lab`: its lobby pinned dark while its eight
  `exhibits/*.html` pages carried no `data-theme` and booted from
  `localStorage.getItem('theme') ?? prefers-color-scheme`, so a deep-linked visitor on a
  light-preferring OS got the light palette. 404 pages, OG-card templates and timing
  harnesses are excluded on purpose — they are not demo pages. It
  catches a wrong pinned theme, a missing `data-theme`, a boot script that reads a
  stored preference again, and a returning `#cl-theme-toggle`. It then sweeps each
  repo's source for code that still *drives* a toggle — clicking it, or asserting
  the page reaches light. That second sweep exists because the removal pass
  rewrote `e2e/` but never walked `scripts/` or `contrast/`, where six labs keep
  custom CI runners; their Playwright suites were green while their deploys were
  red. Run it after any cross-repo pass. Its expected-theme map is the source of
  truth for the exception.
- Each lab's own `e2e/theme.spec.ts` asserts the *resolved* theme and that no theme
  control renders. That one runs in CI and blocks the deploy, but it cannot see an
  `<html data-theme>` that disagrees with the boot script — only the source check can.
  **It is not fleet-wide coverage: only 20 of 176 repos have one** (verified
  2026-08-19). For the other ~155 labs `theme-sync.js` is the *only* thing defending
  the theme contract, so do not treat a green lab CI as evidence the theme is checked.

**The suppression rule is load-bearing.** Removing `#cl-theme-toggle` did not remove
every toggle. 82 labs still build an older `#theme-toggle` of their own, and in **35 of
them the button is fully wired** — the click handler flips the theme and writes it to
`localStorage`. Not one of them renders it, for exactly one reason: an inline rule in
each page,

```css
body :is(#theme-toggle,#themeToggle,.theme-toggle,.theme-toggle-btn,[data-theme-toggle]){display:none!important}
```

Delete that line and the lab has a working, persisting toggle again — the precise
failure the removal existed to end. Nothing checked it until 2026-08-19; a pass that
tidied those inline `<style>` blocks would have resurrected 35 toggles silently and
looked correct in every repo. `theme-sync.js` **fails** if a lab can build a legacy
toggle but no longer suppresses it, and lists the wired ones under *"Legacy toggle
debt"* as a non-failing warning.

**That warning had gone SILENT, and was fixed on 2026-10-20.** The section existed and
printed nothing while labs shipped suppressed, working toggles. `crypto-lab-ascon` is the
proof: `src/main.ts:59` builds the button, `:673` binds it, `:674` `applyTheme()` sets
`data-theme` and persists it, `:680` attaches the click listener. `FLIPS_THEME` missed it
twice over — it required the theme operation within 300 characters AFTER the listener
(ascon's are 600 lines apart) and it knew only the function name `setTheme`. Its 20
apparent matches were all in `e2e/` specs, because the TESTS click the toggle; scoped to
non-test source it confirmed zero.

The fix follows the ELEMENT rather than a distance: bind an identifier from a
theme-toggle lookup, find a click listener on that identifier, require the same file to
set the theme. Rendering and wiring are asked of DIFFERENT files, since labs put the
button in `index.html` and the handler in `src/` — asking only where the markup sits
confirmed 2, asking every file that references the toggle confirms **36**, beside the 35
counted by hand in August. **46 labs build one, 36 confirmed wired, 10 unconfirmed — and
the unconfirmed are printed as a FLOOR, never as "dead".** Four looser variants were
measured and rejected (4000-character window 24, non-literal write 9, element alone 46,
any lab that builds one 49); a rule whose answer moves that much with its own threshold
is not measuring the thing. Deleting the dead toggle code is the real fix and is
still outstanding; until then, do not touch those `<style>` blocks casually.

`[data-theme="light"]` blocks survive in most stylesheets as dead code. Nothing
selects them; deleting them fleet-wide was judged not worth the risk. Don't treat
their presence as evidence a lab still has a light theme.

The full contract, with the anti-flash snippet to copy, is `audits/_MASTER-TEMPLATE.md` §3.2.

**Lab headers — each lab owns its own.** There is no shared header to sync, and no script
that pushes one. `reapply-header.py`, `apply-header.sh`, `shared-header.html` and the
rollout verifiers are **retired** in `archive/header-rollout/` (see its README for why).
Do not resurrect them.

- Changing one lab's header: edit that lab.
- New demo: copy a header from any existing lab and adapt it.
- A change every lab should get: a deliberate reviewed pass across the repos, never an
  overwrite driven from this one.

The old `<!-- BEGIN/END crypto-lab shared header -->` and `/* BEGIN/END cl-hero standard */`
markers were stripped in a fleet-wide pass. **That pass is now complete** — as of 2026-08-19
there are zero live markers anywhere in the fleet, so TASKS.md task 15 is done. The earlier
note here named five survivors (`dp-noise`, `ghost-commit`, `iron-serpent`, `salamander`,
`stream-ward`); that list is retired, and `dp-noise` and `iron-serpent` are clean.

Because no marker should exist now, seeing one **is** a genuine signal that something re-ran
the retired tooling. Treat it as such.

Four `index.html` files still mention the tooling in prose, and three of them are *correct* to:
`ghost-commit`, `salamander` and `stream-ward` say "THIS LAB OWNS IT … the fleet-wide push
(shared-header.html + reapply-header.py) was retired … Edit this copy directly." Leave those.

`otp-vault` was the last one still giving the wrong instruction — *"Part 0 (canonical shared
header) is applied here once the catalog shared-header.html snippet is provided; do not
hand-build one"* — which pointed a contributor at retired tooling and told them not to build
the thing each lab now owns. Fixed 2026-08-19 to the ghost-commit wording. **No lab carries
that instruction any more**, so grep for "do not hand-build one" should stay empty.


**Single-instance divergences are load-bearing until proven otherwise** —
`quantum-vault-kpqc` (light theme, the only one), `blind-oracle-api` (auto-merges but
publishes no page), `confirmer-signatures` (publishes a page and deliberately does NOT
auto-merge: it is the fleet's only owner-authorized **Advanced · Research Preview**, carries
no `dependabot.yml` at all, and pins its crypto dependencies through a workflow called
`pin-dcs-real-lock-once.yml`, because its Pages publication requires a Lean 4 proof check on
the same commit — grouped auto-merge would ship a bump past the proof that licenses the
page's claims. It is pinned in `dispatch-census.json` under `noAutoMergeJob`, which is what
keeps `dispatch-sync` green without anyone having to remember why. Do NOT run the step-5
automation greps against it and 'fix' the two that fail). A sweep that flattens one is a regression, not a cleanup. `snow2`
was listed here as "carded but never cloned" until 2026-09-22, when it moved from a card
to Related Projects: it is a related project, not an exhibit, so it is no longer a
catalog divergence. **Before any fleet-wide edit, re-derive the exception list
(`theme-sync`, `dispatch-sync`, `gate-sync`) rather than citing this one** — these were
verified on 2026-09-10 and the count is the thing most likely to be stale.

The cost of not re-deriving is on record. Lane 3a wrote that `sector-vault` was the only
lab with `cancel-in-progress: false`; the value belongs to `syndrome-drain` and nineteen
repos carry it. That was true *within that sweep's nineteen labs* and lost its scope on
the way into the record — see `audits/LANE-3A-DISPATCH-EXCEPTIONS-2026-09-10.md`. "The
only lab with X" is exactly the claim that earns an exception permanent protection, and
exactly the one most likely to be inherited without checking.

---

## The learning games (`games/`)

`games/` holds eight browser games reached from one nav entry, "Learn through
play". They are **deliberately not exhibits**: the one lab presented as a game
carries `data-format="learning-game"`, is hidden from the grid, and is excluded
from the published exhibit count, so the hero figure a visitor reads is the
number of cards the grid actually shows. Games appear in no derived catalog view
— no `CATALOG.md` row, no corpus entry, no `concept-coverage.md` line, no
knowledge-map node — and that is on purpose: `concept-coverage.md` answers "what
cryptography is not covered yet", a question about LABS that eight games would
corrupt rather than inform.

**The substance is real and was measured rather than assumed.** `Math.random`
appears nowhere under `games/`; `shared/crypto.mjs` uses WebCrypto SHA-256 and
`getRandomValues`, throws rather than falling back, and rejection-samples in both
`secureIndex` and `shuffle` to avoid modulo bias. Checked empirically on
2026-10-18: `secureIndex` uniform over 60,000 draws (chi-squared 3.69, df 5,
0.1% critical 20.5), `shuffle` per-card position uniform (worst 8.77, df 4,
critical 18.5), deterministic per seed. Shamir is over GF(17) with a real modular
inverse, and `possibleSecrets` returns every field element below threshold, which
is the information-theoretic point made playable. Nothing is console-cheatable:
every game loads `type="module"`, so top-level state is module-scoped.

**What was NOT real was the claim discipline, because nothing was checking it.**
Four sentences shown to players were false of the code behind them: `mental-poker`
told every winner "Both seeds matched their earlier commitments" while only one
seal was checked, and instructed a comparison of revealed values it never
rendered; `coin-flip-challenge` claimed "both parties' verified bits are XORed"
over a one-sided implementation, and said "Your opponent is across the internet"
on a page whose own CSP is `connect-src 'none'`. All four were fixed in #218 by
making the code true rather than weakening the copy, since each claim was about
the thing the game exists to teach.

**They survived because `games/` was the only published surface with no checker
of its own** — `evidence/` has one, `teach/` has four, `knowledge-map/` has two,
`index.html` has seven. That gap is closed by `node tools/games-sync.js check`,
and the decision not to close it the other two ways is worth keeping:

- **Not by carding the games.** That would push them into the exhibit count,
  `CATALOG.md`, the corpus and the gap list, against the explicit intent above.
- **Not by an exemption.** The sentence would have to read "the arcade is
  deliberately outside the honesty apparatus", which inverts every other
  decision in this file.

Four of its checks FAIL and one REPORTS, and the split is the same one
`catalog-sync chips` already makes. The four are derivable from the page itself —
the arcade's closing honesty ledger names every game it presents, no copy asserts
a remote party the page's own CSP forbids, every arcade-linked entry page bridges
into an exhibit, and every page stamps `data-theme` (the surface `theme-sync`
structurally cannot see, since it reads sibling `crypto-lab-*` clones). Each was
verified green across all 11 pages before becoming a gate, so it did not redden
CI on arrival. The title check only reports: it is as good as its own list of
construction names, and every name the list misses would accuse a game unjustly.
It flagged one until 2026-10-20, **"Mental Poker: Shuffle Showdown"** — a title
naming SRA commutative encryption the source does not contain — now marked
**"Mental Poker, Simplified: Shuffle Showdown"**. The game's own body copy was
accurate throughout ("real SHA-256 commitments", "a hash commitment fixes a
hidden value"); only the title borrowed the construction name with no verb to
qualify it, which is the chip rule exactly. The marker is a word from the
check's own vocabulary and it is also TRUE: solving the mental-poker problem
with hash commitments instead of commutative encryption is a simplification of
the classic construction, and nothing was changed to satisfy a pattern.

**All four of its gates and both of its reports are now clean across 11 pages,
and getting there needed one real code fix.** The four pages with no CSP
(`merkle-mystery/chapters.html`, `quantum-courier/index.html`,
`sealed-showdown/index.html`, `secret-council/index.html`) were given the policy
the other seven carry. Three took it with no violation. The fourth did not, and
the static check said it would: it has no inline `<style>`, no inline
`<script>`, no `on*` handler and no `style=` attribute in its markup — but
`game.mjs` built every Merkle node with `style="left:…;top:…"` inside an
`innerHTML` template. A style ATTRIBUTE is an inline style, so `style-src
'self'` blocked all of them, the tree collapsed into a pile, and all seven
browser tests failed on a click the stacked root node intercepted. The fix is
not `'unsafe-inline'`: positions are now assigned through the CSSOM after
insertion, which `style-src` does not govern, so the coordinates stay dynamic
under the strict policy.

**Three wrong diagnoses came first, and each was a probe rather than the page.**
A plain page load reported no violation at all, because the styles are applied
during play. `node --test`'s output is `✔`/`✖`, not TAP, so a `grep -c "^not
ok"` counted zero failures twice and read as "the CSP is fine". And Playwright's
screenshot injection — the documented `crypto-lab-kyber-vault` hazard, and these
suites do screenshot `fullPage` — was the obvious suspect and was wrong: the
screenshot succeeds under the policy, and the three other pages screenshot too
and pass. What settled it was capturing every console error during a real
interaction, then diffing the page with the CSP, without it, and on a clean
checkout: 0/7, 7/0, 7/0.

A stray `rel="canonical"` was corrected in the same pass: `secret-council`'s
page pointed at `/games/key-rush/`, telling search engines its own content was a
duplicate of a different game. It is the only canonical link in `games/`, so the
ten pages without one are left alone rather than swept into a convention.

Two of its own bugs are worth not reintroducing. It paired each arcade heading
with **the next card's link**, because the anchor wraps the card, so it named
`coin-flip-challenge` as the game titled "Mental Poker" — a finding about the
wrong subject, produced by a checker written to prevent exactly that. And the
bridge check first required the literal phrase "Where this leads", which failed
`secret-council/chapters.html` for sending a reader to `crypto-lab-shamir-gate`
under a different heading; it asserts the property now. A page with no CSP is
reported **NO-CSP** rather than counted clean, and `games-sync.js selftest` runs
in CI ahead of `check` so a gate that stopped biting cannot pass as a clean one.

## The teaching layer (`teach/`)

`teach/_src/` holds the sources — one JSON per module, one Markdown worksheet per exhibit —
and `node tools/teach-build.js` generates every page under `teach/`. The format rules a
worksheet must obey are in `teach/_src/README.md`. Three checkers guard it: `teach-build.js
check` (generated pages match their sources, and the count lint), `tools/teach-drift.js`
(every control a worksheet names is still on the live exhibit), and `tools/teach-layout.js`
(no page scrolls sideways, overflows its container, or wraps prose into a column).

**Every published figure must be derived from the thing it describes.** Not inherited from a
target, a budget, an adjacent number, or a CI setting. A figure that cannot be derived yet is
recorded as not derived — `null`, or a stated "not checked" — rather than published as an
inherited one. A number that arrived by inheritance looks exactly like a measured one on the
page, which is what makes this worth a rule instead of a habit.

Three figures failed that test on 2026-09-22, in three different ways:

- **A budget became an estimate.** The five `symmetric` worksheets carried the module's
  planned minutes straight into their front matter. Measured against what a student actually
  does, they ran 19 to 34 minutes against published figures of 15 to 35 — one of them nine
  minutes short, another seven minutes long. The same drafts had counted Predict inside the
  total while later modules counted it outside, so the figures were not even inconsistent in
  one direction.
- **A CI timeout became a duration.** Padding Oracle's 35 minutes matched the lab's own e2e
  ceilings for the three runs the worksheet performs (120 + 120 + 180 seconds). Those are
  limits on a throttled runner, not how long anything takes: the Full Block attack issues
  about 2,060 real oracle queries and waits about 7 seconds at the default speed, and the
  honest class-time figure is 24.
- **A measurement artefact became a lab defect.** The readiness check reported a
  Content-Security-Policy console error against `crypto-lab-kyber-vault` in WebKit. Taking a
  screenshot makes Playwright inject a stylesheet, and that lab's strict `style-src 'self'`
  refuses it — so the error belonged to the instrument, in exactly the one engine and width
  where the instrument screenshots. It was caught before publication only because the same
  page reported zero errors when the screenshot was removed.

**A citation year is derived the same way, and its absence is a third state.** An exhibit's
year comes from `source_commit_date` — the date of the pinned `source_commit` its worksheet
was actually checked against — and **never from the lab's latest commit**. Dating an exhibit
by its newest commit publishes a year for a build the worksheet was never checked against:
inheritance from an adjacent number, in exactly the shape this section is about, and harder
to spot because the number is real and belongs to the right repository.

Where the record does not hold that date, the citation carries **no year field at all**, and
specifically not `(n.d.)`. That is not a formatting convention, it is a claim: `(n.d.)`
asserts that no date exists for the work. One does — every exhibit is a living page with a
history. What is missing is the record on *this* side, which is a different fact and must not
be published as the first. Omitting a field is honest; asserting an absence is not. This is
the "recorded as not derived" rule above, in the one case where the convention of the field's
own notation invites you to break it.

`audits/TEACH-CITATION-DATES-2026-09-22.md` is the ledger: ten exhibits dated from the pinned
commit in a local clone, and **fourteen still pending**, each named with the commit that would
date it. They are pending rather than undatable — the labs were deliberately not fetched,
because another lane was working in those repositories and a fetch is a write to a repository
another agent is using. When finishing them, **re-derive rather than copying the dates in that
file**: a worksheet re-checked against a newer build gets a new `source_commit`, and its date
moves with it.

### One working tree per lane — use a git worktree

**Each lane works in its own `git worktree`, not in a shared checkout.** From the repo:

```sh
git worktree add ../crypto-lab-lane-<name> -b <branch>
```

One checkout, one index, one set of uncommitted files. Two agents sharing that is the cause,
and a broad `git add` is only the symptom — the sweep is what you notice, the shared tree is
what made it possible. Three collisions in eight days, each verified from the commits rather
than recalled:

| when | what was swept | how it shows |
|---|---|---|
| 2026-09-22 | `tools/majors-sync.js`, parked work-in-progress | rode into PR #10 (`fbfb8dc`), backed out 83 seconds later in `deeeb95`, whose message names the cause in the author's own words: *"It rode into #10 on a `git add -A -- teach tools` of mine while I was resolving that branch's merge."* |
| 2026-09-22 | the Export Grade corpus entry, in `../crypto-counsel` | `71f50d9` there: *"The Export Grade entry in this commit is NOT mine. It appeared in this working tree while I was editing corpus.json."* |
| 2026-09-29 | `tools/catalog-vocab.js`, mid-write, **and `majors-sync.js` again** | `fd03fe2` captured a 337-line snapshot of a file that is 376 lines now — a paragraph caught halfway through being written |

**Backing out afterwards is not the fix.** Every one of these was caught and reversed within
minutes, and the reversals are themselves public commits on `main` that a reader has to
reconcile. Worse, two of the three carried a state its author had not finished choosing: the
Export Grade entry shipped describing the demo as WIP and its author rewrote that paragraph
seven minutes later, and tonight's snapshot froze a comment mid-sentence. A clean back-out
still publishes someone's draft under another author's name.

Note what recurs: **the same 573-line parked file was swept twice, a week apart, byte for
byte.** Reversing it the first time changed nothing about the second, because the reversal
left it merely untracked — and `f3afc10` (2026-08-04) had already prescribed the remedy for
exactly this, gitignoring a parked file *"so a future `git add -A` cannot sweep it in"*. That
remedy was not applied then; it is applied now. But a `.gitignore` entry only protects files
someone thought to list, which is why the worktree is the actual fix and this is the patch.

Two habits that cost nothing beside it: stage explicit paths rather than a directory, and read
`git status` before `git commit` rather than after `git push`.

**A worktree under that name used to BE a lab, as far as three checkers could tell.** The
command above creates `../crypto-lab-lane-<name>`, which matches the directory-name filter
`theme-sync`, `gate-sync`, `dispatch-sync` and `dispatch-comment-sync` use to find the fleet,
and it contains this repository's own `.github/workflows` and generated `teach/` pages. On
2026-10-01 a worktree at `../crypto-lab-expect` failed `theme-sync` on
`crypto-lab-expect/teach/symmetric/index.html` — a finding naming a path inside the catalog
and reading as a lab defect — and took `dispatch-sync` to `UNPINNED-LAB` and `COUNT` against
its census, because disk said 223 where the pin says 222. Following this file's own
instructions produced it.

`tools/sibling-labs.js` is the shared enumerator. A `.git` FILE identifies a linked
worktree; it does not prove that another copy is present in the fleet directory.
An isolated layout may use one canonical worktree per subject, with the managed
bases elsewhere. Such a worktree counts only when its readable administrative
back-pointer and Git top-level agree, HEAD is a commit or a verified unborn
branch waiting for code, and its exact GitHub
`systemslibrarian/<canonical-directory-name>` origin matches. Duplicate lane names,
wrong origins and unreadable metadata remain excluded. The exclusion is PRINTED
with the names, and the census population floor remains unchanged. This discovery
rule establishes identity; `clone-source.js` still reads committed HEAD for dirty
sources and retains its torn-snapshot and source-review guards.

**Cut every lane branch from `origin/main`, never from another lane's local branch — doing so
reproduces the sweeping problem at PR level.** Seen on 2026-09-29: a lane branched from a
sibling lane's local branch, that branch was squash-merged, and the PR then showed ~20 files
the lane never touched — `.gitignore` and a one-line `Reads:` header on every tool — because
the squash left the original commits as non-ancestors. The fix is `git rebase --onto
origin/main <old-base>`, and the check is to read `git diff --stat origin/main...HEAD` before
opening the PR and confirm every file in it is yours.

**Force-pushing: allowed on your own unmerged branch, never anywhere else.** The rule used
to be "never force-push without asking", which was too broad to survive contact with a rebase:
`git rebase origin/main` on a feature branch makes a force-push the only way to publish the
result, and the prohibition was broken twice in one session on branches that were minutes old
and merged immediately. A rule that is routinely broken for good reasons teaches that the rule
does not mean anything, so it is narrowed to the cases where force-pushing actually destroys
work:

- **Fine, no need to ask** — `--force-with-lease` on a branch you created, that is not yet
  merged, that no one else has checked out. Use `--force-with-lease`, never bare `--force`:
  the lease is what makes it refuse when someone else has pushed in the meantime.
- **Never** — `main`, any protected branch, any branch whose pull request has already merged,
  and any branch owned by another lane, another agent, or Dependabot. A Dependabot branch in
  particular looks abandoned and is not: force-pushing it desynchronises Dependabot from its
  own PR, and `@dependabot rebase` is the way to move it.

If a force-push would discard a commit you did not write, it is the second case whatever the
branch is called.

**Never merge on a check you have not watched to completion, and never trust a local check run
against a main that has since moved.** Two rules, one incident, 2026-09-29: PR #59 was merged
while `tools-sync check` was red, and main stayed broken for four minutes until #60 fixed it.

The proximate cause was a polling loop that treated "not pending" as "passing", so a `fail`
line ended the wait and the merge went ahead. **Let the tool block instead of deciding for
yourself:**

```sh
gh pr checks <n> --watch --fail-fast && gh pr merge <n> --squash --delete-branch
```

`--watch` blocks until every check settles and `--fail-fast` exits non-zero on the first
failure, so the `&&` looks like the whole guard. **It is not, and the hole is a merge with no
check watched at all.** `gh pr checks` exits **0** when no checks have REGISTERED yet — it
prints `no checks reported on the '<branch>' branch` and returns — so on a freshly pushed
branch the `&&` fires immediately and merges. Seen on 2026-10-04, PR #116: the watch returned
at once with that line and the merge went through before either workflow existed. Main happened
to come out green, which is the only reason it reads as a near miss rather than a second #59.

**Wait for the checks to EXIST, then watch them:**

```sh
until gh pr checks <n> 2>&1 | grep -qv 'no checks reported'; do sleep 5; done
gh pr checks <n> --watch --fail-fast && gh pr merge <n> --squash --delete-branch
```

**And read the exit code, because `gh pr checks` has one the generic list does not
mention.** `gh help exit-codes` documents 0, 1, 2 and 4; `gh pr checks --help` adds
**`8: Checks pending`** under its own heading. Pending is neither green nor a read
failure, so it gets its own answer: `gh_pr_checks_state` in `tools/three-way.sh` maps
0 pass, 1 fail, **8 pending**, 2 and 4 could-not-look, anything else could-not-look.
**0 remains ambiguous** between "every check settled and passed" and "no checks have
registered yet", which is exactly why the `until` loop above cannot be dropped: the
exit code alone cannot tell those apart, and the second one is how PR #116 merged with
no check watched at all.

**`gh pr merge --auto --squash` is NOT the answer on this fleet, and the reason is worth
knowing before someone reaches for it again.** This paragraph recommended it for weeks as "the
stronger form — GitHub itself refuses to merge until the checks pass". Measured 2026-10-04:
every repository checked has **`allow_auto_merge: false`**, so the command is refused outright
with `Auto merge is not allowed for this repository`; and `crypto-lab`'s `main` carries **no
branch protection and zero rulesets**, so there are **no required status checks for GitHub to
hold a merge against**. Enabling the flag without also requiring checks would produce a `--auto`
that merges immediately and guards nothing — worse than the `until` loop above, because it
would look like a guard.

Two `gh pr merge --auto` calls in that same session were silently refused this way, their
output swallowed by a `| tail`, and the pull requests were reported as auto-merging when they
had not been. **Read the output of a merge command, not just its exit path.** Making `--auto`
real is a per-repository settings change — `allow_auto_merge` plus required checks on the
default branch — and is the maintainer's call, not an agent's.

The deeper cause was a **generator race, and it is not fixed by watching checks**. #58 and #59
each added a tool and each regenerated `README.md`'s tools block against a main that did not yet
have the other. The per-tool ROWS merged cleanly, because they are generated per tool. The
SUMMARY LINE counts them, so main landed saying "13 of these 28" over a `tools/` holding 29.
Both PRs were green when they were checked, and neither was green afterwards.

So: **before merging, re-fetch `origin/main`, and if it moved since your local run, re-run every
generator check the other side could have touched** — `tools-sync`, `readme-sync`, `catalog-sync`
— and push the regenerated file if it differs. Any file with a generated COUNT or TOTAL in it is
exposed this way: the rows merge, the tally does not. `readme-sync`'s card count,
`concept-sync`'s catalogued total, and `tools-sync`'s "N of these M" line are all of this shape.

**And when the race produces a CONFLICT in a generated file, never resolve it hunk by hunk.**
Both sides of that conflict are output. A hand-merge can produce a file that is nobody's
generator output — one that happens to parse, happens to look reviewed, and describes a catalog
that does not exist. `knowledge-map/catalog.json` is the one this fleet hits, because it carries
both the concepts and a `sourceHashes` block, so two branches touching different parts of the
catalog conflict on almost every rebase. The resolution is always the same three steps:

```sh
git checkout origin/main -- knowledge-map/catalog.json   # take their side whole
node tools/knowledge-map-sync.js                          # re-derive from the authored sources
node tools/knowledge-map-sync.js check                    # and confirm before staging
```

Taking main's copy is not a judgement about whose change wins — the regeneration reads
`index.html` and `concept-coverage.md`, which the rebase has already merged properly, so both
changes survive. It is only a way of refusing to hand-author a derived file.

**What makes this safe to rely on is that `check` compares BYTES, not source hashes.** A
hand-merged catalog whose `sourceHashes` block is still perfectly valid fails it, and so does a
dropped concept and a file with conflict markers still in it — all three are pinned in
`tests/knowledge-map-sync.test.cjs` with a regenerate-and-pass control after each, because a gate
that rejected everything would satisfy those cases without discriminating. It runs on every pull
request as an unconditional step of `readme-sync.yml`'s `check` job. It is **not** a *required*
check in GitHub's sense: `main` carries no branch protection (both `/branches/main/protection`
and `/rules/branches/main` answered cleanly and both say none) and `allow_auto_merge` is false,
so there is nothing for a required check to attach to. Making it required is a repository-settings
change and the maintainer's call.

**A GENERATOR can sweep another lane's work with no `git add` at all.** The staging rule is
about what you ADD; this is about what a tool READS. Every generator here derives a tracked
file in this repo from the sibling clones — and it reads whatever is on disk in those clones,
including a colleague's half-finished edit, then writes it into output you commit under your
own name. On 2026-09-29 a `catalog-evidence write` in the vocabulary lane pulled three labs'
in-progress derivations out of clones another lane was mid-edit in: `crypto-lab-export-grade`
(a new `src/data/attacks.ts`, a rewritten reference set, and an `AES@src/ui/app.ts:696` claim),
`crypto-lab-falcon-seal` and `crypto-lab-pq-families` (attack anchors shifted by edits above
them). That AES anchor did not survive the same session — `catalog-evidence verify` called it
stale, because the line had moved again underneath it. It was caught by diffing the generated
output card by card, which is luck, not a control. **A worktree does not help here**: the
worktree isolates *this* repo, and the swept bytes came from the *sibling* repos, which every
lane shares no matter where its checkout lives.

`tools/clone-source.js` is the fix, and every clone-reading tool goes through it. Each clone
gets `git status --porcelain` before it is read: a clean one is read from its working tree,
byte-identical to HEAD; a **dirty one is exported with `git archive HEAD`** and read from
there, so the derivation describes committed state and nothing else; one that cannot be
exported — an empty repository — is **refused by name** rather than read anyway. Untracked
files count as dirty on purpose, because the scanners walk directories and read a file nobody
has added exactly like a tracked one.

HEAD-reading rather than refusing, because refusing every dirty lab would shrink the generated
catalog whenever a colleague had a file open — a **discovered denominator**, the defect this
file keeps re-finding. Cost: about 10 seconds across 213 clones, plus one export per dirty
clone (three, the day it was written).

**The one thing it cannot prevent, it reports.** Status is cached per clone so a run describes
one snapshot, which leaves a real window: a generator takes about two and a half minutes and
another lane can start editing inside it. So every clone read as clean is re-asked at the end
of the run, and if any has since gone dirty the run prints **TORN SNAPSHOT** and exits
non-zero — the bytes are a mix of two states and the output must not be committed. Same rule
as `protection-census`: "could not look" is never "nothing there", and "the ground moved" is
never "the ground was still".

`node tools/clone-guard-proof.js` asserts all of it against throwaway repositories — that an
uncommitted edit, an untracked file and a deleted file each leave generated output unchanged,
that a **committed** change still moves it (the negative control, without which a guard that
returned a constant would pass), that an empty repository is refused, and that the torn-
snapshot detector fires only when a clone actually changes mid-run. 12 checks.

**A report of a change is evidence of intent, not of state.** Re-derive every claimed change
from the branch before it counts, exactly as `deploy-sync` re-derives what is served rather
than trusting a green check. A builder saying a parameter moved, an agent saying a file was
written, a commit message saying a value was raised — each is the author's side of the claim,
and each has been wrong in this repository. Read the tree.

**And re-derive it over the WHOLE tree.** On 2026-09-22 this rule was applied to a builder's
report and still reached the wrong answer: two of the three files that could have held the
change were read, the change was in the third, and a landed change was recorded in an audit as
never made. Deriving from part of a denominator is not deriving — it is inheritance wearing a
measurement's clothes, and it is the same defect as reading one protection endpoint and calling
a ruleset-protected branch unprotected. Search the whole tree for the value before reporting it
absent; the search costs nothing and the retraction does not.

**A lab change is not SHIPPED until `deploy-sync` says the lab is current and the served
bytes carry the change.** A green local run is not evidence, a push is not evidence, and a
green check on the commit is not evidence either — the check that matters may not have run.
`deploy` is gated on the browser gate in every lab, so a gate failure means the site keeps
serving the previous build with `main` quietly ahead of it, which is the exact state
`deploy-sync` exists to find and the one this file has described since 2026-08-20 without
anyone applying it to their own work.

On 2026-09-30 this lane reported `crypto-lab-adaptor-gate` complete — accent, favicon and a
sourced correction — on the strength of 127 unit and 116 browser tests passing locally. The
browser gate had failed on CI on that same commit and on every run after it, so none of it was
live, and the report stood for three hours. Two commands would have caught it:

```
node tools/deploy-sync.js check
curl -s <the lab's Pages URL>/assets/<its css> | grep -- '--accent'
```

Ask the served bytes for the thing you changed, not the workflow for its opinion. And note the
third state: a run can fail for reasons that are not the lab's — that one's deploy job later
reported *"The job was not started because it repeatedly failed to be acquired (5 attempts)"*,
a runner-allocation failure. Re-run it; do not fix anything.

**Re-running a Pages deploy: `gh run rerun <id>`, never `--failed`, and read the attempt
back from the API.** Two separate ways to re-run nothing at all, both met on 2026-11-05.

`--failed` re-runs only the failed jobs, so the `build` job does not run and does not
re-upload the `github-pages` artifact — and an artifact belongs to the attempt that
produced it. The deploy job on attempt 2 then fails with *"No artifacts named
'github-pages' were found for this workflow run"*, which reads as a lab defect and is the
re-run's own doing. Seen on `crypto-lab-dvd-scramble` and `crypto-lab-sm2-forge`; a full
re-run of the same run id fixed both.

And `gh run rerun` can print nothing, exit 0, and do nothing. Six were issued that way and
`run_attempt` was still 1 for every one of them. The exit code is not the evidence —

```
gh run rerun --repo systemslibrarian/<lab> <run-id>
gh api repos/systemslibrarian/<lab>/actions/runs/<run-id> --jq '"\(.run_attempt) \(.status)"'
```

— the attempt counter is. Do not count a re-run as issued until it increments. The same
reading applies to the loop that issues them: in zsh an unquoted `$var` is NOT word-split,
so `--repo .../crypto-lab-noise-pipe 42100449841` goes out as ONE argument and the call
404s. Pass the fields explicitly or use a function with `$1 $2`.

**Never pass `-q` or `2>/dev/null` to a command whose exit code you rely on — `git push`,
`gh`, any of them — and check every exit code.** This is a rule because it was broken
twice in one session after the paragraph above was written. Eleven `git push` calls were
issued as `git push -q origin <branch> 2>/dev/null`; eight returned
`remote: fatal error in commit_refs`, and because the output was discarded they read as
eleven successes. The eleven `gh pr create` calls that followed then failed with GraphQL
502s against branches that did not exist, which is the only reason it was noticed at all.

**A batch push is not done until each branch is confirmed on the remote:**

```sh
for s in <labs>; do
  git -C "$s" push -u origin "$br"; rc=$?
  n=$(git -C "$s" ls-remote --heads origin "$br" | wc -l)
  printf '%s push=%s on-remote=%s\n' "$s" "$rc" "$n"
done
```

`ls-remote` asks the remote what it has, which is the subject of the claim; the exit code
only says the command returned. That is the same distinction as `run_attempt` above and as
`deploy-sync` re-deriving the served bytes rather than trusting a green check: **ask the
thing you are claiming about.** A server-side error is usually transient — retry once,
read the output, and report whatever is still missing rather than assuming it landed.

**A pin reason names the files, and the file list is DERIVED.** Every entry in
`tools/catalog-reviewed.json` carries `range: "<from40>..<to40>"` — the span actually read —
and a `reason` that names every path under `src/` that `git diff --name-only` reports across
it. `catalog-evidence verify` fails on `NO-RANGE`, on a `range` that does not end at the
pinned `commit`, and on `REASON-INCOMPLETE` when a changed `src/` file is unnamed.

This is a check and not a habit because the habit failed. On 2026-11-05 a pin on
`crypto-lab-kem-trap` was written *"only the npm-minor-and-patch group bump moved; no file
under src/ changed"* — taken from the **commit subject** of a grouped Dependabot bump, while
the same range also rewrote a displayed attack note and the re-derivation it licensed added
an HPKE reference credit. Nothing could have caught it: the reason named no range, and no
checker opened one.

So: **never write a pin reason from a commit subject.** Run
`git diff --name-only <from>..<to>`, name what it prints, and leave the judgement — what the
change MEANS — to the prose in `note`, which is the part a tool cannot derive.

Its own denominator was the first thing to get wrong. Asking the question only where
`remote === review.commit` covered **37 of 119 pins**: every lab whose remote had moved by a
dependency bump went unchecked. The range is a property of the PIN, not of where the lab's
head happens to be, so it is now judged for every pin with a readable clone — 119 of 119 —
and a range the clone cannot diff is `RANGE-UNREADABLE`, a state rather than a pass.

**Labs with PER-PLATFORM visual baselines need the `-linux` set updated too.** A lab whose
snapshots are named `*-visual-darwin.png` and `*-visual-linux.png` keeps one baseline per
rendering environment, and `playwright test --update-snapshots` writes only the platform it is
run on. Updating on macOS leaves the `-linux` set holding the old render, and CI renders in
`mcr.microsoft.com/playwright:<pinned>` — so the gate fails on exactly the snapshots that were
"already updated".

Regenerating them locally is not a route worth trying: on Apple silicon that container runs
under QEMU, and emulated amd64 crashed `chrome-headless-shell` on all 13 tests with a core
dump each. **Take the render CI itself produced** — the failing run uploads `test-results/`,
which holds an `-actual.png` per failure — and then check it rather than trusting it. The two
checks that make that honest, both used on 2026-09-30:

- open each image and read it against the baseline it replaces, confirming the only difference
  is the one you intended;
- confirm the first attempt and the automatic retry produced BYTE-IDENTICAL images, which is
  what separates a deterministic render from a flaky one.

### Answering from a copy, and reporting the gap as a fact about the lab

Eight times now a checker here has answered from something near the question rather than the
thing the question is about, then published the difference as a finding. They were found
separately, given separate names, and are one defect. The next checker should be built with
this in mind rather than adding a fifth name to it.

| The checker read | It should have read | What it published |
|---|---|---|
| one protection endpoint, which 404s for a ruleset | both endpoints | `crypto-lab-privacy-pass` **unprotected**, through three drafts of a lane brief — while it carried the strictest branch in the fleet |
| the TypeScript in a lab whose crypto is Rust behind WASM | the lab's own implementation language | **implements nothing**, about source it never opened |
| a card's anchors with no clone on disk | the lab, or nothing | **file is gone**, per anchor, about files nobody looked at |
| `git rev-parse HEAD` in an unfetched clone | the lab's actual head | **eighteen stale reviews**, a re-review queue with nothing in it, while hiding the two that were real |
| `git diff <pin>..HEAD` in a `--depth 1` clone, where the pin is absent | whether the pinned commit is even present | **twenty-seven stale reviews** in the weekly job on 2026-10-01, and none from the same checkers on full clones |
| only a pin's `commit`, in `fleet.yml`'s pin fetch | every commit a pin names, both `range` endpoints included | **`RANGE-UNREADABLE`** for ten labs on 2026-11-07, with `fatal: Invalid revision range` in the log — about ranges that nothing had fetched. 91 of the 121 pins carry a start the step never asked for |
| `startsWith('src/')`, in the pin reason completeness check | a `src/` component anywhere, which is where five reviewed labs keep their source | **nothing at all** about `demos/<lab>/src/` and `crates/<crate>/src/` — so three reasons said "none under src/" over ranges that changed 29, 6 and 6 source files |
| workflows containing the literal `deploy-pages`, in `deploy-sync` | every publisher, as `gate-sync` already did | **nothing at all** about two labs, for three months, while both served a build from 2026-07-11 |
| a lab's own linked worktree, in `port-sync` | the clones, excluding second working copies | **a false collision** — `4357 crypto-lab-lane-porttest, crypto-lab-schnorr-forge`, a lab colliding with itself |
| a card's opening tag as `href="..."([^>]*)(>)`, in `lab-dates` and `level-sync` | the whole tag, however it is punctuated | **`card says no level`** about a card carrying two of them — a `>` inside `data-review-note` ended the tag early, both writers missed the attributes that really followed, and each added its own copy |
| Drive by ePrint NUMBER, and by terms lifted from the lab's own prose, in a library that names files by TITLE | the paper's own title, read off its ePrint landing page | **“absent from Drive”** about two papers that were both in it, one of them byte-identical by sha256 to a copy already sitting in `~/Downloads` |

**The eighth is now closed on both sides.** The READ moved to `card-reader.js` in
#125 and the WRITE was deliberately left on `CARD_HEAD`, because a bug in the
stamping path silently rewrites every card. Both now share one `stampTag()` over
the tag the reader bounded, and `CARD_HEAD` is gone from both files. **The real
catalog could not tell the fix from the bug** — none of its 232 cards has a `>`
in an attribute value, so the output is byte-identical either way — so
`tests/card-stamp.test.cjs` stamps a card whose tag contains `a > b` and **fails
2 of its 6 tests against the old writers**: the duplicate-attribute case and the
case where a date that can no longer be derived outlives the fact it came from.
The other four pass under both, and are kept so the two that discriminate are
visible as the two that discriminate.

**The ninth is the one shape that looking harder in the same place cannot fix: an
ABSENCE claim.** Every other row above published a wrong positive, and a second reader
can contradict one of those by opening the same subject. "This paper is not in the
library" is instead a claim about everywhere the library is not being looked, so it is
only ever as good as the set of searches behind it — and on 2026-11-06 that set was one
search by ePrint number plus one by words taken from the lab's own prose. Both missed,
and the round reported the papers absent. They were not: `CL3272` and `CL1969`, and the
second is byte-identical by sha256 to the `~/Downloads` copy it was being compared
against in that same round.

**Why a number search was guaranteed to miss, which is the part worth fixing.**
Canonical PDFs in that library are `CL<n> - <Title>.pdf`, one per paper, in the
`All Papers` folders. A `YYYY-NNNN.pdf` filename exists only in the upload INBOX, before
a batch is organised and renamed, and that folder's own `00-UPLOAD-INSTRUCTIONS.txt`
says to keep it limited to new uploads. **So an ePrint-number search looks in the one
place a filed paper is guaranteed not to be**, and it returns nothing however many times
it is run. There is no persistent number-named index to fall back on, and creating twins
there would break the library's own one-canonical-PDF-per-paper rule.

**So before reporting any paper as missing from Drive, run all three of these and list
each one with its result in the finding:**

1. **Search by exact title.** Take the title from the paper's own landing page —
   `eprint.iacr.org/YYYY/NNNN` answers 200 even while the PDF behind it sits behind a
   Cloudflare managed challenge — never from memory, never from the lab's prose.
2. **Search by ePrint number**, knowing it is expected to miss for an already-filed paper.
3. **If a local copy exists, compare sha256 or byte size** against whatever the title
   search returned, so "the same paper" is established rather than assumed.

A search by the lab's own vocabulary counts toward none of the three. The lab's prose
describes a paper; it does not identify it, and that substitution is what produced the
ninth row. An absence finding that does not list all three searches is not a finding —
it is the confident wrong answer this whole section is about.

**And never sweep for, or create, a number-named twin.** `YYYY-NNNN.pdf` names exist only
in transit through the upload inbox and are gone once a batch is filed under `CL<n>`, so
the master catalog is the number index and a twin sweep is unbounded by design. Two such
copies were filed into the inbox on 2026-11-06, were renamed `DUPLICATE of ...` by the
next organise pass, and were trashed after each was confirmed sha256-identical to its
canonical copy. Do not re-attempt either.

**An exit code means "could not look" only where THAT TOOL documents it as an
operational failure, and such a code is never reported as a finding.** `cmp`, `diff`,
`grep -q` and `shasum -c` really do use 0 same, 1 different, 2 trouble, so for those the
shorthand holds and a missing operand must not come back as "differs" — which is the slip
of 2026-11-06. It does not generalise, and the two tools this repository shells out to
most are the counterexamples:

- **git exits 128 for everything**: an absent object, an absent ref, a bad range, and a
  directory that is not a repository. `git cat-file -e <sha>^{commit}` returns 128 both
  for "this lab's history does not contain the pin", which IS a finding, and for "there is
  nothing here to ask", which is not. **So for git a non-zero exit never decides
  readability by itself.** Ask a separate readability question first — `rev-parse
  --git-dir` answers that one cleanly — and only inside a repository that answered does
  the second command's code mean present or absent. `hasCommitState` in
  `catalog-evidence.js` is the shape to copy. The version of it that skipped that step
  mapped 128 straight to could-not-look, turned every genuinely absent pin into
  `'unreadable'`, and switched a real finding class off in silence; the selftest caught
  it. `git show-ref --verify` is the one exception in our set, using 1 for an absent ref,
  and `sibling-labs.js` is right to rely on exactly that.
- **node exits 1 for a script that does not exist** — the same code a script that ran and
  failed uses. There is nothing in the code to read.
- **126 and 127 are the SHELL's answers**, not the program's: not executable, and not
  found. `npm run <script>` passes a 127 from inside the script straight through, so a
  127 only means "our npm is missing" if npm's presence was established separately.
- **124 from `timeout` is a third state again**: the command ran and did not finish, which
  is neither a finding about the subject nor a failure of the instrument.

The per-tool table, with a measured or man-page source for every row, is `EXIT_CODES` in
`tools/three-way.js`. Route comparisons and lookups through that module or
`tools/three-way.sh`, and record a read failure with `noteUnread` so it prints as a
COULD-NOT-LOOK row rather than removing the item from the count — a `catch { continue }`
inside a scan takes the item out of the numerator and the denominator at once, so the run
comes back clean and smaller with nothing saying so.


Each remedy is the same shape, and each is a STATE rather than a silence: `UNREAD`,
`NOT-SCANNED`, `UNREADABLE`, `CLONE-BEHIND`, `PIN-UNREADABLE`, `NO-REVIEW`. What makes them
work is not the name but the refusal underneath it — a checker that could not look reports
that it could not look, and is never permitted to express the gap as a negative finding about
the subject.

**`NO-REVIEW` is the newest, and it is the discovered-denominator defect found INSIDE the
checker built to report these.** `catalog-evidence verify` asked its per-card question inside
`if (review)`, so a card with no entry in `tools/catalog-reviewed.json` fell through with no
state, no line and no count: the queue's denominator was the PIN TABLE rather than the
catalog. Measured 2026-11-23: **123 of 264 carded labs** had never been reviewed and not one
of them appeared anywhere in the report, while the 141 with pins were reported on in detail.
Every other reader of that table has the same denominator — `pin-advance-clone-coverage`
loops `Object.entries(pins)`, `catalog-reference-review` requires the table — so the gap was
consistent across all of them, which is why nothing disagreed. It is the same severity as
`STALE-REVIEW`, on the rule that a lab never reviewed cannot stand better than one reviewed
and then moved, and it fails the run. `tests/catalog-review-denominator.test.cjs` asserts the
partition — every carded lab in exactly one state, the states summing to the card count —
because the defect was not a wrong count but a card belonging to no count at all.

It is deliberately **not** called `NEVER-REVIEWED`: `tools/corpus-freshness.js` already uses
that name for a corpus entry whose PROSE has never been checked against its lab, and two
subjects sharing one state name is how the second reader misses what the first one learned.
`NO-REVIEW` pairs with `NO-RANGE`, the other "the pin does not say" state in the same file.
Clearing one is a FIRST reading of that lab's source and a person's — never a pin written at
whatever commit the clone happens to hold, which would record a review nobody performed.

**The seventh is reached by following this file's own worktree instruction, one level
down.** `sibling-labs.js` was written because `git worktree add ../crypto-lab-lane-<name>`
in the CATALOG makes a 223rd lab; the same command inside a LAB repo makes a worktree
holding that lab's `playwright.config.ts`, with that lab's port. `port-sync` enumerated
siblings with its own regex rather than the shared enumerator, so it read the worktree as a
second lab and reported `4357 crypto-lab-lane-porttest, crypto-lab-schnorr-forge`. Proven
both ways on 2026-10-02: with the worktree the denominator was 205 and the collision count
10, without it 204 and 9. **So when one of these is fixed, fix it in the ONE place every
caller reads** — four checkers took the shared enumerator and a fifth kept its own copy,
which is the same lesson as `PAGES_PUBLISHERS` being copied instead of imported.

### An absence is not an exclusion, and only one of them was loud

`sibling-labs.js` was careful to NAME what it excluded, on the argument that a denominator
dropping quietly is the defect the census exists to make loud. It said nothing about the
denominator being **empty**. Measured 2026-10-02 by running each clone-reading checker from
a worktree outside the fleet root, where the clones are simply not there:

| checker | exit | what it printed |
|---|---|---|
| `port-sync` | **0** | `Labs with a Playwright config: 0`, then *"Every lab has its own port, pinned, with --strictPort"* |
| `theme-sync` | **0** | `Lab pages checked: 0`, then *"Every lab pins one theme, and none ships a toggle"* |
| `gate-sync` | **0** | `Labs gated by both a Pages deploy and a Dependabot auto-merge: 0` |
| `deploy-sync` | **0** | `Deploying labs checked: 0 (0 current, 0 stale, 0 pending)` |
| `dispatch-sync` | 1 | refused — disk says 0, the census pins 222 |
| `dispatch-comment-sync` | 1 | refused — *"the derivation saw 0 dispatch sites"* |

**Three of those four run in the daily job, which clones the siblings itself.** A clone
step that half fails therefore turns the fleet green while nothing is checked at all. The
two that refused are the two with a **declared** denominator, which is the argument for
`dispatch-census.json` demonstrated rather than asserted — so that denominator is now the
floor for all of them: `siblingLabs()` returns the clone count beside the labs, and
`fleetUnreadLine()` makes fewer clones than the census pins a **FLEET-UNREAD** failure.
Asserted both directions in `port-sync.js selftest` — 0 and pinned−1 must refuse, pinned
and pinned+1 must not — because a floor that always fired would be as useless as none.

**The worktree therefore belongs BESIDE the clones, not outside them.** Moving a lane
worktree somewhere tidier looks like the stronger fix for the row above and is the opposite:
every fleet checker resolves its root as this repo's parent, so from outside the fleet root
they see zero labs. Inside it, `sibling-labs.js` excludes the worktree and names it, and the
checkers still see the fleet. Keep using `../crypto-lab-lane-<name>`.

**The sixth one is the worst kind: a checker that reported nothing.** `deploy-sync` exists to
catch a lab serving a build older than its own `main`, and it kept a lab only if one of its
workflows mentioned the literal `deploy-pages`. The two labs then publishing with
`peaceiris/actions-gh-pages` were therefore not judged current, not judged stale, and not
counted — absent. Both were serving a build from 2026-07-11, and
`crypto-lab-dilithium-reject`'s live CSS was missing an accessibility fix its own `main` had
carried the whole time, measured at 204px of horizontal scroll against WCAG 1.4.10. `gate-sync`
had already learned those publishers on 2026-09-10 and `deploy-sync` had not, so **the fleet
contained the fix and the second checker never got it**. One definition is now exported and
imported rather than copied, and the skipped repositories are printed by name: a count of what
a checker recognised, with no list of what it did not, is the shape all six of these share.

The lab-side defect under it is new and has its own rule, `PUBLISH-UNSERVED`: Pages configured
for `build_type: workflow` serves ONLY an uploaded artifact, so a lab that publishes by pushing
a branch has a green run, a fresh branch, and a frozen site. **Everything else `deploy-sync`
asks is about the RUN, and the run was succeeding.** Note what the narrower version of that rule
cost: written symmetrically, it also failed `legacy` + artifact and accused `crypto-counsel`,
whose site updates perfectly because Pages builds the branch regardless. The directions are not
symmetric, and checking what the checker had read about the one lab it newly accused is what
caught it — the step above, applied to a rule I had just written.

**The fifth one is the fourth one again, in the other environment, and that is the lesson in
it.** The `rev-parse` case was fixed in the clones a person runs against; the same question
was still unanswerable in CI, where `fleet.yml` clones `--depth 1` and the pinned commit is
simply not there. `catch { return true }` then turned "this clone has no such commit" into
"a person must re-read this lab", twenty-seven times, in an issue a person was being asked to
act on. **So when one of these is fixed, ask where else the same question is asked** — the
local run and the scheduled run are different readers of the same checker, and only one of
them had been looked at.

Two things fall out of this that are easy to miss.

**The wrong answer is usually the confident one.** None of these four failed loudly. Each
produced a clean, specific, actionable-looking claim, and the third and fourth even told a
person exactly what to go and do about it — re-read eighteen labs, restore missing files.
A checker reading the wrong source does not go quiet; it goes wrong fluently.

**Ask what the checker is actually reading before asking whether it is right.** For each of
these the bug was one line: which endpoint, which file extension, which directory, which
`rev-parse`. The logic above it was sound in every case, which is why reviewing the logic
never found it. When a checker reports something surprising about a lab, check what it
opened before checking what it concluded — and when it reports something UNsurprising,
check anyway, because that is where the fourth one hid for as long as it did.

#### The first step, before reviewing any logic

When a checker is written, or an existing one changes what it reads: **print the source it
opened for ONE subject — the exact endpoint, path, ref or command — and confirm by hand
that it is the thing the checker claims to describe.** Do that before reading a line of its
logic.

It is one command and it would have caught all four. Printing `repos/{owner}/{repo}/branches/
{branch}/protection` next to "is this branch protected" shows immediately that a ruleset is
nowhere in it. Printing `../crypto-lab-silent-tally/src-ts/main.ts` next to "what does this
lab implement" shows a wrapper being read for a Rust implementation. Printing
`git -C ../crypto-lab-model-breach rev-parse HEAD` next to "has this lab moved since it was
reviewed" shows a local clone standing in for the lab.

Each of those reads wrong the moment it is set beside the question, and stays invisible for
as long as you only read the code around it. Reviewing logic tells you whether the checker
does what it says; printing the source tells you whether it is looking at the right thing,
and that is the failure this repository keeps having.

Every tracked runnable tool therefore declares its sources in a **`Reads:`** header line,
the way it already declares `Prevents:`, and `tools-sync` fails one that does not. The line
is for the reader doing this step: it says what to go and check.

**A lab that solved a problem in an unusual way is systematically invisible to a checker
built around the usual way.** This is the re-derive rule turned on the checker instead of
the claim, and it bites hardest where it is least expected: at the labs a sweep does NOT
name. `tools/test-invocation.js` looks for test files no workflow runs, and
`crypto-lab-padding-oracle` resolves only because the tool follows a hand-written harness
one hop into the repository. That harness exists *because* `node --test` once exited 0
having loaded none of its files and the gate passed with a log reading zero tests — so the
one lab in the fleet that had already fixed this exact class was the one the detector could
not see. It would have been reported as a finding, or as unreadable, on the strength of
having solved the problem.

The practice that follows: **when a sweep comes back near-empty, or one lab stands out as
the sole finding, check the labs that do not appear before trusting the one that does.** An
empty result is a claim about every lab, and the labs most likely to break a detector are
the ones that did something thoughtful. The same shape has now appeared as `peaceiris`
publishers invisible to `gate-sync`, a reusable-workflow call invisible to the gate
re-derivation in `dispatch-claims`, and a `node --import tsx --test` invocation invisible to
a pattern expecting `node --test`.

**A guard scoped to one lab can fail an entire pass, and the blockage publishes what it
was meant to prevent.** `catalog-evidence` refused to write evidence for a lab whose pinned
source review had gone stale, which is right: the pin records a person's reading, and
applying their recorded edits to source that has since changed is that judgement being
inherited rather than made. But the refusal was a `throw` inside the per-lab derivation, so
the first stale lab in CARD ORDER aborted the whole run and nothing was written for any
lab. Meanwhile the vocabulary had been narrowed to stop `Fiat-Shamir` matching Shamir
secret sharing, and five cards were still crediting labs with an algorithm they do not
implement. None of those five carried a pin. The correction sat blocked behind unrelated
labs waiting on a person, and the catalog published five false claims for as long as it
held.

The shape to look for: **a local safety check whose failure mode is global.** Refusing one
lab is a decision about that lab; refusing the pass is a decision about every other lab,
taken by accident. The writer now skips the labs the guard actually has a view on, leaves
their cards byte-identical, names them, and still exits non-zero — the pass completes and
the pressure survives. Worth checking wherever a per-item guard sits inside a fleet-wide
loop: `dispatch-comment-sync` refuses a block it cannot parse, `theme-sync` and `gate-sync`
fail a lab they cannot read. Each of those reports and continues, which is the behaviour to
copy.

The rule applies to anything a reader would take as measured: minutes, engine support, privacy
observations, run-specific verdicts, citation years, and reported changes. When a figure moves, say in the pull request
what changed to move it, because a number that has changed twice is the one a reader most needs
explained.

**A mutation that fails to apply is indistinguishable from a mutation nothing caught.**
Both look like a green run. On 2026-09-29, routing the dormant `verdict-harness` branches,
a spot-check meant to pin `dataset.tone` was pointed at a lab that does not use it: the
edit silently did not apply, the suite came back green, and the pair read exactly like
"the harness does not bite". The only thing that distinguished them was noticing the file
had not changed. **Before reading a green-then-red pair as evidence, confirm the source
diff is non-empty and the built bundle hash moved** — a mutation applied to a file the
build does not include is the same failure one step later, and it is quieter. This is
`§4.1c` turned on the person running it: the discipline assumes the mutation happened, and
nothing in a test report can tell you whether it did.

**A control must reproduce how the fleet actually LANDS work, not a generic version of
it.** This fleet merges with `gh pr merge --squash`, so the commit that reaches `main` is a
NEW commit with a new sha, authored by whoever merged, carrying the branch's messages
flattened into its body. A control built around the word "merged" -- or around a merge
commit with two parents, or around the branch tip surviving on `main` -- is testing a
workflow this repository does not have. The shapes that differ under squash and catch
people out: the branch's own commits are **not ancestors** of `main` afterwards (which is
what made a lane branched off a sibling lane show ~20 unrelated files, recorded above); a
trailer written once per commit appears **once per commit inside one squashed body**; and
the authorship a guard reads is the MERGER's, not the author's, so an authorship rule keyed
on `%ae` sees something different before and after the merge. `tools/review-record.js` is
the worked example: it judges the commits a pull request PROPOSES, on `pull_request` only,
precisely because the squash makes the post-merge commit a different object with different
authorship, and re-judging `main` would ask the wrong question about the wrong sha. When
you write a control over "what landed", write it over the squash.

**`git rev-list --stdin` ADDS every rev it reads unless each one is prefixed with `^`.**
There is no "exclude these" mode. `printf '%s\n' "$@" | git rev-list --stdin --count HEAD`
counts commits reachable from HEAD **or** from any listed rev, which is the opposite of the
usual intent and silently inflates every count built that way; the fix is `^`-prefixing
each one, or not using `--stdin` at all. Measured in
`~/repos/SP800-90B_EntropyAssessment` on 2026-11-21, one branch sha piped in four ways:

| form | count |
|---|---|
| `git rev-list --count master` | 713 |
| `printf '%s\n' <sha> \| git rev-list --stdin --count master` | **743** — thirty MORE |
| `printf '^%s\n' <sha> \| git rev-list --stdin --count master` | 18 |
| `git rev-list --count master --not <sha>` | 18 |

Note which way the error runs: the wrong form returns a LARGER number, so it never looks
like a failure. For the common question -- "what do I hold that no remote has" -- the
correct form needs no stdin and no loop:

```sh
git rev-list --count --all --not --remotes      # commits on any local ref, on no remote one
```

and that answer is only as good as the tracking refs it reads, which is the same defect as
counting from a stale ref. A `--fetch` that failed leaves those refs frozen, so verify them
against the live remote with `git ls-remote` -- read-only, no write to the repo -- before
reporting a number. Measured on 2026-11-21 in `~/repos/SP800-90B_EntropyAssessment`: 0
local-only commits, and the zero is a FINDING rather than a shrug because all 15 live
`origin` heads matched their tracking refs byte for byte. Without that second step the same
0 would have been unverified.

**A gate's SETUP helper must not assert product copy.** A shared `boot()` in `e2e/gate.ts`
runs before every test that imports it, so an assertion there fails all of them at once —
under whatever name those tests carry. On 2026-09-26 `crypto-lab-mceliece-gate` changed one
textarea's default string, in the same commit that corrected the lab's security claims after
the Weis structural-attack preprint. `gate.ts` still asserted the old sentence. Its `boot()`
threw, both axe runs failed, the build job failed, the deploy job was skipped, and
`deploy-sync` reported the lab stale. **The step that went red was called "Accessibility
gate", and four of its six a11y tests had passed.** For three days the live site went on
serving "the most battle-tested post-quantum proposal in existence" and three "strong choice"
recommendations, while main held the correction, and the one red thing in sight named the
wrong subject.

That is the cost: not that the assertion was wrong, but that **a copy change was reported as
an accessibility failure**, and the report was believed. A gate's setup should assert
STRUCTURE — the controls exist, the first branch is the one that ships, nothing is
`[hidden]` that should be visible. Assertions about what a string SAYS belong in
`e2e/claims.spec.ts`, where §4.1b already puts them and where a failure names copy as the
subject. A setup helper is the worst place in the repo to put a sentence, because it is the
place where the failure is furthest from its cause.

**83 of the 184 labs with an `e2e/gate.ts` assert product copy inside its SETUP helper**
(re-derived 2026-10-20; this read "77 of 167, surveyed 2026-09-29", and both numbers had
moved). 132 assert prose somewhere in the file; the 83 are the ones where it sits in the
shared `boot()`, which is the hazard — an assertion there fails every test that imports
it. A broader probe counting any `toContainText`/`toHaveText` gives 152 and is NOT this
measure; the three numbers answer three different questions. Validated against the
incident rather than trusted: `crypto-lab-mceliece-gate` is flagged with 3, its first
sample being `'Public key generated: 261,120 bytes.'`. That is a standing hazard rather than a bug list:
every one of those labs will, on some future copy edit, report a red gate under a name that
has nothing to do with what changed. Move the assertion when you next touch the lab; do not
sweep all 77, because each is a judgement about which assertions are structural and which are
copy, and a sweep would make that judgement 77 times without reading any of them.

The same shape reaches the report that reads those runs. `deploy-sync` used to end with one
sentence for every stale lab — *"usually an auto-merge landed a bump and no deploy followed
it"* — which was wrong for all five stale labs on 2026-09-29: each had a deploy that fired
and FAILED. It now derives the cause per lab and names the failing job and step, because
"fired and failed in a gate step" and "never fired" have opposite remedies and the guess sent
you to the one that re-runs the same failure.

---

## Standing rules for concurrent sessions

These were set on 2026-11-16 after a night of fleet-wide passes. Each one is here because it
was violated and the violation produced a wrong result that looked right.

**One task per repo at a time. Never run two tasks over overlapping repos when one changes a
file the other reads.** A 28-commit dependency reset was run across the fleet while shell-fix
workers were mid-flight in the same repos. Two of those workers' `npm test` runs exited 0
having executed nothing at all, because the reset had moved `node_modules` out from under
them. Both were recorded as passes before the overlap was spotted. Disjoint repo lists per
worker, and a read-only sweep may overlap a writer but a writer may never overlap a writer.

**Evidence comes from output, not exit status. A green exit with no test counts is NOT RUN.**
This is the same incident from the other side: the exit status was 0 and the suites were
never executed. Require a counts line or named test lines from every harness, and quote it.
The same applies to CI: a green tick is not evidence that the gate ran. Gates that are
`workflow_call`-only, or carry `branches-ignore: [main]`, have zero runs of their own and
will show nothing while appearing fine.

**Run every verification harness under bash, not zsh. Where a list has to split into words,
use an array.** zsh aborts the whole command on an unmatched glob: a classification sweep
reported "263 no_test" and the figure was entirely void. zsh also does not word-split
unquoted parameter expansions, so `grep $INCLUDE_FLAGS` and `grep $REPOS` silently returned
zero hits on three separate occasions and each time the zero was read as a clean result.
Use `#!/usr/bin/env bash` or `bash -c`, and `mapfile -t` into an array. Write the checker to
a file rather than composing it as a nested one-liner; quoting errors in ad-hoc one-liners
cost more time than the checks did.

**Classify per file, not per repo.** A classifier that matched across every file in a repo
reported "0 broken / 73 fixed" when 37 were in fact broken. One verdict per file, then
aggregate.

**A premise in a brief is a hypothesis. Verify it before acting at scale.** Five times in one
night a stated premise was wrong and would have driven a large edit: "60 labs have unwired
build scripts" was 1 (three separate false-negative classes); an audit concluding a test
needed a timeout was wrong because the line already carried `120_000`; a claim of "8
genuinely absent binaries" was refuted by both halves of the drift check; a nist.gov URL was
reported missing after probing the month index rather than the article; and a hash-change
header bug reported against one lab did not exist there at all — that repo contains no `seed`
token, no `hashchange` listener, and renders its header from state. Check the premise in the
code, then act.

**Size a timeout from the machine being protected, not from the one you are on.** Take each
test's duration from the last five green runs on `main` and use the MAX, not the mean. Size
at 2x the larger of the local max and the CI max, and cite both figures, the run IDs, and
which one governed. A test with no CI timing is scaled by the LARGEST CI/local ratio observed
across tests that have both, with the spread reported — the measured spread was 1.37 / 1.68 /
2.72, so there is no uniform factor to apply. If a test's CI max exceeds 3x its local max,
list it separately rather than raising its timeout: that gap is a finding, not a margin.
Measure from an idle machine, because CI runs on a quiet runner. Do not run parallel workers
while local timing is the evidence being collected.

**TIMING MEASUREMENTS WAIT UNTIL THE FLEET IS IDLE.** This is the same rule from the other
side, and it is stated separately because it was broken while the rule above was already
written down. A timeout change in `crypto-lab-glass-box` was verified locally at load average
20.3 rising to 30.3, with six sibling Playwright batches running: 12 of 36 tests timed out and
ZERO assertions failed. `compiled-in` measured 34498 ms under that load against 10703 ms on a
quiet machine and 12440 ms on the CI runner — a 3x inflation that says nothing about the limit
being tested. Seven tests the change did not touch also timed out at the 5000 ms default, which
looked like a finding and was an artefact. If a measurement is the deliverable, either wait for
the fleet to go quiet or take the figure from CI; a loaded local run is not evidence, and a
loaded local FAILURE is not a defect.

**The rule for pass/fail under load is ASYMMETRIC, and this file said otherwise until
2026-11-19.** It read "Gate runs for pass/fail are fine under load — only durations are
poisoned by it", which contradicts the paragraph it closed: twelve tests above timed out at
the 5000 ms default under load with zero assertions failing, and a timed-out test reports as
a FAILURE, not as a slow pass. The honest form:

- **A pass under load is still a pass.** Load cannot invent a satisfied assertion.
- **A failure under load is not a finding until it reproduces on a quiet machine or in CI.**
  Record it as unclassified, not as a defect in the lab.

Measured on 2026-11-18, rolling the identity guard into 147 labs two gates at a time. Three
labs failed in the sweep and every one of them passed alone on the same commit:

| lab | what the sweep reported | quiet re-run |
|---|---|---|
| `crypto-lab-search-vault` | `expect(locator).toBeDisabled()` | 51 passed |
| `crypto-lab-ring-sign` | `expect(received).toBe(expected)` | 18 passed |
| `crypto-lab-tls-handshake` | never established — see below | 37 passed |

All three were reported upward as real assertion failures first, and `search-vault` was
reported as evidence that the guard itself broke a timing-sensitive assertion. It does not:
the lab passes WITH the guard when nothing else is running. `tls-handshake` is worse and is
the reason the driver gets a rule of its own — its recorded cause was
`✓ 25 … [verdict:handshake-gate] failed full ha…`, a PASSING test whose title contains the
word "failed", matched by a `grep -m1 -E 'Error:|failed'` over the run output. The real
assertion was never established, because the next run was green.

**So a sweep that runs gates in parallel re-runs its failures ALONE before reporting them**,
and quotes the counts line from the solo run. A driver that reports a parallel failure
directly is reporting its own contention as the subject's defect — three times out of three
here. The retry-on-contention list (`ERR_CONNECTION_REFUSED`, `webServer` timeout,
`browserContext.close: ENOENT`, OOM) does not cover this: none of those strings appears when
a `toBeDisabled` loses a 5-second race, so the shapes that need the solo re-run are exactly
the ones the retry rule lets through.

**Stage by explicit path.** `git status` and `git diff` before every commit; stage only files
you changed yourself, by path; never `git add -A` or `git add .`. Never stash, reset, checkout
or clean away a change you did not make — if a file you need is already modified, stop and
report. Fetch before every push; if the remote moved, rebase only your own unpushed commits
and push fast-forward. Never amend or force-push a pushed commit.

**Never kill processes by pattern on a shared machine.** No `pkill`, `killall`, or
`kill $(pgrep -f …)`: this machine runs several sessions and a pattern that looks specific
is not. A `pkill -f playwright` took out sibling workers' browsers mid-run, and what their
logs then showed was a PARTIAL GREEN — suites that had passed everything up to the moment
they were killed, with no failure to read. Kill only by explicit PID, after walking the
ancestry (`ps -o ppid=,command= -p <pid>`) to confirm the process is orphaned or yours.

**Each worker uses its own scratch subdirectory, and never another's.** Shared scratch paths
collide silently: two workers writing one path produced a mixed tree that each read back as
its own, and `wire.py` was lost when the second worker's write replaced it. Derive the path
from something unique to the worker and keep every temporary file under it.

**A fleet sweep that writes or copies files into a lab runs that lab's own formatter on the
touched files before committing** -- its `format` or `lint:fix` script, else
`npx prettier --write` if Prettier is a dependency. A lab with no formatter gets the file
as-is, and NEVER add a formatter to a lab just to satisfy this rule. Measured 2026-11-17:
the accessible-name rollout copied one canonical `e2e/control-names.ts` into 241 labs
without formatting it, and the file is byte-identical in all of them. 229 of those labs have
no Prettier, so nothing checked; the 12 that do run it went red, and 11 sat with a skipped
deploy behind a failing Format step until they were formatted one lab at a time. The
canonical copy itself lives in `crypto-lab-schnorr-forge`, which has no formatter either --
which is why it was never formatted at source. Formatted copies are NOT expected to match
byte for byte: per-lab `.prettierrc` differs, and `crypto-lab-blind-oracle` pins
`semi: false`, so its copy correctly loses 44 semicolons the others keep.

**axe is not the whole oracle, and one of its rules has a hole worth knowing.** axe's `label`
rule runs a chain of checks whose last link is `placeholder`: a control carrying
`placeholder="Search papers"` and nothing else passes `label` outright. A deliberate negative
control that deleted an `aria-label` from a search box therefore left a gate GREEN. Gates now
carry `control-names.ts`, which requires a name from `aria-labelledby`, `aria-label`, a
`label[for]` or a wrapping `<label>`, and rejects a placeholder or a title standing alone.
When a gate needs to prove it bites, run the negative control and read the log: in the proving
run, every assertion ahead of the new one — axe's `label` rule included — passed.

**A LAB'S ORDINARY GATE IS NOT SKIPPABLE. Never add a reviewed-release path to a workflow.**
Set on 2026-11-30. The banned shapes are the flag names `REVIEWED_FIX` and
`REVIEWED_PRESENTATION`, the reusable-workflow input `classroom_release`, and any condition
on `github.event.before` — a bare push-range commit pin is the same mechanism without a
name. Also banned: selecting a scalar by one of those flags (`node-version: ${{ FLAG && '24'
|| '22' }}`), testing one in shell (`if [ "$REVIEWED_FIX" = "true" ]`), and `[skip ci]` in
workflow logic. The point of each is to swap the unit, accessibility and mutation suites for
a narrower substitute on one push, which makes a green Pages run mean nothing, and the
substitute is exactly what review needs to see. Publish a correction by pushing it and
letting the ordinary gate run; if the gate is wrong, fix the gate.

**GREP THE CHECKOUT, NOT THE CLONE ON YOUR DISK — this rule's own evidence was wrong for a
whole pass because of it.** A sweep on 2026-11-30 removed every such path from the labs it
could see, then a second pass found 41 more and that was reported as "41 labs regained a pin
within hours", with the self-expiring SHA offered as the mechanism. It was not. Checked
commit by commit afterwards, all 41 had **no pin in the local tree and a pin upstream** at
the first pass, and 32 of the 41 pins had been committed on 28–29 November, before either
pass ran. Pass 1 greped working trees last fetched on 19 November, so it was reading an
eleven-day-old copy of the thing it was auditing; the fetch between the passes revealed the
pins rather than the publisher re-adding them. Worse, the error was self-sealing: only labs a
pass selected were then fetched, so a lab whose pin was invisible was never selected and
never fetched, and **19 labs were still carrying a live bypass on `main` after the sweep
reported the fleet clean**. Fetch first, or grep `origin/main` — `git grep <pattern>
origin/main -- .github/workflows`. No conclusion about a remote repository may rest on an
unfetched working tree.

**The guard is still worth having, on its own merits rather than that story.** The pins are
hand-authored per lab, direct to `main`, no PR, under a "Publish the checksum-verified lesson
correction" subject family; there is no generator file in any repo to delete, so this
paragraph and the CI step are the whole of the source-level fix. Each lab's gate job carries a
`No reviewed-release bypass in any workflow` step, placed before `npm ci`, which greps
`.github/workflows` and fails the job — and it runs against the checkout, so unlike the sweep
it cannot be fooled by a stale copy. It was proved to bite on a throwaway branch of
`crypto-lab-dp-noise`: re-adding one pin failed the step and skipped all nine gates behind it
(run 46574791988). Each grep pattern brackets its first character (`[R]EVIEWED_FIX`) so the
step cannot match its own source — the first version did not, and failed against itself.

---

## Audit closure

**Done means: every catalog row is either verified or named in the refusal queue, all
checkers exit 0, and a snapshot is recorded.** Snapshot 21 meets this -- `f5e255ac`, hub
`7e614fee`, 252 labs, 1,625 anchors, 0 anchor failures, `duplicate: false`,
`mismatches: []`, 292 findings, read back and finished clean. **The catalog audit is
closed as of that snapshot.**

Not snapshot 20. Snapshot 20 completed and is degraded: a session drained the GitHub
core quota that the collector shares, the pass hit `51 of the hourly core limit remain`
mid-collect, and it recorded `Tracked tree unreadable at 4e9213461af9` as evidence --
781 findings against snapshot 19's 287. The run exited 0 throughout, which is exactly
why the number rather than the exit status is what says whether a snapshot certifies.
**Counts are taken from CI runs, not local runs: local clones lag CI, so a local count
reads the fleet as it was when the clones were last fetched.** The same measurement gave
`131 / 0 / 106 / 12 / 1 / 0` locally and `2 / 129 / 106 / 12 / 1 / 0` in CI on the same
day -- identical refusal buckets, a different current/writable split, because 129 maps
had moved past their recorded commit in the labs and not yet in the clones on disk.

**Only one class of finding reopens work immediately: a card that shows a reader a false
claim** -- a credited primitive that is not in the lab, or an implemented one that is
missing. Fix that card, nothing else. `crypto-lab-threshold-decrypt` was the last one:
its card implemented "Pedersen commitment" on the strength of the type name
`ChaumPedersenChecks`, which is a different construction.

**Everything else is an issue, not a round.** Anchor quality, docblock-versus-
implementation lines, matcher edge cases, tooling and workflow defects, summary
formatting. File it with evidence, label it `audit-backlog`, do not fix in-line.

**The refusal queue is an accepted, visible known-open list. Its size is not a blocker.**
119 of the 250 exhibit maps sit in it -- 106 whose anchored source moved, 12 whose
unanchored panel source moved under a complete scope, 1 held by the owner -- and the
weekly run prints all of them. A queue that is named is not a failure.

**Rules are frozen.** No new checkers, rule classes, or mutation tests on the audit
tooling unless an `audit-backlog` issue asks for one.

**Backlog is worked in one timeboxed batch per pin advance: one session, one PR, one
snapshot.** Whatever does not fit stays in the backlog.


## Architecture docs

docs/ explains how each subsystem works. When a change alters how a subsystem documented there behaves, update its docs/ file in the same commit. When you explain a subsystem that has no doc yet, add one.

## Conventions

- No backend, no accounts — every demo is browser-only.
- One concept per demo. Don't bundle.
- Demos link to their own GitHub Pages site (`https://systemslibrarian.github.io/crypto-lab-<slug>/`), not the source repo. Source lives at `https://github.com/systemslibrarian/crypto-lab-<slug>`.
- No emojis in markdown or HTML unless the user explicitly asks for them.
- There is no featured strip. It was removed on 2026-10-05: the picks were an editorial rotation that was not ordered by level, three of its last four were Advanced, and the learning paths now do the where-to-start job on the page body. Every card is a `.project-card` in its curriculum section, so the catalog starts with Foundations.
- Per-demo build/teach/look/a11y standard: see `audits/_MASTER-TEMPLATE.md`. It governs how a demo repo is built; this file governs the catalog.

---

## Self-check

After adding a demo, run this to verify nothing is orphaned:

```bash
node -e "
const fs=require('fs');
const html=fs.readFileSync('index.html','utf8');
const titles=[];
const re=/class=\"(?:feature|project)-title\">([^<]+)</g;
let m;while((m=re.exec(html))!==null)titles.push(m[1].trim());
const idx=html.indexOf('var TITLE_TO_SECTION = {');
const end=html.indexOf('};',idx);
const block=html.slice(idx+'var TITLE_TO_SECTION = '.length,end+1);
const mapped=Object.keys(eval('('+block+')'));
console.log('HTML titles:',titles.length,'| Mapped:',mapped.length);
console.log('Mapped but not in HTML:',JSON.stringify(mapped.filter(t=>!titles.includes(t))));
console.log('In HTML but not mapped:',JSON.stringify(titles.filter(t=>!mapped.includes(t))));
const pIdx=html.indexOf('var LEARNING_PATHS = [');
const pEnd=html.indexOf('];',pIdx);
const paths=eval('('+html.slice(pIdx+'var LEARNING_PATHS = '.length,pEnd+1)+')');
const orphans=[];paths.forEach(p=>p.steps.forEach(s=>{if(!s.wip&&!titles.includes(s.title))orphans.push({path:p.id,title:s.title});}));
console.log('Orphan path step titles:',JSON.stringify(orphans));
"
```

A clean run prints empty arrays for the three checks.

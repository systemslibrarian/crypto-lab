# Fleet checkers: the incident behind each one

`CLAUDE.md` says what each checker guards and what you must not undo.
`docs/maintenance-coverage.md` says what each one establishes and where its reach
ends. This file is the third thing: the measurement or the failure that made each
rule necessary, kept because a rule whose reason is lost is a rule someone
reasonably deletes.

Every count here is the reading taken on the date beside it. **Re-derive any
figure you intend to act on** — "the only lab with X" is exactly the claim that
earns an exception permanent protection, and exactly the one most likely to be
inherited without checking.

---

## `protection-census` — asking both endpoints, and the token that let it run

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


---

## `fleet-check` — the four deliberate choices, and the one that was reversed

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


---

## `gate-sync` and `deploy-sync` — the publisher set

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


---

## `lab-dates` — why "updated" is defined by exclusion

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


---

## `dispatch-comment-sync` and `dispatch-claims` — one wording, bound to the facts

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


---

## `depth-audit` — the rubric, and the dimension that could not discriminate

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


---

## Two counts that were stale in this file, and how

**"Nine checkers run daily" said five until 2026-09-27**, when a depth audit asked
whether the manual-versus-scheduled count was stale. It was, and by the additions made
in this repository. The generated table in `README.md` was right throughout, which is
the argument for generating it.

**The dispatch mutation set's baseline control fired on 2026-10-15**, and until it did,
the fleet mutations and R1 were proving nothing at all. `sibling-labs.js`'s
canonical-identity rule keeps only a repository SOURCE, the mutation fixtures were bare
directory trees, and a fixture that cannot be enumerated is not a smaller fleet but NO
fleet — the baseline read `{labs:0, autoMergeJobs:0, dispatchSites:0}` and all four
mutations reported "no failures at all — the lab vanished in silence". 14 of 71 checks.
`git init` on the fixture is the fix, deliberately through the production discovery rule
rather than by loosening it. Without the baseline assertion this would have read as eight
green mutations.

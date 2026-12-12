# Crypto Lab — complete the Python Challenge rollout, with Further reading and a literature accuracy pass in every lab

**Rollout instruction, revised December 10, 2026; cadence amended December 11, 2026; workflow constraint amended December 12, 2026**

## December 12 workflow-file amendment

Do not modify `.github/workflows/*` in any lab commit. This prohibition includes temporary edits that would later be restored. Workflow files may be inspected and their existing behavior may be tested, but if the rollout appears to require a workflow change, stop that lab at the affected gate and record a blocker with the exact file, required change and decision needed. Do not edit around, weaken or silently bypass the workflow requirement. Concurrent upstream workflow changes may be reconciled as observed repository history, but this rollout must not author, amend or revert them.

## December 11 cadence amendment

This amendment changes execution cadence without lowering the literature, accuracy, runtime-safety, deployment or live-verification standards below. It overrides the earlier per-lab mutation, research, push and bookkeeping cadence where they conflict.

1. Every coverage-map row has an explicit risk tier. Tier A contains signature, forgery and key-recovery labs plus any lab whose probability, bound or security claim could be misused; it retains full treatment and per-condition mutations. Tier B contains the remaining Challenge labs; it requires unit tests, the Python kit, browser tests, one accessibility configuration and one mutation of the oracle's win/lose check. Tier C is exactly the 58 no-Challenge labs and receives Further reading plus the Accuracy pass only.
2. The Challenge panel, Worker runner, timeout recovery, sharing, accessibility behavior and Further reading renderer are shared modules, tested and mutation-checked once. A lab supplies only its game contract, oracle, fixtures and reading data. A lab-specific regression in shared integration still requires an owning test, but it does not repeat the shared module's complete mutation matrix.
3. Research and accuracy work proceeds by category in batches of about ten labs. The selected literature, DOI checks, findings and blockers are recorded before implementation. DOI metadata is checked in one batch script against the Crossref API; non-Crossref registrars and genuine no-DOI sources retain their explicit official verification path.
4. Each lab keeps its own clean commit. Labs are pushed to `main` once per batch, Pages is awaited once per batch and one scripted live pass verifies every batch page and its base-path assets.
5. Hub map/checker/teaching/progress/findings and crypto-counsel bookkeeping is updated once per batch.
6. Batch reports list completed labs and tiers, discrepancies fixed/blocked/no-change, tests added and live URLs verified.

The committed tier map is conservative: a Tier B lab is promoted to A if batch research finds a qualifying probability, bound or security-sensitive claim. Demotion from A requires an explicit map review; it is never used to make a failing gate disappear.

## Goal and execution contract

Students write their own attack or answer in **Python**, run it against the lab’s toy construction, and see the measured result. Every Challenge uses the same name, entry point, placement, shared panel, and interaction rules. Hidden Bit and MAC Race are the reference implementations. The hub’s Master Template remains binding, with the specific additions and clarifications authorized below.

Every lab — including link-only labs and labs assigned no Challenge — also gets a visible **Further reading** section: the papers its exhibits teach from or answer, chosen from the Crypto Papers library’s Master Catalog, read before citing, and linked by verified DOI. Hidden Bit and MAC Race are also the reference implementations for this section; both are live.

The library of 50,000+ papers exists to make the labs **more accurate**, not only better cited. So every paper read for Further reading is also used to check the lab’s own claims, and every discrepancy is recorded and either corrected or escalated (see “Accuracy pass from the papers read”).

Implement the **entire reconciled coverage map**. This is an execution request, not a request for a plan, sample, or only the first batches. Continue through all eligible entries without asking whether to begin another lab or batch. Give initial findings and batch reports as interim updates, then continue in the same active run. A report is not an approval checkpoint.

The commits, pushes, deployments, and documentation changes described here are authorized. Commit and push directly to `main` in each repository. Create no branches or PRs. If you accidentally create a branch, remove only that branch after safely preserving the intended work; never delete somebody else’s branch or unrelated changes.

Keep implementation sequential: one lab writer and one hub writer, with no concurrent repository mutations. Assistants may investigate sources or review independent material in parallel, but must return findings to the implementing agent. Check for existing working-tree changes or another writer before editing. Coordinate around existing work; do not disable scheduled automations without authorization.

Complete each lab’s build, tests, push, deployment, and live verification before implementing the next, except for the isolated-blocker procedure below. Never weaken an acceptance gate to improve throughput. Do not claim execution continues after an active session ends, or promise automatic resumption that the environment does not provide.

## Read first and establish the current baseline

Before modifying any lab, read the current versions of these files and instructions:

1. Applicable `AGENTS.md` files and existing repository instructions.
2. Hub `audits/_MASTER-TEMPLATE.md`, the binding template. It overrides an older lab-local `CRYPTO-LAB-TEMPLATE.md` copy.
3. Hub-root `CLAUDE.md`, which governs catalog maintenance and takes precedence where its maintenance rules touch the template.
4. `audits/kickoff.md` and `audits/brief-authoring.md`, if present.
5. `docs/challenge-coverage.md` on current `main`, the coverage and ordering plan.
6. The six reference implementations end to end: Hidden Bit, MAC Race, AES Modes, Nonce Collision, Format Ward, and Salamander.
7. The Further reading reference implementation: Hidden Bit `src/game/lecture/reading.ts`, `reading.test.ts`, `e2e/reading.spec.ts`, the `#lecture-reading` section and its README “Primary Sources” list; MAC Race `src/challenge/lecture/reading.ts`, `reading.test.ts`, `e2e/reading.spec.ts`, its `#lecture-reading` section and README “Primary Sources”; and the shared worksheet renderer in `crypto-lab-hidden-bit` (from commit `5e4c197` on), which prints each DOI and closes with a Further reading list.
8. In the Master Catalog (“00 - Master Catalog - All Crypto Papers”, Google Drive): the “Start Here” and “AI Filing Rules” tabs, the “Unit Needs” tab (each lab’s unfilled needs, e.g. `need_origin`, `need_break`, `need_update`, `need_vectors`, and what it already cites), the “Review Map - Crypto Lab” tab, and the “Review Findings” tab.

Apply this prompt’s explicit changes while respecting all other binding requirements. Identify actual conflicts instead of inventing exceptions or treating every routine implementation choice as a reason to ask permission.

The coverage document was already present on hub `main` during the initial December 10 review. Inspect current state before acting. Only recover it from PR #547 if still necessary. Close that PR only if it remains open and its intended coverage-plan content is accounted for on `main`; preserve unrelated work and do not merge an unrelated change merely to obtain the file.

Reconcile the map against the current catalog and inspect each repository’s current `main`. An initial review found 269 map rows: 26 `GAME-DISTINGUISH`, 118 `GAME-SEARCH`, 22 `CONSTRUCT`, 45 `SCENARIO`, and 58 `NONE`. Overlap fields suggested 43 link candidates among non-`NONE` entries; another 22 overlap notes belonged to `NONE` entries. These are inspection clues, not an approved final census. Review ownership explicitly; do not turn every overlap note into a link-only assignment. The provisional allocation was 168 own Challenges, 43 link-only labs, and 58 without Challenges, subject to reconciliation.

The map also recorded 19 existing implementations, which must be inspected and verified rather than presumed compliant or rebuilt. These include the initial six; OTP Vault, Vigenère Break, Enclave Breach, ECDSA Forge, Commit Gate, and Next Number; Babel Hash, Curve Lens, ChaCha20 Stream, Bcrypt Forge, DC-net, and Patron Shield; and Educational RSA. A map note is not evidence of a passing live deployment.

Add two columns to the map, each with its own state for every row (all 269, including `NONE` and link-only): **Further reading** and **Accuracy pass** — planned, in-progress, blocked, or completed. Hidden Bit and MAC Race start Further reading as completed-pending-recheck: their sections are live but must still be migrated to the shared renderer and rechecked; their Accuracy pass is planned.

Record authoritative counts, stable lab identifiers, ownership, implementation status, and the exact map revision. Resolve search/map descriptions such as “find” into one of the five UI kinds according to the actual game; do not invent a sixth “Find” badge. Never assert a count or “no other lab does X” without searching the current catalog and relevant repositories. Write a one-paragraph summary of the reference pattern and actual differences, then begin implementation.

## Step 0 — establish the shared Challenge and Further reading standard

### A. Add §2.1 and §2.2 to the Master Template

Write a new section, **“§2.1 Challenge panel,”** in `audits/_MASTER-TEMPLATE.md`, and commit it to hub `main` before migrating lab panels. Include these rules:

- **Name:** “Challenge” everywhere: heading, tab, navigation, and links. Replace “Student adversary” and “Attack challenge.”
- **Anchor:** `id="challenge"`. Preserve previously published `#student-adversary` and `#attack-challenge` links with a small redirect to `#challenge`. Both old and new deep links must activate the correct tab and, where applicable, the full-lab view before revealing the panel.
- **Entry:** a slim callout directly below the unchanged hero: “🎯 Challenge — write your own attack in Python and measure it →”, linking to `#challenge`. Add “Challenge” last in any in-page navigation or tabs. Make it reachable from both Demo and Full-lab views.
- **Placement:** last tab for tabbed labs; otherwise the final exhibit section after existing exhibits and before the footer.
- **Panel order:** title row (“Challenge” · kind badge · level badge) → one-sentence goal → plain-language introduction of 2–4 sentences → collapsible Python quick reference → editor with starter → trials N and Run → result/status region → Show solution disclosure → Share my solution → Download the Python kit.
- **Kind badges:** exactly Distinguish, Forge, Recover, Predict, and Build. Distinguish means guessing a hidden bit; Recover identifies a key, plaintext, or secret; Predict means predict, run, and explain; Build produces an input checked against the stated condition. Record the chosen kind in the map.
- **Appearance:** use each lab’s theme variables and `--accent`. Shared labels, order, accessibility behavior, and controls are consistent. Lab-specific goals, instructions, oracle details, and mathematically appropriate result labels remain configurable.
- **Narrow exceptions:** AES Modes, Nonce Collision, Format Ward, and Salamander retain their existing JS toggle, placed immediately above the editor after the quick reference, with Python selected by default. Hidden Bit and MAC Race retain worksheet links immediately after the Python-kit link. These exceptions occupy fixed positions; do not create other panel variants.
- **Result lifecycle:** an actual code or parameter change retires the result, explains that it is stale, and names Run. Re-selecting the same value or receiving an unchanged input event does **not** retire a fresh result. A deliberate new Run with unchanged code and N performs a fresh experiment with fresh randomness and a new run identifier. A duplicate submission while that run is already active is ignored. This clarifies the template’s no-op guard; it must not prevent repeated experiments.

In the same commit, write **“§2.2 Further reading,”** with these rules:

- **Every lab has one**, whether it owns a Challenge, is link-only, or has no Challenge.
- **Visible without interaction:** a page section after the last exhibit (and after the Challenge, where there is one) and before the footer, not collapsed, reachable in both Demo and Full-lab views. Place it outside `<main>`: labs whose tests audit `<main>` for unmarked measurements read any decimal fraction as a measurement, and every DOI contains one. Heading “Further reading”, then one sentence saying what the list is for. Do not hide it behind a selected exercise; Hidden Bit first showed its papers only on individual exercise cards and the owner could not find them.
- **Each entry:** the exhibit(s) or exercise(s) it supports, then a full citation — authors exactly as Crossref records them (initials where Crossref gives only initials), title, venue, year, pages — and the DOI as visible `doi:…` link text to `https://doi.org/…`. A paper with genuinely no DOI (ePrint-only, RFC, NIST publication) uses its stable official URL and says so. Never invent or guess a DOI.
- **Size:** usually 3–10 entries, only papers the lab actually teaches from or that its exhibits answer, ordered by exhibit. No padding to reach a count.
- **One data module per lab** holds each paper’s DOI, citation, short label, Master Catalog Paper ID, Crossref check date, and a per-exhibit “what to look for” sentence. The page section, any exhibit or Challenge card notes, worksheets, and the README all render from it; nothing is hand-copied. Where a card cites a paper, its note says what to look for and links by DOI. If the card sits in an audited result region, the DOI appears only in the link, not in the note prose.
- **README:** the lab’s existing sources section (or a new “Primary Sources”) lists the same papers by exhibit. Do not delete previously verified citations.
- **Appearance:** use the lab’s theme variables; zero axe violations in both themes.

### B. Implement one shared component and runner

Publish the shared panel with the Python runner from `crypto-lab-hidden-bit`, using the project’s established package/distribution mechanism. A lab supplies its kind, level, goal, introduction, starter, solution, oracle, checker, predicted outcome, and required game-contract configuration. Labs must not hand-build panel markup.

Publish the Further reading section renderer in the same shared package: a lab supplies only its data module; the package renders the section, the card notes and links, and the worksheet list. Hidden Bit and MAC Race currently each carry a local `readingSectionMarkup` in their `reading.ts`; migrate both to the shared renderer in Batch 0 without changing their cited papers, DOIs, or passing tests.

Pin an exact immutable component release and an exact Pyodide version. Do not use moving `latest` references. Record the release expected by every deployed lab. If a later shared fix needs a new release, migrate already completed labs sequentially and rerun the affected verification. Do not silently change their runtime underneath them.

Install Pyodide from npm and self-host its required assets through each lab’s Vite build. No runtime CDN or root-absolute asset paths. Resolve the runtime’s `indexURL` against the lab’s Vite base and verify loading under `/crypto-lab-<name>/` on Pages. Lazy-load the runtime and its assets only on first Run, never on initial page load. Measure and minimize the small initial UI/loader overhead; report the initial transfer difference and separately report the deferred runtime size. Do not claim literal zero added bytes when the new interface adds assets.

Execute student Python in a dedicated Worker. Enforce the deadline from outside that Worker so an infinite loop can be terminated, then recreate a clean runner for a later attempt. The shared runner owns deadlines, recovery, error wording, fragment encoding, and the appropriate statistical calculations and presentation. Bind each execution to an immutable run identifier and input snapshot; a late result from a cancelled, retired, or superseded run must never overwrite the current state.

Prove the Python-to-JavaScript oracle bridge with actual runtime APIs before extending it across the fleet. Respect whether real oracle calls are synchronous or asynchronous; do not assume an unresolved JavaScript Promise is a Python oracle result. Keep one authoritative browser oracle using the lab’s existing cryptographic implementation. Do not rewrite cryptographic logic to make the bridge convenient. If the stated contract cannot be implemented faithfully, record the conflict and resolve it before dependent rollout.

Keep the built entry chunk named `index-<hash>.js`; fleet tools and mutation scripts depend on that shape.

### C. Build the fleet checker

Add hub `tools/challenge-check.js`. Use explicit map states to distinguish planned, legacy-awaiting-migration, in-progress, blocked, and completed implementations. Initially inventory all 19 recorded implementations as existing but unverified/unmigrated until individually checked; completing Batch 0 must not implicitly certify the other 13. Planned entries must not fail merely because their panel has not yet been built. Legacy entries remain visibly outstanding; they are not counted as compliant. Never delete failing manifest entries, relabel a regression as “planned,” or alter checker scope merely to obtain a passing result.

For every entry claimed complete, load the **live** site and assert the `#challenge` anchor, exact heading, callout below the hero, standard control order, matching kind badge, declared immutable runner release, and working applicable legacy deep links. Verify tab/full-view activation as part of navigation. For link-only entries claimed complete, verify the callout and its owning lab’s live `#challenge` destination, with no local panel or Challenge badge.

The checker also tracks the Further reading and Accuracy pass columns separately. For every lab whose Further reading is claimed complete, load the live site and assert: the section is visible on initial load without selecting anything, is outside `<main>`, has the “Further reading” heading, and lists at least one entry; every `https://doi.org/` link’s visible `doi:` text matches its href; and the DOIs match the lab’s pinned list. For every lab whose Accuracy pass is claimed complete, assert that `docs/accuracy-findings.md` has that lab’s section with every finding in a final state (fixed with commit, blocked with the decision needed, or no-change with reason). Report each column’s state counts and outstanding labs in their own block, so completion of one cannot be mistaken for completion of another.

Exit nonzero on a failed required assertion. Report all state counts and outstanding entries, so a passing check of the deployed subset cannot be mistaken for fleet completion. During a declared component migration, verify each lab against its recorded release and expose remaining migrations; final completion requires the rollout’s approved target release everywhere required.

### D. Update discovery

Add a “Challenge” icon-and-text badge to catalog cards only after their own Challenge is verified live, plus a “Has a Challenge” filter. Update `/teach/` with verified Challenges grouped by kind. Keep pending and link-only entries from appearing as completed own-Challenge implementations.

### E. Complete Batch 0

Migrate Hidden Bit, MAC Race, AES Modes, Nonce Collision, Format Ward, and Salamander to the shared component, standard name, anchor, redirects, and callout. Preserve Hidden Bit’s and MAC Race’s DCM exercises, worksheets, Python kits, Further reading sections, and every existing passing test. Apply the four permitted JS-toggle exceptions above. Add Further reading to AES Modes, Nonce Collision, Format Ward, and Salamander, and run the Accuracy pass on all six, in the same pass.

## Rollout order and boundaries

After Batch 0, Batch 1 is OTP Vault, Vigenère Break, Enclave Breach, ECDSA Forge, Commit Gate, and Next Number. Inspect current `main` before each lab: standardize an existing implementation instead of creating a second one, and report what was already present.

Then follow the reconciled map’s order. Within each kind, do small builds before medium and medium before large unless the map explicitly specifies otherwise. Honor explicit batch boundaries; where none are provided after Batch 1, use batches of six labs.

Add Further reading and run the Accuracy pass on each lab in the same pass as its Challenge work. Link-only labs get both in the same pass as their callout. Labs assigned no Challenge get both in batches of six after the last Challenge batch, with the same build, test, deployment, and live-verification gates.

For link-only labs, confirm ownership and wait until the owning lab is verified live, then add the same below-hero callout with “🎯 Challenge — try it in <Owning Lab> →” and the owner’s `#challenge` link. Every destination must directly own a real panel; allow no link chains or cycles. They receive no panel and no Challenge badge. Account explicitly for labs assigned no Challenge.

The Challenge and Further reading are additions. Preserve existing cryptographic logic (§1), header (§3.0, with no new BEGIN/END markers), hero (§3.1), theme contract (§3.2), footer (§3.3), port, and deployment shape except for the changes this prompt expressly authorizes. Never contact anyone or include Paul’s name in requests to outside services.

## Per-game contract — write before implementation

Before coding, define the experiment from the sources and game definition, independent of its prospective implementation. Record:

- The student’s objective, success event, returned value’s exact Python type/schema, and checker rule.
- Oracle methods, argument and return formats, query limits, allowed state, and prohibited or invalid calls.
- What is freshly sampled per trial and per run, including keys, messages, challenge bits, nonces, scenarios, or secrets as appropriate to the construction.
- Chance baseline, metric, and exact advantage convention where advantage is meaningful. State success-rate or advantage confidence-interval methods and tolerances.
- Predicted outcomes for a known-good solution and appropriate negative/random controls, with an independent derivation and source references.
- Whether Predict/Build checks are exact, probabilistic, or conditional on a scenario, and how N applies without inventing meaningless statistics.

Do not impose advantage ≥0.9 on every game or require every random control’s success rate to approach zero. Use the mathematically justified target and baseline for that game; distinguish success probability from distinguishing advantage.

Use primary sources: the Crypto Papers library in Google Drive and its Master Catalog, cited with Paper ID and DOI where available, plus RFCs and NIST publications. Verify references; never cite from memory or invent unavailable identifiers. Quote minimally. Recreate conceptual figures in the lab’s design. Credit “Adapted from V. T. Hoang, CIS 5371 lecture notes (FSU)” only for exercises actually adapted from Tung’s notes; otherwise credit the relevant primary source.

## Further reading — choosing, reading and verifying papers (every lab)

Do this before writing the lab’s Challenge contract, so the papers inform the contract too.

1. **Screen, don’t trust the rank.** The “Review Map - Crypto Lab” tab ranks papers per unit (sorted by unit name) by a text-match score. Its top ranks are leads, not choices: for Hidden Bit and MAC Race, several top-ranked papers had nothing to do with the exhibits, and the papers that mattered most (Luby–Rackoff, Bellare–Kilian–Rogaway) were not in the top ten. Screen the lab’s top ~20 rows by title and catalog summary only — no full reads at this stage.
2. **Use the catalog’s own needs list.** Read the lab’s row in “Unit Needs”: its unfilled needs (`need_origin`, `need_break`, `need_update`, `need_vectors`, …) and what it already cites. Prefer papers that fill a listed need. Also read any existing rows for the lab in “Review Findings”.
3. **Search for the canonical papers directly.** For each exhibit, search the library by exact title for the paper that introduced the construction or attack, the standard that defines it, and any paper that broke or revised it. Do not rely on the Review Map to surface them.
4. **Confirm and record.** Confirm each chosen paper is in the library and record its Paper ID. Before concluding a paper is absent, follow hub `CLAUDE.md`’s absence rule: search by exact title, by ePrint number, and compare hashes when a local copy exists.
5. **Read before citing.** Read the relevant sections of the library copy of each chosen paper (usually 3–10 per lab). Each “what to look for” sentence must be true of the paper as read (for example, “Section 5 gives this two-round distinguisher”), not inferred from its title or abstract.
6. **Verify every DOI against Crossref** (`https://api.crossref.org/works/<doi>`): title, author list, venue, volume/issue, pages, and year. Cite the version you verified — conference or journal — and record the check date in the data module.
7. **No padding and no invented identifiers.** If a lab has no relevant paper in the library, record the searches made, mark its Further reading BLOCKED with that reason, and continue to the next lab. Do not cite an unrelated paper to fill the slot.

Record for each lab, in `docs/challenge-progress.md`: the rows screened, the needs consulted, the direct searches made, the papers chosen with Paper IDs, and the sections read.

## Accuracy pass from the papers read (every lab)

While reading the chosen papers, check the lab’s own claims against them: every stated probability, bound, attack cost, condition, parameter, date, attribution, and every “What Can Go Wrong” / “what this does not show” statement that a paper you read addresses. Hidden Bit’s Dual Counter Mode work is the model: the source note states a sufficient condition of 1/8, the exact probability under the lab’s construction is 1/4, and the page states both and explains the difference rather than silently picking one.

Record every discrepancy in a hub file `docs/accuracy-findings.md`, one section per lab: the claim and its file/line or page location, the paper (Paper ID, DOI, section/page), what the paper says, and the disposition. Then:

- **Fix in the same pass** wording-level errors that no test pins: a wrong date, author, attribution or venue; a missing condition or qualifier; an overstated or understated claim in prose. Cite the paper in the commit message and record the commit.
- **Escalate, don’t fix,** anything that would change pinned vectors or KATs, a verdict’s expected outcome, a `claims.spec.ts` expectation, an exhibit’s cryptographic logic, or a headline number tested elsewhere. Mark the lab’s Accuracy pass BLOCKED with the exact decision needed and continue, per the isolated-blocker procedure.
- **Record no-change findings too,** with the reason (for example, the paper’s setting differs from the lab’s and the lab already says so).
- If a paper fills a “Unit Needs” gap that would require a new exhibit (for example, published test vectors the lab does not yet use), record it as a proposal in `docs/accuracy-findings.md`. Do not build new exhibits in this rollout.

A lab’s Accuracy pass is complete when every paper read for it has been checked and every finding has a final disposition. “No discrepancies found” is a valid result; record which claims were checked against which paper.

## Per-lab implementation requirements

Every **new** Challenge is Python-only, with no JavaScript editor. Use snake_case entry points and executable Python annotations. Distinguish uses `def adversary(oracle) -> int:` returning the specified bit. Forge normally uses `def forge(oracle) -> tuple[bytes, bytes]:`; define an equally concrete, executable schema if its natural pair differs. Recover uses `def recover(oracle) -> bytes:` with explicit encoding, width, and byte order. Predict uses `def predict(scenario)` with the game’s real return annotation, such as `-> bool:` or `-> int:`, rather than an undefined `answer` placeholder. Build uses `def build_input() -> bytes:` with its exact input format documented.

Provide starters with oracle calls stubbed and no attack logic. Keep the shared helpers `hex`, `bytes`, `xor`, `blocks`, `concat`, `equal`, and `complement` in scope with documented meanings. Beginner labs receive fuller scaffolding and plain wording appropriate to their level.

The introduction explains what students are trying to do and why the measured success or failure illustrates the lab’s headline mechanism. Use no code or hex in that introduction. Avoid decorative motion; display progress only during actual execution.

Use a labelled, keyboard-operable real `<textarea>`, never `contenteditable`, with visible focus. Scrolling output regions have `tabindex="0"`, `role="region"`, and an accessible name. Results use `role="status"` and `aria-live="polite"`. Communicate success and failure through icon, text, and color together.

Every reported number—N, successes, advantage, and confidence interval—must come from that run. Scope verdicts to the measured toy construction and the chosen metric; never conclude “AES is broken.” Implement the result lifecycle specified in §2.1 and test against the current template’s §4.1b. This prompt’s claim-completeness requirements apply directly; do not cite a nonexistent template §0.7.

Show solution is an ungated disclosure. Share my solution encodes student source code only in the URL fragment, with a size cap and clear oversize failure. Never serialize runtime keys, oracle secrets, random state, or results containing secrets into links or storage (§0.6). Explain that the link contains the student’s code. Imported fragment code may populate the editor but must never execute automatically.

Provide a `python/` home-practice kit: `oracle.py`, `run_game.py`, `starters/`, `solutions/`, and a README. Mirror the browser oracle and experiment semantics. Prefer no dependencies; when AES is required, use `cryptography`, never hand-rolled AES. Link a downloadable ZIP from the panel.

Maintain shared oracle-input/output fixture JSON. Browser JavaScript and `python/oracle.py` must independently reproduce it. Derive expected values from trustworthy vectors or an independent reference, not from copying one implementation’s output. Include inputs longer than one block/rate when applicable. Keep deterministic test fixtures separate from production experiment randomness.

Colocate unit tests in `src/**/*.test.ts` and keep `e2e/` excluded from Vitest. Extend rather than restructure the README (§5): add Challenge to “What It Is” and numbered “Exhibits,” update “Build & Verify” counts, describe the kit, and list the Further reading papers by exhibit with their DOIs. Add MIT `LICENSE` and a root `.gitignore` if absent.

## Acceptance and mutation verification

Extend `e2e/claims.spec.ts` (§4.1b) with the independently predicted known-good outcome, suitable negative/random controls, and the correct game-specific tolerance. Recover/Build and exact Predict cases must return their specified answers. Test an independent re-derivation of expected values; never derive a test’s expectation by copying another region’s output.

Test actual edits retiring results, unchanged-value events preserving results, deliberate reruns producing new run identifiers and fresh experiment state, and duplicate concurrent submissions being ignored. Verify the shared heading, anchor, below-hero callout, control order, and deep-link behavior.

For Further reading, add:
- A unit test that pins every DOI in the lab’s data module, checks that every exhibit or exercise id it names exists, and checks that card-note prose contains no decimal fraction where the lab audits result regions.
- An e2e test that the section is visible on initial load in Demo and Full-lab views, that the heading and DOI links appear in the pinned order with matching `doi:` text, and that the existing unmarked-verdict audit (where present) stays clean.
- Where the lab has worksheets: each DOI is printed and the worksheet ends with the Further reading list.

Where the Accuracy pass changes a tested claim with your authorization, update the owning test from an independent derivation and run the relevant mutation check; never edit an expectation to match code.

Add named fail-closed tests for runtime-load failure, student exception, wrong return type, timeout, and oversized share code. Each must identify its actual cause. Runtime-load failure shows an explanation and kit link without hanging. Timeout tests demonstrate termination and successful recovery for a later run.

Run `python/run_game.py` with the corresponding fixtures/solutions and verify the same predicted behavior under the same contract, allowing only the justified statistical tolerance for independent random trials.

Preserve the Master Template’s §4.1c mutation requirements. Commit the clean implementation first. For each rendered verdict, invert the relevant condition in **source**, build successfully, show that the production bundle hash changes and the owning test fails, then restore surgically and confirm that the original hash and passing tests return. For attack verdicts, remove or reverse the weakness-relevant condition as required by the template. For Build, Predict, and error verdicts, mutate the relevant source checker or error condition. Do not demand a cryptographic weakness where the verdict does not assert one. Flag-only mutations do not count.

Run mutations one at a time. Never push or deploy temporary mutations, leave cryptographic logic mutated, or overwrite unrelated edits during restoration. Follow §4.1c's requirements for concrete patches, executable mutation checks, and machine-generated observed evidence wherever applicable; do not type an observation that was not produced by a run. Report mutations that leave everything green, investigate whether the issue is an ineffective patch, unreachable source, or a missing assertion, and resolve it before acceptance. Do not add contrived production conditions solely to manufacture a mutation; if no meaningful required source-condition inversion exists, record the template conflict. Do not broadly rewrite or weaken §4.1c. If template §4.1d is present, test and scope the “what this does not show” claim as required.

Meet all accessibility and build requirements (§4). The webServer builds before serving; build is `tsc --noEmit && vite build`. Preserve `settleMotion` via `page.emulateMedia`, the `[hidden]` probe, and real hidden-state behavior; never strip `[hidden]`. Extend `driveDemos` through a Challenge result and error, with `awaitLiveContent` waiting appropriately for runtime loading. Require zero axe violations in both themes against the production build, including the Further reading section. Calculate contrast for new result/status tokens against their actual surfaces.

Preserve each lab’s existing 4600–4700 port; do not substitute 4173. Preserve `deploy.yml` shape (§6). If the Python suite genuinely needs a longer job timeout, change only that timeout and report it. Where a source probability differs from measurement, investigate and explain the discrepancy on the page, and identify the quantity tested; do not silently change the expectation to match code.

## Hub maintenance and production verification

After every lab, update `docs/challenge-progress.md`, the coverage map (including the Further reading and Accuracy pass columns), `docs/accuracy-findings.md`, the verified card badge, and `/teach/`. Record status, kind, commits, predicted versus measured results, mutation evidence, live verification, the Further reading papers cited (Paper ID, DOI, Crossref check date), and the Accuracy pass findings and dispositions. Update descriptions, census, and README tables according to `CLAUDE.md` only where its conditions apply, including description changes.

Update the lab’s crypto-counsel corpus entry to describe its Challenge and any claim the Accuracy pass corrected, then run `node tools/corpus-sync.js check` until there are zero missing/stale entries. From a full hub checkout, run `node tools/challenge-check.js` and `node tools/deploy-sync.js check` after each batch. Required gates must pass before publishing the next dependent batch.

A green workflow alone is insufficient. Verify the intended commit/build is actually served at the live Pages URL, including base-path runtime loading, a working Challenge, the visible Further reading section, and any corrected claims. Record deployment evidence and distinguish a deployed build from an older cached page.

## Checkpoints, blockers, and resumption

Maintain `docs/challenge-progress.md` as the authoritative recovery record. Persist it through the available durable repository workflow after every completed lab, meaningful implementation/verification stage, and blocker. Do not rely solely on chat history or a temporary workspace, or push unfinished lab code just to create a checkpoint.

Record the map revision and ordered queue; per-lab state (Challenge, Further reading and Accuracy pass separately); current repo/path, stage, and exact next action; implementation, remote-main, and verified-live commits/build identifiers; expected and measured results; evidence locations; completed and outstanding tests; deployment runs; mutation/restoration state; unfinished local changes and where preserved; and precise blockers. State honestly if something exists only in temporary storage.

On resumption, read this prompt, current binding instructions, map, checkpoint, and `docs/accuracy-findings.md`. Confirm actual repository/deployment state, then resume the next unfinished step. Do not restart the rollout or repeat successful writes. Recheck completed evidence when its code, dependency, template, deployment, or relevant assumptions changed.

For an isolated lab blocker, record the exact problem and needed decision, leave the lab visibly BLOCKED, and continue to the next independent eligible lab only if doing so leaves no new regression or unsafe state. Examples are a questionable/duplicative map assignment, a needed change to pinned vectors/KATs/existing claims (including one surfaced by the Accuracy pass), a layout conflict requiring an unauthorized hero/header/crypto change, or no relevant paper in the library for Further reading. Do not make the conflicting change or label the lab complete. Consolidate questions while useful independent work remains.

A shared-runner, template, or global-gate failure blocks dependent publishing. Repair it within scope and rerun checks; do not bypass it by marking labs skipped. Continue independent investigation or preparation where useful. For transient network/access/check failures, make up to three reasonable attempts and inspect actual state between attempts. After an uncertain write, inspect before retrying. Monitor a legitimately running deployment without duplicating it.

Ask and stop only when a genuine decision, access issue, or required platform interaction prevents all remaining authorized independent work. If a session limit prevents continuation, save the latest checkpoint early and provide the exact resume instruction; do not claim automatic continuation after the session ends.

## Reporting and definition of complete

Give brief progress updates during long work. After each batch report, per lab: commits; kind; predicted versus measured results; unit, spec-KAT, and browser-test counts; production-build accessibility results in both themes; each mutation’s owning failed test and changed/restored hash; deployment/live evidence; Further reading papers cited with Paper IDs and DOIs; Accuracy pass findings with counts fixed / blocked / no-change; and skips or blockers. For the batch, include component and Pyodide versions, initial and deferred asset sizes, and challenge-check (all blocks), corpus-sync, and deploy-sync results. List every Accuracy pass decision waiting on Paul in one place. Identify anything unverified. Then continue without waiting for approval.

The rollout is complete only when every reconciled map entry is accounted for, every required own Challenge satisfies all gates and is live-verified, every link-only entry reaches its verified live owner, all no-Challenge assignments are accounted for, every lab has a live-verified Further reading section or is BLOCKED with its recorded searches, every lab’s Accuracy pass has every finding in a final disposition or is BLOCKED with the decision needed, all required hub/corpus/teaching/documentation work is finished, all required release migrations are finished, and the final fleet gates pass. No pending, legacy-awaiting-migration, blocked, or unverified required entry may be hidden in a completion claim. If entries remain blocked, report **PARTIAL**, identify them precisely, and preserve the next actions.

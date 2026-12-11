# MAC Race migration: concrete integration boundaries

This is a read-only source review of MAC `4007cb2acdf951bfba677b649f1ef6d48cad4886` against the published shared API at Hidden `b70969fc88ded0ca8c983a9d1874f720072fbbd8`. It does not certify an implementation, browser run, kit migration, workflow or live deployment. Public source identities and hashes accompany the public handoff.

## Preserve the existing game contracts

The page exposes **16 selectable games**: M1–M6, A1–A8, then the original raw-CBC-MAC and CMAC games in their existing group. The original games use AES-256; the lecture cards specify their own construction, key lengths and budget. M6 uses SHA/HMAC, so the panel's broad statement that every lecture exercise uses AES-128 should be narrowed to the card-specific claim.

The parent selected synchronous Python with explicit annotations while retaining the existing `attack` dictionary contracts. Do not silently change these published answers to tuples. Canonical entry points for future games are a separate policy. In particular, the b709 browser bootstrap adapts a named `forge` two-tuple of bytes into a message/tag record, but native shared `Game.play` has no such entry-name conversion. Retaining the legacy records avoids introducing a browser/native discrepancy.

Use an explicit `exercise.python.apiHint` for every existing MAC shape. The shared generic forgery hint otherwise advertises `forge` with a tuple, which would disagree with a retained `attack` dictionary starter.

| Games | Synchronous entry and exact return keys | Oracle input/output and counted budget |
| --- | --- | --- |
| Original raw and CMAC | `def attack(oracle) -> dict[str, bytes]:`; exactly `message`, `tag` | `tag(message)` accepts 16–128 bytes in 16-byte multiples and returns 16 bytes; at most eight calls |
| M1 | Same message/tag record | Whole 16-byte blocks, 16–128 bytes; 16-byte tag; zero tag calls |
| M2, M3 | Same message/tag record | Same byte range/tag size; one tag call |
| M4 | Same message/tag record | Same byte range/tag size; three tag calls |
| M5 | Same message/tag record | Message 1–128 bytes, any length; tag 16 bytes; one tag call |
| M6 | Same message/tag record | Message 0–256 bytes; tag 32 bytes; one tag call; public `pad(n)` and `resume(digest, processedBytes, suffix)` do not count |
| A1, A2, A3, A5 | `def attack(oracle) -> dict[str, bytes]:`; exactly `ciphertext` | `encrypt(message)`: 16–96 bytes in 16-byte multiples; one call; A2 additionally exposes public `h(message)` for up to 96 input bytes |
| A4 | Same ciphertext record | `encrypt(message)` requires exactly 48 bytes; one call |
| A6 | Same ciphertext record | Whole blocks, 16–96 bytes; two calls |
| A7 | Same ciphertext record | Same byte range; three calls; public field helpers |
| A8 | `def attack(oracle) -> dict[str, int \| bytes]:`; exactly `seq` (integer) and `ciphertext` (bytes) | `encrypt(seq, message)` accepts integer seq 0 through `2^32-1`, each at most once; whole blocks 16–96 bytes; two calls; public field helpers |

The broad ciphertext parser accepts 16–192 bytes, then the selected scheme's existing decoder decides its valid packet shape and checks integrity. Do not replace that scheme-specific check with the broad parser bound.

M6's public `pad` accepts an integer 0–4096. `resume` requires a 32-byte digest, a nonnegative processed byte count divisible by 64, and suffix up to 256 bytes. Field helpers accept 16-byte blocks; multiplication has two byte arguments and inversion rejects zero. A7/A8 use the existing public-call limit of 64; other generic public tools retain the existing limit of 256.

The host-side `StudentGame` interface remains a plain record of asynchronous functions, `parseResult`, `finish`, and optional `dispose`; the package has no new declarative oracle-schema field to invent. Python's synchronous wrapper suspends until the authoritative asynchronous host oracle answers. No WebCrypto or cryptographic implementation should be replaced to make the displayed Python synchronous.

Mixed multi-argument calls must remain mixed arrays internally: A8 sends `[seq, message]`; M6 sends `[digest, processedBytes, suffix]`. A global array-to-bytes coercion would corrupt these contracts. The separate replay repair normalizes only logged byte-message arguments with their existing byte rule.

## Required shared-panel and renderer integration

`mountStudentWorkspace` now requires `kind`, `level`, and `goal`. MAC's current mount supplies none. Set the actual kind to `Forge`; the current coverage-map level is `Intermediate`; give a concrete one-sentence goal for fresh-message or ciphertext forgery. Keep sampled metrics `forgery` and `ciphertext-forgery` so the output is raw success probability with Wilson intervals, not distinguishing advantage or exact-check mode. Retain the 1,000-trial panel ceiling.

Set `languages: ['python']` on the production panel. Preserve legacy JavaScript source and tests through a test-only dual-language fixture, rather than keeping a forbidden production toggle or removing compatibility coverage. Every exercise needs its Python worked source so Show solution cannot fall back to JavaScript. Replace async-only/JS-first wording with the actual synchronous Python behavior, fresh per-game namespace and retained imported-module limitation.

Use the shared heading/order and the exact `#challenge` entry. Preserve `#attack-challenge` as a functional legacy anchor, the original exhibit IDs `p0` through `p8`, and the ZIP/export filenames unless another requirement demands a change. Keep worksheet links immediately after the kit link. The tabs proposal is summarized separately; navigation must activate a pane before tests or guided-tour steps interact with it.

The current MAC reading module still owns local section markup. Migrate its section/card/worksheet outputs to the same shared data renderer, retaining its current cited papers, DOIs and reviewed per-exhibit notes. Carry the approved A4/A8 bound corrections and source-scope corrections through the single data sources, generated README section and worksheets. The main Further reading section stays visible outside `main`, before the footer, regardless of selected tab. Record the actual shared reading release marker. URL-only official-source citations should not be described as Crossref-checked unless they actually are; the shared release currently labels that case generically, so any such extension needs an explicit shared wording decision, not a local unsupported marker.

## Native kit parity

The current generated kit contains **14 lecture games**, not the original raw/CMAC pair. It has no public `oracle.py`. The implementation owner has confirmed that the per-lab kit requirement includes both original games: add their actual native adapters and exercised scaffolds, plus the required thin public factory/fixture adapter. Preserve all existing 14 lecture schemas and gates. These additions are separate from the reviewed 196-decision lecture baseline; do not claim 16-game parity from the current 14-game download or silently fold new statistical decisions into the old probability calculation.

The shared files `labkit/helpers.py`, `labkit/game.py`, and `labkit/primitives.py` are deliberately byte-for-byte copies from the pinned dependency. Update through `src/python-kit.test.ts`'s generator after changing the exact package and lockfile pin. Do not fork those common semantics locally. The b709 game module supplies synchronous oracle access, the failed/closed latch, pending-call tracking and `ProgramSource`.

MAC's current `load_attack` executes the module once and reuses the resulting function across all games. Adapt the b709 `ProgramSource` pattern: compile/capture the file once per run; instantiate its fresh namespace and function once per game; retain the existing `attack` lookup and dictionary result contract. Do not copy Hidden's H1–H15 or adversary-specific command-line list. The kit retains raw success and Wilson intervals for all MAC games, never a hidden-bit transform.

Change the generated starter/solution signature checks from `async def attack` to the intended executable typed synchronous signatures. The starter no-call assertion currently searches only for `await oracle`; once calls become synchronous, it must reject actual `oracle.method(...)` calls outside comments as well. Preserve all shape-only starter values and attacks. Do not accidentally put a worked forgery into an initial starter.

The shared helpers include `hex`, `xor`, `blocks`, `concat`, `equal`, `complement`, `fill`; `bytes` is Python's built-in constructor. Document those meanings, including byte order for integer sequence/field representations. Preserve cryptography-backed AES. Existing `fixtures/vectors.json` is mainly generated from this lab's JavaScript and remains a cross-implementation regression artifact, not by itself an independent source oracle. Keep it byte-identical when crypto is unchanged. Add separately attributed, frozen independent fixtures and route them through actual browser-game and native `oracle.py` adapters. Deterministic test entropy must remain outside production factories.

The current kit sound-control test catches `GameError`, `ValueError`, and `IndexError` and continues. Remove that conversion of errors into apparent success: each predefined control must complete its full count and lose. Keep synchronous and supported legacy async execution, including caught invalid calls, caught over-budget calls, forgotten await, and fresh global/default-object state, under actual kit regression tests.

## Browser test migration without removing gates

| Current file | Concrete migration |
| --- | --- |
| `e2e/challenge-fixtures.ts` | Open exact Challenge callout/last tab; select the original raw exercise when required; stop assuming a production language radio. Preserve the parent-only known-key schedule and unchanged student-worker entropy. Give JavaScript fixture entry a separate helper. |
| `e2e/challenge.spec.ts` | Feed synchronous Python into the visible production editor for the same extension, replay, wrong-tag, incomplete-batch, stop, export and invalid-shape tests. Preserve actual counts, known-key independent AES verification of the exported candidate, no private key and no advantage assertions. |
| `e2e/python.spec.ts` | Keep first-run lazy asset requests, A6 success, A8 replay, source sharing without execution, worksheet content/axe, runtime failure with kit fallback. Add cold immediate retry/ownership coverage where the shared integration could fail, rather than certifying it from a unit stub. |
| `e2e/lecture/lecture.spec.ts` | Keep all 14 reference/null/sound roles in both languages. Python weak games run on the production page; JavaScript weak games use a test-only fixture. Sound controls remain fixture-only for both languages. Apply the separate fixed statistical plan, preserving all counts and independent displayed Wilson checks. |
| `e2e/lecture/mutants.fixture.ts` | Supply new required kind/level/goal; explicitly allow `['python','javascript']`; generalize weak/sound mounting without importing the fixture into the product. Keep correct same-origin runtime base. |
| `e2e/gate.ts` and exhibit tests | Activate the correct tab before the existing interaction and scan. Preserve all visited states, identity/asset checks, real `[hidden]`, reduced-motion setup, both themes and the non-text ratchet. |

The current fixture bundles a single ES module into a Blob but shared Python runtime is now lazy. Set Vite/Rollup `inlineDynamicImports: true` for that one-entry fixture or serve every emitted chunk correctly. Merely selecting the first emitted chunk will fail at Run. Keep canonical shared CSS and a valid `/crypto-lab-mac-race/pyodide/` base.

Translate the existing conditional error programs semantically. A Python `raise RuntimeError('I abstain')`, a caught `oracle.tag([256])`, and `while True: pass` must still occur after the same twenty known-good games. The assertions remain completed=20, wins=20, attempted=21, errors=1 (or interrupted=1 for Stop), no estimate/interval/export, and a working next run. Do not replace these with an immediate first-game error, which would lose selected-prefix coverage. Python caught-error syntax needs a real `try/except` block; the permanent game latch still rejects its later return.

Legacy JavaScript syntax/structured-result/language-switch tests belong to the dual-language fixture. That is test routing, not permission to weaken them. Keep deterministic original raw/CMAC schedules for functional verdicts and genuine fresh entropy for the statistically predefined lecture batches.

The prior lecture evidence writer merges older rows. A partial run must be scoped as partial and cannot certify old observations as the new source. Write a complete-cohort receipt only after all prescribed roles complete; include actual integer counts, exact commit/release/build, and no invented expected outcomes.

## Existing mutation owners and concrete repair

`mutation-anchor-review.json` is a static literal-anchor review: **all ten existing challenger cases still match exactly once** against the baseline MAC plus shared b709 source. It is not a mutant build or a kill observation. Preserve these case IDs and owners, including both original freshness/byte-copy tests, private-key tests, interface uniformity and failed/stopped batch accounting.

The existing driver correctly requires baseline pass, successful mutant build, changed bundle hash, a named failed owner, exact source restoration, restored build hash and a restored passing owner. It guards installed dependency realpaths against writing through to the canonical repository. Its receipts already live in `docs/evidence/challenge-mutations.json`, so the transient Playwright-output retention defect does not apply automatically.

However, `assertKilled` still uses an unanchored `AssertionError|Error: expect(...|expect(received)` search and does not exclude page/browser crashes or closure. A runtime error's source frame could be mistaken for an assertion, and a closed target might satisfy the positive search. Port the reviewed anchored-heading and explicit infrastructure/crash rejection plus classifier fixtures before counting new evidence. Preserve structured exact-owner selection, missing-report/harness-error rejection, no retries, served bundle identity and no build failure as a kill.

The existing freshness mutation targets the original adapter, not the generic M2–M6 lecture adapter. Add the replay regression's own source mutation: restore the typed-only freshness guard or remove the repaired byte comparison, require a build and the named byte-replay assertion failure, restore exact source/bundle, rerun the same owner. This is meaningful contract enforcement, not a label mutation. Additional local lifecycle mutations should own actual MAC integration assertions; reuse shared cases only with their real installed-source target and new observed evidence.

The driver has a 180-second subprocess limit; its current browser owners have up to 90 seconds plus a fresh build/server. Measure the normal owner under the final Python integration before running mutants. Extend only a demonstrated timeout conflict, preserving all samples, identities and failure attribution. No timeout measurement is claimed in this packet.

## Minimal verification order for the implementing agent

First pin the exact reviewed shared commit in package and lockfile, keeping the full-SHA/integrity and runner-pin policy checks. Regenerate the deliberate Python copies/scaffolds; require unchanged cryptographic vector bytes. Run focused schema/replay/namespace and fixture-build checks, then the full ordinary unit, native kit, actual CLI and browser/a11y gates. Preserve the existing independent CRC/CBC-MAC/PMAC mutation gates and challenge gate. Commit clean implementation before sequential source mutations and retain real receipts. Only after the ordinary required CI and actual served-asset/runtime/reading/legacy-anchor checks pass may the hub manifest/map/corpus certify MAC.

Nothing here authorizes marking the lab complete, treating the proposed patch as executed, converting an exception into a negative-control result, changing crypto/KATs, or changing the statistical plan from observed samples.

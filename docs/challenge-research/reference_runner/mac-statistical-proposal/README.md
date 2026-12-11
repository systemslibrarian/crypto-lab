# MAC Race statistical acceptance repair — read-only proposal

Baseline inspected: `4007cb2acdf951bfba677b649f1ef6d48cad4886` in `crypto-lab-mac-race`. No repository files were changed. This packet is preparation for the implementing agent after Hidden Bit's live acceptance.

**After the mutation timing release, the calculator exited zero and the bounded helper review passed all 45 checks.** The integer endpoints below were fixed from the model before those calculations, not from trial results. The calculator reads no implementation or observations and launches no experiments. Actual outputs are `statistical-plan.json` and `acceptance-review.json`; `arithmetic-fixtures.json` contains independently computed Python values for the helper review.

The calculated A8 false-rejection tails are `5.91515555481819e-9` for N600 and `2.05117798272618e-8` for N800. Their five-decision union bound is **`4.41724020465346e-8`**; the separate exact geometric upper bound is `4.49817921668363e-8`. Both are below the predeclared `5e-8` A8 budget. The log-gamma cross-checks differ from the exact sums by relative errors below `5.3e-13`.

The review executes only the proposed helper's arithmetic and branches, using Python's independently evaluated normal quantile and an algebraically different Wilson formula. It checks all integer-plan branches, accepts the exact A8 minima and all-win cases, rejects one win below either minimum, and rejects incomplete counts, errors, fractional wins, incorrect success or incorrect interval endpoints. It does not substitute for running the real MAC browser/kit gates after implementation.

## Preserve the existing coverage and counts

| Surface | Existing decisions preserved | Planned games |
| --- | ---: | ---: |
| Browser: JavaScript and Python, each 14 references + 14 random nulls + 14 sound controls | 84 | 17,600 |
| TypeScript units: 14 references + 14 random nulls + 14 sound controls + 14 existing single-trial starters | 56 | 9,014 |
| Python kit: 14 references + 14 fixed starters + 14 sound controls | 42 | 9,600 |
| Required actual CLI: one corresponding solution run for each of 14 exercises | 14 | 3,200 |
| Total | **196** | **39,414** |

Keep all original attacks. JavaScript compatibility coverage can move to a test-only dual-language fixture when production becomes Python-only. The kit currently uses 600 A8 games for **all three** roles, whereas the browser uses 600 only for its A8 reference and 200 for its controls; preserve that distinction. The unit A8 reference remains 800 games. No panel limit increase or adaptive sampling is needed.

## Fixed integer acceptance

| Role/surface | N | Accepted wins |
| --- | ---: | ---: |
| A8 reference: browser JavaScript, browser Python, kit, CLI | 600 | **93–600** |
| A8 reference: TypeScript unit | 800 | **136–800** |
| Other references: browser and CLI | 200 | 200 |
| Other references: unit | 200 | 191–200 (preserves `rate > 0.95`) |
| Other references: kit | 200 | 194–200 (preserves `rate >= 0.97`) |
| All existing random null/sound controls | Existing N (200, or kit A8 600) | 0 |
| Existing unit fixed-starter checks | 1 each | 0 |

A8 is now an approved **lower bound**, not an equality. The independent all-16-top-bit-class derivation proves four aligned classes, and alignment suffices for success. Additional unaligned successes are permitted. The reference test must reject only unexpectedly low counts. Removing its old upper rejection boundary is required by the claim, not a relaxation chosen from observed results.

For independent games with p at least 1/4, the worst lower tail occurs at p = 1/4. For k below the mode,

```
Pr[W <= k] = sum(j=0..k, choose(N,j) * 3^(N-j)) / 4^N.
Pr[W <= k] <= Pr[W=k] / (1 - 3k/(N-k+1)).
```

The proposed calculator evaluates both expressions exactly with integers and independently cross-checks by log-gamma summation. It enforces a combined A8 budget below `5e-8` for the four 600-game decisions and one 800-game decision. It also calculates power against p = 0, 1/10, 1/8 and 1/5. These counts do not promise to detect every small shortfall below 1/4; the independent algebraic property checks remain required.

The old 800-game unit acceptance was 145–255; its total false-rejection probability at p = 1/4 is `6.40866869635e-6`, before the other tests. The new count threshold is derived from a stricter predefined family error budget. The old kit 600-game four-standard-error rule accepted 108–192 and falsely rejected with probability `6.40956459993e-5`; browser Wilson containment falsely rejected with probability `0.0531074547173`. Those upper rejection boundaries also incorrectly treated the newly corrected lower bound as an equality. The calculator records both old tails for review.

Against an attack that only succeeds with probability 1/8, the N600 rule rejects approximately **98.255%** of runs and the N800 rule approximately **99.9864%**. Against a smaller shortfall p = 1/5, they accept approximately 99.805% and 98.613% respectively. This explicitly limits the statistical gate's power: the deterministic alignment derivation is needed to establish the 1/4 lower bound, rather than treating the observed batch as a proof of that bound.

## The displayed 95% interval is a separate arithmetic gate

Every completed browser/kit batch must expose actual integer wins, its actual completed count, zero errors, and success equal to wins/N. Recompute both Wilson 95% endpoints independently from those actual counts. Do not import the production statistics function. Do not require the interval to contain a theoretical parameter. The student still receives the same 95% interval, and every displayed endpoint is tested.

The browser helper proposal in `acceptance.ts` illustrates the independent arithmetic and integer plans. It is test-only, imports Playwright only, and is not a shared production dependency. A unit version should use the same literal boundaries with Vitest's `expect`; the Python test should independently evaluate its own formula. All preselected batches must complete without error. Set the lecture statistical describe to `retries: 0`; keep unrelated suites' existing retry settings.

For CLI output rounded to four decimal places, verify its integer wins/trials exactly and independently recompute success and Wilson endpoints, allowing only half a displayed unit plus a small floating-point rounding allowance. A CLI command error is a failure, never a negative-control success.

## A4's approved lower bound

The attack's CBC-MAC equation is valid for every permutation. Its game can nevertheless reject a replay. For the original three-zero-block query, the forged packet can equal the returned packet only if the IV is zero and E(0) is zero. Therefore, for every fixed key, a fresh uniform 128-bit IV gives failure probability at most `2^-128`, and overall success at least `1 - 2^-128`.

Keep each existing gate above: the browser still requires 200 successes, the unit still requires at least 191, and the kit still requires at least 194. Across five 200-game reference decisions, a conservative union bound is `1000 / 2^128`, even though the unit and kit tolerate several losses. Do not pretend floating-point `1 - 2^-128` differs numerically from 1; store the claim's bound type and symbolic text explicitly, and select the A8 plan by identity rather than `stated === 1`.

## Honest family probability accounting

Of the 70 reference decisions, 60 have algebraically certain outcomes, five are A4, and five are A8. There are another 126 zero-control decisions. For the browser/unit random null programs, the submitted tag or final checksum block is independent and uniform. Condition on the other inputs and any fixed key: exactly one tag/block verifies, so the null success probability is at most `2^-128` (M6 and A5 use 256 bits). Their 8,400 games contribute at most `7200/2^128 + 1200/2^256`.

The remaining 14,814 games use sound constructions or fixed starter answers. Their expected rejection depends on the stated ideal/pseudorandom construction model; do not describe observed zero successes as an unconditional theorem about AES, SHA-256, HMAC or DCM. Let `epsilon_sound(ref)` and `epsilon_starter(ref)` be separately justified per-game success bounds. The full union bound is:

```
4 * Pr[Binomial(600, 1/4) <= 92]
  + Pr[Binomial(800, 1/4) <= 135]
  + 8200/2^128 + 1200/2^256
  + sum(ref != A8, 800*epsilon_sound(ref) + 201*epsilon_starter(ref))
  + 1200*epsilon_sound(A8) + 601*epsilon_starter(A8).
```

No cross-test independence is required for this union bound. The A8 binomial tails require independent fresh games within each batch. The calculator reports the quantified part and the remaining allowable control contribution for a full MAC family budget below `1e-6`. It deliberately does **not** output a falsely precise full-family number without justified control bounds. No proved bound for the particular fresh-seed DCM A6/A8 attacks has been supplied in the current audit packet.

Some controls are stronger deterministic rejections: sound A1/A2 return 48 bytes while independent-key EtM requires at least 64, and sound A7 returns 32 while fresh-seed DCM requires 48. Preserve these tests, but explain that their zeros demonstrate format rejection, not a measured 128-bit authentication bound. The conservative expression above still counts them; a documented exact-zero derivation can reduce that contribution.

## Minimal implementation mapping

1. `e2e/lecture/ref-attacks.ts`: keep all 14 original attack/null programs; change A4's claim text to the approved lower bound and A8's claim to “at least 1/4.” Give claim type explicitly; avoid relying on a rounded numeric representation of A4.
2. `e2e/lecture/lecture.spec.ts`: add actual `wins` to `Batch`, read `#student-wins`, replace only interval-containment gates with independent arithmetic plus the fixed integer plans, require every null/sound batch's expected completed count and zero errors, and set local statistical retries to zero. Preserve Python and JavaScript coverage through the production/fixture split. The lazy shared-runtime fixture build needs `inlineDynamicImports: true` or correctly served chunks; that is a runtime integration requirement, separate from statistics.
3. `src/challenge/lecture/lecture.test.ts`: return integer wins from the existing trial loop; keep 200/800 counts, use the integer boundaries above, preserve all primitives, cards, starters and fail-closed checks. No production entropy change or deterministic output masquerading as random evidence.
4. `python/tests/test_kit.py`: make `measure` return the complete report, require exactly the planned completed count and an integer win count, independently check success and Wilson endpoints, then apply the count plan. Remove the broad `except (GameError, ValueError, IndexError): continue`; a sound-control program must complete all planned games and lose, not throw. Keep all existing starter/sound programs and counts. The shared failed/closed game-latch migration is a separate functional change owned by the implementing agent.
5. Actual `python/run_game.py` acceptance: preselect 200 games per solution except A8's 600; require all 200 for ordinary/A4 references and at least 93 for A8; verify actual CLI counts and rounded intervals. Do not combine independent runs as if they were one displayed batch.
6. Evidence: preserve every run's individual counts and intervals, its plan and exact commit. The existing `afterAll` merges old rows into new evidence, so a partial invocation must be explicitly scoped; it must not certify old observations as fresh. A complete-cohort artifact can be written only after all its planned batches complete. No receipt fields are filled from expectations.

No runtime, cryptographic primitive, KAT, production attack, oracle budget or student-facing confidence level is changed by this proposal.

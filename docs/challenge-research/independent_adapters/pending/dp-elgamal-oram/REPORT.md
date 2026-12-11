# DP Noise, ElGamal Plain and ORAM Vault: source and contract preparation

**Preparation is complete for review. No new Challenge adapter, native kit, source correction, acceptance gate or deployment was implemented.** This packet assigns neither final rollout order nor implementation completion. It maps the existing exhibits to the current shared Python interface, reconciles current main with prior findings, and supplies independent fixed evidence without changing cryptography or published vectors.

The two coverage-map descriptions need clarification before implementation: a DP sample estimate is not required to remain under its theoretical expectation, and ElGamal's subgroup setting must distinguish raw messages from subgroup-encoded messages. ORAM also needs explicit instance ownership because its actual server is a singleton. These are concrete contract issues; no new owner question was sent by this subagent.

## Reviewed sources and evidence

| Lab | Immutable main | Verified source files | Unit Needs | Review Map top 20 |
|---|---|---:|---:|---|
| [DP Noise](https://github.com/systemslibrarian/crypto-lab-dp-noise/tree/45e0224bd22c5c98ab9749eb3be04ea95afb881b) | 45e0224bd22c5c98ab9749eb3be04ea95afb881b | 85 | 181 | 25713–25732 |
| [ElGamal Plain](https://github.com/systemslibrarian/crypto-lab-elgamal-plain/tree/47f623cc378bd9fca7dcc6f35c3bb77d593c4091) | 47f623cc378bd9fca7dcc6f35c3bb77d593c4091 | 48 | 98 | 29239–29258 |
| [ORAM Vault](https://github.com/systemslibrarian/crypto-lab-oram-vault/tree/d9045f696a14a4239bff2da319c4ebf3b2af626c) | d9045f696a14a4239bff2da319c4ebf3b2af626c | 54 | 107 | 69509–69528 |

Each snapshot file matched its Git blob identity and SHA-256 manifest. The initial queue read used hub commit 783f4dea4c36ed17292e6c8b7c7a9608134870cc. The catalog snapshot was modified at 2026-12-10T23:58:16.127Z and has 64 All Papers columns through BL. All 60 candidate titles and available summaries were read; CL19288 lacked a summary, so its saved opening abstract was inspected for screening. All 17 prior findings were reconciled against current main. The full rollout instructions and current repository AGENTS files govern implementation; this work remained read-only.

The [screening table](top20-screening.md) records every disposition. [Source provenance](source-provenance.json) identifies 12 selected saved sources and four directly inspected official sources, exact reading scopes, version caveats, provider PDF hashes and local excerpt hashes. A provider PDF hash does not imply that raw PDF bytes were locally hashed. No full-paper/book reading credit is claimed. Direct canonical searches did not establish global absence of any paper from the user's collection.

## Shared interface

All proposed exercises use `def adversary(oracle) -> int`, accepting exact integer 0 or 1. The public call is `oracle.challenge(...)`, at most once. Zero queries remains a valid constant baseline. Unknown methods, malformed arguments, second calls, caught oracle errors, pending async calls and post-finish calls retain the shared fatal semantics. Do not score invalid games as losses, discard them or retry them invisibly.

Each game draws a fresh fair bit and fresh private state. Expose only explicit copied public fields, never an internal Release, Trial, Run, client, keypair or worker object. N counts independent games. Display observed success, signed normalized advantage `2*success−1`, and the shared transformed Wilson interval. A finite interval or near-zero estimate is not a security proof. Do not require every random 95% interval to contain a theoretical value.

The current bridge carries bytes, safe integers, finite floats, lists and string-key dictionaries. ElGamal integers exceed its safe-integer limit, so that schema uses fixed-width big-endian bytes. The other schemas use small integers. Student programs need only built-in Python integer/list/dict operations and modular `pow`; no new shared cryptographic helper is required. The current canonical synchronous source bridge supplies the oracle-call behavior. Six [Python starter/solution proposals](proposed-python/) and [contracts.json](contracts.json) specify the interface; they are not completed native kits.

Use the standard panel and final Challenge navigation entry with authored level, goal, schema and kit link. Initial N caps in the contract are runtime proposals, not tested product limits. Fresh ORAM provisioning in particular must fit the total shared deadline. All existing unit, browser, accessibility, publication and mutation owners remain required after implementation.

## DP Noise

### Existing game and precise contract

The existing Guess Alice exercise chooses between counts **5 without Alice** and **6 with Alice**, releases one discrete-Laplace count at sensitivity one, and asks for the selected world. Its epsilon ladder is 0.01 through 10, default one. Preserve this adjacent-count experiment; no Gaussian/ROC or new data attack is needed.

The proposed one-call response is:

```python
{'value': released_integer,
 'candidates': [5, 6],
 'epsilon': {'numerator': positive_integer, 'denominator': positive_integer}}
```

Return 0 for count 5 and 1 for count 6. The source `release()` also contains the true value, snapped value and exact noise; those are private. The wrapper must select fields explicitly. Keep the current rational parameter and sampler route, using fresh cryptographic entropy rather than a classroom seed.

For the ideal unbounded discrete-Laplace model with `p=exp(-epsilon)`, noise mass is `(1-p)/(1+p)*p^abs(z)`. Equal priors and adjacent centers give the threshold rule “guess 1 iff value ≥6.” Its expected success is `exp(epsilon)/(1+exp(epsilon))`, and normalized advantage is `tanh(epsilon/2)`. At epsilon one, success is about 0.73105858. These follow from the discrete distribution, not from finite histogram agreement. CKS supplies the mathematical distribution/privacy and rational Bernoulli results; the independent fixture derives the rule. [CKS v6 §§4–5.1](https://arxiv.org/html/2004.00010v6)

The map currently says measured advantage stays within the epsilon bound. Replace that contract with comparing the observed estimate and uncertainty to the **reference expected bound**. Even a correct finite sample can exceed its expectation. The existing human-game score already calls its curve an expected-rate bound. The 2,000-sample-per-world histogram uses a plug-in total-variation estimate, which can be biased upward; it must not become the new game's win count or a calibrated one-percentage-point guarantee across the whole epsilon ladder.

### Exact model versus finite implementation

The rational Bernoulli primitive is separate from the hard runtime cap in `geometricExpNeg()`. The source throws when a geometric count exceeds `C=2^22`. Completed geometric draws therefore condition on `G≤C`; a completed difference has support `[-C,C]`. At neighboring centers c and c+1, output c−C is possible only under c. Thus the actual completed-output distribution is not literally the uncapped pure-DP distribution.

For two independently capped geometric draws, let `t=p^(C+1)`. Completion probability is `(1-t)^2`, and conditional mass at zero is

```text
(1-p)/(1+p) * (1+t)/(1-t).
```

The ideal reference formulas can stay, explicitly scoped to the uncapped mathematical mechanism; document the existing fail-closed tripwire. Do not remove the cap or introduce resampling. Its probability at the current count epsilon floor is astronomically small, but positive. The independent script proves the conditioning issue with a small rational analogue: p=1/2, C=2 gives completed success 5/7, versus 2/3 uncapped. It does not force or claim to observe the production cap event. Existing PMF-ratio tests remain correct as tests of the ideal PMF, with their owners and numerical assertions preserved. The Gaussian's finite rejection cap is another implementation qualification; this packet does not turn it into a new exercise.

### Current findings

All eight prior findings were checked:

- Clipping versus bounded resampling is now explained in README and `ui/dial.ts`; the latter requires recalibration. Preserve that distinction. [Bounded Laplace v1 §§2–3.2](https://arxiv.org/abs/1808.10410v1)
- Classic continuous Gaussian epsilon scope and analytic calibration are qualified. The discrete lattice mechanism is evaluated separately. The dial now uses one normalization closure, and Gaussian releases show approximate delta composition rather than being billed as pure DP. [Balle–Wang §3](https://proceedings.mlr.press/v80/balle18a.html), [Zhao et al. saved v2](https://arxiv.org/abs/1911.12060v2)
- The decoder-visible transcript qualification is present. No unqualified universal optimality claim was found. A proposed Gaussian ROC exhibit is optional, not missing rollout work. [Random quantization Remark 1](https://arxiv.org/abs/2309.06982v1)

One remaining label can be scoped without changing its plotted number: the averaging panel uses the continuous-Laplace reference `sqrt(2)*(Delta/epsilon)/sqrt(n)`, although its lattice sampler has standard deviation `grid*sqrt(2p)/(1-p)/sqrt(n)`. At the existing salary parameters the latter is about 1.019996 times the former. Call the line a **continuous-Laplace reference standard deviation**, rather than exact prediction for the lattice sampler. Absolute error in one run need not equal a standard deviation. The stored tests do not require replacing the formula.

## ElGamal Plain

### Preserve the actual A/B/C distinction

The current `runIndCpaGame()` already implements three settings:

| Setting | Generator/messages | Existing Legendre probe |
|---|---|---|
| A | Full group, raw candidates of opposite character | Exactly correct for every valid instance |
| B | Prime-order subgroup, same raw candidates | Still exactly correct |
| C | Prime-order subgroup, both candidates encoded into the subgroup | Probe ties to zero; expected success 1/2 under the fair bit |

The map's “advantage approximately 1/2 in the bad group” uses a different normalization from the shared panel. Under the shared definition, A and B have success one and advantage one; C's named probe has expected success one-half and advantage zero. A prime-order generator alone does not repair raw-message character leakage. Also, toy C is not universally secure: exhaustive discrete logarithms remain possible. Preserve existing all-win A/B tests and finite C control counts; qualify the specific probe. [Boneh–Joux–Nguyen §§1.1,4](https://doi.org/10.1007/3-540-44448-3_3)

Use one existing-game trial per new shared game, producing a fresh key and nonce. This differs only in grouping from the current multirow exhibit, which keeps a key for its batch. The response contains mode, group ID and **bytes** for p, g, y, c1, c2, m0, m1. Toy width is two bytes; RFC3526 Group14 width is 256 bytes. C returns the encoded candidates actually encrypted. Retain toy pair 2/7 and existing Group14 pair 2/11. Never expose Trial.truth, guess, correct, private scalar or nonce. [RFC3526 §3](https://www.rfc-editor.org/rfc/rfc3526.html#section-3)

The classifier uses Euler's criterion. In A it corrects ciphertext character using the public characters of y and c1; in B that correction is positive. If candidate characters match, return zero. Python's built-in modular exponentiation handles both widths. A native kit must preserve uniform rejection and the actual nonzero scalar intervals, strict group checks, encoding/inverse and ciphertext conventions.

### Prior findings and minimum prose repairs

The README/main still contain “no shortcut” wording and a `2^1023` work estimate. Keep that number explicitly attached to the **generic baby-step/giant-step extrapolation**, whose toy step-count owner remains valid. Explain that finite-field number-field-sieve attacks and shared-prime precomputation are a different cost model; the generic estimate is not an all-attack security bound. [Logjam §2](https://doi.org/10.1145/2810103.2813707)

Put the raw-message encoding warning beside the main Group14 encryption flow, where a learner first encounters it. The later QR exhibit already demonstrates the repair. The comparison table currently uses DLP as the security assumption; distinguish DLP for key recovery from DDH for message privacy while retaining the correct DLP statement and its existing text owner.

The Cramer–Shoup panel already links both the 1998 construction and later universal-hash-proof work. The saved 1998 theorem inspected here uses collision resistance, whereas the current panel mentions target-collision resistance. Attribute the weaker hash assumption to the correct later variant/source rather than silently assigning it to the earlier theorem. This scoped review has not independently read the later proof and does not authorize changing the construction or its hash. [Saved 1998 paper §§2–3](https://eprint.iacr.org/1998/6)

Signature range/weak-generator negative tests and the nonce-reuse lesson are already present. A compact explanation can point to the original weak-generator conditions; no new signature attack is required. [Bleichenbacher §§2–3,5](https://doi.org/10.1007/3-540-68339-9_2)

## ORAM Vault

### Address-only game and real source boundary

The actual Path implementation has 16 logical blocks, bucket capacity four, height four, 31 buckets, 32-byte data, and real AES-256-GCM. Each access selects a new private leaf, reads the old root-to-leaf path, uses the stash, and rewrites every bucket on that path. `getServerView()` exposes grouped bucket IDs and read/write operations. `getServerStats()` also contains timestamps and must not be passed wholesale to Python.

Accept two distinct equal-length **read** sequences of one through six IDs in 0…15, and run the chosen sequence at the same public schedule. The default pair reuses the medical replay `[10,10,10,8,15,7]` and the existing repeated-read behavior `[0,0,0,0,0,0]`. Return mode and events containing only operation plus physical bucket IDs. The response excludes chosen logical sequence, position map, stash, last eviction details, decrypted data, keys and timing. Return 0 for left or 1 for right.

For the address-log control, each requested address appears directly, so a distinct sequence is identified exactly. Be explicit that the current plain-encryption comparison is a **static illustration**. The minimal control models that already-explained address observation; this packet does not invent or claim an existing live plain-storage encryption primitive.

For Path mode, initialize a fresh real vault, discard setup events, run the chosen sequence and return the explicit view projection. Each logical read produces one five-bucket read and one five-bucket write event. A constant-zero program is a labeled baseline. Under independent uniform private leaf assignments/remaps, the exposed leaf sequence has the same distribution for equal-length fixed schedules. That is an address-trace model statement, not a claim about wall-clock timing, ciphertext security, active-server freshness or every browser side channel. [Path ORAM §§2–3](https://elaineshi.com/docs/pathoram.pdf)

### Required ownership and kit gates

`initializeORAM()` replaces a singleton server tree and increments a generation. A Challenge using that module in the lesson realm can invalidate the explainer's live client, including through late initialization. **Instance/realm ownership is an implementation gate.** Use an isolated module/server realm or honest exclusive ownership with the existing replacement-retirement hook and competing controls disabled. Do not allow a late cancelled initialization to replace the visible tree. This packet proposes no cryptographic algorithm change.

A native kit needs actual AES-GCM with the current wire shape: eight-byte nonce prefix plus 32-bit counter, four-byte big-endian block ID, 32-byte data and a 128-bit tag. It must preserve remapping, stash merging, eviction, duplicate/missing block errors and operation serialization. Add a separately sourced AES-GCM known-answer anchor and actual cross-runtime path fixtures; the current packet proves source-module paths, not a finished native cipher port.

Do not transfer the saved Path theorem's Z=5 finite-stash bound to this Z=4 demonstration. The demo enforces no stash capacity, and its displayed high-water mark includes transient pre-eviction occupancy. The newly ranked Z=4 preprint is not automatically a theorem for these parameters. General ORAM lower bounds also depend on the online/passive-server, memory and word-size model. [Path Theorem 1](https://elaineshi.com/docs/pathoram.pdf), [Goldreich–Ostrovsky §2.3/§6](https://doi.org/10.1145/233551.233553), [Larsen–Nielsen §§1–2](https://doi.org/10.1007/978-3-319-96881-0_18)

All four recorded UI findings are already resolved in current main: trailing U+0000 is rejected while leading BOM is preserved; stale histograms retire when the tree is replaced; walkthrough location uses actual post-access stash/bucket state; and stash wording states the transient/unbounded scope. Preserve their owners instead of reopening them.

### Bibliographic version issue

The saved Path ORAM manuscript has **eight authors**, including T.-H. Hubert Chan. The catalog row lists the seven-author CCS2013 byline. Exact Crossref records and the official author-hosted first page distinguish the 2013 conference work, DOI `10.1145/2508859.2516660`, from the eight-author JACM2018 work, DOI `10.1145/3177872`. Keep the manuscript's actual byline/version and do not silently assign the conference metadata to its bytes. No catalog field was edited.

## Fixed checks performed

`derive-medium-evidence.py` imports no product code. It creates the expected values before `check-actual-modules.mjs` imports copied, hash-verified production modules. The copy operation strips TypeScript types and changes relative import suffixes only. All 17 executed source files remain bound to their exact main commits.

| Check | Result | What it establishes |
|---|---:|---|
| DP fixed releases plus rejection boundary | 7/7 | Both centers and noise −1/0/+1; includes real classifier misses; unbiased `uniformBelow(3)` rejects the incomplete upper residue |
| ElGamal public transcript/ciphertext/round trip | 24/24 | Eight fixed key/nonce/world rows each for A/B/C; independent integer arithmetic matches actual modules |
| Path ORAM fixed workloads | 2/2 | Two six-read workloads; exact old-leaf paths, 12 grouped events and 30 read/30 write bucket increments each; real WebCrypto AES-GCM retained |
| Proposed Python classifier spellings | 34/34 | Exact return types, public byte encodings and one-call behavior against independent public fixtures |

The Python spelling checks are not actual Pyodide/game-adapter checks. The Path fixtures do not establish trace-distribution equality from samples. No simulation, broad suite, new adapter, native kit, production browser, mutation or release gate ran. The first Node attempt found only a test-harness CryptoKey export assumption; it was corrected to use Node's real global constructor, with no source-module change.

Fixture SHA-256 is `489cc4536ae057e9cd0e6e3db67518b34a7c1448856d90bf628fb27bc348827a`. [Actual module results](actual-module-results.json), [Python spelling results](proposed-python-results.json), [validation](packet-validation.json) and [baseline hashes](baseline-hashes.json) preserve the exact scope. Keep these independent fixtures alongside all existing published vectors and tests.

# Independent adapter research handoff

This checkpoint preserves **research preparation for ten labs**, plus the historical Hidden Bit solution-integrity certificate. It does not assign rollout order, mark an adapter implemented, or certify publication readiness. The source work was checked on December 10, 2026 in America/New_York; the corresponding UTC records extend into December 11. Only the exact reviewed Git commits below are covered.

The completed work screened 200 ranked titles and all available catalog summaries, checked each lab's Unit Needs and prior findings, and read selected sections of 40 primary-source records. Two legacy summaries were missing and remain title-only. No full-paper or full-book reading credit is claimed. The catalog's actual venue/preprint labels and version distinctions are retained; a Crossref miss is never treated as proof that a DOI does not exist.

## Immutable baselines and current disposition

| Lab | Reviewed main commit | Research outcome |
|---|---|---|
| ECDSA Forge | cd008286c9a3ffe84aa93d994dfedb12b5be34ca | Recover schema; exceptional nonce/key fixtures; pinned-claim decision pending |
| Commit Gate | fccb9ee91ae7ab775063b17a5c6fc7856f34a005 | Preserve finite one-byte/Pedersen claims; salted 32-byte hash-hiding claim decision pending |
| Next Number | 36dd23362a50e5f56f773ce4e9deff4442f983a4 | Predict schema; all-state Java uniqueness derivation; pinned-claim decision pending |
| Bcrypt Forge | 86d081ef9413ce670b1ca548c719b9bba3604ab1 | Recover schema; four concrete UI repairs; preserve modeled-work probabilities |
| DC-net | 6027e48ea1e3c5527b39c591e0c3140bae4f2de8 | Distinguish schema and full-view fixtures; qualify Verdict comparison |
| Patron Shield | 189cdcd1d9a477800d412d68ca267903e72bc1bb | Distinguish schema; existing exact finite owners adequate; reconcile PIR/needs classification |
| Educational RSA | 37b9ded2ea9a7ade96053cf256e08cd5aac31707 | Actual plaintext/world fixtures; synchronize obsolete OAEP wording owner |
| Card Trick | c5235bf9daa79788d4e3535514a9a486e7757222 | Three existing finite-cut games; scope composition/lower-bound prose |
| Dilithium Reject | 65fcab4c0573eef45fd74d54ce781edca68e4f13 | Existing simulated-control game; KS interpretation/label decision pending |
| Ring Sign | 60c8be2462fccad520f3492be7b7485ca0dc8dc1 | Identity and link-relation contracts; native curve-profile parity remains a gate |

These ten snapshots contain 427 verified files. All downloaded files matched their immutable Git blob identities. The public manifests retain SHA-256 hashes and immutable raw URLs. [Baselines](baselines.json) also records exact Unit Needs/top-20/prior-finding row references. [Screening](screening.json) retains every candidate ID/title, screening depth, disposition and original review rationale; it includes no catalog summaries or raw provider responses. [Sources](sources.json) gives public locators, selected sections, saved-version qualifications, DOI verification, and separate provider-PDF/extracted-text hashes. A provider checksum alone is not a claim that raw PDF bytes were locally hashed.

## Shared contract rules

Use the published shared panel and canonical Python entry points. Distinguish returns exactly integer 0 or 1, Recover returns bytes, and Predict returns a signed integer where the existing game requires one. Booleans, coercible strings and malformed containers are not alternate valid answers. Every adapter needs an explicit public schema and authored starter; a generic shape-only fallback does not teach the lab's contract.

These are fresh randomized game trials. Keep meaningful N, observed success and the Wilson interval, even when a known attack has probability one. Distinguishing advantage is signed `2*success - 1`; do not clamp or take its absolute value. The shared exact mode is for one exact scenario check, with read-only N=1 and no fabricated sampling statistics. It is not selected merely because the per-trial checker uses equality.

Maintain sticky oracle errors, pending-call rejection, post-finish closure, fresh per-game/source namespaces, and cancellation ownership. Do not discard rejected games or resample degeneracies to improve success rates. Native kits must implement their actual cryptography and match public encodings; shape mocks do not establish browser/kit parity. Existing published vectors and original parity fixtures remain owners alongside new independent fixtures.

## Existing-adapter migrations

| Lab | Canonical entry point | Public oracle and answer details |
|---|---|---|
| ECDSA Forge | `def recover(oracle) -> bytes` | `challenge(None)` returns curve/order/public-key hex; `sign(bytes)` returns z/r/s hex, at most four signatures. Return the 32-byte big-endian scalar. Keep real scalar range and public-key verification. |
| Commit Gate | `def adversary(oracle) -> int` | One challenge on distinct 1–31-byte UTF-8 messages; hash oracle allows 512 calls and inputs up to 64 bytes. Preserve private salt/blinding and the existing bit convention. |
| Next Number | `def predict(scenario) -> int` | `outputs(None)` returns two public outputs once. Return the predicted third signed 32-bit integer. Java requires explicit masking and signed conversion; ChaCha uses little-endian words. |
| Bcrypt Forge | `def recover(oracle) -> bytes` | `info(None)` exposes record/scheme/wordlist/modeled work; hash accepts a candidate string. The mounted canonical bytes result must be strict UTF-8 decoded before the existing rehash checker. |
| DC-net | `def adversary(oracle) -> int` | `view(None)` exposes only the coalition view: broadcasts, known edge masks and public graph. Return 0 for C or 1 for E. Parse the eight-byte hex values exactly. |
| Patron Shield | `def adversary(oracle) -> int` | One `query({'i0':i0,'i1':i1})`, distinct indices 0–7. Return 0 for i0 or 1 for i1. Collusion alone exposes both masks. |
| Educational RSA | `def adversary(oracle) -> int` | Public key, 16 encryptions and one distinct-message challenge; messages are printable ASCII of one to three characters. Ciphertexts stay fixed-width hex. Textbook n/e are hex; OAEP JWK n/e are base64url. |

These seven repositories pin an older shared dependency and have no completed Python migration in this review. Explicit kind/level/goal, starters/worked programs, take-home kit, real Python-path tests, export interpretation, and existing lifecycle/accessibility/claim-mutation gates remain implementation work.

### Material repairs and retained mathematical claims

**Bcrypt:** both hash and verify can render a late result after inputs change. Capture and retire request ownership through completion/error/finally. Repair the first skip link's absent target and chart semantics. Label the timing panel's actual local comparison loops, rather than attributing them to bcrypt comparison or claiming end-to-end timing security. Enforce or disclose the 72-UTF-8-byte boundary at the ordinary new-password path while preserving the intentional truncation exhibit. The old generic game validator counts UTF-16 code units; a Python port must not silently change that rule. Keep 1, 62/229 and 3/229 as the named worked program's dictionary coverage under modeled oracle charges. They are not universal optimality or wall-clock bounds.

**DC-net:** the five-cycle observer and one-member path coalition have identical joint-view distributions between C and E under ideal uniform masks. The isolating coalition knows C's incident masks and succeeds exactly because the payload is constrained nonzero. Preserve 1/2, 1/2 and 1. Qualify the README's broad Verdict prevention statement: eager verification differs from lazy and hybrid handling. No new disruption protocol is required. Sources: CL17461 §§1.1–1.4; the saved Verdict v3 checking passages.

**Patron Shield:** preserve 1/2 for a single server with uniform masks, 3/4 for the named biased-mask classifier, and 1 for collusion. The biased classifier's two conditional rates are 15/16 and 9/16. Existing actual-factory tests enumerate the finite uniform/weighted cases. Current prior UI/privacy qualifications are already fixed. Unit Needs names Shamir secret sharing, but this implementation is replicated XOR/subset PIR; do not add Shamir or claim its needs satisfied. Source CL19763 is the FOCS 1995 edition, not the expanded JACM edition.

**Educational RSA:** preserve exact textbook equality attack and the already-qualified approximately-half OAEP control. The old unit named “challenge decrypts to m_b” never decoded a ciphertext; the new independent fixtures do. An older browser owner still expects `Success 1/2.` while current source already says expected approximately 1/2; synchronize it without changing its numerical gate. Distinguish JWK formats and use shared world-card options instead of post-mount private DOM edits. Do not promote ciphertext nondeterminism into a security proof. The saved RSA author copy's exact relation to DTIC/CACM editions remains unresolved; RFC 8017 supplies the unambiguous fixture specification.

## Newly proposed games from existing exhibits

The precise schemas, private/public boundaries, bit conventions and source hooks are in [the Card/Dilithium/Ring contracts](contracts-card-dilithium-ring.json). The accompanying Python files are proposals, not completed oracle implementations.

**Card Trick:** fix Bob=0 to hold the allowed AND output constant, then guess Alice from the revealed five-card row. Public cut weights identify the current uniform/almost/lazy preset. Independent finite enumeration gives success 1/2, 5/8 and 1, normalized advantage 0, 1/4 and 1. Keep left-cut convention and exact finite owners. The compare panel still implies COPY alone makes revealed output composable; committed-format AND must preserve the hidden output, with COPY for fan-out. Qualify lower bounds by encoding, model, runtime and shuffle class. No new four-card/circuit exhibit is proposed.

**Dilithium Reject:** use the existing labeled hypothetical `ks-leaky` control, with 1,000 geometric counts in each population, reference acceptance 1/5.14 and gap 0.06. The oracle exposes two count arrays, never the named leaky population or worker verdict. Return which population is leaky by comparing sums. N counts independent pairs. Exact Uint32 threshold arithmetic plus Cantelli gives a conservative success lower bound 0.9870207022820464; display “at least 98%” for this simulated classifier, not 100% or a real ML-DSA attack. Real signing, reference means, counts, threshold and vectors remain protected. Unit Needs overclassifies comparison material as implemented Schnorr/DSA/factoring/power-analysis attacks; do not create those exhibits.

**Ring Sign:** a single-signature game gives a fresh two-member ring and only public signature fields, asking for the hidden member. A constant guess is a half-success baseline; no successful distinguisher for the exact custom profile was established. A separate two-spend game asks same versus different signer; compare key images. It is exact conditional on distinct members having different images, with overall success `1 - Pr[image collision]/2`, rather than an unconditional 100% theorem. Native parity must reproduce the actual edwards25519 hash profile: RFC 9380 hash-to-curve with the custom DST, followed by the source's additional multiply-by-eight cofactor clearing. Do not remove it. Preserve scalar byte order, hash transcript and near-uniform 48-byte scalar reduction. The verifier UI must hide both the selected signer and ledger labels that reveal it, and restore focus. The separate P-256 pseudonym/registry exhibit is not DAA or unlinkable group signatures.

## Owner decisions and scope

[DECISIONS.md](DECISIONS.md) preserves four decisions owned by the parent: Java exact recovery; ECDSA conditional algebra; Commit Gate's 32-byte hash-hiding assumption; Dilithium's finite KS labels. They were pending at this checkpoint. Parent-recorded owner replies and the main rollout decision register are authoritative; this file does not create or repeat an approval request. Other reviewed claims can be accurately scoped while preserving their finite observed expectations.

## Reproducible evidence

| Evidence folder | Completed check | Limit |
|---|---|---|
| `evidence/batch1/` | Independent Java/ECDSA/hash/Pedersen derivations; 24/24 actual immutable-adapter cases; 29/29 proposed owning unit cases in copies | No production browser, new Python kit or release gate |
| `evidence/legacy/` | Independent RSA/OAEP/DC-net fixtures; 11/11 actual-adapter cases, including five RSA and six DC-net | No bcrypt cross-library parity, browser/full-suite or release gate |
| `evidence/next_distinguish/` | All 20 Card input/cut cases, exact finite distributions and geometric lower bound; 110 snapshot hashes, 13 text hashes, 60 screenings, eight proposed Python ASTs checked | No new actual adapter, browser or simulation executed |
| `evidence/hidden/` | Historical comparison of all 15 solutions against ea0a377 and C2 9683e0fe; all current bytes matched C2 and normalized complete ASTs matched the original | Scope is solution source only, not all README/UI hashes or a clean whole worktree |

The three derivation scripts import no product code and write their sibling JSON fixtures. Python's standard library is sufficient except legacy fixture generation, which uses SymPy to derive/check public fixed test primes. Existing JSON fixtures are sufficient for normal adapter tests; regenerating primes is optional.

Run `python rehydrate.py batch1` or `python rehydrate.py legacy` to fetch those exact public source snapshots into the corresponding evidence folder, checking Git blob SHA-1 and SHA-256. The retained Vitest files use real factories; only test entropy/keys and an unused UI mount stub are injected. Vitest and source dependencies must be installed in a separate review environment. These instructions preserve reproducibility; no new run is implied.

Run the Hidden comparison with an explicit local clone argument; its fixed original/C2 commits must exist. The sanitized certificate records the original certificate SHA-256 separately, because removing workspace paths changes its bytes.

`in-progress.json` checkpoints DP Noise, ElGamal Plain and ORAM Vault. Their packet was still being finalized when this handoff was assembled. `MANIFEST.sha256.json` binds every publishable file. No raw papers, lengthy excerpts, provider responses, private file identifiers or private links are included.

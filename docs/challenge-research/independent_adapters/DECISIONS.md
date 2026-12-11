# Pending owner decisions from this research stream

Status at checkpoint: parent-owned requests pending. This is a durable technical record, not permission to apply changes and not a new request. Preserve cryptographic algorithms, games, nonce policies, published vectors and finite observed success gates unless the recorded owner decision explicitly authorizes a change.

## Next Number: exact Java two-output recovery

Baseline: `36dd23362a50e5f56f773ce4e9deff4442f983a4`. Current `src/student-challenge.ts`, README and worksheet claim about one failure per 65,000 games. The named unit checks 20 seeded games; the browser checks ten wins, but neither proves the approximate collision argument.

Java SE21 specifies `s'=(a*s+11) mod 2^48`, `a=0x5DEECE66D`, with `nextInt()` returning the updated state's top 32 bits. For two states sharing a full output, their nonzero difference has magnitude at most 65535. Exhausting those 65,535 differences gives minimum circular distance of `a*delta mod 2^48` from zero equal to **1,004,285,185**, attained at delta=11163. A second identical output would require distance at most 65535. Therefore two consecutive full outputs determine the state uniquely for every valid pair.

Proposed change: state exact recovery for this specified interface; add the all-offset owning check and an independent recurrence triple; update the Java text assertion. Retain existing 20/20 and 10/10 outcomes. Do not generalize to `nextDouble()`. Five fixed-seed actual-adapter checks are separate integration evidence, not the all-state proof. Source: [Java SE21 Random](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Random.html); retained executable derivation in `evidence/batch1/`.

## ECDSA Forge: state algebraic conditions

Baseline: `cd008286c9a3ffe84aa93d994dfedb12b5be34ca`. The counter description says r never repeats, predicts success one, and says reuse-on-counter succeeds zero times. Reuse prose assigns an approximately 2^-256 equality-of-s failure to fixed messages. Unit owners check ten seeded games per policy and five reuse-on-counter failures; the browser checks ten reuse wins, ten counter wins and zero RFC6979 wins. Its reuse text assertion requires `Success 1.`.

For `k2=k1+1`, elimination gives `(s2*r1-s1*r2)*d = s1*z2-s2*z1-s1*s2 mod n`. Recovery is exact **given two valid signatures and nonzero coefficient**. No unconditional probability follows from dividing by that coefficient. Independently derived fixtures include valid zero determinant, opposite-point repeated r, counter wrap to nonce zero, invalid zero-s signature, and accidental reuse-program success against a counter signer. The unchanged real adapters reproduce them. For the fixed reuse messages 01 and 02, distinct hashes modulo n imply unequal s whenever both signatures are valid; signer rejection is a different event.

Proposed change: condition the exact claims, remove false no-repeat/zero-success explanations, and add deterministic exceptional owner cases. Retain all seeded positive/negative assertions and their mutation titles. Do not resample, retry or change the existing attack's zero-inverse behavior. Sources: [SEC2 v2 §2.4.1](https://www.secg.org/sec2-v2.pdf), saved SEC1 v1 signing/verification sections, and [affine nonce paper §4](https://eprint.iacr.org/2025/705), independently derived in `evidence/batch1/`.

## Commit Gate: hash-hiding assumption for 32-byte salt

Baseline: `fccb9ee91ae7ab775063b17a5c6fc7856f34a005`. Exact-half prose for the fixed SHA-256 search appears in the shared Challenge, explanatory source, README, worksheet and two browser wording owners. Input-length differences do not rule out equal hashes. An exact 1/2 expectation would require a probability equality not proved for fixed SHA-256.

Proposed change: describe approximately half under a hash-hiding assumption, with finite variation; remove the input-length proof. Keep hash implementation, salt sizes, hash budget, actual attack, browser sample counts and acceptance thresholds. Independently enumerated one-byte message/salt digest sets are disjoint for the fixed published example, so those exact finite statements stay. Uniform-scalar Pedersen's exact hiding theorem and existing unknown-log/teaching-map qualifications stay. Source: Halevi–Micali §1.3, [DOI 10.1007/3-540-68697-5_16](https://doi.org/10.1007/3-540-68697-5_16).

## Dilithium Reject: finite KS evidence

Baseline: `65fcab4c0573eef45fd74d54ce781edca68e4f13`. `src/main.ts:verdictLines()` renders distinguishable/indistinguishable labels. `e2e/claims.spec.ts:parseKsVerdict()` pins them for real-key and simulated controls. The real-key owner already accepts either threshold outcome and checks numeric consistency; it must keep doing so. A finite non-crossing does not prove equal distributions. A crossing is neither automatically mere noise nor an established exploitable key distinguisher. Discrete tied counts make the conventional threshold's alpha nominal/approximate, not an exact universal 5% crossing probability.

Proposed branch-preserving labels: “threshold crossed — evidence of a distribution difference in this sample” and “threshold not crossed — no difference detected by this test.” Update surrounding blanket-independence prose and the owning parser's mapping. Keep numeric consistency, fresh keys, charts, simulated positive crossing, guess scoring/closure, real signing, sample counts, threshold, all four checks, reference means and vectors. The old positive unit uses illustrative p=0.196 versus 0.136, N=1500; do not silently replace it with current UI p=1/5.14 versus p-0.06, N=1000. A future adapter adds the current-parameter boundary fixture independently.

Sources: [FIPS204](https://doi.org/10.6028/NIST.FIPS.204), scoped rejection/Algorithm7 passages; [Fiat–Shamir with Aborts](https://doi.org/10.1007/978-3-642-10366-7_35), distribution-model scope; [CL080 preprint](https://eprint.iacr.org/2026/2456), average/per-key distinction. The [hint-weight preprint](https://arxiv.org/abs/2610.10992v1) concerns a different observable and is not evidence that this lab's count test detects that effect.

## No additional pinned-value decision from the legacy or Card/Ring review

Bcrypt's finite worked-program rates, DC-net's ideal model, Patron Shield's finite distributions, RSA's already-qualified control, and Card's finite cut probabilities can remain. Ring's new contract states a conditional relation and computational expectation; its existing finite key-image tests remain observations. Scope prose and real UI defects are concrete implementation work, not permission to alter cryptography or invent new exhibits.

# Literature accuracy findings — Challenge rollout

Review date 2026-12-10. Hidden Bit has completed its reviewed source dispositions and live verification; MAC Race remains **in-progress**. Eight later labs have an explicitly **blocked Accuracy pass** while their tested-claim decisions await the owner; their Challenge implementation has not begun. Crossref checked the same day. Required catalog tabs, top twenty candidates and prior findings were read for the prepared labs. Existing DOI selections stay pinned. Source findings and deployment evidence remain separately recorded in the rollout checkpoint.

<!-- accuracy-lab: hidden-bit -->
## Hidden Bit

Source reviewed at `b70969fc88ded0ca8c983a9d1874f720072fbbd8`. The table records published source fixes and retained claims. Ordinary CI48689944738 passed, and the final live check verified48 artifact files and19 observation groups, including the corrected claims.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| HB-01 | H8 reading note equated random ciphertext strings with encryption of random plaintext; README also needed to distinguish the original three IND$ exercises from the fifteen lecture games. | CL18215; doi:10.1109/SFCS.1997.646128; §§2.2–3, pp.396–399. | fixed | commit: 27988120067721d5e2cdd7e2432b441fb5bc1925 distinguishes the games in the reading note and shared generated citations without changing the oracle. commit: b70969fc88ded0ca8c983a9d1874f720072fbbd8 qualifies the README's game, return-value and displayed-language scope. |
| HB-02 | IAPM comparison implied that every variant requires a fresh random IV. | EP2000-0039; doi:10.1007/3-540-44987-6_32; saved manuscript §3.2, pp.5–8, including Safe Initial Vectors. | fixed | commit: 27988120067721d5e2cdd7e2432b441fb5bc1925 identifies the randomized per-message seed variant and explicitly acknowledges safe sequential-IV variants; it does not identify a public counter alone as the flaw. |
| HB-03 | H15 card, solution and tests treated quarter-probability header alignment as an exact AES attack probability. | Donescu, Gligor and Wagner, A Note on NSA's Dual Counter Mode of Encryption, 28 September 2001, §2.3, pp.5–8, https://people.eecs.berkeley.edu/~daw/papers/dcm-prelim.pdf; independent alignment derivation and permutation counterexample. Jutla is the separate IAPM comparison. | fixed | commit: 27988120067721d5e2cdd7e2432b441fb5bc1925 implements the owner-approved lower bounds: success at least 5/8 − 2^-129 and normalized advantage at least 1/4 − 2^-128. Four of sixteen top-bit classes align exactly, and accidental off-alignment success is not excluded. Approved independent arithmetic/statistical checks replace exact-value containment; cryptographic constructions, attack computations and KATs are preserved. |
| HB-04 | Reading data abbreviated authors where full Crossref names were available. | All five pinned Crossref records, checked 2026-12-10; original IEEE article p.394 supplies BDJR's 1997 year because its Crossref record lacks the year. | fixed | commit: 27988120067721d5e2cdd7e2432b441fb5bc1925 records full supplied author names and the missing-year source. BDJR's Crossref initials remain initials; no author names were invented. |
| HB-05 | The H4 two-round Feistel distinguisher and its relation to the Luby–Rackoff theorem. | CL19015; doi:10.1137/0217022; §5, pp.380–381. | no-change | reason: equal right input halves cancel the same first-round value, giving the stated relation between left output halves; the three-round theorem retains its pseudorandom-round-function assumptions and is not presented as an unconditional claim about the two-round exercise. |
| HB-06 | H6's generic small-domain birthday distinguisher versus the stronger message-recovery results discussed in the reading. | CL394; doi:10.1145/2976749.2978390; §1 and the attack-comparison tables. | no-change | reason: the card's generic distinguishing task is kept separate from the paper's message-recovery and multi-tweak attacks; the lab does not claim that its short classroom program implements the paper's full recovery result. |
| HB-07 | Missing feed-forward and DES complementation versus ideal-cipher collision claims, including the free-IV compression boundary. | EP2002-0066; doi:10.1007/3-540-45708-9_21; §§2–3. | no-change | reason: the source result assumes an ideal cipher, while H13 deliberately exploits DES's nonideal complementation relation. The exercises distinguish a compression-function collision with a free input chaining value from a collision in fixed-IV iterated hashing. |

## MAC Race

Baseline `4007cb2acdf951bfba677b649f1ef6d48cad4886`.

| Claim and location | Source | Evidence / disposition |
|---|---|---|
| ECBC note says padded and unpadded messages never share tags | CL16164; doi:10.1007/3-540-44598-6_12; section2 pp.199–201 | Fix pending: removes automatic padding ambiguity; accidental collisions remain possible. |
| OMAC family equated with CMAC; reading and README | EP2002-0180; doi:10.1007/978-3-540-39887-5_11; section1.2; NIST SP800-38B section3 | Fix pending: CMAC is OMAC1. |
| IAPM IV overgeneralization | EP2000-0039; same source qualification as Hidden Bit | Fix pending randomized seed variant qualifier. |
| A8 exactly one-quarter forgery success; solutions/card/README/docs | Donescu–Gligor–Wagner section2.3 pp.5–8 and independent permutation counterexample | Owner approved at-least1/4 bound; exact alignment probability remains1/4. Preserve crypto/KATs. |
| A4 claims exactly100% complete-game success; card, solution and tests | CL615 composition scope plus independent permutation/freshness derivation | Owner separately approved lower bound1−2^-128. Cryptographic verification is certain; freshness can reject the degenerate replay when E(0)=0 and IV=0. No real AES counterexample was established. Implementation pending with AES, attack and vectors preserved. |
| Full-size two-tag recovery “NOT tractable” in dynamic Poly1305 attack output | src/ui.ts; contradicts existing full-size reuse disclosure | Fix pending: small key is classroom convenience, not full-size safety claim; test actual attack output. |
| Abbreviated authors | Five Crossref records | Fix pending full names, unchanged DOIs. |
| Fixed-length CBC-MAC and one-query forgery | CL21049 doi:10.1006/jcss.1999.1694 section5; CL16164 section1 p.198 | No-change candidate; precise one-query X concatenated with X xor tag source can be improved. |
| Independent keys and entire ciphertext authentication | CL615 doi:10.1007/s00145-008-9026-x sections1.2 and4.3 | No-change candidate; concrete bad compositions, not blanket ban on all shared-key designs. |

## AES Modes

Source review only; Accuracy pass **BLOCKED** on the requested decision, with no implementation or final acceptance yet. Baseline `0ac466705f0ddf53e18778da130bb14a2fb80a19`.

| Claim and location | Source | Evidence / disposition |
|---|---|---|
| Identical first-block GCM captures become an all-zero “Recovered H”; src/forbidden.ts caller of recoverH | CL11469, NIST SP800-38D sections6.4 and7.1; independent single-block algebra H²=(T1 xor T2)/(C1 xor C2) | Decision requested from owner: when the ciphertext difference is zero, report insufficient information and require distinct captures; do not manufacture H=0. This changes a rendered outcome, so implementation is awaiting the explicit decision. Keep valid attack and published vectors. |

## Salamander

Source review only; Accuracy pass **BLOCKED** on the requested decision. Baseline `cea6e42a970d310fd24e8a7f2f3b5596f49b862e`. This is a latent helper defect, not an observed failure of the displayed attack.

| Claim and location | Source | Evidence / disposition |
|---|---|---|
| The separate gcmTag helper hashes an extra zero ciphertext block when the ciphertext is empty but AAD is nonempty | NIST SP800-38D section6.4, the separately padded AAD/ciphertext inputs and their length block | Decision requested from owner: correct the helper's framing and add an independent regression. The displayed forgery/CAU paths use the correct separate ghashAC helper; retain those paths and the published vectors. |

## Next Number

Source review only; Accuracy pass **BLOCKED** on the requested decision. Baseline `36dd23362a50e5f56f773ce4e9deff4442f983a4`.

| Claim and location | Source | Evidence / disposition |
|---|---|---|
| Java two-output search is predicted to fail about once in65,000 games; worked prediction, worksheet and README | Oracle Java SE21 Random specification; independent integer recurrence/offset proof in the source-review packet | Decision requested from owner: state exact success for valid pairs of consecutive full nextInt outputs. For every nonzero hidden-state offset below65,536, the next-state circular separation is at least1,004,285,185, so two candidates cannot share both full outputs. Preserve generator/search/checker and vectors; retain existing20/20 unit and10/10 browser checks, and add the all-offset proof and independent adapter anchors. |

## ECDSA Forge

Source review only; Accuracy pass **BLOCKED** on the requested decision. Baseline `cd008286c9a3ffe84aa93d994dfedb12b5be34ca`.

| Claim and location | Source | Evidence / disposition |
|---|---|---|
| Counter-nonce recovery is unconditionally successful and r never repeats; worked prediction, worksheet and README | SEC2v2 section2.4.1; ePrint2025/705 section4; independent ECDSA elimination and fixed actual-adapter fixtures | Decision requested from owner: state exact recovery conditional on two valid signatures and a nonzero recovery denominator. A concrete valid transcript has zero denominator and the unchanged attack loses; opposite nonces can share r; a counter may also reach invalid nonce zero. Preserve all crypto, distributions, attacks, scoring and vectors. |
| Reuse attack failure is assigned a random s-equality chance, and reuse-on-counter success is described as exactly zero | Same ECDSA equation, fixed SHA-256 hashes of the worked messages, independently derived key/nonce examples | The same requested decision covers the necessary related qualifications. The two fixed hashes differ modulo n, so valid reused-nonce signatures have distinct s and exact recovery. A signer can instead reject an invalid signature. A separate concrete counter transcript lets the reuse program accidentally recover the key, so near-zero measured behavior is not an exact-zero theorem. Retain all seeded positive/negative counts and add independent exceptional cases; do not invent an unconditional probability bound. |

## Enclave Breach

Source review only; Accuracy pass **BLOCKED** on the requested decision. Baseline `52551e14f9a4a692d79e12d049d5a31a2cb00e42`.

| Claim and location | Source | Evidence / disposition |
|---|---|---|
| Recovery claims the trace cannot distinguish exponent0 from1; a fully erased trace reports a known leading1; src/attack/recover.ts and recovery panel | CL18476 doi:10.1109/SP.2015.45 sectionsII-A andIII-A plus independent derivation of the lab's unchanged page schedule | Decision requested from owner: correct only decoder semantics and directly affected zero-recovery assertions. The full traces have3 versus4 faults, although their S/M projections are both empty; a completely absent observation supports zero known bits. Preserve exponentiation, page schedules, default0xb5 vectors, width64/128-operation schedule and all Challenge predictions. |

## Commit Gate

Source review only; Accuracy pass **BLOCKED** on the requested decision. Baseline `fccb9ee91ae7ab775063b17a5c6fc7856f34a005`.

| Claim and location | Source | Evidence / disposition |
|---|---|---|
| The32-byte salted-hash worked program succeeds exactly1/2 because its differently sized inputs cannot match one-byte guesses; student-challenge.ts, worksheet and README | CL14734 doi:10.1007/3-540-68697-5_16 section1.3 pp.205–206 and independent probability derivation | Decision requested from owner: qualify approximate half success under the stated hash-hiding assumption and update its exact wording owner. For fixed SHA256 the success is1/2+(p0−p1)/2; different input lengths do not prove equal probabilities or exclude equal digests. Preserve every cryptographic implementation, worked program, numerical acceptance threshold, finite one-byte enumeration and Pedersen's exact-half theorem. |

## Dilithium Reject

Source review only; Accuracy pass **BLOCKED** on the requested decision. Baseline `65fcab4c0573eef45fd74d54ce781edca68e4f13`.

| Claim and location | Source | Evidence / disposition |
|---|---|---|
| A below-threshold iteration-count KS result is labelled “indistinguishable”; surrounding prose infers key independence; src/main.ts verdictLines and e2e/claims.spec.ts parseKsVerdict | CL11488 doi:10.6028/NIST.FIPS.204 sections3.3–3.4 and Algorithm7; CL15989 doi:10.1007/978-3-642-10366-7_35 section3.1; independent finite-test interpretation | Decision requested from owner: retain the existing statistic > critical branch and all numeric consistency, fresh-key and positive-control checks, but state “threshold not crossed — no difference detected by this test” or “threshold crossed — evidence of a distribution difference in this sample.” A finite test does not prove equal distributions; the conventional threshold is approximate for discrete tied counts. Preserve real signing, sample sizes, threshold, simulated control, scoring and published vectors. |
| Broader signature-independence wording conflates different observables | ARX-2610.10992v1 doi:10.48550/arXiv.2610.10992 sections4–5 and8–10; CL080 ePrint2026/2456 sections7–9 | Covered by the same pending wording decision. Accepted hint weight, rejected-response leakage and iteration counts are different observations. Do not claim that this lab's count experiment demonstrates the separate published hint-weight effect or a key-recovery attack. Saved versions and metadata are recorded in the source packet; arXiv DOI verified through DataCite after Crossref returned404. No full-paper reading credit. |

## Version provenance

EP2000-0039 read in saved expanded journal manuscript, which explicitly identifies the pinned EUROCRYPT2001 paper. CL615 read in July14,2007 author manuscript; pinned DOI verifies the 2008 journal version. Do not claim page-identical layouts or full-paper reading credit. Catalog records were not changed.


<!-- accuracy-lab: privacy-pass -->
## Privacy Pass

Source reviewed at `035a8acc5f74bea76f970d55e53ae80280e35625`; no implementation changes made. This is prior finding CL-PRIVACYPASS-20261129-005, still present at the inspected source. The owner decision was requested during the current rollout.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
|---|---|---|---|---|
| PP-01 | `src/main.ts:237` renders “COLLUSION CHECK · NO COMPUTABLE MATCH” after `issuerCanLink` tests direct point equality; `e2e/claims.spec.ts` pins that wording. | CL6703, Security Analysis of Privately Verifiable Privacy Pass; doi:10.1145/3719027.3765172; §6.2.2 Theorem 6.6 and Appendix D.2. | blocked | decision: approve “NO DIRECT POINT MATCH” and the corresponding owning assertion. The paper derives unlinkability from VOPRF obliviousness in its defined game; a single unequal point pair demonstrates only the displayed comparison. Preserve curve/VOPRF/DLEQ code, outcomes and published vectors. |

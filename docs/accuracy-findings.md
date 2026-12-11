# Literature accuracy findings — Challenge rollout

Review begun 2026-12-10 and updated 2026-12-11. Hidden Bit, MAC Race, Nonce Collision and Format Ward have completed their reviewed source dispositions and live verification. AES Modes has a live-verified Challenge and Further reading section, while its Accuracy pass remains blocked on one rendered GCM outcome; seven other labs also have explicitly blocked Accuracy passes while tested-claim decisions await the owner. Crossref checked the Hidden Bit, MAC Race and AES Modes citations on 2026-12-10 and the Nonce Collision and Format Ward citations on 2026-12-11. Required catalog tabs, top twenty candidates and prior findings were read for the prepared labs. Existing DOI selections stay pinned. Source findings and deployment evidence remain separately recorded in the rollout checkpoint.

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

<!-- accuracy-lab: mac-race -->
## MAC Race

Baseline `4007cb2acdf951bfba677b649f1ef6d48cad4886`; reviewed and deployed source `8a0a070c7f580d2a9cd61dddff3dab2c9a8a63ba`. The implementation fixes are in `5ea1b5cf3297da92e350858290f0e0611bd38b14`; the second commit records restored mutation evidence without changing the claims below. Ordinary workflow 48716355468 and the final Pages probe passed.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
|---|---|---|---|---|
| MR-01 | The ECBC note said padded and unpadded messages never share tags; `src/challenge/lecture/exercises.ts`, M5. | CL16164; doi:10.1007/3-540-44598-6_12; §2, pp.199–201. | fixed | commit: 5ea1b5cf3297da92e350858290f0e0611bd38b14 states that domain separation removes the systematic padding ambiguity while accidental tag collisions remain possible. |
| MR-02 | Reading and README treated the OMAC family as synonymous with CMAC. | EP2002-0180; doi:10.1007/978-3-540-39887-5_11; §1.2; NIST SP 800-38B §3. | fixed | commit: 5ea1b5cf3297da92e350858290f0e0611bd38b14 identifies CMAC specifically as OMAC1 and preserves the broader OMAC family distinction. |
| MR-03 | The IAPM note generalized a randomized per-message seed requirement to every safe variant; reading data and README. | EP2000-0039; doi:10.1007/3-540-44987-6_32; IAPM construction and nonce/IV discussion. | fixed | commit: 5ea1b5cf3297da92e350858290f0e0611bd38b14 qualifies the randomized-seed variant and records that safe sequential-IV variants also exist. |
| MR-04 | A8 claimed exactly one-quarter forgery success; solution, card, README and owning tests. | Donescu–Gligor–Wagner, *A Note on NSA's Dual Counter Mode of Encryption*, §2.3, pp.5–8; independent word-addition derivation. | fixed | commit: 5ea1b5cf3297da92e350858290f0e0611bd38b14 keeps the exact 1/4 alignment event and states attack success at least 1/4; the 600-trial gate and independent interval arithmetic own the measured claim. |
| MR-05 | A4 claimed exactly 100% complete-game success; card, solution and tests. | CL615; doi:10.1007/s00145-008-9026-x; §§1.2, 4.3; independent CBC/CBC-MAC and freshness derivation. | fixed | commit: 5ea1b5cf3297da92e350858290f0e0611bd38b14 states success at least 1 − 2^-128: tag verification is certain, while the degenerate E(0)=0 and IV=0 case can be rejected as a replay. AES, the attack and published vectors are unchanged. |
| MR-06 | The dynamic Poly1305 result said full-size two-tag recovery was “NOT tractable,” which could imply full-size reuse safety; `src/ui.ts` and README. | RFC 8439 §2.5 and the lab's independently checked one-block polynomial equations. | fixed | commit: 5ea1b5cf3297da92e350858290f0e0611bd38b14 says the 16-bit search is only a classroom convenience, full-size key reuse remains unsafe, and two tags do not universally identify one key; browser tests pin the rendered qualification. |
| MR-07 | Reading data abbreviated authors where Crossref supplied full names. | All five pinned Crossref records, checked 2026-12-10. | fixed | commit: 5ea1b5cf3297da92e350858290f0e0611bd38b14 records Crossref's supplied names without changing the five DOI pins. |
| MR-08 | Fixed-length CBC-MAC security and the variable-length one-query splice; CBC-MAC lesson and M2. | CL21049; doi:10.1006/jcss.1999.1694; §5; CL16164; doi:10.1007/3-540-44598-6_12; §1, p.198. | no-change | reason: the lab scopes the theorem to an agreed fixed length and its variable-length game implements the standard fresh message `X ∥ (X xor tag(X))`; the known-good and CMAC control measurements match that boundary. |
| MR-09 | The composition guidance requires independent keys and authentication of the entire ciphertext, including the IV. | CL615; doi:10.1007/s00145-008-9026-x; §§1.2, 4.3. | no-change | reason: the lab demonstrates the paper's concrete bad compositions and uses independent-key Encrypt-then-MAC controls; it does not claim a blanket impossibility theorem for every shared-key construction. |

<!-- accuracy-lab: aes-modes -->
## AES Modes

Baseline `0ac466705f0ddf53e18778da130bb14a2fb80a19`; reviewed implementation and mutation evidence at `e2b9a0a094e0ff40510f0cd4fcba969b7bfd0156`; final exact-tab-label source `835d4a2c2f5862e11b658c05b045597a417e9846`. Challenge and Further reading are accepted, but the Accuracy pass is **BLOCKED** on AES-01. The other eight findings have final no-change dispositions.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| AES-01 | Identical first-block GCM captures become an all-zero “Recovered H”; `src/forbidden.ts`, caller of `recoverH`. | CL11469; doi:10.6028/nist.sp.800-38d; §§6.4, 7.1; independent single-block algebra `H² = (T1 xor T2)/(C1 xor C2)`. | blocked | decision needed: when the ciphertext difference is zero, report insufficient information and require distinct captures instead of manufacturing `H=0`. This changes a rendered outcome; preserve valid attacks and published vectors. |
| AES-02 | AES block and key sizes; cipher overview, compare controls and README. | CL11485; doi:10.6028/nist.fips.197-upd1; §§3.4, 5. | no-change | reason: the lab correctly uses AES's 128-bit block and distinguishes AES-128 and AES-256 key sizes from that fixed block width. |
| AES-03 | ECB repetition and the IV/counter requirements of CBC, CFB, OFB and CTR; mode exhibits and Challenge. | CL11473; doi:10.6028/nist.sp.800-38a; §6 and appendices. | no-change | reason: the repeated-block ECB mechanism and the mode-specific IV/counter statements match the standard and are scoped to the demonstrated misuse. |
| AES-04 | Encrypt-then-MAC needs independent keys and authentication of the entire ciphertext, including the IV; composition panel and README. | CL615; doi:10.1007/s00145-008-9026-x; §§1.2, 4.3. | no-change | reason: the lab's secure composition uses independent keys and authenticates the IV with the ciphertext; it does not generalize the result beyond the stated construction. |
| AES-05 | GCM's GHASH framing, nonce requirement and tag assurance; GCM exhibits and forbidden-attack qualifications. | CL11469; doi:10.6028/nist.sp.800-38d; §§6–8 and Apps. A–C. | no-change | reason: the lab counts the complete GHASH input, requires nonce uniqueness and qualifies the effects of tag truncation; AES-01 is the separately blocked identical-capture edge. |
| AES-06 | Repeated GCM nonces yield polynomial constraints and may leave multiple candidates; forbidden-attack panel. | CL230; official USENIX WOOT 2016 paper; §3. | no-change | reason: the general capture path states the polynomial/multiple-candidate boundary and does not claim every pair identifies a unique authentication key. |
| AES-07 | CCM's `B0`, associated-data encoding and nonce-dependent payload bound; CCM exhibit and vectors. | CL18894; doi:10.6028/nist.sp.800-38c; §§5–6 and App. A. | no-change | reason: the implementation and independently pinned fixtures match the standard's formatting and length constraints. |
| AES-08 | CBC padding-validity oracle attack and its scope; CBC exhibit, solution and controls. | CL1531; official USENIX Security 2002 paper; §3, pp.327–338. | no-change | reason: the lab implements the paper's padding-validity mechanism, and its controls distinguish that oracle from a general break of AES. |
| AES-09 | Concrete real-or-random security and predictable/reused CBC IVs; Challenge goal, result and boundary text. | CL18215; doi:10.1109/SFCS.1997.646128; §§2.2, 4.3, pp.394–403. | no-change | reason: the Challenge measures the stated ECB distinguishing game, reports its own run data and explicitly avoids claiming that AES itself is broken. |

<!-- accuracy-lab: nonce-collision -->
## Nonce Collision

Baseline `c1006fd00994ae7344296e4e0d13246e569d3858`; clean implementation `32f34e9`; reviewed, mutation-restored and deployed source `f3c52d45c2c3f6f3dc7d83287ef9072044ccc8dc`. All nine selected sources were checked against the claims they address. The six earlier Master Catalog Review Findings were already reflected in the baseline wording and remain correct. This pass found no new discrepancy: **0 fixed, 0 blocked and 9 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| NC-01 | CTR counter-block uniqueness and the repeated-keystream XOR reveal; XOR exhibit and Challenge. | CL11473; doi:10.6028/nist.sp.800-38a; §6.5 and App. B. | no-change | reason: the lab restarts the same complete counter block only in the deliberately vulnerable construction, uses disjoint counter ranges in the control, and scopes the revealed bytes to overlap with known plaintext. |
| NC-02 | GCM nonce uniqueness, GHASH framing, invocation limits and the distinction between authentication-subkey and AES-key recovery; GCM exhibit, sources and boundaries. | CL11469; doi:10.6028/nist.sp.800-38d; §§6–8 and Apps. A–C. | no-change | reason: the page states the nonce condition and aggregate random-IV limit, hashes ciphertext, associated data and lengths in the displayed model, and does not call recovery of `H` recovery of the AES key. |
| NC-03 | Reused GCM masks yield polynomial equations that can leave several authentication-key candidates; GCM outcome. | CL230; official USENIX WOOT 2016 paper; §3. | no-change | reason: the general capture note preserves candidate ambiguity and keeps the one-block constrained demonstration distinct from the paper's wider polynomial setting. |
| NC-04 | ChaCha20-Poly1305 derives a one-time Poly1305 key and authenticates padded associated data, ciphertext and lengths; ChaCha and algebra exhibits. | CL18605; doi:10.17487/rfc8439; §§2.5–2.8. | no-change | reason: the implementation and explanation distinguish prime-field reduction from the final modulo-2^128 pad addition and include the complete AEAD framing. |
| NC-05 | Corrected nonce-respecting ChaCha20-Poly1305 bounds depend on the multi-user setting, verification attempts and message sizes; construction boundary. | CL2837; doi:10.1145/3460120.3484814; §4. | no-change | reason: the lab treats nonce reuse as a misuse experiment and does not present its fresh-nonce control as an unconditional security proof. |
| NC-06 | A predictable next CBC IV enables chosen-plaintext compensation; CBC predictable-IV comparison. | CL18215; doi:10.1109/SFCS.1997.646128; §4.3, pp.400–403. | no-change | reason: the page measures a first-block comparison under the committed compensation and separately states that its Challenge uses an independent uniform-byte world rather than the paper's random-plaintext formulation. |
| NC-07 | GCM authentication-key recovery with short tags and forgery feedback; GCM recovery note. | EP2015-0477; doi:10.1007/978-3-319-31517-1_7; §§2–3. | no-change | reason: the lab identifies the paper's feedback and short-tag setting as a different model and does not claim that its bounded direct exhibit implements the full attack. |
| NC-08 | Birthday-style random-IV collision estimates and recommendations; nonce-collision source note. | CL2850; official ePrint 2024/1111; §2.1. | no-change | reason: the page distinguishes the author's collision estimates and recommendations from NIST's normative per-key invocation limits. |
| NC-09 | AES-GCM-SIV binds associated data and plaintext into a synthetic tag, while retaining equality leakage and usage limits; mitigation exhibit. | CL18990; doi:10.17487/rfc8452; §§4 and 9. | no-change | reason: the lab describes rather than implements GCM-SIV, conditions equality comparisons on fixed key, nonce and associated data, and links to the owning implementation instead of implying complete misuse immunity. |

<!-- accuracy-lab: format-ward -->
## Format Ward

Baseline `3832b93e1bf0b9312f15624f71b18ba084a7c5d2`; clean implementation `3114a7c`; reviewed, mutation-restored and deployed source `60595e32cc966cd274e2f239008a0eb2bca15701`. All eight selected sources were checked against the claims they address. The five earlier Master Catalog Review Findings were already reflected in the baseline wording and remain correct. This pass found no new discrepancy: **0 fixed, 0 blocked and 8 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| FW-01 | FF1/FF3 interfaces, parameters and the minimum-domain requirement; scope timeline, implementation and README. | CL11475; doi:10.6028/nist.sp.800-38g; §§4–6. | no-change | reason: the lab identifies the original standard, labels FF3-1 as draft-only, checks the original minimum domain where applicable and explicitly marks the Challenge's 16-point domain as nonconforming. |
| FW-02 | Small-domain FF3 chosen-tweak attacks and the revision history; scope and codebook panels. | CL285; doi:10.1007/978-3-319-63715-0_23; §§3–4, pp.679–707. | no-change | reason: the page attributes the small-domain attack accurately, distinguishes its existing codebook demonstration from the separate chosen-tweak message-recovery Challenge and does not treat either as a conforming production parameter set. |
| FW-03 | Multi-target attacks on small-domain Feistel FPE and their query/round limits; attack contrast. | CL393; doi:10.1007/978-3-319-96884-1_8; §§3–5, pp.221–251. | no-change | reason: the lab presents these as published attacks the toy browser exercise contextualizes, not as results reproduced by its four Challenge constructions. |
| FW-04 | Linear cryptanalysis of FF3-1 and the scope of the worked parameters; scope timeline and attack contrast. | EP2021-0815; doi:10.1007/978-3-030-84242-0_3; §§3–5, pp.41–69. | no-change | reason: the page correctly says the paper's six-digit example sits at the revision's million-point floor and separately scopes its own 16-point classroom experiment. |
| FW-05 | Format re-identification with auxiliary information; shape-leakage panel. | CL090; official ePrint 2026/993; §§3.1–3.2. | no-change | reason: the lab uses an invented roster and qualitative narrowing example, cites the paper's mechanism and imports none of its empirical rates as measurements. |
| FW-06 | Chosen-tweak message recovery and the Left-Half Recovery vote; Challenge goal, solution and predicted outcomes. | CL394; doi:10.1145/2976749.2978390; §§4–5, pp.444–455. | no-change | reason: the Challenge implements the paper's paired-message game and vote, while explicitly deriving its tiny-domain predictions independently because the paper's theorem precondition does not hold for those parameters. |
| FW-07 | Swap-or-not construction and bound; swap-or-not panel and Challenge control. | CL16264; doi:10.1007/978-3-642-32009-5_1; Figure 1 and Theorem 4, pp.1–13. | no-change | reason: the lab implements the defined construction with 108 rounds and labels the combined query ceiling as the lab's own calculation rather than a number stated by either source. |
| FW-08 | FF3 slide attacks at larger domains; attack contrast and limitations. | EP2019-0244; doi:10.1007/978-3-030-17656-3_4; §§3–5, pp.85–116. | no-change | reason: the page lists the published larger-domain result as work its tiny browser experiment does not reproduce and makes no production-key or AES-break claim. |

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

# Literature accuracy findings — Challenge rollout

Review begun 2026-12-10 and updated 2026-12-14. Forty-one labs now have completed source dispositions, while twenty-three Accuracy tracks retain explicit decisions. Search batch 3 completed the Drift Key track, kept ECDSA Forge blocked on recovery preconditions, left FROST Threshold blocked under the five-source cap, and blocked DVD Scramble because its canonical CSS analysis is absent from the Master Catalog. FROST's ordinary recovery/capacity corrections are fixed, but accountable-BLS and adaptive-corruption claim families remain blocked within the cap. OT Gate returned to blocked after a person-authored post-pass commit added a BGW claim beyond its five selected sources. Stego Suite's three ordinary corrections are fixed but its lineage finding remains blocked under the cap. AES Modes and Educational RSA retain accepted live Challenge and Further reading tracks while their Accuracy tracks remain blocked after direct upstream commits added primary-source claim families beyond the cap. Crossref verified registered DOIs and the required DataCite fallback resolved expected arXiv records. Required catalog tabs, top twenty candidates and prior findings were read. Existing DOI selections stay pinned, and deployment evidence remains separately recorded in the rollout checkpoint.

<!-- accuracy-lab: residue-gate -->
## Residue Gate

Four selected sources were checked against the page at `4f247e00127c1f45572933ba8718304ac3e876ab`. The earlier corrections remain intact; the rollout adds the source-backed Challenge and reading without changing those claims.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
|---|---|---|---|---|
| RG-01 | The toy modulus and confidentiality boundary in `README.md` and the Goldwasser–Micali exhibit. | CL18657; doi:10.1016/0022-0000(84)90070-9; §§4.4–6. | no-change | reason: The page already identifies its modulus as a classroom value and states the computational quadratic-residuosity assumption rather than unconditional confidentiality. |
| RG-02 | The statement that a Rabin square has four roots in the attack exhibit. | CL18615; official MIT-LCS-TR-212; opening construction and reduction. | no-change | reason: The current claim is explicitly restricted to units modulo the two-prime Blum modulus, which is the condition needed by the reduction. |
| RG-03 | Blum–Goldwasser ciphertext composition and final-state rewind in the stream exhibit. | CL22404; doi:10.1007/3-540-39568-7_23; Algorithms A/B and Decoding Lemma. | no-change | reason: The exhibit keeps masked payload blocks separate from the transmitted final state and uses the factors only for the documented rewind. |
| RG-04 | Bit packing and framing scope in `README.md` and the stream exhibit. | CL22404; doi:10.1007/3-540-39568-7_23; How to Encode. | no-change | reason: The page labels its classroom payload and framing conventions rather than presenting them as a universal wire format. |

<!-- accuracy-lab: ring-sign -->
## Ring Sign

Three source discrepancies were fixed in `e51c811fc1aeab6677553e5a3b18059d4544973b`; the already-correct focus behavior was retained. Signature arithmetic and vectors are unchanged.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
|---|---|---|---|---|
| RS-01 | Verifier view still exposed the privileged signer selector in `src/main.ts`, Exhibit 1. | EP2004-0027; doi:10.1007/978-3-540-27800-9_28; §§4.1–4.3. | fixed | commit: e51c811fc1aeab6677553e5a3b18059d4544973b gates every signer reveal behind the owner view and adds a browser regression. |
| RS-02 | Field-shape language implied statistical opacity rather than conditional computational signer ambiguity in `src/main.ts`. | EP2004-0027; doi:10.1007/978-3-540-27800-9_28; §§5.1; CL15797; doi:10.1007/3-540-45682-1_32; §§1–2.1. | fixed | commit: e51c811fc1aeab6677553e5a3b18059d4544973b states the construction's model-scoped computational claim and separates it from the original ring-signature contrast. |
| RS-03 | `src/ring.ts` applied an additional cofactor multiplication after the pinned hash-to-curve suite already cleared it. | CL18903; doi:10.17487/rfc9380; §§3, 7 and 8.5. | fixed | commit: e51c811fc1aeab6677553e5a3b18059d4544973b documents the retained multiplication as a teaching-profile compatibility choice; the arithmetic and vectors are unchanged. |
| RS-04 | Exhibit focus restoration after rerender. | UI inspection alongside EP2004-0027's verifier-view boundary. | no-change | reason: The current renderer already restores focus to the initiating control, so the source pass retained the behavior and its browser assertion. |

<!-- accuracy-lab: shadow-vault -->
## Shadow Vault

All six source and interface discrepancies were fixed in `904747d88e5a20958b3b2ef21c58d0e851016bff`; the authenticated format and vectors are unchanged.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
|---|---|---|---|---|
| SV-01 | Creation and opening exposed different accepted Argon2 memory values in `src/ui/encrypt.ts` and `src/ui/decrypt.ts`. | CL18599; doi:10.17487/rfc9106; inputs and recommended profiles. | fixed | commit: 904747d88e5a20958b3b2ef21c58d0e851016bff gives creation and opening the same accepted memory choices and pins them in tests. |
| SV-02 | The UI understated the native plaintext capacity of the 4 KiB format. | CL12801; official Concordia NDSS 2013 version; §2 threat model; lab `SPEC.md` layout derivation. | fixed | commit: 904747d88e5a20958b3b2ef21c58d0e851016bff exposes the format-derived 1,361-byte capacity without changing the container. |
| SV-03 | A delayed clipboard overwrite could destroy unrelated clipboard content after a copy action. | CL9704; doi:10.2478/popets-2022-0039; model and unified definition. | fixed | commit: 904747d88e5a20958b3b2ef21c58d0e851016bff removes the delayed destructive overwrite and keeps the storage-threat claim separate from clipboard behavior. |
| SV-04 | Timing prose overreached beyond a fixed valid-input KDF count. | CL18599; doi:10.17487/rfc9106; Argon2 inputs/profiles; CL9704 threat-model boundary. | fixed | commit: 904747d88e5a20958b3b2ef21c58d0e851016bff scopes the statement to the fixed valid-input derivation count and disclaims broader constant-time behavior. |
| SV-05 | The passphrase meter presented character-class variety as password strength. | CL18599; doi:10.17487/rfc9106; password input and cost parameters. | fixed | commit: 904747d88e5a20958b3b2ef21c58d0e851016bff relabels it as a character-mix heuristic and does not turn it into an entropy estimate. |
| SV-06 | `INVARIANTS.md` called tested equal-size file-shape properties statistical indistinguishability. | CL12801; CL12384 doi:10.1515/popets-2017-0035; CL9704 doi:10.2478/popets-2022-0039; stated threat models. | fixed | commit: 904747d88e5a20958b3b2ef21c58d0e851016bff replaces the theorem-like claim with the exact byte length and shape invariants actually tested. |

<!-- accuracy-lab: split-point -->
## Split Point

Four selected sources were checked against `a0eab9c8c2cceb12d286e2feb6ce16bde57295f5`. All five prior corrections remain present, and the rollout did not alter the DPF or PIR arithmetic.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
|---|---|---|---|---|
| SP-01 | Verifiable-FSS key admissibility versus server-answer integrity in the trust-boundary exhibit. | EP2018-0707; doi:10.1145/2976749.2978429; definitions and verifiable-key scope. | no-change | reason: The page already states that admissible client keys and authenticated server answers are separate properties. |
| SP-02 | Units for the basic two-server XOR query in the query-scale exhibit. | CL19763; doi:10.1109/SFCS.1995.492461; §§2 and 3.1–3.3. | no-change | reason: The page reports one query bit per record per server, then separately reports combined traffic. |
| SP-03 | Reconstruction length validation in the PIR implementation and scope list. | CL16423; doi:10.1007/978-3-642-55220-5_35; DPF definition and PIR reduction. | no-change | reason: The current XOR reconstruction rejects empty or unequal-length answers and preserves every byte of wider records. |
| SP-04 | Corrected numeric input left a stale invalid state in the private-shelf controls. | CL16423 PIR reduction; current browser-state regression. | no-change | reason: Current main clears the stale invalid state when the value becomes valid and the rollout retains the regression test. |
| SP-05 | Fetch completion could lose meaningful keyboard focus. | Current browser-state regression alongside the CL16423 interaction boundary. | no-change | reason: Current main retains focus on the initiating control after completion, and the rollout keeps that behavior covered. |

<!-- accuracy-lab: stego-suite -->
## Stego Suite

Three ordinary corrections were fixed in `77b7fb45f0cda145720eeae323538c66e129f7e9`. The Accuracy track remains **blocked** for the two unsettled lineage claims; no sixth source was opened.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
|---|---|---|---|---|
| SS-01 | Image pickers in `src/main.ts` were not keyboard operable. | CL18608; doi:10.1007/10719724_5; §§4.1–4.2; implementation accessibility inspection. | fixed | commit: 77b7fb45f0cda145720eeae323538c66e129f7e9 replaces pointer-only activation with keyboard-operable controls and browser coverage. |
| SS-02 | The chi-square text could read as an inevitable image-level flag instead of one run-scoped statistic. | CL18608; doi:10.1007/10719724_5; §§4.1–4.2; ARX-1410.6656v1 doi:10.48550/arXiv.1410.6656; threshold/ROC discussion. | fixed | commit: 77b7fb45f0cda145720eeae323538c66e129f7e9 scopes the verdict to the measured run, statistic and selected operating point. |
| SS-03 | A no-packet parser result was replaced by an over-specific lossy-reencoding explanation. | CL18616; doi:10.1007/3-540-45496-9_21; coefficient-domain construction and shrinkage. | fixed | commit: 77b7fb45f0cda145720eeae323538c66e129f7e9 preserves the precise parser outcome and names lossy re-encoding only as one possible cause. |
| SS-04 | “WOW-inspired” and “SRNet-class” lineage claims in the adaptive-analysis exhibit. | CL27600; doi:10.1109/TIFS.2012.2190402; residual/model construction; five-source exact-title search record in `distinguish-2.md`. | blocked | decision: Substitute the canonical WOW or SRNet primary source within the five-source allowance, or remove/narrow the two lineage attributions; do not open a sixth source. |
| SS-05 | The research-stage near-3/4 projection for the Python Challenge did not match the fixed carrier's measured pair-count outcome in `src/student-challenge.ts`. | CL18608; doi:10.1007/10719724_5; §§4.1–4.2; accepted game derivation in `distinguish-2.md`. | no-change | reason: The paper's reference-distribution interpretation is not a universal probability for this deterministic carrier. The page scopes its near-1 prediction to the implemented 64×64 cover, full-capacity preset and classroom threshold, while the corrected contract records the paired 400-trial check and preserves the exact one-half constant control. |

<!-- accuracy-lab: subliminal-channels -->
## Subliminal Channels

Two discrepancies were fixed in `df6d5e9c317193f77f496c9ec98c31af6801230e`; the existing channel-scope qualification remains correct.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
|---|---|---|---|---|
| SC-01 | Deterministic mode presented the observer bit as a general algorithm result rather than the value of one fixed illustrative signature. | CL21398; doi:10.17487/RFC6979; §§1 and 3. | fixed | commit: df6d5e9c317193f77f496c9ec98c31af6801230e labels the bit as a property of that exact fixed-key, fixed-message signature. |
| SC-02 | Two verifier rejections could be summarized as verifier disagreement. | CL11487; doi:10.6028/NIST.FIPS.186-5; ECDSA sign/verify procedures. | fixed | commit: df6d5e9c317193f77f496c9ec98c31af6801230e exposes the raw noble and WebCrypto results and reserves disagreement for unequal outcomes. |
| SC-03 | Deterministic signing closes every possible subliminal channel. | CL17081; doi:10.1007/3-540-39799-x_5; security caveats; CL21398 §§1 and 3. | no-change | reason: The page already says deterministic signing removes this signer-choice channel only and explicitly retains message, key, metadata, timing and outside channels. |

<!-- accuracy-lab: subverted-cipher -->
## Subverted Cipher

Three source discrepancies were fixed in `94ade4ab10cfbc80f31f53b9ef9ed930b2a3b91e`; the follow-up evidence commit `c7debe6f8fcc56b92bfcdae6fd5d02c59d6441db` changes no page claim or primitive.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
|---|---|---|---|---|
| AS-01 | Honest CTR prose described only a random initial value, omitting uniqueness of every counter block under a key. | CL11473; doi:10.6028/NIST.SP.800-38A; §6.5 and Appendix B. | fixed | commit: 94ade4ab10cfbc80f31f53b9ef9ed930b2a3b91e states the full counter-block uniqueness condition before describing the lab's random initial block. |
| AS-02 | Reference prose conflated the historical 2001 AES example, the current 2023 AES standard and GCM's origin. | CL11485; doi:10.6028/NIST.FIPS.197-upd1; CL11469; doi:10.6028/NIST.SP.800-38D. | fixed | commit: 94ade4ab10cfbc80f31f53b9ef9ed930b2a3b91e identifies the historical Appendix C.1 example, current standard and McGrew–Viega GCM source separately. |
| AS-03 | Exact plaintext-byte equality was presented as though it were the decoded text display. | CL11473; doi:10.6028/NIST.SP.800-38A; CTR inverse operation. | fixed | commit: 94ade4ab10cfbc80f31f53b9ef9ed930b2a3b91e distinguishes the byte comparison that owns the verdict from the lossy human-readable `TextDecoder` preview. |

<!-- accuracy-lab: token-tell -->
## Token Tell

Six discrepancies and one asynchronous result race were fixed in `0a7eaf95d29b6127f203e5157672dbd5a43e9083`. CL178's selected C2PA 2.2 setting remains an explicit no-change boundary.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
|---|---|---|---|---|
| TT-01 | Act V said the raw asset hash was signed, while the lab signs canonical claim bytes. | CL178; official ePrint 2026/804; signed-claim and validator scope. | fixed | commit: 0a7eaf95d29b6127f203e5157672dbd5a43e9083 names the canonical claim as the signed input and retains the asset hash as a claim field. |
| TT-02 | Assertion checks displayed passing-looking zero counts when no manifest was present. | CL178; official ePrint 2026/804; provenance verification analysis. | fixed | commit: 0a7eaf95d29b6127f203e5157672dbd5a43e9083 displays assertion checks as unavailable when there is no manifest. |
| TT-03 | “No manifest” could be read as no provenance existing anywhere. | CL178; official ePrint 2026/804; stated system and implementation scope. | fixed | commit: 0a7eaf95d29b6127f203e5157672dbd5a43e9083 says no attached local manifest and does not infer the absence of every external provenance record. |
| TT-04 | The classroom detector comparison could be read as authenticating commercial or vendor/model output. | CL18617; doi:10.1038/s41586-024-08025-4; construction/evaluation; ARX-2306.04634v4 doi:10.48550/arXiv.2306.04634; threat model and removal study. | fixed | commit: 0a7eaf95d29b6127f203e5157672dbd5a43e9083 states that this configured classroom detector cannot authenticate commercial watermarks or general AI authorship. |
| TT-05 | Act VII and `docs/MATH.md` retained an outdated October 2026 non-text detector availability statement. | CL18617 construction scope; current official product-availability record checked 2026-12-12. | fixed | commit: 0a7eaf95d29b6127f203e5157672dbd5a43e9083 records the December 2026 English image/video/audio availability and says no public detection algorithm is supplied. |
| TT-06 | Async signing could apply a passing signature result to text edited during the operation. | CL11487; doi:10.6028/NIST.FIPS.186-5; signature generation and verification input binding. | fixed | commit: 0a7eaf95d29b6127f203e5157672dbd5a43e9083 snapshots the submitted text, disables both text inputs while signing and retires any stale result; a browser regression owns the race. |
| TT-07 | CL178 studies C2PA 2.2 and selected validators, while this lab uses a bounded classroom JSON model. | CL178; official ePrint 2026/804; abstract and implementation scope. | no-change | reason: The reading note and page explicitly identify the paper's version/validator setting and do not transfer every implementation finding to the current standard or toy JSON. |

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

Baseline `0ac466705f0ddf53e18778da130bb14a2fb80a19`; reviewed implementation and mutation evidence at `e2b9a0a094e0ff40510f0cd4fcba969b7bfd0156`; final exact-tab-label source `835d4a2c2f5862e11b658c05b045597a417e9846`. Challenge and Further reading are accepted. The owner approved the AES-01 decision on 2026-12-11 and its fix is retained at deployed head `126bc73efebe2063a6ddb7f0e88813a206b2d822`. That later direct Paul Clark commit adds a quantum-AES claim tied to an additional source after this pre-amendment pass had already read eight primary sources. Under the five-source cap, Accuracy is now **blocked** pending the AES-10 scope/source decision; the earlier 1 fixed and 8 no-change dispositions remain final.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| AES-01 | Identical first-block GCM captures become an all-zero “Recovered H”; `src/forbidden.ts`, caller of `recoverH`. | CL11469; doi:10.6028/nist.sp.800-38d; §§6.4, 7.1; independent single-block algebra `H² = (T1 xor T2)/(C1 xor C2)`. | fixed | commit: 7b93726fc65d41f5d9f39bb6aa247a7a7b972547 returns `insufficient: true` with no H, S or forgery when the captured ciphertexts are equal, and the panel says the tag equation then gives no information about H and that distinct messages are needed. Valid attacks, the control run and published vectors are unchanged; unit and end-to-end tests cover identical captures and messages equal only in their first 16 bytes. |
| AES-02 | AES block and key sizes; cipher overview, compare controls and README. | CL11485; doi:10.6028/nist.fips.197-upd1; §§3.4, 5. | no-change | reason: the lab correctly uses AES's 128-bit block and distinguishes AES-128 and AES-256 key sizes from that fixed block width. |
| AES-03 | ECB repetition and the IV/counter requirements of CBC, CFB, OFB and CTR; mode exhibits and Challenge. | CL11473; doi:10.6028/nist.sp.800-38a; §6 and appendices. | no-change | reason: the repeated-block ECB mechanism and the mode-specific IV/counter statements match the standard and are scoped to the demonstrated misuse. |
| AES-04 | Encrypt-then-MAC needs independent keys and authentication of the entire ciphertext, including the IV; composition panel and README. | CL615; doi:10.1007/s00145-008-9026-x; §§1.2, 4.3. | no-change | reason: the lab's secure composition uses independent keys and authenticates the IV with the ciphertext; it does not generalize the result beyond the stated construction. |
| AES-05 | GCM's GHASH framing, nonce requirement and tag assurance; GCM exhibits and forbidden-attack qualifications. | CL11469; doi:10.6028/nist.sp.800-38d; §§6–8 and Apps. A–C. | no-change | reason: the lab counts the complete GHASH input, requires nonce uniqueness and qualifies the effects of tag truncation; AES-01 is the identical-capture edge, fixed separately. |
| AES-06 | Repeated GCM nonces yield polynomial constraints and may leave multiple candidates; forbidden-attack panel. | CL230; official USENIX WOOT 2016 paper; §3. | no-change | reason: the general capture path states the polynomial/multiple-candidate boundary and does not claim every pair identifies a unique authentication key. |
| AES-07 | CCM's `B0`, associated-data encoding and nonce-dependent payload bound; CCM exhibit and vectors. | CL18894; doi:10.6028/nist.sp.800-38c; §§5–6 and App. A. | no-change | reason: the implementation and independently pinned fixtures match the standard's formatting and length constraints. |
| AES-08 | CBC padding-validity oracle attack and its scope; CBC exhibit, solution and controls. | CL1531; official USENIX Security 2002 paper; §3, pp.327–338. | no-change | reason: the lab implements the paper's padding-validity mechanism, and its controls distinguish that oracle from a general break of AES. |
| AES-09 | Concrete real-or-random security and predictable/reused CBC IVs; Challenge goal, result and boundary text. | CL18215; doi:10.1109/SFCS.1997.646128; §§2.2, 4.3, pp.394–403. | no-change | reason: the Challenge measures the stated ECB distinguishing game, reports its own run data and explicitly avoids claiming that AES itself is broken. |
| AES-10 | Post-pass quantum guidance says NIST permits continued AES use and qualifies Grover's practical cost; `index.html`, Why This Matters. | Additional NIST PQC FAQ and secondary article introduced by commit `126bc73`; neither is among this lab's already-over-cap selected sources. | blocked | decision needed: remove this new claim family from the rollout audit scope or authorize a source substitution/cap exception. The direct upstream wording and its successful Pages deployment are preserved; no cryptographic code, Challenge outcome or selected Further reading entry changed. |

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

Baseline `3832b93e1bf0b9312f15624f71b18ba084a7c5d2`; clean implementation `3114a7c`; reviewed rollout source `60595e32cc966cd274e2f239008a0eb2bca15701`; current deployed content source `a0d9fcbede78102d158097b454ba8ead106e7195`. The original eight-source pass closed with eight no-change findings, but post-pass source `985fe2f` states claims about the February 2025 second public draft that none of those eight selected records settles. The amended five-source cap forbids opening an additional source after this already-over-cap legacy pass. Person-authored follow-ups through `a0d9fcb` scope the already-reviewed Beyne estimate to its paper setting, separate research findings from the draft decision and distinguish repeated ciphertext values from the rows they occupy; those changes close as rechecks of FW-03 and FW-04 without opening another source. Current state: **0 fixed, 1 blocked and 8 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| FW-01 | FF1/FF3 interfaces, parameters and the minimum-domain requirement; scope timeline, implementation and README. | CL11475; doi:10.6028/nist.sp.800-38g; §§4–6. | no-change | reason: the lab identifies the original standard, labels FF3-1 as draft-only, checks the original minimum domain where applicable and explicitly marks the Challenge's 16-point domain as nonconforming. |
| FW-02 | Small-domain FF3 chosen-tweak attacks and the revision history; scope and codebook panels. | CL285; doi:10.1007/978-3-319-63715-0_23; §§3–4, pp.679–707. | no-change | reason: the page attributes the small-domain attack accurately, distinguishes its existing codebook demonstration from the separate chosen-tweak message-recovery Challenge and does not treat either as a conforming production parameter set. |
| FW-03 | Multi-target attacks on small-domain Feistel FPE and their query/round limits; attack contrast and equality-leak scope, rechecked after owner commit `a0d9fcb`. | CL393; doi:10.1007/978-3-319-96884-1_8; §§3–5, pp.221–251. | no-change | reason: the lab presents these as published attacks the toy browser exercise contextualizes, not as results reproduced by its four Challenge constructions, and now distinguishes observed repeated ciphertext counts from identifying their plaintext values. |
| FW-04 | Linear cryptanalysis of FF3-1 and the scope of the worked parameters; scope timeline and attack contrast, rechecked after owner commits `3db9e0c`, `1cff6f3` and `a0d9fcb`. | EP2021-0815; doi:10.1007/978-3-030-84242-0_3; §§3–5, pp.41–69. | no-change | reason: the page correctly says the paper's six-digit example sits at the revision's million-point floor, states distinguishing advantage and partial message recovery as separate published results, and separately scopes its own 16-point classroom experiment. |
| FW-05 | Format re-identification with auxiliary information; shape-leakage panel. | CL090; official ePrint 2026/993; §§3.1–3.2. | no-change | reason: the lab uses an invented roster and qualitative narrowing example, cites the paper's mechanism and imports none of its empirical rates as measurements. |
| FW-06 | Chosen-tweak message recovery and the Left-Half Recovery vote; Challenge goal, solution and predicted outcomes. | CL394; doi:10.1145/2976749.2978390; §§4–5, pp.444–455. | no-change | reason: the Challenge implements the paper's paired-message game and vote, while explicitly deriving its tiny-domain predictions independently because the paper's theorem precondition does not hold for those parameters. |
| FW-07 | Swap-or-not construction and bound; swap-or-not panel and Challenge control. | CL16264; doi:10.1007/978-3-642-32009-5_1; Figure 1 and Theorem 4, pp.1–13. | no-change | reason: the lab implements the defined construction with 108 rounds and labels the combined query ceiling as the lab's own calculation rather than a number stated by either source. |
| FW-08 | FF3 slide attacks at larger domains; attack contrast and limitations. | EP2019-0244; doi:10.1007/978-3-030-17656-3_4; §§3–5, pp.85–116. | no-change | reason: the page lists the published larger-domain result as work its tiny browser experiment does not reproduce and makes no production-key or AES-break claim. |
| FW-09 | Post-pass statements that the February 2025 second public draft retains FF1, drops FF3/FF3-1 and makes one million values an FF1 parameter floor; `src/ff1.ts` and `src/ui.ts` at `985fe2f`. | Governing second public draft is not among the pass's selected records. | blocked | decision needed: substitute the governing draft within the five-source cap, or explicitly exclude this post-pass claim family from the rollout audit. The owner-authored wording and passing deployment are preserved; no extra source was opened. |

<!-- accuracy-lab: otp-vault -->
## OTP Vault

Baseline `835cd57693330fea077290a7970164b2128b0ba8`; clean implementation `7bdd3427985ed796ddebe87ffa671285d3eca9b5`; mutation-evidence source `c248c77b91952c144d4f1dcd54a136198ca1d7bd`; final source-edition correction `d5f9f094e827e924ba3a8d3f00aba0413d6f3bbf`. All six selected source records were checked against the claims they address. The pass has **2 fixed, 0 blocked and 5 no-change** findings, so the Accuracy track is complete. The fixes change citations and qualifications only; pad generation, XOR arithmetic, distributions, fixtures and expected outcomes are unchanged.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| OTP-01 | Perfect secrecy for a fixed message space, the key-space bound and prior preservation; OTP, secrecy, limits and prior panels. | TP021; doi:10.1002/j.1538-7305.1949.tb00928.x; introduction and §10, printed pp.679–682. | no-change | reason: the page retains a secret, independent, uniform, one-use pad of the same byte length and distinguishes the exact theorem from a finite browser experiment and from the browser random-number source. |
| OTP-02 | The source notes mixed a 2021 third-edition label with numbering from the revised 2025 Katz–Lindell edition; `src/otp/eav-challenge.ts:4–15`, `src/ui/limitsPanel.ts:158` and `brief-extension.md:5–6`. | BOOK-KatzLindell; doi:10.1201/9781003398134; revised third edition, Chapter 2, Definitions 2.3 and 2.6, Lemmas 2.5 and 2.7, Theorems 2.11–2.12. | fixed | commit: 7bdd3427985ed796ddebe87ffa671285d3eca9b5 identifies the revised 2025 edition and corrects the eavesdropper definition/equivalence references; follow-up commit d5f9f094e827e924ba3a8d3f00aba0413d6f3bbf removes the final historical 2021 edition label from the extension brief. |
| OTP-03 | The repeated-pad Challenge attributed its multiple-message boundary to Chapter 2 instead of the edition's actual definition and proposition; Challenge source and documentation. | BOOK-KatzLindell; doi:10.1201/9781003398134; Definition 3.18 and Proposition 3.19. | fixed | commit: 7bdd3427985ed796ddebe87ffa671285d3eca9b5 cites Definition 3.18 and Proposition 3.19 and explicitly describes the lab's sequential two-query adaptation without changing its equality attack or measurements. |
| OTP-04 | Perfect secrecy does not provide integrity, while the paper's two-message secrecy definition excludes equal messages; OTP and Challenge qualifications. | CL968; doi:10.1007/978-3-642-20728-0_2; introduction and §3.1. | no-change | reason: the page demonstrates XOR malleability separately and does not present its same-versus-different reuse game as the paper's distinct-message-only definition. |
| OTP-05 | One-use information-theoretic secrecy must quantify over all allowed message distributions and does not cover repeated use; limits and Challenge. | CL967; official ePrint 2012/383; §§3.1–3.4. | no-change | reason: the page separates fresh and reused games and preserves the ePrint URL because the similarly named conference DOI was not established as the saved broader version. |
| OTP-06 | Imperfect randomness requires a scoped source model; the lab's independent one-quarter bits are not a theorem about every weak source. | CL964; doi:10.1007/978-3-662-48000-7_23; introduction and §3.1. | no-change | reason: the page labels the biased pad as one deliberately broken generator and derives its popcount prediction from the stated binomial distribution. |
| OTP-07 | XOR reuse, compatible keys and Bayesian prior preservation; prior, two-time-pad, keystream and import panels. | BOOK-BonehShoup; official version 0.6 PDF, §§2.1.1–2.1.3 and 3.3.2. | no-change | reason: the page distinguishes exact arithmetic and likelihood cancellation from the language assumptions used by crib dragging and says its repeated keystream is a stand-in rather than an AES or ChaCha20 implementation. |

<!-- accuracy-lab: vigenere-break -->
## Vigenère Break

Baseline `b8d4a1a45b79cdd17ba1afaf425a8fa2f69f3a70`; clean migration `fae78a9ea5d474a1cb4e6e91579a1ddfad4e1ed8`; accepted deep-link follow-up `a69b31dac043a7c56c0bb90780af4320daf3ea31`. All seven selected source records were checked against the claims they address. The pass has **4 fixed, 0 blocked and 3 no-change** findings, so the Accuracy track is complete. The fixes change citations and qualifications only; the cipher, generator, key ranges, first-IoC threshold, candidate domain, fixtures and expected outcomes are unchanged.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| VB-01 | Historical attribution and the modern A–Z convention; README What It Is and cipher exhibit. | CM056; doi:10.3384/ecp2020171007; §§3–5 and conclusion. | no-change | reason: the page treats its formula as a modern classroom convention and does not attribute the whole keyed polyalphabetic family to one inventor. |
| VB-02 | The catalog year 1922 was paired with a saved report whose title page is the Washington 1935 edition; Further reading and README source list. | CM349; official NSA copy, title page, introduction, printed pp.39 and 60. | fixed | commit: fae78a9ea5d474a1cb4e6e91579a1ddfad4e1ed8 cites the saved 1935 edition while retaining the introduction's distinction from Friedman's earlier Riverbank work. |
| VB-03 | Challenge/workbench prose implied that only the right split produces English-shaped columns and that a threshold crossing identifies a unique key length; `src/vigenere/key-challenge.ts`, `src/ui/breakWorkbench.ts`, README and Challenge worksheet. | CL22171; doi:10.1080/01611190600803819; opening model and pp.350–352. ARX-2309.15240v1; doi:10.1080/01611194.2023.2275583; §§2–3. | fixed | commit: fae78a9ea5d474a1cb4e6e91579a1ddfad4e1ed8 says Kasiski factors are evidence and that candidate periods, divisors and multiples can preserve language-shaped columns; the existing 1–20 search and first average IoC above 0.06 remain a bounded heuristic. |
| VB-04 | The one-use control statically predicted “Success 0,” which could be read as a universal zero guessing probability; Challenge panel, `docs/attack-challenge.md` and README. | TP021; doi:10.1002/j.1538-7305.1949.tb00928.x; introduction and §10, printed pp.679–682. | fixed | commit: fae78a9ea5d474a1cb4e6e91579a1ddfad4e1ed8 preserves the observed unit 0/60 and browser 0/10 controls while explaining that perfect secrecy preserves the nonuniform prior and the best prior exact guess remains nonzero but astronomically small. |
| VB-05 | HMM performance and language modeling as an extension to the lab's simple frequency solver; Further reading and workbench qualification. | CL1886; official HistoCrypt source, §§2.1–2.2, §3 setup and §4. | no-change | reason: the page identifies the HMM method as a reading extension and scopes its own measured rates to the exact 300-letter generator and IoC/chi-squared program. |
| VB-06 | Candidate-range, text-length and period-multiple sensitivity; Challenge prediction and workbench boundaries. | ARX-2309.15240v1; doi:10.1080/01611194.2023.2275583; §§2–3. | no-change | reason: the source-informed wording correction in VB-03 leaves the lab's tested generator, ranges, threshold and independent predicted rates intact and does not claim the paper certifies them. |
| VB-07 | Existing page references pointed broadly to pages without identifying the repeating-key and SageMath examples; README and Further reading. | BOOK-Esslinger; official CrypTool book, §2.2.4, §2.8.2.5 and §§3.5.2–3.5.3. | fixed | commit: fae78a9ea5d474a1cb4e6e91579a1ddfad4e1ed8 points to §2.2.4 and §2.8.2.5 for the cited examples and labels chapter 3 as a heuristic-search extension rather than the lab's exact breaker. |

<!-- accuracy-lab: salamander -->
## Salamander

Baseline `cea6e42a970d310fd24e8a7f2f3b5596f49b862e`; reviewed implementation `240a6a9a20220cda816bff606238b8ceb3cf54ac`; mutation-evidence and deployed source `44d00717d10362f377720eb43cdb819e3975a92a`. All ten selected sources were checked against the claims they address. The owner approved the SA-06 decision on 2026-12-11; its fix is deployed at `971b487ebab8fb24acdec7be8c2251ffbb69082c`. The pass has **6 fixed, 0 blocked and 6 no-change** findings, so the Accuracy track is complete. SA-06 was a latent unused helper defect, not an observed failure of the displayed GCM, CAU-C1 or CAU-C4 games, and the served assets are byte-identical before and after it.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| SA-01 | The two-key GCM ciphertext is a key-commitment/franking counterexample, while ordinary authentication under a supplied secret key still holds; headline, attack, image and abuse panels. | EP2019-0016; doi:10.1007/978-3-319-96884-1_6; §§3.1–3.2 and Figure 2. | no-change | reason: the page uses two attacker-known keys, requires both WebCrypto tag checks to pass and keeps its region-based teaching construction distinct from the paper's attachment-format and deduplication system attack. |
| SA-02 | The 24-bit CAU-C1 birthday exercise predicted 2048-key success as 0.118; Challenge prediction. | CL2697; doi:10.1007/978-3-031-07085-3_29; Proposition 4.3, Figure 8 and Theorem 5.1. | fixed | commit: 240a6a9a20220cda816bff606238b8ceb3cf54ac — corrected the independently evaluated ideal-cipher collision probability to 0.117 while retaining the construction, 8192-key 0.865 target and search sizes. |
| SA-03 | The browser gate said 10 games with at most five wins had probability below 0.001 under p=0.865; `e2e/student-challenge.spec.ts`. | CL2697; doi:10.1007/978-3-031-07085-3_29; Proposition 4.3; independent exact binomial calculation. | fixed | commit: 240a6a9a20220cda816bff606238b8ceb3cf54ac — the old event has probability about 0.0357; the gate now requires at least 19 wins in 30 games, whose lower-tail probability is about 0.00030. |
| SA-04 | The affected-construction row could read as if Poly1305 used the displayed GCM equation verbatim; affected-AEAD panel. | CL518; official USENIX Security 2022 paper; §§3.4–5. | fixed | commit: 240a6a9a20220cda816bff606238b8ceb3cf54ac — the row now states that Poly1305 needs separate restrictions and arithmetic and that the page does not reuse its GCM derivation. |
| SA-05 | WebCrypto acceptance language could be read as covering the page's custom CAU controls; introduction and README. | CL11469; doi:10.6028/nist.sp.800-38d; §§5.2.2 and 7.2. | fixed | commit: 240a6a9a20220cda816bff606238b8ceb3cf54ac — WebCrypto evidence is now scoped to standard GCM; CAU-C1 and CAU-C4 are named as separately tested page constructions. |
| SA-06 | `src/crypto/ghash.ts:61–63` passes empty ciphertext through `toBlocks`, adding a zero ciphertext block when AAD is nonempty. | CL11469; doi:10.6028/nist.sp.800-38d; §§6.4 and 7.2. | fixed | commit: 971b487ebab8fb24acdec7be8c2251ffbb69082c — `gcmTag` now omits an empty ciphertext as it already omitted empty AAD, matching `ghashAC`. `src/crypto/ghash.test.ts` adds McGrew–Viega Test Case 4 and an empty-plaintext/16-byte-AAD GMAC vector, each checked against the fixed tag and WebCrypto; the GMAC case fails on the old code. Displayed attacks, CAU paths and published vectors are unchanged. |
| SA-07 | The three numbered GCM fixtures and their source are distinguished from the later standard; KAT notes, tests and README. | CL18649; official NIST mode-development source; Appendix B Test Cases 1–3. | no-change | reason: the fixture bytes match the original submission's Appendix B and the page cites SP 800-38D separately rather than misattributing the vector appendix. |
| SA-08 | GCM-SIV is nonce-misuse resistant but does not promise consequence-free repetition or key commitment; affected-AEAD and limitations panels. | CL18990; doi:10.17487/rfc8452; §9. | no-change | reason: the page states equality leakage and usage limits, separates same-key nonce repetition from its two-key game and grounds the non-commitment claim in CL518 rather than inferring it from the RFC. |
| SA-09 | Context commitment depends on component assumptions and key relationships; property-scope panel. | CL1268; doi:10.46586/tosc.v2024.i2.348-370; introduction and construction assumptions. | no-change | reason: the page distinguishes restricted committing compositions from generic independent-key Encrypt-then-MAC and does not infer commitment from a construction label alone. |
| SA-10 | The MEM integrity theorem has differential-fault type, location, count, timing and idealized-hash restrictions; property-scope panel. | CL1271; doi:10.46586/tosc.v2022.i4.291-324; §§5–7 and Theorem 3. | no-change | reason: the displayed claim retains all named restrictions and the conjectural real-hash boundary instead of advertising universal physical-fault security. |
| SA-11 | Stronger stuck-at/combined leakage-and-fault results automatically invalidate the restricted MEM result; property-scope panel. | CL1091; doi:10.46586/tosc.v2025.i4.199-230; introduction and combined-model restrictions. | no-change | reason: the page says the models have different challenge/decryption, leakage and component assumptions and that passive and active results do not compose automatically. |
| SA-12 | The partitioning-oracle note blurred a built attack with an implementation survey and omitted operational prerequisites; affected-AEAD panel and README. | EP2020-1491; official USENIX Security 2021 paper; introduction, candidate-set model, Shadowsocks study and OPAQUE discussion. | fixed | commit: 240a6a9a20220cda816bff606238b8ceb3cf54ac — the page now says the authors built the Shadowsocks attack but surveyed early nonconforming OPAQUE implementations, and that a manageable candidate set plus an observable acceptance signal are required. |

<!-- accuracy-lab: next-number -->
## Next Number

Accepted lab commit `da24fadbd1b35ad3a26b87a7688a90e0e5056566` (research baseline `36dd23362a50e5f56f773ce4e9deff4442f983a4`). The owner settled the Java question on 2026-12-24. The five selected sources were read in the source review (`docs/challenge-research/batches/legacy-implementations-1.md`), and the papers added on 2026-12-23 were read against the page in the library copies. Accuracy is **completed** with **3 fixed, 0 blocked and 5 no-change** findings.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| NN-01 | The page, worksheet and README said that the Java search fails about once in 65,000 games. | JAVA-SE21-RANDOM, official Java SE 21 specification of `Random`; independent proof over all 65,535 hidden-state differences. | fixed | commit: a503262f5e22fa53523e68d9cc2e22e02165d44f states that two full `nextInt()` outputs fit only one state (smallest gap 1,004,285,185), with the check as a unit test. Generator, search, checker and vectors are unchanged. |
| NN-02 | Exhibit 2 said that the book gives 2^22 for nextDouble. | BONEH-SHOUP-0.6, §3.7.1, pp. 70–71. | fixed | commit: da24fadbd1b35ad3a26b87a7688a90e0e5056566 names Java’s Math.random, which is what the book describes. |
| NN-03 | The Further reading note presented nextInt’s 16 hidden bits as a case of Boyar’s theorem. | CL17464, doi:10.1007/bf02252875, §2 and Theorem 5. | fixed | commit: da24fadbd1b35ad3a26b87a7688a90e0e5056566 says that 16 of 48 bits is more than the theorem covers, and that public constants make a plain search enough. |
| NN-04 | The lattice exhibit’s 98.4375% and 96.875% bounds, and the next-bit game. | BONEH-SHOUP-0.6, Lemma 3.7, Attack Game 3.2, Theorems 3.4 and 3.6. | no-change | reason: the page applies the first bound to all multipliers and only the weaker one to its odd-only sample, and its game matches the book’s. |
| NN-05 | Secret constants make a congruential generator safe. | CL35485, doi:10.1145/58562.59305, abstract, Theorem 2 and §3. | no-change | reason: the note says that the sequence is inferred without them, and that the toy Challenge’s rule is public anyway. |
| NN-06 | Truncating outputs makes the generator safe; the lattice exhibit is the general attack. | CL11188, doi:10.1145/22145.22184, abstract and §3; CL003, doi:10.46586/tosc.v2020.i3.175-196, abstract and §6.2. | no-change | reason: the exhibit is scoped to the book’s 512-bit generator and two outputs, and shows a refusal when the candidate is not unique. |
| NN-07 | Ordinary counts of ones and runs show that output is unpredictable. | CL30749, doi:10.1109/tdsc.2016.2537799, abstract and §2.1; NIST-SP800-22r1a, doi:10.6028/NIST.SP.800-22r1a, §2.3. | no-change | reason: Exhibit 5 makes the opposite point and says that its two counts are not the NIST tests. |
| NN-08 | A half-win rate against ChaCha20 proves that it is secure. | CL31212, doi:10.1137/0213053, abstract; CL18605, doi:10.17487/RFC8439, §2.3 and §2.4.2. | no-change | reason: the page, worksheet and README limit the result to the tested programs; the control’s 96-bit nonce and 32-bit counter follow the RFC. |

## ECDSA Forge

Source review only; Accuracy pass **BLOCKED** on the requested decision. Baseline `cd008286c9a3ffe84aa93d994dfedb12b5be34ca`.

| Claim and location | Source | Evidence / disposition |
|---|---|---|
| Counter-nonce recovery is unconditionally successful and r never repeats; worked prediction, worksheet and README | SEC2v2 section2.4.1; ePrint2025/705 section4; independent ECDSA elimination and fixed actual-adapter fixtures | Decision requested from owner: state exact recovery conditional on two valid signatures and a nonzero recovery denominator. A concrete valid transcript has zero denominator and the unchanged attack loses; opposite nonces can share r; a counter may also reach invalid nonce zero. Preserve all crypto, distributions, attacks, scoring and vectors. |
| Reuse attack failure is assigned a random s-equality chance, and reuse-on-counter success is described as exactly zero | Same ECDSA equation, fixed SHA-256 hashes of the worked messages, independently derived key/nonce examples | The same requested decision covers the necessary related qualifications. The two fixed hashes differ modulo n, so valid reused-nonce signatures have distinct s and exact recovery. A signer can instead reject an invalid signature. A separate concrete counter transcript lets the reuse program accidentally recover the key, so near-zero measured behavior is not an exact-zero theorem. Retain all seeded positive/negative counts and add independent exceptional cases; do not invent an unconditional probability bound. |

<!-- accuracy-lab: enclave-breach -->
## Enclave Breach

Literature pass completed against accepted live build `ce37f8591cd1eb321812e7f69c07c04d7a9547af`. The owner approved the EB-02 decoder decision on 2026-12-11; its fix is deployed at `726a07d5cacc9d72fde5b3310ab8578258f78c72`. The pass has **2 fixed, 0 blocked and 3 no-change** findings, so the Accuracy track is complete. Cryptographic schedules, vectors and Challenge predictions were not changed.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| EB-01 | The T-SGX scope note said the operating system never observes a page fault; `src/main.ts`, scope panel | CL14013, doi:10.14722/ndss.2017.23193, §§II-C2, II-D, III-A–B, IV and VII | fixed | commit: f915ca528a3d1a8c8e1339027838a8483288984e — the page now says a synchronous page fault aborts the protected transaction before the operating system receives its faulting address, under the paper's access and detection assumptions. It no longer reads as a universal no-side-channel claim. |
| EB-02 | Recovery claims the trace cannot distinguish exponent 0 from 1; a fully erased trace reports a known leading 1; `src/attack/recover.ts` and recovery panel | CL18476, doi:10.1109/SP.2015.45, §§II-A and III-A, plus independent derivation of the lab's unchanged page schedule | fixed | commit: 726a07d5cacc9d72fde5b3310ab8578258f78c72 — recovery reads the loop page: a complete trace without it is exponent 0 and one with it but no square or multiply is exponent 1, since the full traces have 3 versus 4 faults while their S/M projections are both empty. A trace cut before the loop page reports zero known bits, shown as “(none)”. Exponentiation, page schedules, default `0xb5` vectors, the width-64/128-operation schedule and all Challenge predictions are unchanged; unit and claims tests cover exponents 0 and 1 and the lost-trace case, and source mutations re-ran 11/11 killed. |
| EB-03 | The operating system sees page numbers but not enclave memory contents or offsets within a page; threat-model and OS panels | CL18476, doi:10.1109/SP.2015.45, §§II-A, II-B and III; EP2016-0086, official ePrint 2016/086, §§6.6.4 and 6.6.7 | no-change | reason: the page explicitly scopes this as a browser model, not SGX hardware, and distinguishes page-number observations from within-page contents. |
| EB-04 | The fixed-width square-and-multiply rewrite is page-oblivious for this model, not generally constant-time; oblivious and scope panels | CL18476, doi:10.1109/SP.2015.45, §VII; CL4518, doi:10.14722/ndss.2018.23239, §§II-B, III-A and IV-D2 | no-change | reason: the page limits the result to its declared page observer and presents ZeroTrace as a separately engineered reading extension, not code used by the lab or evidence of JavaScript constant-time behavior. |
| EB-05 | Full traces and unequal fault counts give exact success 1, while equal-count and oblivious controls have exact success 1/2; Challenge contract, worksheet and README | CL18476, doi:10.1109/SP.2015.45, §III-A, plus independent enumeration of the lab's preserved schedules and fair hidden bit | no-change | reason: the full and unequal-count candidates have distinct observable traces/counts; equal-count and oblivious observations are identical across the two fair-bit branches. The page correctly reports success and unnormalized advantage `2p−1`, with finite-run Wilson intervals. |

## Commit Gate

Source review only; Accuracy pass **BLOCKED** on the requested decision. Baseline `fccb9ee91ae7ab775063b17a5c6fc7856f34a005`.

| Claim and location | Source | Evidence / disposition |
|---|---|---|
| The32-byte salted-hash worked program succeeds exactly1/2 because its differently sized inputs cannot match one-byte guesses; student-challenge.ts, worksheet and README | CL14734 doi:10.1007/3-540-68697-5_16 section1.3 pp.205–206 and independent probability derivation | Decision requested from owner: qualify approximate half success under the stated hash-hiding assumption and update its exact wording owner. For fixed SHA256 the success is1/2+(p0−p1)/2; different input lengths do not prove equal probabilities or exclude equal digests. Preserve every cryptographic implementation, worked program, numerical acceptance threshold, finite one-byte enumeration and Pedersen's exact-half theorem. |

<!-- accuracy-lab: dc-net -->
## DC-net

The literature and implementation pass is complete at `82164b861f5e3786cf11812781a751956c5ffda2`; mutation evidence is retained through `d093dd9f7ada227894b515e767f17e0467b07178`. Five sources were read, within the cap. The pass has **1 fixed, 0 blocked and 2 no-change** findings.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| DC-01 | Basic DC-net was compared with Verdict using blanket disruption-prevention wording; limitations and README. | CL18823, doi:10.1007/3-540-46885-4_33; CL16358, doi:10.1007/978-3-540-24676-3_27; ARX-1209.4819v3, official USENIX record; EP2015-1213, doi:10.1007/978-3-662-54970-4_23. | fixed | commit: 82164b861f5e3786cf11812781a751956c5ffda2 keeps Bos–den Boer, Golle–Juels, Verdict and Footprint as separate extensions and qualifies Verdict's eager, lazy and hybrid verification modes without adding a protocol exhibit. |
| DC-02 | The ordinary observer and one-member path coalition cannot distinguish C from E, while the isolating coalition succeeds exactly; Challenge contract and README. | CL17461, doi:10.1007/bf00206326, §§1.1–1.4; independent enumeration of the lab's five-cycle view. | no-change | reason: ideal uniform masks make the first two joint views identical and give exact success 1/2; the isolating coalition knows C's incident masks and succeeds exactly because the payload is constrained nonzero. |
| DC-03 | Anonymity is limited to the declared observer graph and separated from collision, disruption, dropout, reuse and later disclosure; limitations. | All five selected records and the preserved game model. | no-change | reason: the page does not infer sender anonymity, accountability or availability outside the stated model. |

<!-- accuracy-lab: rsa-educational -->
## Educational RSA

The original literature and implementation pass is complete at `64823b0b36454b0527bba38df3d0d08c025470d2`; the shared-package dependency correction is `fd61f8c8544fb1efffd1febeea766b74e6e8b75b`. Five sources were read, exactly at the cap. Direct Paul Clark commits through deployed content source `c4fc1fd06ecf2353ecaf77c8d633474e3f761a97` corrected the RFC 8017 editor metadata and preserve significant input whitespace, but also add security-strength, TLS and Authenticode-format claims sourced to three additional primary records. Accuracy remains **blocked** pending RSA-06 and RSA-07; the two fixed and three no-change dispositions below remain final.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| RSA-01 | A stale browser assertion still owned the exact text `Success 1/2` for the randomized OAEP control; browser claims test. | CL10132, doi:10.21236/ada606588, §§V–VI; CL18904, doi:10.17487/rfc8017, §§5.1, 7.1 and 7.1.1. | fixed | commit: 64823b0b36454b0527bba38df3d0d08c025470d2 synchronizes the assertion with the approximately-half measured wording without changing the numerical gate or cryptographic implementation. |
| RSA-02 | Textbook equality wins exactly, while the RSA-OAEP control is approximately half and ciphertext nondeterminism is not itself a security proof; Challenge and README. | CL10132, doi:10.21236/ada606588, §§V–VI; CL18904, doi:10.17487/rfc8017, §§5.1, 7.1 and 7.1.1. | no-change | reason: deterministic public encryption permits exact candidate recomputation, while the page scopes the OAEP result to the finite declared game rather than claiming a theorem from ciphertext variation alone. |
| RSA-03 | The 2048-bit display is a model estimate and the RSA-704 cost is historical, not a portable benchmark; factor panel and README. | CL9728, official IACR ePrint 2012/369, §§1–2. | no-change | reason: the page labels the projection heuristic, says factoring was not run and excludes implementation, hardware and parallelism. |
| RSA-04 | Physical power leakage is not assessed by the public browser oracle; limitations. | CL13824, doi:10.1007/11894063_27, attack model. | no-change | reason: the boundary is explicit and no power-attack outcome is inferred from the arithmetic exhibits. |
| RSA-05 | RFC 8017 citation omitted its named editor; `src/reading.ts` and README Primary Sources. | CL18904, doi:10.17487/rfc8017, document header and DOI metadata already selected within the cap. | fixed | commit: a7e729599f10add5dd95844f69ca7ed30238d742 adds K. Moriarty (ed.) without changing the DOI, paper ID, entry order or Challenge. |
| RSA-06 | Post-pass prose states the RSA-2048/RSA-3072 classical strength mapping and TLS 1.3 RSA/PSK boundaries; overview and README. | NIST SP 800-57 Part 1 Rev. 5 and TLS 1.3 were added after the five selected primary sources were consumed. | blocked | decision needed: remove these new claim families from the rollout audit scope or substitute sources within the cap. The direct upstream wording and successful Pages deployment are preserved; Challenge logic and selected Further reading entries are unchanged. |
| RSA-07 | Post-pass code-signing prose states the Authenticode PE-image coverage boundary; README at `d6d5804`. | Microsoft PE/COFF Authenticode documentation was added after the five selected primary sources were consumed. | blocked | decision needed: remove the Authenticode-format claim from this audit scope or substitute its governing source within the cap. The narrowed integrity wording and successful deployment are preserved. |

<!-- accuracy-lab: patron-shield -->
## Patron Shield

The literature and implementation pass is complete at `368addc`; mutation evidence and the production-dependency correction are retained through `04b493a926a4b7d724c7a95903f68710b0c2fc74`. Three sources were read. The pass has **0 fixed, 0 blocked and 3 no-change** findings.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| PS-01 | One uniform server gives exact success 1/2, the named biased-mask classifier gives 3/4, and collusion gives 1; Challenge and privacy panel. | CL19763, doi:10.1109/sfcs.1995.492461, end of §2 and §3.1; independent finite enumeration. | no-change | reason: the construction gives the stated 1/2, 3/4 and 1 outcomes; the biased classifier's conditional rates are 15/16 and 9/16. |
| PS-02 | Privacy is scoped to the lookup index and excludes transport, metadata and deployment protections; limitations. | CL14050, official USENIX Security 2011 record; EP2021-0345, official USENIX Security 2021 record. | no-change | reason: the qualifications match the deployment papers' broader threat models and do not claim those protections for the basic browser construction. |
| PS-03 | Unit Needs lists Shamir secret sharing for this lab. | Catalog Unit Needs row 27; CL19763 construction. | no-change | reason: this implementation is replicated XOR/subset PIR, not Shamir; the rollout neither adds Shamir nor marks that need filled. |

<!-- accuracy-lab: bcrypt-forge -->
## Bcrypt Forge

The literature and implementation pass is complete at `dd5003efabf75670c9925fbad37ee348415beba1`; mutation evidence is retained through `5e82ab4d3faf6f643749209eb1b49a11bd37893a`. Five sources were read, within the cap. The pass has **3 fixed, 0 blocked and 1 no-change** findings.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| BF-01 | `2^cost` was called bcrypt “iterations”; README and work display. | CL18645, official USENIX 1999 paper, §§4–5 and Figures 2–3. | fixed | commit: dd5003efabf75670c9925fbad37ee348415beba1 calls these Eksblowfish key-expansion rounds/calls while preserving the exact 64/129 and 128/257 modeled counts. |
| BF-02 | The 72-byte boundary could read as a universal historical bcrypt property; README and ordinary input path. | CL18645, §5; bcryptjs 3.0.3 interface used by the lab. | fixed | commit: dd5003efabf75670c9925fbad37ee348415beba1 scopes concrete UTF-8 truncation behavior to the implementation and discloses it on the ordinary password path without transferring the paper's historical 56-byte pseudocode limit to bcryptjs. |
| BF-03 | Browser timing and cost tuning could read as portable attack cost; benchmark panel and README. | CL471, official ePrint 2015/265; ARX-2101.10374v2, doi:10.48550/arXiv.2101.10374; CL9775, official ePrint 2015/139. | fixed | commit: dd5003efabf75670c9925fbad37ee348415beba1 labels timings as local measurements and keeps differentiated password-distribution and hardware results outside the lab's uniform 229-word modeled work. |
| BF-04 | Argon2 context establishes that bcrypt is universally obsolete. | CL256, official ePrint 2016/104, abstract and introduction. | no-change | reason: the page presents bcrypt as a legacy or deployed choice with specific limits rather than claiming universal optimality. |

## Babel Hash

Batch source review reached the five-source cap. Accuracy pass **BLOCKED** on two live claim families that those five sources cannot settle. Current finding counts are **0 fixed, 1 blocked and 3 no-change**.

| Claim and location | Source | Evidence / disposition |
|---|---|---|
| SHA-256 exposes the chaining state and strengthened padding needed by the prefix-MAC length extension; exhibit, Challenge and README | CL18621, doi:10.6028/nist.fips.180-4, §§5.1.1–5.2.1 and 6.2; EP2009-0177, doi:10.1007/978-3-642-01001-9_22, §1 | **no-change** — scope the result to the raw prefix construction and preserve the extension fixtures. It is not a claim that every SHA-256 use is forgeable. |
| HMAC control rejects the state-resuming program; Challenge and README | EP2006-0043, doi:10.1007/s00145-014-9185-x, §1 and §§5.1–5.5 | **no-change** — the cited theorem is conditional; the finite control demonstrates only this attack's failure and does not establish platform timing behavior. |
| The collision reading applies to full SHA-256 | CL5581, official IACR ePrint 2026/1120, §1 and §§4.2–4.3 | **no-change** — describe it only as a reduced-step SHA-2 result. |
| BLAKE3 tree/XOF statements and Grover `2^128` quantum-scaling statements; README and comparison/quantum prose | The selected five sources do not include a primary BLAKE3 source or the original Grover theorem | **blocked** — the earlier packet placed both supporting sources beyond the new cap. Missing evidence: a primary BLAKE3 specification/paper and the original quantum-search theorem. Do not read a sixth source. Decision needed: remove these claim families from this pass's audited scope, substitute them into the five canonical selections, or revise the source cap. |

<!-- accuracy-lab: chacha20-stream -->
## ChaCha20 Stream

The literature and implementation pass is complete at `6ec5b942ff9cb2bf7dd000bbe5659a5d7ad01e65`; mutation evidence is retained through `f081f87fa068a8e1ce5cb6a55a3def4b1ade6219`. Five sources were read, within the cap. The pass has **3 fixed, 0 blocked and 2 no-change** findings.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| CS-01 | Counter capacity was described as 256 GB; limits prose. | CL18605, doi:10.17487/rfc8439, §§2.3–2.8 and §4. | fixed | commit: 6ec5b942ff9cb2bf7dd000bbe5659a5d7ad01e65 states 256 GiB for 2^32 64-byte blocks and retains block-zero reservation in the AEAD construction. |
| CS-02 | ChaCha20 was described as broadly 2–3× faster and side-channel resistant; README. | CL10203, author manuscript; CL4392, doi:10.1007/978-3-319-71667-1_4; CL4391, doi:10.1109/fdtc.2017.14. | fixed | commit: 6ec5b942ff9cb2bf7dd000bbe5659a5d7ad01e65 scopes performance to measured implementations and hardware and says ARX removes table lookups without claiming end-to-end side-channel or fault resistance. |
| CS-03 | Random 96-bit nonces were said to stay safe for a fixed message count; Challenge control. | CL18605, doi:10.17487/rfc8439, §4. | fixed | commit: 6ec5b942ff9cb2bf7dd000bbe5659a5d7ad01e65 states RFC 8439's nonce-uniqueness requirement and does not promote a random-nonce heuristic into a universal protocol guarantee. |
| CS-04 | Reduced-round cryptanalysis breaks ordinary 20-round ChaCha20; research trace. | CL2879, doi:10.1007/978-3-031-91107-1_15, introduction, Table 1 and §§5.5–5.6. | no-change | reason: the page keeps the result explicitly reduced-round; the paper does not establish the browser's 20-round encryption as broken. |
| CS-05 | Reused-nonce zero encryption recovers the exact target while fresh nonces defeat the same program; Challenge. | CL18605, doi:10.17487/rfc8439, stream construction; independent byte fixtures. | no-change | reason: the exact positive and negative program behavior, including the leading U+FEFF and byte-identity convention, follows from the declared stream-cipher game. |

## Curve Lens

Batch source review was rechecked at upstream `d1bd21c22f2d04bbe2704e49e21cb618b959e28a` and reached the five-source cap. Accuracy pass **BLOCKED** on claim families outside those five. Current finding counts are **0 fixed, 1 blocked and 2 no-change**, with one wording repair planned.

| Claim and location | Source | Evidence / disposition |
|---|---|---|
| The starved-game explanation calls roughly `q²/n` “that lower bound”; `src/student-challenge.ts` | CL16293, doi:10.1007/3-540-69053-0_18, §§1–2/Theorem 1 | **planned-fix** — Shoup proves a generic-operation lower bound, equivalently an upper bound on success in the stated model. It is not a lower bound of roughly 6% success. Preserve the independently enumerated 736/64,620 program result. |
| The original Diffie–Hellman citation uses a later reprint DOI | CL10131, doi:10.1109/tit.1976.1055638, §III | **no-change in current packet** — pin the original 1976 DOI and exact edition. |
| P-256 parameters, Curve25519/X25519 encoding and all-zero boundary are stated with standards scope | CL18993, doi:10.6028/nist.sp.800-186; CL10186, doi:10.1007/11745853_14; CL18696, doi:10.17487/rfc7748 | **no-change** — keep public parameters, encoding and protocol qualifications distinct from a security proof. |
| Regular/constant-time scalar schedules, the recovered P-256 seed-provenance narrative and new December 2026 policy/advisory wording; README and Panels 2/4 | The selected five sources contain neither the omitted regular-scalar-multiplication papers nor the primary recovered-seed/policy disclosures | **blocked** — person-authored upstream commits `97e109d` and `d1bd21c` add material in the unsettled family. Missing evidence: the relevant regular scalar-multiplication source and primary provenance/policy disclosures. Do not read more. Decision needed: remove these claim families from this pass's audited scope or substitute their canonical sources into the five. |

## Dilithium Reject

Source review only; Accuracy pass **BLOCKED** on the requested decision. Baseline `65fcab4c0573eef45fd74d54ce781edca68e4f13`.

| Claim and location | Source | Evidence / disposition |
|---|---|---|
| A below-threshold iteration-count KS result is labelled “indistinguishable”; surrounding prose infers key independence; src/main.ts verdictLines and e2e/claims.spec.ts parseKsVerdict | CL11488 doi:10.6028/NIST.FIPS.204 sections3.3–3.4 and Algorithm7; CL15989 doi:10.1007/978-3-642-10366-7_35 section3.1; independent finite-test interpretation | Decision requested from owner: retain the existing statistic > critical branch and all numeric consistency, fresh-key and positive-control checks, but state “threshold not crossed — no difference detected by this test” or “threshold crossed — evidence of a distribution difference in this sample.” A finite test does not prove equal distributions; the conventional threshold is approximate for discrete tied counts. Preserve real signing, sample sizes, threshold, simulated control, scoring and published vectors. |
| Broader signature-independence wording conflates different observables | ARX-2610.10992v1 doi:10.48550/arXiv.2610.10992 sections4–5 and8–10; CL080 ePrint2026/2456 sections7–9 | Covered by the same pending wording decision. Accepted hint weight, rejected-response leakage and iteration counts are different observations. Do not claim that this lab's count experiment demonstrates the separate published hint-weight effect or a key-recovery attack. Saved versions and metadata are recorded in the source packet; arXiv DOI verified through DataCite after Crossref returned404. No full-paper reading credit. |

The amended Distinguish batch rechecked this lab at the same source head using five sources. The state remains **0 fixed, 1 blocked and 2 no-change**; no sixth source was read and the pending decision above remains the only blocker.

## Version provenance

EP2000-0039 read in saved expanded journal manuscript, which explicitly identifies the pinned EUROCRYPT2001 paper. CL615 read in July14,2007 author manuscript; pinned DOI verifies the 2008 journal version. Do not claim page-identical layouts or full-paper reading credit. Catalog records were not changed.


<!-- accuracy-lab: privacy-pass -->
## Privacy Pass

Source reviewed at `035a8acc5f74bea76f970d55e53ae80280e35625`; no implementation changes made. This is prior finding CL-PRIVACYPASS-20261129-005, still present at the inspected source. The owner decision was requested during the current rollout.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
|---|---|---|---|---|
| PP-01 | `src/main.ts:237` renders “COLLUSION CHECK · NO COMPUTABLE MATCH” after `issuerCanLink` tests direct point equality; `e2e/claims.spec.ts` pins that wording. | CL6703, Security Analysis of Privately Verifiable Privacy Pass; doi:10.1145/3719027.3765172; §6.2.2 Theorem 6.6 and Appendix D.2. | blocked | decision: approve “NO DIRECT POINT MATCH” and the corresponding owning assertion. The paper derives unlinkability from VOPRF obliviousness in its defined game; a single unequal point pair demonstrates only the displayed comparison. Preserve curve/VOPRF/DLEQ code, outcomes and published vectors. |
| PP-02 | Detailed 2026 Blind-RSA / √eNFS cost, query and deployment claims; README and `src/main.ts` “The Other Token Type” section. | Missing within the amended five-source selection. Catalog search found CL5397 / IACR ePrint 2026/2131 at All Papers row 5655. | blocked | The five slots were consumed by RFC 9576, RFC 9577, RFC 9578, RFC 9497 and RFC 9380. CL5397 was screened but not read after the cap was reached. Preserve its existing citation, do not re-assert the detailed numbers as newly checked, and do not mark the Accuracy pass complete until the owner substitutes this attack source into the five or removes those claims from this pass's audited scope. |
| PP-03 | Shared-key blinding, replay and client-specific configuration statements; protocol and ledger panels. | RFC 9576 §§3.3, 4, 6; RFC 9577 §§2, 5; RFC 9578 §§5, 7; RFC 9497 §7. | no-change | The specifications support the declared ledger-only unlinkability model, identify replay as deployment-dependent, and require consistency mechanisms to prevent client-specific configuration partitioning. Timing, IP and side-channel metadata remain explicitly out of model. |

The amended source-cap result is **0 fixed, 2 blocked and 1 no-change**. The local repository remains on the pre-existing `guard/no-reviewed-release-bypass` branch; no local source was changed.

<!-- accuracy-lab: blind-relay -->
## Blind Relay

Research baseline `049f46aa0ebd7569a9c74a677e1872c5e15b7296`; reviewed implementation `f468e8e2434c3f0353539ff2283c1c73041a64dc`; mutation evidence `829475eff60877c51bbb920efec426be11e5c90e`. Five sources were selected. Final state: **3 fixed, 0 blocked and 1 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| BR-01 | Relay/gateway separation versus OHTTP content privacy, client identity, PIR index privacy and metadata; hero, pipeline and scope prose. | RFC 9458 §§6–7; CL12435 §4 and §6.2; CL9655 compromise cases. | fixed | commit: f468e8e2434c3f0353539ff2283c1c73041a64dc separates the guarantees and states the non-collusion boundary without changing HPKE or BHTTP. |
| BR-02 | Padding or relay separation could be read as defeating arbitrary timing correlation; correlation panel and README. | CL12345 traffic model and padding sections; RFC 9458 §6.5. | fixed | commit: f468e8e2434c3f0353539ff2283c1c73041a64dc says padding hides the declared length join but not arbitrary traffic correlation and scopes the timing result to the browser fixture. |
| BR-03 | RFC vector sizes and HPKE schedule; implementation fixtures and source notes. | RFC 9458 Appendix A; RFC 9180 §§5 and 7.3. | no-change | reason: the 80-byte request, 35-byte response and HPKE derivation match the standards; Erratum 7781 is reported rather than treated as verified. |
| BR-04 | A late correlation result could overwrite a newer padding selection; correlation result lifecycle. | RFC 9458 §6.5 for the declared metadata boundary; source lifecycle inspection and the shared run-snapshot contract. | fixed | commit: f468e8e2434c3f0353539ff2283c1c73041a64dc binds the asynchronous result to its immutable input snapshot and run id while preserving the cryptographic implementation and fixtures. |

<!-- accuracy-lab: card-trick -->
## Card Trick

Research baseline `c5235bf9daa79788d4e3535514a9a486e7757222`; reviewed implementation `c3ddf518ddb8b553e5ba8fc27fe83b278f71b128`; mutation evidence `1d7738f107a0996e2020fd8a5a4c4dad9d733269`. Four sources were selected. Final state: **0 fixed, 0 blocked and 3 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| CT-01 | Uniform, almost-uniform and fixed-cut success rates; Challenge predictions and README. | CL16053 §1.1; independent finite posterior derivation. | no-change | reason: exact rates 1/2, 5/8 and 1 match the page's stated left-rotation convention and fixed Bob bit. |
| CT-02 | Whether one biased-cut example characterizes repeated practical shuffles; leakage panel. | ARX-2511.05111v1, repeated biased-shuffle model. | no-change | reason: the page keeps its preset finite and does not transfer the repeated-shuffle result to every shuffle process. |
| CT-03 | Minimal and optimal card counts; Further reading notes. | EP2015-0865 and EP2018-0951, construction and lower-bound sections. | no-change | reason: the results are reading extensions, not guarantees claimed for the page's exact five-card transcript. |

<!-- accuracy-lab: covert-channel-studio -->
## Covert Channel Studio

Research baseline `2718ce20db844c8e0d4c66867b38538198a5d18f`; reviewed implementation `f20bdaa6b50b2908affe5c2698d30e257f1c73b8`; mutation evidence `03744897ad85dffdfdbec45e9d002db16d73d787`. Five sources were selected. Final state: **1 fixed, 0 blocked and 2 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| CC-01 | Higher throughput was described as always creating a larger statistical footprint; README tradeoff prose. | ARX-1406.2901v2 pattern and countermeasure taxonomy; CL11033 detector and noise results. | fixed | commit: f20bdaa6b50b2908affe5c2698d30e257f1c73b8 scopes the tradeoff to a declared carrier, noise model and detector rather than asserting a universal monotonic law. |
| CC-02 | Cabuk and ordering-detector rates could be generalized to deployments; detector panels. | CL11033 and ARX-2103.00499v1 results sections. | no-change | reason: rates remain dataset- and threshold-specific, and the lab labels its AUC and confusion matrix as synthetic benchmark evidence. |
| CC-03 | Anomaly score could be interpreted as a probability of covert traffic; validation prose. | CL11033 detector model and the lab's `VALIDATION.md`. | no-change | reason: the page says scores are indicators and AUC measures ordering rather than calibrated probability. |

<!-- accuracy-lab: dp-noise -->
## DP Noise

Research baseline `45e0224bd22c5c98ab9749eb3be04ea95afb881b`; reviewed implementation `1ef214f4a61409015189f15510efb980e81dacb9`; final evidence `863c967a73646ec72eadb89c09786e934c7d7ee2`. Five sources were selected. Final state: **2 fixed, 0 blocked and 2 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| DP-01 | Every finite measured advantage was expected to remain below the ideal expectation; coverage map and Challenge explanation. | DWORK-ROTH-2014 mechanism analysis; independent discrete-Laplace derivation. | fixed | commit: 1ef214f4a61409015189f15510efb980e81dacb9 compares the finite estimate and its interval with the ideal reference and states that sampling can put the estimate on either side. |
| DP-02 | The averaging curve was described as the exact lattice-sampler standard deviation; composition panel. | CKS-DISCRETE-GAUSSIAN exact discrete sampling primitives; independent implementation algebra. | fixed | commit: 1ef214f4a61409015189f15510efb980e81dacb9 labels the line as the continuous-Laplace reference and records the approximately 1.019996 lattice ratio at the displayed parameters. |
| DP-03 | A hard-capped completed discrete sampler could be read as literally the unbounded pure-DP law; sampler notes. | CL21845 finite-precision warning; independent capped-sampler derivation. | no-change | reason: the final page scopes the ideal formula and identifies both the fail-closed cap and the conditional completed distribution. |
| DP-04 | Bounded Laplace, clipping and analytic Gaussian calibration could be treated as interchangeable; comparison panels. | ARX-1808.10410v1 and BALLE-WANG-2018 mechanism sections. | no-change | reason: the page distinguishes these models and retains their separate conditions and guarantees. |

<!-- accuracy-lab: elgamal-plain -->
## ElGamal Plain

Research baseline `47f623cc378bd9fca7dcc6f35c3bb77d593c4091`. The five-source cap was reached. Current state: **0 fixed, 1 blocked and 3 no-change**, with three wording repairs planned.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| EG-01 | Map assigns advantage about 1/2 to an exact-success quadratic-character attack. | CL17009; independent A/B/C derivation. | planned-fix | Under signed `2p-1`, modes A/B have success 1 and advantage 1; encoded control C gives the named probe success 1/2 and advantage 0. |
| EG-02 | Generic BSGS `2^1023` extrapolation is an all-attack bound. | CL10326 §2. | planned-fix | Label it a generic-group estimate; NFS/precomputation is a different model. |
| EG-03 | 1998 Cramer–Shoup theorem is credited with a later target-collision-resistant assumption. | EP1998-0006 §§2–3. | planned-fix | Attribute only the assumption in the selected version; do not change the construction. |
| EG-04 | Weak-generator ElGamal signature claims. | Missing within the five-source selection. | blocked | Bleichenbacher's primary forgery paper would be a sixth source. Do not read it in this pass. Decision needed: substitute it into the five or remove that claim family from this pass's audited scope. |

<!-- accuracy-lab: oram-vault -->
## ORAM Vault

Baseline `f0263da788ab831fdcff18a83e97633f4550899b`; reviewed implementation `bc8577070bcf0c3f5ecc9dd5c5663dbf57b4fe83`; final upstream-reconciled evidence `9f051a653fe8aa28e73aa2d4a76d6b7f3a0cda61`. Five sources were selected. Final state: **0 fixed, 0 blocked and 4 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| OR-01 | Whether the Path ORAM Z=5 finite-stash theorem applies to the page's Z=4 unbounded demo; stash panel. | CL266 theorem conditions and §§2–3. | no-change | reason: the page labels the value as transient pre-eviction high-water occupancy, enforces no stash capacity and does not transfer the Z=5 theorem. |
| OR-02 | Whether ORAM hides timing, ciphertext and active-server channels; scope prose and Challenge. | CL18631 model and CL4503 lower-bound model. | no-change | reason: the Challenge exposes equal-length physical address traces at a fixed schedule and explicitly leaves count, timing and active attacks out of scope. |
| OR-03 | Whether the single-client Path implementation inherits multi-client integrity and access control; multi-client exhibit. | CL4519 security properties and CL4533 construction. | no-change | reason: the stronger systems are Further reading and the page separates privacy, authorization, tamper resistance and integrity. |
| OR-04 | Whether upstream focus, reset and repeated-leaf wording changes conflict with the source model; live UI state. | CL266 §§2–3. | no-change | reason: the changes clarify interface state and do not alter the Path construction, access schedule or declared semi-honest scope. |

<!-- accuracy-lab: ot-gate -->
## OT Gate

Research baseline `29486f47f4f46c1ede1af95b8314474f1361e433`; reviewed implementation `3eee5cf433ca22620db64a6a26e713adfc3ec86c`; final attack evidence `f225c215392427d0949f8955161f5fe5c049c850`; current deployed content `12c164a8fd61442897b1baf3243c99c17b180be5`. Five sources were selected. Accuracy is now **BLOCKED** by a post-pass claim family. Current state: **2 fixed, 1 blocked and 1 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| OT-01 | Simplest OT was presented as proved under CDH alone in the stated model; Privacy Audit, C3 and README. | EP2015-0267 protocol and original claim; EP2017-0370 proof analysis. | fixed | commit: 3eee5cf433ca22620db64a6a26e713adfc3ec86c states that the revisited analysis identifies the proof gap and a stronger gap-style setting while preserving the protocol code. |
| OT-02 | IKNP extension wording could imply malicious security; extension overview and broken-receiver control. | CL14647 definitions and §3. | no-change | reason: the final README labels the extension semi-honest, requires an added consistency mechanism for malicious security and labels the broken receiver as a positive control. |
| OT-03 | Edwards validation could be treated as interchangeable with X25519, and GCM authentication as lacking nonce and verification conditions; implementation boundary. | RFC 7748 §§5–7; CL11469 §§5–8. | fixed | commit: f225c215392427d0949f8955161f5fe5c049c850 finalizes the interface and ordinary-transfer validation boundary after the initial 3eee5cf433ca22620db64a6a26e713adfc3ec86c repair, states the actual encoding/curve checks and missing separate subgroup/identity checks, and retains authenticated-decryption and per-key IV-uniqueness conditions. |
| OT-04 | Post-pass commit `12c164a` adds the claim that secret-sharing MPC with private channels and a suitable honest majority can evaluate general circuits, citing Ben-Or, Goldwasser and Wigderson (1988); README and section D. | The BGW primary paper is outside the five already selected sources. | blocked | decision needed: substitute BGW into the five-source selection or remove/defer this new claim family from the rollout accuracy scope. The deployed wording is preserved and no sixth source was opened. |

<!-- accuracy-lab: pseudorandom-code -->
## Pseudorandom Code

Research baseline `add5aa796aece1be2890d96e0ba9dac8aa5fe5f2`; reviewed implementation `a96b3e9810c5eeb348eabd0f85b450253e44ae6e`; final evidence `e0e439a6d02e02065ca148a144b3ca5ceb483ce0`. Three sources were selected; no padding source was added. Final state: **3 fixed, 0 blocked and 3 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| PRC-01 | Weak-key repeated-row parity formulas and the Challenge's exact 0.7025 result. | CL5114 Attack II and §4.2; independent Bernoulli parity derivation. | no-change | reason: the equality probability and eta=0.05 calculation agree, and the Challenge derives its value rather than copying a paper measurement. |
| PRC-02 | “Across all practically feasible parameter regimes” lacked the analyzed-family boundary; weak-key panel and README. | CL5114 abstract and §§3–5. | fixed | commit: a96b3e9810c5eeb348eabd0f85b450253e44ae6e scopes the claim to the analyzed LDPC-PRC family and concrete parameter sets. |
| PRC-03 | The cited `2^22` attack cost and near-universal weak-key frequency could be generalized to every key distribution; weak-key explanation. | CL5114 introduction, parameter evaluation and tables. | no-change | reason: the final page identifies the example and the paper's `t=3,4` LLM settings rather than transferring them to all keys. |
| PRC-04 | The randomness-test introduction left implicit that passing frequency and runs tests does not establish cryptographic pseudorandomness. | REF001 abstract and §§2.1 and 2.3. | fixed | commit: a96b3e9810c5eeb348eabd0f85b450253e44ae6e states in the panel introduction that statistical testing is only a first screen and cannot replace cryptanalysis. |
| PRC-05 | The NIST citation omitted the author suffix supplied by DOI metadata; reading data and README. | REF001, doi:10.6028/NIST.SP.800-22r1a, DataCite/Crossref metadata checked 2026-12-12. | fixed | commit: a96b3e9810c5eeb348eabd0f85b450253e44ae6e records “L E Bassham III” without changing the source pin. |
| PRC-06 | Zero-bit public-key construction and the asymptotic-versus-concrete boundary; construction and limitations panels. | CL8325 Construction 2 and security definitions. | no-change | reason: the lab limits its verdict to one declared key distribution at toy browser sizes and does not claim a shipped construction is broken. |

<!-- accuracy-lab: aes-anatomy -->
## AES Anatomy

Research baseline `12fe06d660d7b0f6dae1b410b9c97b1fb399951b`. Five sources were selected. Current state: **0 fixed, 1 blocked and 4 no-change**; the ordinary selected-source findings are already reflected in current `main`.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| AAN-01 | AES block/key sizes and round structure; overview and trace exhibits. | CL11485, doi:10.6028/NIST.FIPS.197-upd1, §§3.4, 5–6. | no-change | reason: the lab correctly fixes a 128-bit block, separates AES-128/192/256 keys and omits MixColumns in the final round. |
| AAN-02 | ShiftRows plus MixColumns supplies a four-round 25-active-S-box trail bound; Wide Trail explanation. | CL18852, doi:10.1007/3-540-46035-7_7. | no-change | reason: current wording separates the formal trail bound from the page's empirical ablation traces. |
| AAN-03 | Chosen-location round-9 byte faults recover last-round quartets; DFA exhibit. | CL4297, official ePrint 2010/440, pp. 3–10. | no-change | reason: the lab names the basic chosen-location model, its candidate narrowing and the distinct earlier-round extensions. |
| AAN-04 | Ineffective selected-output faults and AES-NI opcode faults; fault exhibits and scope. | CL192, doi:10.46586/tches.v2018.i3.547-572; CL1087, doi:10.46586/tches.v2025.i3.693-716. | no-change | reason: both are scoped to their sampling, platform and physical-access models and are not presented as general AES breaks. |
| AAN-05 | TLS RFC 9846 support and a July 2026 modified-seven-round AES result; live research-update prose. | Neither claim family is covered by the selected five. | blocked | decision needed: remove these late claim families from the rollout audit scope or substitute their primary sources within the five-source cap. No sixth source was opened. |

<!-- accuracy-lab: air-stream -->
## Air Stream

Research baseline `b756853cc493e9f238ff2319f0c0bb46f2a50deb`. Five sources were selected. Current state: **1 fixed, 1 blocked and 2 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| AIR-01 | SNOW 3G LFSR/FSM structure and AES-CTR repeated-tuple recovery; mechanism and reuse panels. | ARX-2208.06593v1, doi:10.1007/978-3-319-01854-6_51; CL11473, doi:10.6028/NIST.SP.800-38A, §6.5/App. B. | no-change | reason: the mechanism and exact XOR recovery match the selected construction and generic CTR rule. |
| AIR-02 | Passing KATs implies the hand-written SNOW/ZUC JavaScript is constant-time. | EP2012-0425, doi:10.1007/978-3-642-34704-7_20. | fixed | commit: 618e852418bd99d4e8c5adcbd433482a53eea5e2 adds the visible side-channel boundary: KAT agreement is not a constant-time result and the secret-indexed tables were not audited for that property. |
| AIR-03 | SNOW-V and ZUC-256 are executable or conformance-checked here. | CL2081, doi:10.46586/tosc.v2019.i3.1-42; EP2021-1439, official ePrint. | no-change | reason: the page keeps them in a separate non-executable, not-KAT-verified panel. |
| AIR-04 | Release 20/withdrawal history; live forward-looking panel. | Governing 3GPP material is not among the selected five. | blocked | decision needed: remove/substitute that claim family or select the official 3GPP source within the cap. No sixth source was opened. |

<!-- accuracy-lab: ascon -->
## Ascon

Research baseline `9af06ac6ccec1538b8f1281e1102faf22051d187`. Five sources were selected. Current state: **1 fixed, 1 blocked and 4 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| ASC-01 | Standardized AEAD/XOF parameters and positive output lengths. | CL18888, doi:10.6028/NIST.SP.800-232. | no-change | reason: the earlier zero-length API error is repaired and the KAT-backed positive-length behavior remains correct. |
| ASC-02 | A single diffusion trace proves a safe round count. | CL010, doi:10.46586/tosc.v2025.i1.138-210. | no-change | reason: current wording separates observed diffusion from ideal-permutation bounds and concrete-permutation security. |
| ASC-03 | The nonce-reuse exhibit reproduces full state recovery or forgery. | CL1372, doi:10.46586/tosc.v2022.i4.120-144. | no-change | reason: it demonstrates only the bounded reused-mask prefix and distinguishes the older Ascon-128 cube-attack setting. |
| ASC-04 | Bitslicing proves end-to-end side-channel resistance. | CL3053, official ePrint 2023/1598. | no-change | reason: current wording scopes the browser BigInt implementation and platform leakage; exact ROM comparison remains separate below. |
| ASC-05 | “AES ~2 KB / Ascon ~500 bytes” and “Smallest”; scenario/table. | None of the selected sources establishes universal ROM sizes or a universal superlative. | fixed | commit: 943c3345c6f28b781b6feecad77be7a47e1e03f9 removes the universal ROM figures and “Smallest” superlative, preserving only platform-qualified comparison guidance. |
| ASC-06 | Grain and GPU research-update claim families; README. | Their primary papers are outside the selected five. | blocked | decision needed: remove or substitute those claim families within the cap. No sixth source was opened. |

<!-- accuracy-lab: attribute-gate -->
## Attribute Gate

Research baseline `61d2eb3f82d5daf4df387bd06cffb9d588b594f8`. Five sources were selected. Current state: **1 fixed, 1 blocked and 5 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| AG-01 | FAME equations, six pairings at k=2, injective row map and indexed-copy key growth. | EP2017-0807, doi:10.1145/3133956.3134014, Figure 3.1/security discussion. | no-change | reason: the implemented equations and current qualifications match the paper. |
| AG-02 | FABESA hides all policy structure. | CL328, doi:10.1145/3658644.3670321, Figure 5/Theorem 4. | no-change | reason: the page says values are hidden while names, shape, dimensions and search behavior remain public. |
| AG-03 | RW15 global identifiers are identity proof or remove all authority escrow. | EP2015-0016, doi:10.1007/978-3-662-47854-7_19. | no-change | reason: the page limits GID to cryptographic binding and retains issuer enrollment/escrow boundaries. |
| AG-04 | The epoch wrapper inherits self-updatable/revocable ABE guarantees. | EP2013-0762, doi:10.1016/j.tcs.2016.12.027. | no-change | reason: the page labels owner-mediated rewrap as an application adaptation, not SUE/RS-ABE. |
| AG-05 | BSW07 is the construction executed by the FAME route. | CL19554, doi:10.1109/SP.2007.11. | no-change | reason: BSW07 is historical context and the page names the actual Type-III FAME implementation. |
| AG-06 | “Any string works” and the displayed 60-character GID limit; identifier guidance/parser. | FAME/RW15 input-binding scope and current parser behavior. | fixed | commit: 467222ec1642d090bc61ade28d3a3e481562a009 removes “any string works” and aligns the displayed limit with the parser's 48-character rule without changing the cryptography. |
| AG-07 | Leading U+FEFF survives default TextDecoder; record display path. | The governing WHATWG encoding source would be a sixth source. | blocked | decision needed: remove the claim family or substitute the governing source within the cap. No sixth source was opened. |

<!-- accuracy-lab: biham-lens -->
## Biham Lens

Research baseline `881522763310abafbdb0d54f60b88b3672086a40`. Five sources were selected. Current state: **0 fixed, 0 blocked and 5 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| BL-01 | Chosen differences, DDTs, characteristics and last-round subkey counting. | CL13906, doi:10.1007/3-540-38424-3_1. | no-change | reason: the toy workbench implements the stated mechanism and labels its toy cipher separately from DES. |
| BL-02 | FEAL-4 data/cost claims. | CL17474, doi:10.1007/BF00190801. | no-change | reason: the FEAL route preserves the algebraic attack's structured-plaintext and key-equivalence boundaries. |
| BL-03 | PRESENT parameters, active-S-box bound and vectors. | CL14174, doi:10.1007/978-3-540-74735-2_31. | no-change | reason: parameters/vectors and the five-round theorem remain distinct from the toy SPN. |
| BL-04 | Multiplying public independent-round probabilities gives every fixed key's exact characteristic probability. | CL2229, doi:10.46586/tosc.v2017.i2.203-227. | no-change | reason: the current page explicitly says exact fixed-key probability may be zero or larger. |
| BL-05 | The public-model top target succeeds on every fresh toy key. | CL1431, doi:10.46586/tosc.v2025.i3.475-515; independent 2,000-key census. | no-change | reason: the Challenge contract records a conditional teaching distribution after only 211/2,000 unconditioned keys had a unique correct public-model winner. |

<!-- accuracy-lab: bitcoin-wallet -->
## Bitcoin Wallet

Research baseline `b0f02bf55e9d34eba4047c4b1fdc131ffeb9584a`. Five sources were selected. Current state: **3 fixed, 0 blocked and 2 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| BW-01 | An xpub/chain code plus one non-hardened child private key does not endanger the parent. | EP2014-0998, doi:10.1007/978-3-662-47854-7_31. | fixed | commit: 9696300594f69e96f96254e3d2b74cd3626df6a4 adds the subtraction-based parent/branch recovery warning and keeps hardened derivation separate. |
| BW-02 | BIP32 normal/hardened domains and concrete-security scope. | EP2021-1287, doi:10.1145/3460120.3484807. | no-change | reason: the page's derivation paths fit the normal/hardened index domains and do not claim a tight universal proof. |
| BW-03 | Fresh deterministic addresses alone provide complete operational wallet security. | EP2019-0698, doi:10.1145/3319535.3354236. | no-change | reason: the page already names browser, compromise, phishing and address-reuse boundaries. |
| BW-04 | Any entropy length and any 2,048 strings form BIP39. | CL2611, official ePrint 2026/2300. | fixed | commit: 9696300594f69e96f96254e3d2b74cd3626df6a4 states the permitted entropy lengths and exact 2,048-word vocabulary, and retains checksum as error detection rather than authentication. |
| BW-05 | Deterministic derivation supplies threshold authorization. | CL4252, doi:10.1007/978-3-319-39555-5_9. | fixed | commit: 9696300594f69e96f96254e3d2b74cd3626df6a4 separates address/key derivation from threshold signing and names the latter's availability boundary. |

<!-- accuracy-lab: broken-trust -->
## Broken Trust

Research baseline `b93cfe60b3d02db6742fa4550754fec7a112ba93`. Five sources were selected. Current state: **5 fixed, 0 blocked and 1 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| BT-01 | `5,000–35,000 leaks` and a categorical “not a fault attack”; overview/README. | CL1750, official ePrint 2026/472. | fixed | commit: 363e0c254770bf72c8525646493ff01048874d05 says informative relations and qualifies passive side channels and deterministic stuck-at faults as possible origins under the model. |
| BT-02 | A zero score universally proves a unique secret. | CL1750 model and the page's known-answer check. | fixed | commit: 363e0c254770bf72c8525646493ff01048874d05 says zero is consistency with displayed constraints and keeps the classroom known-answer equality check separate. |
| BT-03 | Recovering one subkey automatically recovers the complete ML-DSA key. | CL948, doi:10.1007/978-3-031-91820-9_10. | fixed | commit: 363e0c254770bf72c8525646493ff01048874d05 states that one recovered block supplies hints or reduces the remaining lattice problem unless other components leak. |
| BT-04 | Pre-standard implementation counts are FIPS 204 results. | EP2019-0715, doi:10.1109/TIFS.2020.3045904. | no-change | reason: the page keeps paper-scale/pre-standard results separate from the toy engine and standardized claim. |
| BT-05 | Later noisy posterior estimator absent from update context. | CL2265, official ePrint 2026/1712. | fixed | commit: 363e0c254770bf72c8525646493ff01048874d05 adds its posterior/error-rate scope without replacing the page's noiseless toy measurement. |
| BT-06 | “Use masking” without the selected construction/model boundary. | CL739, doi:10.46586/tches.v2024.i4.335-354. | fixed | commit: 363e0c254770bf72c8525646493ff01048874d05 names high-order masked randomness and rejection sampling together with the t-probing, composition and compliance limits. |

<!-- accuracy-lab: ciphertext-mirror -->
## Ciphertext Mirror

Research baseline `5a134b61c1dd1ba8bcab0e2ae3d8f0b6a533dc97`. Five sources were selected. Current state: **2 fixed, 0 blocked and 3 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| CM-01 | Implicit rejection means “failures reveal nothing by design”; decapsulation primer. | CL11489, doi:10.6028/NIST.FIPS.203, Algorithms 18/21. | fixed | commit: aa990c8a9f5d113065bf5e029254eae01666ac99 describes selection of the real or fallback shared secret, separates public input checks and says the interface format does not prove leakage resistance. |
| CM-02 | Masked comparison attacks directly recover the 256-bit shared secret. | CL8717, doi:10.1145/3658644.3690339. | no-change | reason: current scope identifies comparison-vector leakage and the separate long-term-secret recovery phase. |
| CM-03 | Any repeated noisy response leaks the secret. | CL1207, official USENIX Security 2026 paper. | fixed | commit: aa990c8a9f5d113065bf5e029254eae01666ac99 requires informative observations under the study's assumptions and states that chance-level or correlated repetition need not add information. |
| CM-04 | Combined blinding catches every effective fault. | CL2407, official ePrint 2025/181. | no-change | reason: the page preserves countermeasure scope and does not turn the empirical detector into a proof. |
| CM-05 | FNvR and corrected masked comparison are interchangeable with the page's synthetic oracle. | EP2021-0104, doi:10.46586/tches.v2021.i3.334-359. | no-change | reason: the Challenge labels its per-coefficient predicate as a teaching oracle and not the paper's physical trace model. |

<!-- accuracy-lab: cold-boot -->
## Cold Boot

Research baseline `ae0bada5819429a2a545a2f68c6b83daa178308d`. Five sources were selected. Current state: **2 fixed, 0 blocked and 3 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| CB-01 | Hibernation is always no better than sleep except for one external-secret condition. | TP040, official USENIX Security 2008 paper, §8. | fixed | commit: 40dfa3332281109e524caecf05b2eef73124fbed discusses sleep and hibernation separately and qualifies saved-state protection and resume authentication. |
| CB-02 | AES itself requires software to cache a 176-byte schedule while a disk is mounted; schedule intro. | CL11485, doi:10.6028/NIST.FIPS.197-upd1, §§5.1–5.2/App. A.1. | fixed | commit: 40dfa3332281109e524caecf05b2eef73124fbed says some implementations cache expanded material and identifies the initial AddRoundKey plus ten AES-128 rounds. |
| CB-03 | One-way SAT recovery remains unique at arbitrary decay. | CL4300, doi:10.1109/SECURWARE.2010.42. | no-change | reason: the page reports bounded experiments and separates schedule certification from equality with the generated key. |
| CB-04 | AES-256 deep-recovery rates validate this AES-128 slice search. | ARX-2106.04876v1, doi:10.48550/arXiv.2106.04876. | no-change | reason: the page labels the neural/SAT method and its reverse-flip rates as a different AES-256 result. |
| CB-05 | Algebraic noisy recovery has the same assumptions and performance as the specialized page solver. | EP2011-0038, doi:10.1007/978-3-642-21554-4_4. | no-change | reason: the paper is Further reading and its cipher-flexible MIP scope is not imported as a page measurement. |

<!-- accuracy-lab: compression-leak -->
## Compression Leak

Research baseline `795bf8d5cf89f26c7c2b6919cd37017274ef3114`. Five sources were selected. Accuracy pass **BLOCKED** pending a tested-verdict decision. Current research state: **0 fixed, 1 blocked and 3 planned/no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| CPL-01 | The separate-context control always produces equal lengths; `src/main.ts:49` and rendered verdict. | CL9759, doi:10.1007/978-3-662-47854-7_6, context-separation constructions; authoritative page implementation. | blocked | decision needed: approve an actual `lengths.size` check and the owning expected-verdict assertion. The repair changes a rendered source condition and cannot be silently made under the Accuracy rule. |
| CPL-02 | SafeDeflate is a universal cure for compression leakage. | EP2016-0958, official ePrint 2016/958. | planned-fix | state its narrow model and measured construction rather than a universal result. |
| CPL-03 | Gaussian padding removes the channel. | CL11410, doi:10.1145/3460120.3484590. | planned-fix | name the repeated-query and overhead tradeoff. |
| CPL-04 | Every encrypted-compression attack has the same oracle. | CL14495 and CL186, doi:10.1007/3-540-45661-9_21 and doi:10.1145/3830454.3846748. | no-change | reason: retain the page's synthetic length-oracle scope and do not generalize it to every protocol. |

<!-- accuracy-lab: corrupted-oracle -->
## Corrupted Oracle

Research baseline `df3f5d7084b410fdffae2fe295da2df7b909ac7f`. Five sources were selected. Current state: **1 fixed, 0 blocked and 3 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| CO-01 | The “same construction” is behind OpenBSD `arc4random` and Linux `getrandom`; `src/ui/panels.ts`. | CL11482, doi:10.6028/NIST.SP.800-90Ar1; the page's own ChaCha20-based teaching construction. | fixed | commit: f389e52371cc2dc8e5c9678fa0df37e53d381a0b — replaced the OS-interface equivalence with wording scoped to this educational ChaCha20-based generator. |
| CO-02 | Two truncated outputs plus the demonstration trapdoor recover the next block in the continuous toy model. | CL283, official ePrint 2007/048; CL11482, historical Dual EC context. | no-change | reason: keep the exact continuous-model/truncation contract and distinguish it from a full historical DRBG request lifecycle. |
| CO-03 | A fresh successful reseed leaves the stolen-state prediction valid. | CL11360, doi:10.1145/2660267.2660377; CL11482; CL7161, doi:10.1007/978-3-032-01901-1_15. | no-change | reason: the planned control correctly invalidates stale state after hidden fresh entropy and does not import stronger recovery claims from different DRBG models. |
| CO-04 | HMAC proof scope supplies a universal implementation guarantee. | ARX-1708.08542v1, doi:10.1145/3133956.3133974. | no-change | reason: preserve proof assumptions and keep KATs, implementation state continuity and side channels separate. |

<!-- accuracy-lab: dead-sea-cipher -->
## Dead Sea Cipher

Research baseline `1c7ebd4fc4e940967b77cd1847ee0dd6a635cafb`. Five sources were selected. Current state: **4 fixed, 0 blocked and 1 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| DSC-01 | Kasiski analysis “recovers” a period; explanatory prose. | ARX-1912.04519v1, doi:10.48550/arXiv.1912.04519. | fixed | commit: d33d9269715b56de4330dc9845772543e0f935e3 — labels the period and key as candidates and keeps confirmation separate. |
| DSC-02 | AES and GCM are interchangeable construction names. | CL11485 and CL11469, doi:10.6028/NIST.FIPS.197-upd1 and doi:10.6028/NIST.SP.800-38D. | fixed | commit: d33d9269715b56de4330dc9845772543e0f935e3 — separates the AES block cipher from the GCM authenticated-encryption construction. |
| DSC-03 | An authentication tag is a “checksum you can't forge”; `src/main.ts`. | CL11469. | fixed | commit: d33d9269715b56de4330dc9845772543e0f935e3 — scopes authenticity to the key, nonce and construction assumptions without an absolute claim. |
| DSC-04 | One AES mode uniformly secures HTTPS, disk encryption and messaging. | CL11485 and CL11469. | fixed | commit: d33d9269715b56de4330dc9845772543e0f935e3 — separates application and mode choices and removes the unsupported XTS claim family. |
| DSC-05 | Classical substitution/transposition analysis is evidence that modern AES is weak. | TP021 and TP023. | no-change | reason: retain the explicit historical/toy-versus-modern boundary. |

<!-- accuracy-lab: dedup-vault -->
## Dedup Vault

Research baseline `d89841384f0a53832e9e0b64b47d837429d15cd3`. Five sources were selected. Current state: **2 fixed, 0 blocked and 3 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| DV-01 | Deduplication leakage is only ciphertext equality and length. | CL541, official ePrint 2012/631; CL317, official ePrint 2013/429. | fixed | commit: 59a22bf45ff87f2df97df20a936449b4a484f660 — names upload timing, reference-count and deletion metadata alongside equality and length. |
| DV-02 | A per-principal VOPRF limit proves secrecy. | CL18902, doi:10.17487/RFC9497; CL9749, doi:10.1145/2664168.2664169. | fixed | commit: 59a22bf45ff87f2df97df20a936449b4a484f660 — scopes the limit to delaying online guesses under modeled identity and epoch enforcement. |
| DV-03 | Local deterministic MLE resists a public low-entropy dictionary. | CL541. | no-change | reason: the Challenge is intended to demonstrate exact enumeration in that declared dictionary. |
| DV-04 | Proof of ownership provides confidentiality. | EP2011-0207, doi:10.1145/2046707.2046765. | no-change | reason: keep ownership authorization and confidentiality separate. |
| DV-05 | A threshold/distributed server removes every compromise mode. | CL9749. | no-change | reason: present it as an alternative trust/failure distribution, not a universal cure. |

<!-- accuracy-lab: dh-mitm -->
## DH MITM

Research baseline `2677c82cadf393dc45e7e763299afd8a4c99ac5e`. Five sources were selected. Accuracy pass **BLOCKED** by the source cap. Current state: **0 fixed, 1 blocked and 3 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| DH-01 | The decoded display round trip preserves a leading U+FEFF; tested display path. | The governing WHATWG encoding source is outside the selected five. | blocked | decision needed: substitute the encoding source into the five or remove/defer this claim family. Changing the current tested round trip is not authorized without that decision. |
| DH-02 | Solving DLP and exploiting unauthenticated key exchange are the same attack. | CL10131, doi:10.1109/TIT.1976.1055638; CL13277, doi:10.1007/978-3-540-45146-4_24. | no-change | reason: keep the active substitution game distinct from passive DLP/CDH. |
| DH-03 | Logjam breaks every finite-field DH deployment. | CL10326, doi:10.1145/2810103.2813707. | no-change | reason: preserve group/precomputation and deployment scope. |
| DH-04 | SAS or hashed-DH alone authenticates arbitrary identities. | CL969 and EP2004-0099. | no-change | reason: retain their channel, authentication and KDF assumptions. |

<!-- accuracy-lab: dkg-gate -->
## DKG Gate

Research baseline `6c285a29490a4f8a9639ca38256e00d9d2ad3302`. Five sources were selected. Current state: **2 fixed, 0 blocked and 2 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| DKG-01 | `1-(15/16)^16` is an exact theorem for all subsets. | CL5039, official ePrint 2026/042; the lab's candidate construction. | fixed | commit: 550da7ecd23bc143a92ab8d763a69d8d65f48a8e — labels the expression as an independence heuristic and keeps the measured ceremony result separate. |
| DKG-02 | GJKR, Joint-Feldman and Pedersen DKG are interchangeable. | CL5039, official ePrint 2026/042; EP2012-0377, official ePrint 2012/377. | fixed | commit: 550da7ecd23bc143a92ab8d763a69d8d65f48a8e — names the page's Joint-Feldman teaching ceremony and GJKR-shaped hiding comparison without conflating protocols. |
| DKG-03 | UC/adaptive security follows automatically from the classroom ceremony. | EP2004-0124 and CL5901. | no-change | reason: keep these as separate model/future-work results. |
| DKG-04 | Lattice DKG directly proves the Ristretto implementation. | CL6670, official ePrint 2025/1946. | no-change | reason: treat it as a distinct construction family. |

<!-- accuracy-lab: dnssec-chain -->
## DNSSEC Chain

Research baseline `2f7a9682ae4934a7d756f244108161743122c9b1`. Five sources were selected. Accuracy pass **BLOCKED** by the source cap. Current state: **0 fixed, 1 blocked and 3 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| DNS-01 | The live DS direction/validation wording; chain explanation. | RFC 4035 is absent from the selected five and exact-title/catalog searches did not locate it. | blocked | decision needed: add/substitute the canonical RFC 4035 source within the cap or defer the DS-direction correction. Do not infer the rule from a secondary paper. |
| DNS-02 | NSEC3 salt and iterations prevent dictionary recovery. | CL9878, official ePrint 2010/115. | no-change | reason: the planned Challenge correctly limits recovery to a declared candidate dictionary. |
| DNS-03 | NSEC5 is a drop-in proof that removes all operational costs. | CL9755 and EP2017-0099. | no-change | reason: retain construction and deployment boundaries. |
| DNS-04 | DNSSEC deployment/availability and cache attacks have one universal cause. | CL9737 and CL12254. | no-change | reason: keep the empirical settings distinct. |

<!-- accuracy-lab: downgrade-wire -->
## Downgrade Wire

Research baseline `46bd7cbc81934b9e5750480c017c8615a75524b0`. Five sources were selected. Accuracy pass **BLOCKED** by the source cap. Current state: **0 fixed, 1 blocked, 2 planned-fix and 1 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| DW-01 | The live sentinel is attributed to RFC 9846, and Bluetooth/DSTC claim families are audited in the same pass. | RFC 9846 was not found by exact catalog title/identifier search; Bluetooth and DSTC primary sources are outside the five. | blocked | decision needed: file and substitute the governing RFC/source records within the cap or remove those claim families from this pass. |
| DW-02 | Concatenating raw hybrid secrets alone supplies transcript downgrade resistance. | ARX-2609.21273v1, doi:10.48550/arXiv.2609.21273; RFC 8446. | planned-fix | distinguish secret combination from transcript-bound key derivation and Finished verification. |
| DW-03 | A local key-agreement benchmark is end-to-end network latency. | CL3126, doi:10.1007/978-3-030-44223-1_5. | planned-fix | scope timing to the measured implementation/platform. |
| DW-04 | RFC 9954's hybrid construction automatically authenticates every negotiation. | RFC 9954 and RFC 8446. | no-change | reason: retain the TLS transcript/Finished and negotiation assumptions. |

<!-- accuracy-lab: drbg-arena -->
## DRBG Arena

Research baseline `b1af1969c75bc143dc6c64b68d5e3ce4f52c10b9`. Five sources were selected. Current state: **5 fixed, 0 blocked and 1 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| DA-01 | Hash_DRBG is universally the “simplest constrained” choice. | CL11482, doi:10.6028/NIST.SP.800-90Ar1. | fixed | commit: 6bc747dbfa3cc83e874110fb09c018486bc2cce1 — removes the universal ranking and describes the construction's particular mechanism. |
| DA-02 | Statistical output tests are raw entropy-source health tests. | CL1003, official ePrint 2017/336; CL11467, doi:10.6028/NIST.SP.800-90B. | fixed | commit: 6bc747dbfa3cc83e874110fb09c018486bc2cce1 — separates entropy-source health testing from post-output diagnostics. |
| DA-03 | Passing many correlated tests provides independent evidence each time. | CL1003, official ePrint 2017/336. | fixed | commit: 6bc747dbfa3cc83e874110fb09c018486bc2cce1 — names correlation and finite-sample limits. |
| DA-04 | Batching has no state-compromise or side-channel boundary. | CL11482. | fixed | commit: 6bc747dbfa3cc83e874110fb09c018486bc2cce1 — records state-exposure and implementation-side-channel boundaries. |
| DA-05 | “Good randomness quality” follows from a byte-frequency display. | CL18624, doi:10.1002/j.1538-7305.1948.tb01338.x; CL1003, official ePrint 2017/336. | fixed | commit: 6bc747dbfa3cc83e874110fb09c018486bc2cce1 — describes empirical byte-frequency behavior and preserves the non-certification warning. |
| DA-06 | The 7.81 value is a proof of entropy. | CL1003, official ePrint 2017/336. | no-change | reason: preserve the existing sample-size explanation and explicitly deny certification. |

<!-- accuracy-lab: drift-key -->
## Drift Key

Research baseline `751eea0175a13ee337a37091bdd71e8349dd45d4`. Four sources were selected. Current state: **3 fixed, 0 blocked and 2 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| DK-01 | Exact helper-data loss and bounded-guess success are presented as the DORS theorem. | EP2003-0235, doi:10.1007/978-3-540-24676-3_31, Construction 2 and Theorem 5.1. | fixed | commit: 32197ba79120cdbb1e7b9f6344bd26687e3f7e54 — separates the theorem's entropy-loss bound from the exact product-distribution probability computed by this lab. |
| DK-02 | Two helpers from correlated readings are treated as ordinary single-enrollment security. | CL1010, doi:10.1007/s00145-020-09367-8, reusable-helper model. | fixed | commit: 32197ba79120cdbb1e7b9f6344bd26687e3f7e54 — states that reusable extraction has a separate model and assumptions not established by the single-helper exhibit. |
| DK-03 | Wrong-key confirmation is described as active helper-tampering robustness. | CL991, doi:10.1007/978-3-030-90453-1_24, robustness model. | fixed | commit: 32197ba79120cdbb1e7b9f6344bd26687e3f7e54 — distinguishes detection of a wrong reconstruction from post-application robustness against modified helper data. |
| DK-04 | HKDF output length itself proves source entropy. | CL18604, doi:10.17487/RFC5869, §§2–3. | no-change | reason: retain the existing distinction between conditional input entropy and a 32-byte derived output. |
| DK-05 | The code-offset helper supports exact reproduction within the declared distance. | EP2003-0235, Construction 2. | no-change | reason: the implemented public decode path and distance condition match the selected construction's teaching scope. |

<!-- accuracy-lab: dvd-scramble -->
## DVD Scramble

Accepted lab commit `beb20b21d2cf81240b366ed3e4d7d9b163defcb7`, which GitHub `main` held on 2026-12-28; the Challenge is `7f84b3b3789f1afb30c07b3aed2f8f7965be07ba` (research baseline `da5d5a6850a09688d08efb4ca950fbd5269c5f99`). This section was blocked because the report the attack comes from, Stevenson's Cryptanalysis of Contents Scrambling System (8 November 1999, a web report with no DOI), was not in the library. The owner has since filed it; it has no catalog ID yet. The builder read all four pages of the filed copy, the independent reviewer checked its section 2 against the page, and the report was read again for this record. Not read in this pass: Boneh and Shoup v0.6 §3.8, the lab's source for its variant (taps, forced bits, the deployed-CSS differences and the book's carry pseudocode), and the other six Further reading entries, whose DOIs were checked for bibliographic metadata only (Crossref and JaLC on 2026-12-21, OpenAlex on 2026-12-23). The report's Further reading link follows two public listings of its address; that host refused connections from the build machine, so the link itself was not opened. Review fixes that no paper bears on (how the kit reads inputs, a call limit, wording) are not listed. The independent check of this record on 2026-12-28 found DVD-10: the Challenge's worked explanation still states the deployed-CSS differences as plain fact, which `91917ab` did not change, and its fix is a lab commit that this record cannot make. Accuracy is **blocked** on DVD-10, with **3 fixed, 1 blocked and 6 no-change** findings.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| DVD-01 | A 17-bit register seeded from the first two key bytes and a 25-bit register seeded from the other three, each clocked eight times per output byte, their bytes added with the carry kept for the next byte; Exhibit 1, the full-carry note in “What this does and does not show” and the Challenge card (`src/main.ts`, `src/student-challenge.ts`). | Stevenson report (web report, no DOI, no catalog ID yet), §2 and equation (4). | no-change | reason: the report gives the same register lengths and key bytes, eight clocks per output byte, and O(i) = O1(i) + O2(i) + c with the carry zero at the start, which is the lab's full-carry rule. |
| DVD-02 | The taps: 14 and 0 on the 17-bit register, 12, 4, 3 and 0 on the 25-bit register; Exhibit 1 and the Challenge card. | Stevenson report, §2. | no-change | reason: the report gives no taps for the 17-bit register and four taps for the 25-bit one; the lab's taps come from the book, which was not opened in this pass, and nothing in the report contradicts them. |
| DVD-03 | The forced bits: the top bit of each starting register is forced to 1, and deployed CSS placed its forced bits elsewhere; Exhibit 1 and “What this does and does not show”. | Stevenson report, §2. | no-change | reason: the report sets the most significant bit of the 17-bit register, as the lab does, and bit 4 of the 25-bit register after shifting the upper key bits up one place; the page implements the book's variant only and says so. |
| DVD-04 | The page section “What this does and does not show” (`src/main.ts`) and the README's Real-World Usage line stated as plain fact that the deployed CSS generator placed its forced bits elsewhere and discarded early output bytes. | Stevenson report, §2 (“There is no truncation, both LFSR are clocked 8 times for every byte output”). | fixed | commit: 91917ab7a57d7cfb44e9a08b83ede8b17f10ca3e attributes the forced-bit placement and the discarded early bytes to Boneh and Shoup's textbook in those two places only; the report describes no discarding step. The kit README already said “The book says” at `7f84b3b`. The same statement in the Challenge's worked explanation was not changed; see DVD-10. |
| DVD-05 | Guessing the smaller register, 2^16 guesses, determines the larger one, and the report's attack uses six known bytes; Exhibit 2 (six known bytes by default), its Further reading note, and the Challenge card and both READMEs, which say why the game hands out eight. | Stevenson report, §2 (“a trivial 2^16 attack is possible with output bytes known for i = {1,2,3,4,5,6}”). | no-change | reason: the report guesses the 17-bit register's initial state, determines the 25-bit register's output and state from the known bytes, and confirms the guess on further bytes, as the exhibit and the Challenge do. |
| DVD-06 | The Challenge card and both READMEs as first built (unpublished commit `2d484dae7e04298624eb413aca3f119e273dcf3d`) said that eight known bytes leave exactly one surviving key. | Stevenson report, §2 (a guess is confirmed by comparing further bytes; with five known bytes, some outputs have several start states). | fixed | commit: 7f84b3b3789f1afb30c07b3aed2f8f7965be07ba says that almost always only the right key survives; one wrong guess fits all eight known bytes with probability about 2^−40, so the chance that any of the 65,535 wrong guesses fits is about 65,535 / 2^40, about 6 × 10^−8, as the README states. |
| DVD-07 | The Challenge's worked explanation as first built said that nothing is brute-forced. | Stevenson report, §2 (the 2^16 attack guesses the initial state of the 17-bit register). | fixed | commit: 7f84b3b3789f1afb30c07b3aed2f8f7965be07ba says that only the small register is guessed and the large one is computed. |
| DVD-08 | CSS used a 40-bit key, and a guessed key wins a game with probability 2^−40; the opening section, the Challenge card and the README. | Stevenson report, §1 (all 2^40 possible disk keys) and §5 (a 40-bit key length chosen to comply with US export regulation). | no-change | reason: the report gives the same key length. |
| DVD-09 | The Further reading note says that sections 3 and 4 of the report, on the mangling step and the disk-key hash, are outside this lab. | Stevenson report, §3 and §4 (the 2^25 attack on the disk-key hash and its 18-second Pentium III timing). | no-change | reason: those sections are as the note describes, and neither their attack nor their timing appears on the page, in the README or in the Challenge. |
| DVD-10 | The Challenge's worked explanation, shown under “Show solution” (`src/student-challenge.ts` line 74, `worked.explanation`, at `91917ab` and served in `assets/index-BZFIbVt1.js`), stated as plain fact: “The deployed CSS generator moved the forced bits and dropped early output bytes, which changes neither of those two things.” The sentence was unchanged since the Challenge was first built (unpublished `2d484da`) and published at `7f84b3b`. | Stevenson report, §2 (“There is no truncation”; the most significant bit of the 17-bit register is forced, where the lab forces it, and only the 25-bit register's forced bit, bit 4 after the upper key bits are shifted up one place, sits elsewhere). | fixed | commit: beb20b21d2cf81240b366ed3e4d7d9b163defcb7 attributes the sentence to Boneh and Shoup's textbook, as `91917ab` did on the page and in the README. |

<!-- accuracy-lab: enigma-forge -->
## Enigma Forge

Research baseline `92114e3d1ecbb8ce105a7934f8e67e5903c201dc`. Five sources were selected. Current state: **4 fixed, 0 blocked and 2 no-change**. The fixes shipped in lab commit `87920036dc462a4ac56a51451e4b4dd654e72489` and remain live at accepted head `5522ede86d702c4a7d6eabe1aa6de9907a978282`.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| ENI-01 | Reciprocity and no-self-encryption were described as one property; corrected at `src/ui/content.ts:141-147` and `README.md:24-27`. | CL13138, doi:10.1080/01611194.2015.1028680. | fixed | commit: 87920036dc462a4ac56a51451e4b4dd654e72489 — names the two properties separately and uses only no-self-encryption for crib rejection. |
| ENI-02 | Historical prose collapsed the Polish bomba, Turing–Welchman Bombe and U.S. Navy systems; corrected at `src/ui/break-panel.ts:428-438` and `README.md:75-77`. | CM387, official NSA monograph; CM351, doi:10.4064/am-16-4-543-559. | fixed | commit: 87920036dc462a4ac56a51451e4b4dd654e72489 — restores the Polish permutation work and distinguishes the later mechanized lineages. |
| ENI-03 | Bounded crib search was described as recovering Enigma settings without its conditions; corrected at `src/student-challenge.ts:35-75`. | CM312, doi:10.1080/01611194.2016.1238423. | fixed | commit: 87920036dc462a4ac56a51451e4b4dd654e72489 — states the fixed public configuration, 18-letter crib, bounded start-position space, one-query confirmation and exact checker rule. |
| ENI-04 | Middle-rotor double stepping follows the displayed consecutive-keypress sequence. | CM316, doi:10.1080/0161-119791885779, pp. 47–50. | no-change | reason: the current mechanical sequence matches the selected source. |
| ENI-05 | Rejewski's doubled-indicator permutation method is the same as the planned crib search. | CM351. | no-change | reason: keep the historical method and the classroom search as distinct exhibits. |
| ENI-06 | Exact pre-step recovery was initially planned over all 17,576 starts, but the Enigma step is not injective: 650 pairs (1,300 states) converge before the first encrypted character. | CM316, doi:10.1080/0161-119791885779, pp. 47–50; independently enumerated with the lab's authoritative stepping implementation. | fixed | commit: 87920036dc462a4ac56a51451e4b4dd654e72489 — excludes middle starts E and F, samples uniformly from the remaining 16,224 identifiable states, and declares that scope at `src/challenge/position-recovery.ts:11-15,46-52` and `src/student-challenge.ts:71-75`. |

<!-- accuracy-lab: entropy-collapse -->
## Entropy Collapse

Research baseline `798207060408996d66b5cfa3e6f0c3efffe5a308`. Five sources were selected. Current state: **0 fixed, 0 blocked and 6 no-change**. The accepted lab head is `72ec9a1d3a08668de622a35c701628c294418167`; the four apparent wording discrepancies were already corrected on the research baseline, so this pass records the verified current locations instead of claiming new fixes.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| EC-01 | Whether an empty input is described as a conformant HMAC_DRBG reseed; checked at `src/crypto/hmac_drbg.ts:74-100` and `README.md:49-52`. | CL11482, doi:10.6028/NIST.SP.800-90Ar1, §§8–10. | no-change | reason: the public wrapper rejects empty and short input before mutation, while the separate method is explicitly named and described as a failed-source raw-mechanism model rather than a successful conformant reseed. |
| EC-02 | Whether enumerable support size is labelled measured min-entropy; checked at `src/ui/entropyPanel.ts:123-183` and `src/entropy/boot.ts:27-55`. | CL11467, doi:10.6028/NIST.SP.800-90B, §§3–4. | no-change | reason: the control says “Seed distribution assumed by the model,” reports possible seeds, and explicitly says byte count alone cannot establish source entropy. |
| EC-03 | Whether KAT/statistical success is claimed to prove seed entropy; checked at `README.md:15-26,125-138`. | CL11361, doi:10.1145/2976749.2978369. | no-change | reason: KATs are scoped to deterministic mechanism conformance/regression, while source unpredictability is identified as a separate evidence question. |
| EC-04 | Debian vulnerable-key corpus size, dimensions and replacement boundary; checked at `src/ui/historyPanel.ts:29-42` and `README.md:83-89`. | CL21380, doi:10.1145/1644893.1644896. | no-change | reason: the page states 32,768 PID values across each of three platforms and three `.rnd` conditions, gives 294,912 candidates per key size, and says previously generated long-lived keys had to be replaced. |
| EC-05 | Internet shared-factor recovery method and duplicate-key boundary; checked at `src/ui/historyPanel.ts:65-77,112-116` and `README.md:90-95`. | CL21358, official USENIX Security 2012 paper. | no-change | reason: this lab makes only the scoped GCD/repeated-nonce incident claims and explicitly says the exhibit does not reproduce either attack; it does not claim to implement the paper's product/remainder-tree or duplicate-key handling. |
| EC-06 | Whether the selected weak-key percentages are transferred beyond the paper's measured populations; checked at `src/ui/historyPanel.ts:65-77` and `README.md:90-95`. | CL21358. | no-change | reason: each percentage retains its TLS-certificate, TLS-host or SSH-host denominator and is presented as the 2012 survey result, not as a universal device rate. |

<!-- accuracy-lab: export-grade -->
## Export Grade

Research baseline `e141fd35148b873fdf73cf52674f3322e81a1e1e`; accepted lab commit `bbb63cbe9f572d56ae8d809e3ad4d20a099451a9`. Five sources were selected. Current state: **2 fixed, 0 blocked and 3 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| EX-01 | Maximum sieve-in-the-middle advantage is shown as 2.49 bits; checked at `index.html:522` and `README.md:42`. | EP2014-0932, official ePrint 2014/932, Table 1. | fixed | commit: bbb63cbe9f572d56ae8d809e3ad4d20a099451a9 keeps the selected without-SIM maximum at 2.49 bits and separately reports the paper's full-codebook AES-128 SIM time of 2^125.31, a 2.69-bit advantage under that model; AES code and vectors are unchanged. |
| EX-02 | TEA1 is described only as an 80-bit key with ordinary exhaustive complexity; checked at `index.html:310` and `README.md:34`. | CL21534, official USENIX Security 2023 paper. | fixed | commit: bbb63cbe9f572d56ae8d809e3ad4d20a099451a9 retains the existing 80-to-32 working-register explanation and adds the missing passive-validation conditions: public frame plus enough known plaintext and ciphertext to derive keystream. |
| EX-03 | AES block/key sizes and round definitions match the governing standard. | CL11485, doi:10.6028/NIST.FIPS.197-upd1. | no-change | reason: the current algorithm facts are standard-scoped and unchanged. |
| EX-04 | Biclique results are ordinary single-key full-round cryptanalysis, not practical AES key recovery. | CL232 and EP2014-0932, official ePrint records. | no-change | reason: retain exact time/data/memory figures and their model. |
| EX-05 | The AES-192/256 result uses four related keys. | EP2009-0317, doi:10.1007/978-3-642-10366-7_1. | no-change | reason: keep the related-key model separate from the single-key Challenge. |

<!-- accuracy-lab: factor-forge -->
## Factor Forge

Research baseline `ccf689f5aef514fe1088360bbb48a6f0ee6659ca`; accepted lab commit `5865f731ebda14d4c5382ff5f6565e10c32e9fd1`. Five sources were selected. Final state: **0 fixed, 0 blocked and 5 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| FF-01 | Quadratic-sieve factor-base, congruent-squares and GF(2) dependency description. | CL17214, doi:10.1007/3-540-39757-4_17. | no-change | reason: the current implementation and explanation preserve the source's mechanism at toy scale. |
| FF-02 | ECM expected curve count depends chiefly on the smallest factor while per-curve arithmetic depends on N. | CL18626, doi:10.2307/1971363. | no-change | reason: the page already states both quantities separately. |
| FF-03 | Batch GCD detects shared factors and handles repeated public keys separately. | CL21358, official USENIX Security 2012 paper. | no-change | reason: the product/remainder-tree and duplicate-key paths remain distinct. |
| FF-04 | Close-prime incidents are examples of bad key generation, not a universal RSA factoring method. | EP2023-0026, official ePrint 2023/026. | no-change | reason: the page scopes Fermat to nearby factors and names the reported device setting. |
| FF-05 | Shor's reduction is randomized and can require retries. | CL18223, doi:10.1109/SFCS.1994.365700. | no-change | reason: the current quantum boundary names order finding and failure/retry conditions. |

<!-- accuracy-lab: feistel-forge -->
## Feistel Forge

Research baseline `406e7e17491380102965ce38732e1935b36fe4a0`; accepted lab commit `89ccec8c05a4b5d49ea2b7cdacec61028c46f11a`. Four sources were selected. Final state: **0 fixed, 0 blocked and 4 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| FEF-01 | DES/TDEA wiring, parity and legacy status. | CL18891, official FIPS 46-3. | no-change | reason: implementation and withdrawal wording match the official standard record. |
| FEF-02 | 2DES meet-in-the-middle takes about 2^57 block operations and needs additional known pairs to sieve false positives. | CL18214, doi:10.1109/c-m.1977.217750. | no-change | reason: the current attack uses two pairs and keeps the full-width projection separate from the measured toy run. |
| FEF-03 | Sweet32's 64-bit birthday collision requires the stated CBC traffic and known-plaintext conditions. | EP2016-0798, official ePrint 2016/798. | no-change | reason: the current exhibit retains the prerequisites and mitigation boundary. |
| FEF-04 | Three-round forward PRP and four-round strong-PRP statements assume independent pseudorandom round functions. | CL19015, doi:10.1137/0217022. | no-change | reason: current theorem wording retains the assumptions and the two-round distinguisher. |

<!-- accuracy-lab: frost-threshold -->
## FROST Threshold

Research baseline `fe376a2429557f7e9b93732cf916fe8f50aca87a`; accepted lab commit `ea155e6185eeaa971f408ed8a92c7ec36169513d`. Five sources were selected. Accuracy is **BLOCKED by the source cap**. Current state: **2 fixed, 2 blocked and 2 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| FROST-01 | The catalog PDF and existing note describe the proposed (k+1)-for-k message-capacity construction as secure. | CL2108, current official ePrint 2026/563 record, updated 2 November 2026. | fixed | Commit `1110442` states that the current record says the proposed construction is forgeable and a fix is planned, separate from this lab's complete nonce-pair reuse attack. |
| FROST-02 | The map says two reused-pair sessions recover a share. | CL18622, doi:10.17487/RFC9591, response equation; lab's three-unknown system. | fixed | Commit `1110442` implements and documents three sessions because d, e and the weighted share are three unknowns. |
| FROST-03 | Accountable-threshold-BLS claims in the live exhibits. | Primary accountable-BLS source is outside the selected five. | blocked | decision needed: substitute that source within the cap or defer/remove this claim family. No sixth source was opened. |
| FROST-04 | Adaptive-corruption research claims in the live exhibits. | Primary adaptive-security source is outside the selected five. | blocked | decision needed: substitute that source within the cap or defer/remove this claim family. No sixth source was opened. |
| FROST-05 | Ordinary FROST requires fresh hiding/binding nonces and binds responses to the transcript. | CL18622 and CL264. | no-change | reason: the implemented attack and safe control preserve that boundary. |
| FROST-06 | Shamir reconstruction and Schnorr verification are distinct layers of the protocol. | CL3920 and CL17487. | no-change | reason: the page keeps share interpolation separate from the signature equation. |

<!-- accuracy-lab: function-key -->
## Function Key

Research baseline `0a6c10cdba1e199a4a13db46a0c5645c0960bdbc`; accepted lab commit `594526db485501ab73d36ced551bdadab6dfd59c`. Five sources were selected. Final state: **0 fixed, 0 blocked and 5 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| FK-01 | n independent functional outputs determine x, while the selective game constrains challenge pairs to equal outputs for queried y. | EP2015-0017, doi:10.1007/978-3-662-46447-2_33, Construction 3.1 and Theorem 3.2. | no-change | reason: the page correctly calls this authorized functionality rather than a proof break. |
| FK-02 | ABDP15 itself is adaptively secure. | EP2015-0608 and EP2016-0011. | no-change | reason: current prose says later constructions supply adaptive security and do not re-prove this construction. |
| FK-03 | Bounded decryption yields a group element first and then requires a discrete-log search. | EP2015-0017. | no-change | reason: the staged UI and failure boundary match the source. |
| FK-04 | Functional-encryption security means every key reveals nothing beyond a colloquial single-answer promise. | EP2010-0543, doi:10.1007/978-3-642-19571-6_16. | no-change | reason: the page uses the source's game/simulation boundary and avoids the stronger slogan. |
| FK-05 | ristretto255 provides the concrete group encoding, not standardized IPFE vectors. | CL18998, doi:10.17487/RFC9496. | no-change | reason: the README explicitly says the group vectors are published and the IPFE fixtures are local. |

<!-- accuracy-lab: garbled-gate -->
## Garbled Gate

Research parent `2c1a36934144`; accepted lab commit `085d6d9aacdc98518b6968992bc1ccebfb4862c7`. Five sources were selected. Final state: **0 fixed, 0 blocked and 5 no-change**.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| GGATE-01 | The browser's custom AES-GCM tables instantiate the formal privacy/authenticity definitions. | CL293, doi:10.1145/2382196.2382279. | no-change | reason: `README.md:31` and `src/main.ts:489-494` explicitly call this a teaching composition and deny inheritance of the paper's proof. |
| GGATE-02 | Free XOR's global offset and security scope. | CL28383, doi:10.1007/978-3-540-70583-3_40. | no-change | reason: the implementation uses one global delta with forced low bit, and the reading note retains the semi-honest random-oracle scope. |
| GGATE-03 | Half Gates are implemented by the live comparator. | CL507, doi:10.1007/978-3-662-46803-6_8. | no-change | reason: `src/main.ts:491` says Half Gates and row reduction are described, not implemented. |
| GGATE-04 | Raw-ed25519 Chou-Orlandi OT provides the proceedings version's UC claim. | EP2015-0267, corrected ePrint 2015/267. | no-change | reason: `README.md:26,39` and `src/main.ts:493` record cofactor handling and the withdrawn claim. |
| GGATE-05 | Showing garbling, transfer and evaluation components makes the browser an end-to-end proved realization of Yao's protocol. | EP2004-0175, official ePrint 2004/175. | no-change | reason: `README.md:5,14,31` and `src/main.ts:494` explicitly identify a custom semi-honest teaching composition and deny inheriting the cited protocol's security theorem. |

<!-- accuracy-lab: ggh-trapdoor -->
## GGH Trapdoor

Accepted rollout commit `dac86db95129fa05c99760bf3db863c10f303bb4` (implementation commit `1d78546830324d0c6895a87e22cc5138d32592ba`; post-acceptance fixed-residue clarification `2539ad25febd81b78060045b26c756d675579d48`); current deployed content source `5a0e2dbdbd2118c7eb1d1077cc7ee9bd4c0e7d2f`. Five sources were selected. Post-pass commits add original-paper dimension and basis-derived error-parameter claims whose governing original GGH paper is outside those five. Accuracy is now **blocked** with **0 fixed, 1 blocked and 5 no-change** findings; the existing dispositions remain final.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| GGH-01 | Nguyen's mod-2sigma attack solved every published GGH challenge. | CL14792, doi:10.1007/3-540-48405-1_18. | no-change | reason: `README.md:36-49,63-68` says four of five were solved and dimension 400 yielded only partial plaintext information in that paper. |
| GGH-02 | Learning a parallelepiped applies unconditionally to arbitrary hashed-message distributions. | CL15464, doi:10.1007/11761679_17. | no-change | reason: person-authored upstream wording at `README.md:50-55` states the idealized assumption and the sufficiently wide/random approximation. |
| GGH-03 | A verifier-accepted good basis must equal the original secret basis. | CL15464 and EP2006-0387. | no-change | reason: `README.md:130-139,179-182` separates forgery capability from lab-only recovery up to sign and permutation. |
| GGH-04 | The later DRS result is the same construction and evidence as this browser's GGH signature exhibit. | EP2018-0294, doi:10.1007/s00145-020-09366-9. | no-change | reason: the page presents it as a later learning result, not as the implemented experiment. |
| GGH-05 | Sharing a lattice trapdoor proves the browser's small-dimensional public basis is secure. | CL9740, doi:10.1007/978-3-642-38980-1_14. | no-change | reason: the current page prominently measures ordinary LLL recovery at n=8–60 and denies a security conclusion. |
| GGH-06 | Post-pass prose states the original paper's round-off dimensions, says it derives sigma from the private basis and contrasts that rule with the fixed challenge value; README, Act 2 and Act 5 at `73ef715` and `5a0e2db`. | The original GGH paper linked by the lab is not among the five selected records. | blocked | decision needed: substitute the original paper within the five-source cap or explicitly defer this new claim family. The basis-specific bound correction, independent counterexample, Challenge contract and successful deployment are preserved. |

<!-- accuracy-lab: ghost-commit -->
## Ghost Commit

Accepted lab commit `1fe6ef2a12a8b3a66aee61d00c701fb4488a4f6d` (implementation commit `fb095e4a8d990435bfe76eefe7220d603634f292`). Five sources were selected. Accuracy is **complete** with **0 fixed, 0 blocked and 5 no-change** findings.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| GC-01 | Removing a credential from the current tree removes its historical blob. | Official Git object-format documentation; CL13019, doi:10.1145/3196494.3196523. | no-change | reason: `README.md:13-15,27` and `src/git/repo.ts:136-213` retain immutable objects and reachable parent history. |
| GC-02 | Rewriting a local history copy revokes the leaked credential. | GitHub official sensitive-data guidance. | no-change | reason: `README.md:32,54` and `src/ui/fix-panel.ts:48-58` put provider revocation first and keep clone coordination separate. |
| GC-03 | Switching the repository to SHA-256 erases SHA-1 history. | Official Git hash-function-transition documentation. | no-change | reason: current prose describes two object formats and rebuilt identifiers without claiming that a format transition removes old objects. |
| GC-04 | A clean HEAD-only scan establishes that a repository has no secret. | CL21805 and CL17626, doi:10.1109/SP61157.2025.00009. | no-change | reason: the side-by-side history walk is the lab's central counterexample and the scanner is explicitly bounded to one branch. |
| GC-05 | Entropy/prefix rules form a complete production secret scanner. | CL21805 and GitHub official guidance. | no-change | reason: `README.md:19,38-40` names the synthetic prefix, limited rules and omitted branches/stashes/dangling objects. |

<!-- accuracy-lab: glass-box -->
## Glass Box

Accepted lab commit `e9124c0758e4947ae1c0b45f3a4f41d6773dbb72` (research baseline `f12e1eaa5ee71981dc71065be8804746c104ab09`). Five sources were selected. Accuracy is **complete** with **0 fixed, 0 blocked and 5 no-change** findings.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| GLASS-01 | The live Chow-style table network and threat model. | EP2013-0104, doi:10.1007/978-3-642-30904-5_9. | no-change | reason: the page implements the declared table family and scopes it to attacker-owned software. |
| GLASS-02 | DCA recovers all AES keys from every white-box design in a fixed number of traces. | EP2015-0753, doi:10.1007/978-3-662-53140-2_11. | no-change | reason: `README.md:104-123,171-174` reports measured ranges for this generator and distinguishes sampling noise. |
| GLASS-03 | Wider internal encodings make DCA-family attacks safe. | EP2018-0301, doi:10.1007/978-3-319-93387-0_6; CL1752, doi:10.13154/tches.v2019.i2.225-255. | no-change | reason: `README.md:167-174` explicitly denies that conclusion. |
| GLASS-04 | The browser's algebraic step already recovers the AES key. | CL885, official ePrint 2013/455. | no-change | reason: `README.md:36-41,130-139` says only BGE step A1/output encodings are implemented while the published attack continues. |
| GLASS-05 | External encodings kept outside the program prove general white-box security. | EP2013-0104 and CL885. | no-change | reason: the page says they stop this DCA setup while moving the secret boundary and not defeating the published algebraic route. |

<!-- accuracy-lab: good-randomness -->
## Good Randomness

Accepted lab commit `c2e040d1ca2bfb03fb94c1040cb3869890649278` (research baseline `cfe42a49f6999af366ca72f2aca8289675e929d2`). Five sources were selected. Accuracy is **complete** with **0 fixed, 0 blocked and 5 no-change** findings.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| GR-01 | Passing four byte-pattern checks proves a generator's seed is unpredictable. | CL002, doi:10.46586/tosc.v2017.i1.506-544. | no-change | reason: `README.md:21-26,42-55` makes the opposite scoped claim and keeps process evidence separate from output appearance. |
| GR-02 | PCG state recovery is the implemented PIN/ChaCha attack. | CL003, doi:10.46586/tosc.v2020.i3.175-196. | no-change | reason: the paper informs the broader predictability lesson but the page and planned contract explicitly enumerate the four-digit PIN construction. |
| GR-03 | A 32-byte output establishes 256 bits of source entropy. | CL001, doi:10.46586/tosc.v2017.i3.151-168. | no-change | reason: `README.md:49-55` distinguishes output width from the 10,000-value support. |
| GR-04 | The hand-rolled stream is the RFC 8439 ChaCha20 construction. | CL18605, doi:10.17487/RFC8439, §2 and Appendix A. | no-change | reason: pinned RFC vectors and an independent OpenSSL implementation cover the declared mechanism. |
| GR-05 | `getRandomValues` identifies a particular hardware entropy source or measured min-entropy. | W3C Web Cryptography recommendation. | no-change | reason: `src/ui/panel1.ts:88-90` and `src/crypto/real.ts:1-24` say the implementation manages the source and do not assign a measured entropy amount. |

<!-- accuracy-lab: hash-hunt -->
## Hash Hunt

Accepted lab commit `a6d7e96b40845078c533e57ea4bbc42bf773466d`, which GitHub `main` held on 2026-12-28 (research baseline `c7045b597479`). This section was blocked because the library copy of CL24817 was taken for a one-page publisher cover. It is the complete article: pages 2 to 6 of the file are scans with no text layer, which is why a text extraction saw only the cover. The builder and the independent reviewer read all six pages as images, and they were read again for this record. Not read in this pass: RFC 2104 and RFC 4231, which could not be opened from the build machine (the kit's RFC 4231 HMAC vector was reproduced with OpenSSL and Python instead); CL14314, CL18642 and CL18621, the other sources reserved on 2026-12-14 (`docs/challenge-research/batches/search-4.md`), on which no finding was recorded; and the Further reading entries added on 2026-12-21 and 2026-12-23, whose DOIs were checked for bibliographic metadata only, so the exhibits' time-memory, multicollision and flooding figures were not checked against those papers here. Review fixes that no paper bears on (how the page and the kit read inputs, wording) are not listed. Accuracy is **completed** with **1 fixed, 0 blocked and 5 no-change** findings.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| HH-01 | The Challenge intro and the kit README credit the two-family swindle to Yuval in 1979, the card links the article's Appendix B, and Further reading cites How to Swindle Rabin, Cryptologia 3(3), 1979, as a short-cut that can compromise Rabin's signature system (`src/student-challenge.ts`, `python/README.md`, `src/reading.json`). | CL24817, doi:10.1080/0161-117991854025, title, abstract and Appendix B, pp. 187–188. | no-change | reason: the article appeared in Cryptologia volume 3, number 3, July 1979; its abstract is that short-cut, and Appendix B is the two-contract swindle the card names. |
| HH-02 | The method in the Challenge intro: write many versions of the letter the signer accepts and many of the one it would refuse, and wait until one of each shares the checksum; the committee then signs the acceptable one. | CL24817, Appendix B, p. 188. | no-change | reason: Appendix B perturbs a contract GC that A is willing to sign and a contract BC that A would never sign, computes the checksum of every variant, waits for one variant of each to share it, and gives A that variant of GC to sign. |
| HH-03 | The signed object: the committee tags only the leading 16 bits of the SHA-256 digest with HMAC-SHA-256, in place of Rabin's signature method, and the README and the kit README say that nothing here attacks full SHA-256 or HMAC. | CL24817, Appendix A (the signer's values depend only on the document's checksum C) and Appendix B, p. 188. | no-change | reason: the swindle needs only that the signer authenticates the checksum rather than the document, which is the committee's position here; the lab presents the HMAC as its own stand-in and claims nothing about HMAC itself. |
| HH-04 | The predicted counts: 1,024 wordings of each kind give 1,024 × 1,024 cross pairs and about 16 expected matches among 2^16 short digests, so the worked solution should win almost every game; README “Predicted results” and the card's prediction prompt. | CL24817, p. 187 (the √N short-cut through the birthday paradox, the count of 5 × 4/2 pairs in a group of five, and that doubling the random pairs quadruples the expected coincidences). | no-change | reason: the lab counts pairs between the two families as the paper counts pairs, and 1,024² / 2^16 = 16; the worked solution won 10 of 10 games in the browser. |
| HH-05 | The Challenge as first built (unpublished commit `cf0172c451f2fca06ff7b582d94fcceab19067ec`) let a program rebuild every letter from the kit and two shown letters and match one signed letter against all 32,768 recommendation letters, a second-preimage search that won 83 of 200 kit games and 5 of 20 page games without the birthday idea, so a win did not measure the short-cut. | CL24817, p. 187 (a search through all N keys takes N steps; a coincidence between pairs takes about √N). | fixed | commit: a6d7e96b40845078c533e57ea4bbc42bf773466d keeps the case reference hidden until the signature, gives digests only before it and letter texts only after it, and its README gives the bypass's chance, 1 − e^(−1/2), about 39%, under “Why the order is fixed”, and the one-target half idea's, 1 − (1 − 2^−16)^2047, about 3%, under “Predicted results”. |
| HH-06 | The article's pages: the lab's preserved brief (`brief.md` line 323) gives pp. 187–189, while the publisher's record gives 187–191; the builder reported the brief as wrong. | CL24817, publisher cover and pp. 187–191 of the library copy. | no-change | reason: the article runs from p. 187 to p. 189 (text, Appendices A and B, references); pp. 190–191 hold a separate review and a call for papers, which the publisher's range also covers. The page states no pages. |

<!-- accuracy-lab: hash-zoo -->
## Hash Zoo

Accepted source `71a2c1fefda7`. Five sources were read within the source cap. Accuracy is **completed** with **0 fixed, 0 blocked and 5 no-change** findings.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| HZ-01 | SHA-256 construction and padding facts. | CL18621, doi:10.6028/NIST.FIPS.180-4. | no-change | reason: the implemented hash and length-extension fixture retain the governing block/padding rules. |
| HZ-02 | SHA3-256 uses rate 1088, capacity 512 and the SHA-3 domain suffix, with generic 128-bit collision strength. | CL11472, doi:10.6028/NIST.FIPS.202, §6 and Table 4; CL1410, doi:10.46586/tosc.v2026.i1.31-75. | no-change | reason: `README.md:39-43` and `src/ui.ts:252-361` keep the quantities and generic-bound scope separate. |
| HZ-03 | A Davies-Meyer fixed point for a chosen message-key is automatically reachable from the fixed IV. | CL30693, official KU Leuven thesis. | no-change | reason: `src/blockcipher/panel.ts:43-46,66` explicitly says reaching the point from a prescribed IV remains the hard part. |
| HZ-04 | Removing feed-forward leaves an AES permutation that one inverse call can hit. | CL30693. | no-change | reason: `src/blockcipher/dm.ts:22-25` and `src/challenge/free-start-preimage.ts` implement the displayed stripped construction; the accepted checker also requires the exact hidden preimage, an independent target reproduction, one info call, one inverse call and a strict restored-feed-forward mismatch. |
| HZ-05 | BLAKE3 chunk boundaries follow application update calls. | Official C2SP BLAKE3 v1.0.0 specification. | no-change | reason: person-authored upstream `3a30d4c` now states fixed 1,024-byte chunks and invariant digest across update boundaries. |

<!-- accuracy-lab: honey-encryption -->
## Honey Encryption

Accepted source `4cc8c5d71051`. Five sources were read within the source cap. Accuracy is **completed** with **0 fixed, 0 blocked and 5 no-change** findings.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| HE-01 | The uniform-card inverse-sampling DTE and DTE-then-encrypt mechanism. | EP2014-0155, doi:10.1007/978-3-642-55220-5_17, §§5–7. | no-change | reason: `src/he/dte.ts` and `src/he/he.ts` implement the exact 64-bit classroom encoding under the declared uniform account-space assumption. |
| HE-02 | Honey encryption remains secure with one known plaintext under the same low-entropy key. | EP2016-0174, doi:10.1007/978-3-662-49890-3_29, §4. | no-change | reason: `src/he/attacks.ts` and `src/challenge/known-plaintext-recovery.ts` implement the known-message failure; the accepted checker requires the exact target, one info call, one decrypt call and independent known/target decryptions. |
| HE-03 | Repeated-use security follows automatically from single-ciphertext message-recovery security. | CL12361, doi:10.4230/LIPIcs.ITC.2021.23. | no-change | reason: `src/reading.ts` keeps repeated use as a distinct boundary and the live lab does not transfer a repeated-use theorem. |
| HE-04 | A uniform card encoder covers arbitrary natural-language or real issuer distributions. | EP2017-0031, doi:10.1007/978-3-319-61273-7_7. | no-change | reason: the language encoder is a non-goal; `src/he/dte.ts` exposes a separate non-uniform-distribution seam and the README states the distribution-mismatch failure. |
| HE-05 | Password-policy measurements are a honey-encryption security theorem. | CL19293, doi:10.1145/2891411. | no-change | reason: `src/reading.ts` uses the measurement only as password-policy context; security claims remain tied to the HE papers and declared uniform dictionary. |

<!-- accuracy-lab: hpke-envelope -->
## HPKE Envelope

Accepted source `902af90dea7a`. Five sources were read within the source cap. Accuracy is **completed** with **0 fixed, 0 blocked and 5 no-change** findings.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| HPKE-01 | Recipient-key compromise permits Auth-mode KCI using `skR` and public `pkS`; AuthPSK additionally needs the PSK. | CL18597, doi:10.17487/RFC9180, §9.1.1. | no-change | reason: `README.md`, `src/ui/modes.ts` and `src/challenge/auth-kci-forgery.ts` state and execute that exact compromise set; the accepted checker independently runs Auth recipient open for public `pkS` without disclosing `skS`. |
| HPKE-02 | A PSK is an ordinary low-entropy password and AuthPSK needs no PSK identity binding. | CL8849, doi:10.1007/978-981-99-8736-8_11. | no-change | reason: current prose preserves the PSK/key-schedule conditions and warns against low-entropy PSKs. |
| HPKE-03 | The lab's implementation inherits every formal proof assumption automatically. | CL9674, doi:10.1007/978-3-030-77870-5_4; CL9655, official ePrint 2020/243. | no-change | reason: the page fixes a specific suite, publishes the teaching boundary and retains the one-message, export and RFC non-goals rather than claiming replay protection or general side-channel resilience. |
| HPKE-04 | HPKE Auth creates publicly transferable signature evidence. | CL18597 and EP2002-0046, doi:10.1007/3-540-46035-7_6. | no-change | reason: `README.md:52-56` and `src/ui/statics.ts:136` explicitly deny that inference and keep the separate StE profile bounded. |
| HPKE-05 | Valid AEAD acceptance supplies replay protection, downgrade prevention or recipient-compromise forward secrecy. | CL18597, §9.7. | no-change | reason: `README.md:20,22,30` and `src/ui/statics.ts:52-84` list those application responsibilities and non-goals. |

<!-- accuracy-lab: hqc-timing -->
## HQC Timing

Accepted source `be31f1992c6e75ce551aa660dcba99538e72e211`. Five sources were checked. Accuracy is **completed** with **1 fixed, 0 blocked and 4 no-change** findings.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| HQC-01 | `src/data.ts:17` rounded the historical HQC-128-1 BCH-decoder result to “roughly 6,000 decoding requests.” | CL9637, doi:10.3934/amc.2020126, Table 3 and abstract. | fixed | commit: b92774077a74d5d90652aae13ed1b044a88bb718; the page now says 5,441 requests, retains approximately 93% success and scopes the figure to the studied historical setup. No timing logic or vectors changed. |
| HQC-02 | The browser timings are faithful physical measurements of a production HQC implementation. | CL9637, doi:10.3934/amc.2020126. | no-change | reason: current upstream calls the model synthetic and states its threat-model boundary. |
| HQC-03 | Rejection-sampling timing and variable-division/cache timing are the same leakage mechanism. | CL1894, doi:10.46586/tches.v2022.i3.223-263; CL1670, official USENIX Security 2024 paper. | no-change | reason: the live explanatory families remain distinct. |
| HQC-04 | Standard error and standard deviation are interchangeable in the plotted evidence. | CL474, official ePrint 2013/298. | no-change | reason: person-authored upstream wording already labels standard error and preserves finite-sample/power caveats. |
| HQC-05 | One successful synthetic run establishes a universal request count. | CL9637, CL1894 and CL1863. | no-change | reason: current prose scopes success to the chosen noise/model/compiler settings and the Challenge contract will report per-run queries and Wilson intervals. |

<!-- accuracy-lab: predicate-gate -->
## Predicate Gate

Accepted lab commit `3ef576489930c6088b94ee19ae5770f4f84cea88`. The six papers the lab was built from were read in the library’s copies; the lab’s own record is `docs/accuracy-findings.md` in its repository. The papers added to Further reading on 2026-12-23 were chosen from their abstracts and carry no page claim. Accuracy is **completed** with **4 fixed, 0 blocked and 6 no-change** findings.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| PG-01 | The comparison token’s direction: §3.1 introduces `x ≥ a`, while the token as constructed tests `x ≤ a`. | EP2006-0287, doi:10.1007/978-3-540-70936-7_29, §3.1 and §6, equations (4) and (5) (ePrint copy; the TCC version was not available). | no-change | reason: Exhibit 3 implements equation (4) as printed, labels the token `x ≤ a` everywhere and says how that differs from §3.1; named unit tests and a mutant pin the direction. |
| PG-02 | The Challenge oracle answers “is x ≤ a?” and five answers identify one of 32 values. | EP2006-0287, §6; the lab’s contract note, `docs/accuracy-findings.md` finding 2. | no-change | reason: the oracle uses the token that the page teaches, and 5 = log2 32; range, exact value and consistency each have their own mutant. |
| PG-03 | An all-wildcard pattern is an ordinary allowed pattern. | CL14930, doi:10.1007/978-3-319-70500-2_8, §5.1 (KeyGen, zero vector). | no-change | reason: that pattern compiles to the zero key vector, which matches every record; the page refuses it and says why. |
| PG-04 | The inner-product scheme run here has a full proof in the paper. | CL14930, §5.1 and §5.3 to §5.5. | no-change | reason: the page and README say that §5.1 is a sketch and that the full theorem is for the general scheme. |
| PG-05 | The AES-256-GCM wrapper and its match test inherit a theorem or CCA security. | CL14930, §5.1; RFC 5869, Appendix A. | no-change | reason: the honesty panel calls the wrapper an adaptation and claims neither. Nothing is hashed to a curve, so RFC 9380 vectors do not apply. |
| PG-06 | Exhibit 1 said that ciphertext-policy ABE also ships the attributes beside its ciphertext. | EP2010-0543, doi:10.1007/978-3-642-19571-6_16, §3.1. | fixed | commit: 3ef576489930c6088b94ee19ae5770f4f84cea88 says this of key-policy ABE only; ciphertext-policy ABE ships the access policy. |
| PG-07 | Exhibit 4 said that randomised mismatches can never cancel. | EP2007-0404, doi:10.1007/978-3-540-78967-3_9, §5.2. | fixed | commit: 3ef576489930c6088b94ee19ae5770f4f84cea88 says that they cancel only with negligible probability. |
| PG-08 | The AND weight was described as something that might leak. | EP2007-0404, §5.4, footnote 2. | fixed | commit: 3ef576489930c6088b94ee19ae5770f4f84cea88 says that every holder of this lab’s key can read the weight. |
| PG-09 | The lattice scheme’s Further reading note gave no limit on what is proved. | EP2011-0410, doi:10.1007/978-3-642-25385-0_2, §2.1 and Theorem 4.2. | fixed | commit: 3ef576489930c6088b94ee19ae5770f4f84cea88 adds that it is proved weakly attribute-hiding, in the selective model. |
| PG-10 | The five encodings, and why a public-key token cannot hide its own question. | EP2007-0404, §5.1 to §5.5; EP2008-0536, doi:10.1007/978-3-642-00457-5_27, §1. | no-change | reason: the vectors, section numbers and the encrypt-and-test argument on the page match the papers. |

<!-- accuracy-lab: circuit-gate -->
## Circuit Gate

Accepted lab commit `2e4e407b35250ebaaf52baa22cd733f0a350685d`. The five papers the lab was built from were read against the page; the lab’s own record is `docs/accuracy-findings.md` in its repository. The papers added to Further reading on 2026-12-23 were chosen from their abstracts and carry no page claim. Accuracy is **completed** with **3 fixed, 0 blocked and 6 no-change** findings.

| Finding | Claim / location | Paper / section | Disposition | Resolution |
| --- | --- | --- | --- | --- |
| CG-01 | “SampleRight” in BGG+14’s Keygen looks like a mistake for SampleLeft. | CL635, doi:10.1007/978-3-642-55220-5_30, §4.4 and Lemma 2.8; CL15494, doi:10.1007/978-3-642-13190-5_28, §4.1 and §4.2. | no-change | reason: the two papers use opposite names for one operation; the page uses BGG+14’s and says so. |
| CG-02 | Weighted sums are evaluated as in the paper. | CL635, §4.2, equations (6) and (7). | no-change | reason: weights are only −2, −1 and 1, so the lab scales directly; the page, code and honesty panel state the difference and the identity is exact. |
| CG-03 | NOT and other constants belong to the paper’s gate family. | CL635, §4.2. | no-change | reason: they do not; the lab adds them as a public-key shift, says so, and a named test and mutant check both sides. |
| CG-04 | Noise depends on depth alone. | CL635, equation (10), Lemmas 4.4 and 4.5. | no-change | reason: the depth exhibit shows that input order matters too, labels its numbers as measured, and states the budget for the worst case. |
| CG-05 | The parameters give security. | CL635, Theorem 4.8; CL9906, doi:10.1007/978-3-642-29011-4_41, §5.2. | no-change | reason: the page and README call them toy values, tuned for a visible depth budget, with no security level. |
| CG-06 | The key-size comparison comes from GVW13. | EP2013-0337, official ePrint 2013/337; CL635, §1. | no-change | reason: it is quoted from BGG+14 and labelled so; Further reading cites the ePrint version that was read and names both published versions. |
| CG-07 | The page and README said that a sampler which always returns the same preimage leaks the trapdoor. | CL10320, doi:10.1145/1374376.1374407, §1.1.2, §6 and §7. | fixed | commit: 2e4e407b35250ebaaf52baa22cd733f0a350685d says that plain rounding with the trapdoor, as in GGH, leaks its shape; GPV08 themselves return one fixed key per identity. |
| CG-08 | The GPV note said the sampler’s output does not depend on the basis. | CL10320, §1.1.1 and Theorem 4.1. | fixed | commit: 2e4e407b35250ebaaf52baa22cd733f0a350685d adds the two conditions: a wide enough Gaussian, and dependence on the length of the Gram-Schmidt vectors. |
| CG-09 | Only floating point and small dimensions separate the sampler from the one in the proofs; the code cited MP12 §4.2. | CL9906, §4.1, §5.2, §5.4 and Theorem 5.5. | fixed | commit: 2e4e407b35250ebaaf52baa22cd733f0a350685d adds that the Gaussian widths are below what the proof asks for, and corrects the section to §4.1 and the condition on mbar. |

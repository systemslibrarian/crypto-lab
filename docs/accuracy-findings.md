# Literature accuracy findings — Challenge rollout

Review date 2026-12-10. Both lab passes are **in-progress**. Crossref checked the same day. Required catalog tabs, top twenty candidates and prior findings were read. Existing DOI selections stay pinned; none of these findings constitutes completed deployment acceptance.

## Hidden Bit

Baseline `ea0a377450152d970bb4e7237d289b0d699e54c2`.

| Claim and location | Source | Evidence / disposition |
|---|---|---|
| H8 reading note equates random ciphertext strings with BDJR's random-plaintext encryption | CL18215; doi:10.1109/SFCS.1997.646128; sections2.2–3 pp.396–399 | Fix pending: distinguish the games; preserve actual oracle. |
| IAPM reading note implies all variants require fresh random IV | EP2000-0039; doi:10.1007/3-540-44987-6_32; saved journal manuscript section3.2 pp.5–8 | Fix pending: qualify randomized per-message seed variant; source also gives safe sequential IVs. |
| H15 success exactly equals quarter-probability alignment; solutions, dcm.test.ts, README, docs | Donescu–Gligor–Wagner, A Note on NSA’s Dual Counter Mode of Encryption, September28,2001, section2.3 pp.5–8, https://people.eecs.berkeley.edu/~daw/papers/dcm-prelim.pdf; independent algebra and permutation counterexample. Jutla is the separate IAPM comparison, not the source of this attack theorem. | Owner approved correction: alignment exactly1/4, success at least5/8−2^-129, normalized advantage at least1/4−2^-128. Local prose/tests implemented; exhaustive16-class test, independent identity-permutation counterexample and statistical lower-bound controls pass units. Final commit and deployment pending; crypto/KATs preserved. |
| Abbreviated authors in reading data | All five Crossref records | Fix pending full names where supplied. BDJR only has initials; its 1997 year comes from original IEEE paper because Crossref lacks year. |
| Two-round Feistel relation | CL19015; doi:10.1137/0217022; section5 pp.380–381 | No-change candidate; repeated right halves give stated relation; theorem's PRF assumptions remain. Final UI review pending. |
| Message recovery versus distinguishing | CL394; doi:10.1145/2976749.2978390; section1 and tables | No-change candidate; simple codebook is qualified separately from multi-tweak attack. |
| Compression collision model | EP2002-0066; doi:10.1007/3-540-45708-9_21; sections2–3 | No-change candidate; ideal cipher assumptions exclude DES complementation; free-IV compression differs from fixed-IV iterated hashing. |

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

Source review only; no implementation or final acceptance yet. Baseline `0ac466705f0ddf53e18778da130bb14a2fb80a19`.

| Claim and location | Source | Evidence / disposition |
|---|---|---|
| Identical first-block GCM captures become an all-zero “Recovered H”; src/forbidden.ts caller of recoverH | CL11469, NIST SP800-38D sections6.4 and7.1; independent single-block algebra H²=(T1 xor T2)/(C1 xor C2) | Decision requested from owner: when the ciphertext difference is zero, report insufficient information and require distinct captures; do not manufacture H=0. This changes a rendered outcome, so implementation is awaiting the explicit decision. Keep valid attack and published vectors. |

## Version provenance

EP2000-0039 read in saved expanded journal manuscript, which explicitly identifies the pinned EUROCRYPT2001 paper. CL615 read in July14,2007 author manuscript; pinned DOI verifies the 2008 journal version. Do not claim page-identical layouts or full-paper reading credit. Catalog records were not changed.

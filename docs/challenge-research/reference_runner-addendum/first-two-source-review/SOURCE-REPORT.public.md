# Public derivative provenance

This is a **redacted derivative, not a byte-identical original**. The original read-only investigation report has SHA-256 `9d355e309b85818b0e7f3f56bd73f48c8e8621e7fe07b39e58bb96eac33dafbc` and 12936 bytes. Seven provider/tool locators were replaced with explicit omission labels. Paper IDs, catalog row numbers, reading scopes, source qualifications, findings, and pending dispositions are otherwise retained. The underlying provider records, raw papers and private catalog evidence are not included. Historical filenames mentioned below identify evidence in the original investigation and are not promised as files in this public packet.

The report's original date and review status are historical. Later implementation or deployment dispositions must come from their own evidence; this derivative does not update them.

---

# Hidden Bit and MAC Race: source investigation
Read-only investigation, 2026-12-10. No repository, Drive, or catalog writes were made. This is a source/evidence packet, **not a completed per-lab Accuracy pass**: the implementing agent still must compare all current learner-facing claims addressed by these papers, apply approved wording fixes, and pass all gates.

## Live catalog baseline
- Master Catalog: `[private provider locator omitted]`, modified `2026-12-10T21:31:29.974Z`.
- Required tabs confirmed and read: Start Here (sheet locator omitted); AI Filing Rules (sheet locator omitted); Unit Needs (sheet locator omitted); Review Map - Crypto Lab (sheet locator omitted); Review Findings (sheet locator omitted).
- Start Here reports 56,185 active records and 53,345 Crypto Lab records including Both; this is a current sheet claim, not an independent recount.
- Hidden Bit Unit Needs row 208: 7 needed papers routed; 9 unfilled need/object pairs; core objects Diffie-Hellman and ElGamal; need_break and need_update also include Chosen-plaintext attack. The derived needs are narrower than the live exercise suite. Do not let that exclude canonical Feistel/CBC/DM papers.
- MAC Race Unit Needs row 53: 10 needed papers routed; 21 unfilled need/object pairs; core objects AES, CMAC, CRC-32, AES-GCM, HMAC, Poly1305.
- Screened titles and catalog summaries for Hidden Bit ranks 1–20 at rows 42245–42264 and MAC Race ranks 1–20 at 58668–58687. Full evidence in `screen-and-search-evidence.json`.
- Read all exact-unit prior findings: Hidden Bit rows 546–561 (16 records, statuses proposed); MAC Race rows 2206–2232 (27 records, status cells mostly empty). Full rows preserved in `live-catalog-baseline.json`. Do not set acceptance status for the owner.

## Binding source rules consulted
Current hub CLAUDE.md blob `facb3ff758e349dfaba84022af68820e3541ffbb` requires exact-title source-grounded search, ePrint-number search, and comparison of a local PDF hash/byte size before absence claims. No absence claim is made here. Canonical filenames are Paper ID + title, not ePrint-number names; do not create twins.

AI Filing Rules distinguish provisional subject routing from scientific reading. Historical README-overlap routes are superseded by claim/object routing; do not rely on their ranks. They preserve all identifiers, bylines, provenance, reading credit and native formulas. The generic review-only/no-site-edit language is superseded for this rollout by the user's explicit authorization; no separate approval should be requested merely because that older review workflow exists. Bibliographic enrichment does not award full-paper reading.

## Canonical reading set retained
Every pinned source is present in the live catalog and its exact canonical Drive hyperlink was read from cells H:I. Direct title searches also found canonical files. CL18215 required the distinctive title prefix because its saved title contains OCR `Synmnetric`; CL615 was narrowed to the title's composition-paradigm phrase. No paper or DOI needs substitution.

| Paper ID | Catalog row | Pinned DOI | Source sections read |
|---|---:|---|---|
| CL19015 | 44054 | 10.1137/0217022 | §4.5–§5, printed pp. 380–381: composition, two-round relation, three-round theorem statement |
| CL394 | 505 | 10.1145/2976749.2978390 | Full author manuscript front matter and §1, pp. 1–5: conference relationship, message-recovery distinction, domain conditions and tables |
| CL18215 | 43192 | 10.1109/SFCS.1997.646128 | §2.1–2.2 and §3, printed pp. 396–399; CBC and predictable-IV discussion pp. 402–403 |
| EP2002-0066 | 10692 | 10.1007/3-540-45708-9_21 | Full manuscript front matter, §1 summary/model limits, §2 definitions, §3 theorem and lemma (pp. 1, 6–9) |
| EP2000-0039 | 10499 | 10.1007/3-540-44987-6_32 | Saved full journal manuscript §1 pp. 1–3; §3.2 pp. 5–8 incl. Safe Initial Vectors; acknowledgements/references pp. 29–31 |
| CL21049 | 45849 | 10.1006/jcss.1999.1694 | Fixed-length premise; §4.1 pp. 390–391; §5 Length Variability pp. 394–395 |
| CL16164 | 41096 | 10.1007/3-540-44598-6_12 | §1–2 pp. 197–201: raw-CBC one-query forgery, EMAC/ECBC, padding/final-key separation |
| EP2002-0180 | 10798 | 10.1007/978-3-540-39887-5_11 | §1.1–1.2, author-manuscript pp. 1–3: OMAC1/OMAC2 and derived subkeys |
| CL615 | 737 | 10.1007/s00145-008-9026-x | Full author manuscript dated July 14 2007; §1.2 pp. 4–5, §1.4 opening p. 7, §4.3 pp. 18–19 |

All nine Crossref API records were fetched through `https://api.crossref.org/works/<doi>` and saved with machine timestamps in `<Paper ID>-crossref.json`. One BKR 429 resolved on the second request. The search/open web tool could not open the API, but Python urllib succeeded. `verified-citation-data.json` contains exact ordered Crossref authors, title, venue, volume/issue/pages, DOI and check timestamp.

**FOCS date qualification:** CL18215's Crossref response has no issued/published year; its event is SFCS-97, and its exact saved IEEE article has © 1997 on printed p. 394. Retain 1997 sourced to that saved original. Do not claim Crossref supplied a date it lacks. Its existing catalog byline `IEEE` is incorrect; Crossref supplies M. Bellare, A. Desai, E. Jokipii, P. Rogaway.

**Version qualifications:** EP2000-0039 catalog N points to the 2008 journal DOI, while the pinned lab DOI is the 2001 conference version. The saved full journal manuscript thanks both EUROCRYPT 2001 referees and journal reviewers and cites the 2001 paper in reference 16. CL615 catalog N points to ASIACRYPT 2000; the saved manuscript is dated July 14 2007 and explicitly says the preliminary version appeared in 2000. The lab's 2008 journal DOI verifies the same authors/title in Crossref. Preserve the user-required DOI pins; record the read-version distinctions and avoid saying the library PDFs are page-identical to the cited conference/journal layouts.

## Wording discrepancies found
These were established against current reading.ts modules; exact source-condition/test ownership remains for the implementer.

1. **Hidden Bit / BDJR real-or-random equivalence scope.** Current notes say the paper defines the real-or-random game used by `ror-xor-chain`. BDJR §2.2 compares encryptions of chosen plaintext with encryptions of uniform plaintext, not uniform ciphertext strings. §3 Theorems 1/2 give the LR/RoR factor of two for that defined game. If the browser exercises use IND$ ciphertext strings, distinguish the definitions in the note and never transfer the factor-of-two statement to IND$ without its hypotheses. Suggested wording: “Sections 2 and 3 define left-or-right security and its relation to encryption-of-random-plaintext security; this exercise uses the stronger random-ciphertext-string comparison.” Reference reviewer was asked to check the actual oracle.
2. **Both labs / IAPM variant scope.** Current Jutla notes characterize IAPM as deriving masks from a fresh IV rather than a public sequence number. Saved §3.2 states IV need not be random if unique and gives safe sequential-IV variants using a global key as seed, with disjoint offset ranges. Qualify the comparison to “the per-message seed variant of §3.2, which encrypts the IV under an independent key.” The condition that matters is the specified offset construction and safe-IV rules, not the mere presence of a counter. Do not change DCM logic to match an overbroad summary.
3. **MAC Race / ECBC absolute collision claim.** Current `ecbc-zero-padding` note says padded/unpadded messages “never share a tag.” §2 of CL16164 removes the deterministic padding ambiguity through separate final keys, but finite tags can collide by chance. Suggested wording: “ECBC uses one-bit-then-zero padding and a separate final key for padded messages, removing the automatic same-tag ambiguity caused by zero padding.” No numerical result change required.
4. **MAC Race / OMAC variant naming.** OMAC paper §1.2 explicitly defines OMAC1 and OMAC2. NIST SP 800-38B §3, printed p. 1, states CMAC equals OMAC1. Prefer “OMAC1, which NIST standardized as CMAC” to the undifferentiated family name.
5. **Both labs / citation author completeness.** Existing modules abbreviate most authors, but Crossref supplies full names for eight of nine records. The user's requirement is to use those full names; only BDJR's Crossref byline is initials. This is a citation-format correction, preserving paper choices and DOI strings.
6. **MAC Race / CBC-MAC source precision.** BKR §5 supplies a two-query variable-length example, whereas Black/Rogaway §1 printed p. 198 supplies exactly the one-query `X || (X xor T)` forgery. Current “of this kind” wording is defensible; improve the per-exhibit support by adding the already-selected Black/Rogaway entry to the raw CBC-MAC card, if appropriate. BKR fixed-length guarantee is conditional on the underlying PRF/PRP assumption. This is a source precision suggestion, not a requested new exhibit.

## Source-supported no-change conclusions
- Luby/Rackoff §5 has exactly the repeated-right-half/two-left-input relation used by the two-round distinguisher; random-function chance is 2^-n for its half-block width. This supports the stated two-round failure; the three-round theorem is under its PRF composition assumptions.
- BHT explicitly distinguishes message recovery from distinguishing, with domain size and per-tweak query counts. The current note's distinction is sound; do not portray the simple codebook exercise as reproducing BHT's multi-tweak attack.
- BDJR CBC encrypts every message with an independently selected IV, and its counter discussion explains how predictable IVs permit forced equality. The reading note for chained IV is supported when kept to this construction.
- BRS's 64-construction classification and Davies–Meyer collision analysis use an ideal block-cipher model with inverse queries. DES's complementation is outside this ideal model. A free-IV compression collision must not be advertised as a fixed-IV iterated-hash collision; the implementer should verify the exercise keeps that scope.
- BKR fixed-length and variable-length boundary is supported. Its §5 itself records that an older two-step construction was erroneous; avoid resurrecting it.
- Black/Rogaway's independent final encryption key and distinct padded/unpadded final-key branch support the two ECBC lessons.
- OMAC derives the final masks from E_K(0); no independent extra secret key is sampled for those masks.
- Bellare/Namprempre explicitly require independently sampled encryption/MAC keys, and tag the entire ciphertext produced by the underlying encryption. This supports both same-key and unauthenticated-IV lesson notes. It does not make all key reuse insecure by definition; this lab must demonstrate its concrete bad composition.

## Screening summary
The original five-per-lab pinned sets remain pedagogically well chosen. Hidden Bit's top twenty primarily cover UOWHF, switching, OAEP and bit-security scope; those are useful to its other exhibits, but not replacements for Luby/Rackoff/BDJR/BRS/Jutla on these lecture exercises. Predicate encryption, non-additive utility games, time-travel models and specialized hard-core lower bounds are peripheral. MAC Race's strongest ranked items support existing side-channel/PMAC/GHASH/vector-input scope notes; OMAC at rank 20 is directly selected. Updatable MACs, PLC implementations, LiHA and specialized AES-hash attacks are not needed for the current Challenge. There is no justification for padding either list to ten.

## Evidence limitations / exact next actions
- Paper sections were read from text returned by the Drive connector for the exact canonical saved file. No claim of new full-paper reading, PDF hash verification or mathematical proof verification is made. Some BDJR/BRS mathematical OCR is damaged; use rendered PDF pages for any new numerical claim or test derivation.
- Root must inspect current UI/README/claim tests, decide which wording is unpinned, and record each source-supported finding in hub docs/accuracy-findings.md with its final disposition and commit.
- Root must preserve and migrate source data, add per-entry Crossref date, generate README/source notes, run reading tests/accessibility, and verify the live page. No lab is certified by this investigation.
- Official NIST clarification URL: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-38B.pdf (historical retrieval locator omitted); root should open it before using a GenUI citation.


## Immutable-code follow-up
See `INDEPENDENT-ACCURACY-REVIEW.md` for the full first-two-lab claim audit, authorized H15/A8 lower-bound correction, exact owning locations, eight independently sourced adapter checks, and the separately unresolved A4 freshness edge case. Evidence scripts and JSON outputs remain in this investigation directory; no repository or Drive mutations were made by this reviewer.

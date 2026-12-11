# Reference-lab research handoff

This is a compact research checkpoint for the challenge rollout. It binds twelve completed source reviews to their exact immutable revisions, preserves every top-twenty screening disposition, and retains selected public bibliographic metadata and the sections actually read. It is not a statement that those revisions are still current or that later implementation is complete.

The JSON packets are designed to remain usable without the original catalog exports or saved paper files. Public PaperIDs identify catalog entries; `BOOK-…` keys are explicitly marked bibliographic keys rather than invented catalog IDs. A missing verified DOI means that no DOI for that exact version was verified in this pass; it does not establish that the work has no DOI. Crossref searches and any separate DataCite checks must retain that distinction.

## Scope and verification limits

- All twelve reviews inspected the applicable source instructions, catalog needs, twenty ranked candidates and available prior findings. Screening used titles, summaries/abstracts and relevance notes; selected-paper reading was scoped, with no new full-paper reading credit.
- No repository or catalog was edited, and no lab build, ordinary test, mutation suite, browser gate or deployment was executed by this source-preparation pass. Historical receipts are described as historical even where their hashes match the reviewed source.
- Six independent reference scripts were executed separately. Their original script and result bytes are retained unchanged with SHA-256 hashes. They import no lab modules. They provide independent arithmetic/standards evidence and do not stand in for production-adapter comparisons or release gates.
- Review-time owner decisions and ownership recommendations are recorded without claiming approval. Root may have resolved them later; consult the implementation record for that state.
- The first four source packets relied on provider-extracted saved text and provider checksum metadata; independent raw-PDF hashing is not claimed for those four.

## Reviewed revisions

| Lab | Exact reviewed main | Selected saved sources | Packet |
|---|---|---:|---|
| AES Modes | `0ac466705f0ddf53e18778da130bb14a2fb80a19` | 8 | [Research data](labs/aes-modes.json) |
| Nonce Collision | `c1006fd00994ae7344296e4e0d13246e569d3858` | 9 | [Research data](labs/nonce-collision.json) |
| Format Ward | `dcfb8a751f264e0d407ab5250e73aa84f34ce938` | 8 | [Research data](labs/format-ward.json) |
| Salamander | `cea6e42a970d310fd24e8a7f2f3b5596f49b862e` | 10 | [Research data](labs/salamander.json) |
| OTP Vault | `835cd57693330fea077290a7970164b2128b0ba8` | 6 | [Research data](labs/otp-vault.json) |
| Vigenère Break | `b8d4a1a45b79cdd17ba1afaf425a8fa2f69f3a70` | 7 | [Research data](labs/vigenere-break.json) |
| Enclave Breach | `52551e14f9a4a692d79e12d049d5a31a2cb00e42` | 4 | [Research data](labs/enclave-breach.json) |
| Babel Hash | `3b04cfff6e24870e168ef2f93732d1d2630dbd3a` | 8 | [Research data](labs/babel-hash.json) |
| Curve Lens | `7ea480881e752cb7c8e588b5177d48da5e23338b` | 10 | [Research data](labs/curve-lens.json) |
| ChaCha20 Stream | `afed167cab6775903bbb7e63bc8c9bc31195c9c9` | 5 | [Research data](labs/chacha20-stream.json) |
| Split Point | `8a023ed0d29878654417cc6f0059dd133e1f63c5` | 4 | [Research data](labs/split-point.json) |
| Blind Relay | `049f46aa0ebd7569a9c74a677e1872c5e15b7296` | 5 | [Research data](labs/blind-relay.json) |

The denominator is **12 completed labs, 240 ranked entries screened, 84 source uses, and 76 distinct selected paper/book keys**. A paper used by two labs counts twice in source uses and once in distinct keys. The catalog’s own routing and needs counts are retained as observations, including inconsistent count labels; none is silently converted to a fulfilled requirement.

## Decisions and preserved semantics

Read [Accuracy and ownership decisions](ACCURACY-DECISIONS.md) before implementing. The source JSON for each lab contains the selected citation, version, read scope, concrete claim notes, screening reasons, and current migration boundaries. The retained contracts preserve existing algorithms, vectors, finite controls, byte conventions and ports; a source-ranking overlap alone does not turn an owning game into a link.

Further reading should be visible outside main; Challenge should be the final tab/panel. Keep existing bibliography links, legacy anchors, and the hero/header/footer constraints. The exact shared component and Python adapter implementation remain the rollout owner’s work.

## Independent derivations

See [fixture-manifest.json](fixture-manifest.json) for exact relative commands, dependencies, file sizes, SHA-256 hashes and bounded results. Scripts write their result JSON beside themselves; rerunning replaces the retained receipt and may change timestamp fields. Copy the directory first if preserving these exact historical result bytes matters. No dependency installation or execution occurs merely by opening this handoff.

| Lab | Runtime | Retained result |
|---|---|---|
| enclave-breach | Python standard library | Full page schedules independently distinguish exponent 0/1; default trace and width-64/128-operation schedule retained; fully erased observations provide zero known bits. |
| babel-hash | Python standard library (hashlib/hmac) | Independent SHA-256/SHA3-256/HMAC values and strengthened-padding boundary lengths retained. |
| curve-lens | Python standard library | Group sizes 599/64621; BSGS coverage 64620/64620 (worst 521 additions), starved 736/64620; worked walk 598/598 and 601/64620; dated P-256 seed candidate reproduced. |
| chacha20-stream | Python standard library plus Node.js crypto/OpenSSL | RFC quarter-round/full-block arithmetic, six independent OpenSSL byte comparisons, 6/7/20-round states, fixed positive/negative examples, message-length buckets and BOM behavior passed. |
| split-point | Python plus cryptography/OpenSSL | Twelve fresh reference cases satisfy point identities; domains up to 256 fully scanned, 65536 checked only at selected points. These are independent local fixtures, not published KATs or production comparisons. |
| blind-relay | Python plus cryptography/OpenSSL | All 24 assertions passed: independent HPKE/OHTTP derivation, 17 RFC values, six length cases and four-client joins. Equal 311-byte padded requests remove this size join but preserve this timing join. |

## Citation and intake boundaries

The catalog instruction change observed at 2026-12-10T23:58:16.127Z requires actual publication venues and independently supported version identity where review level is uncertain. It does not justify replacing an already correct citation. In particular, retain Jutla’s conference/journal distinction, Bellare–Namprempre’s conference/journal distinction and the saved-front-matter FOCS 1997 date where Crossref omits it. Formula-owned review-level fields were not edited.

The handoff deliberately excludes full papers, long quotations, raw catalog/provider responses, provider file IDs or private links. Public canonical archive, standards, publisher and DOI URLs remain in the citation records. The detailed temporary investigation contains additional provenance but is not required to interpret these public recommendations.

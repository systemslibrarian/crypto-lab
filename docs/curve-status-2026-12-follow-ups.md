# December 2026 curve update: propagation record and follow-ups

Reviewed **12 December 2026**. The shared wording is in [Curve status · Dec 2026](curve-status-2026-12.md). The owner authorized the follow-up lab and hub updates after the initial priority pass. This record replaces the earlier hub-session queue.

## Published lab changes

Each listed update includes README and in-page copy, a dated dismissible notice, permanent Further reading and a corresponding repository description. The standard notice is reused in technical labs; What Is PQC uses its approved plain-language version. Dismissal lasts for the current page view and reload restores the notice.

| Repository | Update commit | Focus |
| --- | --- | --- |
| `crypto-lab-curve-lens` | [97e109d2ded0115dc7b1543425698266e4a2a8ce](https://github.com/systemslibrarian/crypto-lab-curve-lens/commit/97e109d2ded0115dc7b1543425698266e4a2a8ce) | Separate NSA, Chrome and EF status facts for every displayed curve; no new curve added. |
| `crypto-lab-chain-of-trust` | [51400f2f8ce0d9828f0d08438caaf4e4b958ea9b](https://github.com/systemslibrarian/crypto-lab-chain-of-trust/commit/51400f2f8ce0d9828f0d08438caaf4e4b958ea9b) | CA versus leaf scope, intermediate keys, sample-chain labels and the MTC direction. |
| `crypto-lab-what-is-pqc` | [4f6d6a52b20d503298aa506eb4878ca3289284e4](https://github.com/systemslibrarian/crypto-lab-what-is-pqc/commit/4f6d6a52b20d503298aa506eb4878ca3289284e4) | Plain-language current migration context and approved beginner notice. |
| `crypto-lab-snark-arena` | [4a5dc7cd65df3ff15b622444e6b055f5fcc656b9](https://github.com/systemslibrarian/crypto-lab-snark-arena/commit/4a5dc7cd65df3ff15b622444e6b055f5fcc656b9) | Extended existing BN254 note; canonical hero notice; historical exTNFS estimates attributed separately. |
| `crypto-lab-pki-chain` | [88268690e440ca7cb13acb9e12d353146a5d3fd3](https://github.com/systemslibrarian/crypto-lab-pki-chain/commit/88268690e440ca7cb13acb9e12d353146a5d3fd3) | Marked P-256 CA links and leaf scope; separated Chrome policy from the synthetic validator. |
| `crypto-lab-zk-arena` | [32b5cd35f78b040a71b32860fcbba268f7956eab](https://github.com/systemslibrarian/crypto-lab-zk-arena/commit/32b5cd35f78b040a71b32860fcbba268f7956eab) | Removed the chooser’s blanket classical-security assurance; scoped recommendations to preferences and concrete assumptions. |
| `crypto-lab-curve448` | [a035603be4bc249758a3d47517165cea63d98d0c](https://github.com/systemslibrarian/crypto-lab-curve448/commit/a035603be4bc249758a3d47517165cea63d98d0c) | Qualified nominal classical targets and removed archive-protection assurances; added current policy scope. |
| `crypto-lab-hybrid-guide` | [ad022d6d6af2631712832c80e456d62342fe15af](https://github.com/systemslibrarian/crypto-lab-hybrid-guide/commit/ad022d6d6af2631712832c80e456d62342fe15af) | Conditional fallback, simulated-secret controls and explicitly assumed timeline states. |
| `crypto-lab-harvest-timeline` | [b2e79dec2d026078268b016b17eb3fff44f645e5](https://github.com/systemslibrarian/crypto-lab-harvest-timeline/commit/b2e79dec2d026078268b016b17eb3fff44f645e5) | Scoped unreadability, risk labels and recommendations to the selected timing model. |
| `crypto-lab-tls-handshake` | [751da496bc3d32328bb18b0db00e09d0c2159a9a](https://github.com/systemslibrarian/crypto-lab-tls-handshake/commit/751da496bc3d32328bb18b0db00e09d0c2159a9a) | Separated conditional hybrid confidentiality, Ed25519 authentication and Chrome CA-key policy. |
| `crypto-lab-polynomial-forge` | [2b44ff1f4efdd6a95482e544e599621ecb8a3645](https://github.com/systemslibrarian/crypto-lab-polynomial-forge/commit/2b44ff1f4efdd6a95482e544e599621ecb8a3645) | Qualified recovery and binding assumptions; distinguished BN254 warning from BLS12-381 NOT NAMED status. |
| `crypto-lab-pairing-gate` | [34cc484021acf388068ec49632925cf685bcc46c](https://github.com/systemslibrarian/crypto-lab-pairing-gate/commit/34cc484021acf388068ec49632925cf685bcc46c) | Added named-advisory scope beside the unchanged BLS12-381 design target. |
| `crypto-lab-stark-tower` | [f40994296c491f3567a04d42fa01f560f4e1ab4e](https://github.com/systemslibrarian/crypto-lab-stark-tower/commit/f40994296c491f3567a04d42fa01f560f4e1ab4e) | Scoped pairing-based comparison and placed the BN254 classical warning beside the quantum discussion. |

SNARK Arena was skipped in the initial pass when another change touched the same metadata line. The follow-up began from newly pulled, clean main, preserved the other work and published the commit above. No conflict was overwritten. All publications use main directly; no task branches were created.

## Hub propagation completed

- Updated the affected source cards in `index.html`, including the Curve448 card’s former long-lived-key assurance. Regenerated the catalog, README tables, Markdown catalog, JSON-LD, news/feed, `llms-full.txt` and knowledge map through their owning tools. Refreshed stale update-month records only for the verified TLS Handshake, ZK Arena, Polynomial Forge and Pairing Gate source commits; this was not a whole-fleet date review.
- Corrected `teach/_src/worksheets/public-key/nonce-lattice.md`, Explain question 4, to ask about the demonstrated nonce-leakage assumption and avoid a general assurance about secp256k1. Regenerated the worksheet and print version.
- Qualified the generic attack-cost answer in `teach/_src/modules/public-key.json` so its scaling model cannot be read as a blanket assurance about every curve. Regenerated the module and print pages. Existing source-commit and observable-review records retain their original dates; this wording update is not represented as a new full lab audit.
- Added the BN254 advisory and verification-versus-security distinction to `learn/student-corrections/index.html#snark-arena`. Corrected the live proof link to `#exhibit-realproof`; the sample proof and its byte counts were not changed.
- Added dated context to the Curve Lens entries in the Understanding Cryptography and Modern Cryptography companions, the What Is PQC entry in Understanding Cryptography, and the SNARK Arena entry in Boneh–Shoup. Regenerated their Markdown counterparts. Compatible entries that only describe mechanics were left as written.
- Updated the three companion builders to emit those same notices. All six generated HTML and Markdown files remain byte-for-byte identical to the reviewed copy, and rebuilding now preserves the notices.

## Link-only consistency pass

The five labs below already kept their relevant assumptions and scope clear. Each now links the shared dated notice from its README and in-page Further reading, preserving its existing explanation. These are link-only updates rather than additional advisory text or cryptographic changes.

| Repository | Final link update commit | Placement |
| --- | --- | --- |
| `crypto-lab-sm9-forge` | [ef8f230a509894be93e8608cf3112c427fa385fe](https://github.com/systemslibrarian/crypto-lab-sm9-forge/commit/ef8f230a509894be93e8608cf3112c427fa385fe) | Existing security-level note; the distinction between SM9's parameters and BN254 is retained. |
| `crypto-lab-harvest-vault` | [04704e335cd6b09a1611b85352684ae2f2b171b9](https://github.com/systemslibrarian/crypto-lab-harvest-vault/commit/04704e335cd6b09a1611b85352684ae2f2b171b9) | Evidence and confidence section; conditional threat-model wording is retained. The follow-up refreshes the verified page-text baseline for the link. |
| `crypto-lab-pq-tls-handshake` | [a257165bc202d62c884063827a5ad879b651d83d](https://github.com/systemslibrarian/crypto-lab-pq-tls-handshake/commit/a257165bc202d62c884063827a5ad879b651d83d) | Existing transcript footnote; the nine-section layout and confidentiality/authentication distinction are retained. |
| `crypto-lab-https-padlock` | [04bdd9ad546b6fa407df8e8e6a5a1988956af642](https://github.com/systemslibrarian/crypto-lab-https-padlock/commit/04bdd9ad546b6fa407df8e8e6a5a1988956af642) | Further reading after the related-lab section; the offline-validator boundary is retained. |
| `crypto-lab-pq-chooser` | [b40f2179730c5fc4c46d34d22c86dc61c0920eb8](https://github.com/systemslibrarian/crypto-lab-pq-chooser/commit/b40f2179730c5fc4c46d34d22c86dc61c0920eb8) | Further reading below related demos; benchmark measurements remain separate from security rankings. |

All five production builds passed locally, and the published file trees exactly match the reviewed versions. Their existing hosted checks and deployment workflows are unchanged. The companion-generation correction also passed all 60 tests in the hub's Protocol workshops source-check command, without modifying any assertion or gate.

Harvest Vault's two whole-page text fingerprints were refreshed after independently rendering the original pinned revision, the pre-link revision and the current page. The original revision reproduced both stored fingerprints. Five already-published copy updates accounted for 216 normalized characters of existing baseline drift; the new reading link added exactly 80 characters. Removing only its heading and link reproduced the independent pre-link page exactly. All seven unchanged claims tests passed with the refreshed fixture; test code, normalization and cryptographic assertions were preserved.

## Verification and preserved boundaries

Production builds and existing test suites were run for the 13 full-notice lab updates in the first table. Local checks covered canonical wording, notice rendering, keyboard and pointer dismissal, focus, reload, Further reading and narrow-layout behavior. The normal hosted CI and Pages workflows passed for those 13 updates. Deployed HTML and generated assets matched the tested builds, with live browser interaction checked separately.

Some long local accessibility scans crashed the available Chromium renderer. ZK Arena’s local smoke hook also encountered an external font-loading failure; TLS’s narrow animation assertion reproduced its timing failure on untouched main. The existing hosted gates remain unchanged. Hub `npm test` could not start because its pinned Chromium executable was unavailable in this environment; its relevant catalog, knowledge-map and teaching tests and owning generator checks ran separately. These limitations are not reported as successful local full-suite runs.

Cryptographic implementations, pinned vectors, field/curve parameters, scenario arithmetic and numerical proof-size/security-target values are unchanged. The only test-maintenance edits needed for copy were the location of the retained EF quote in SNARK Arena and whole-page text baselines in Hybrid Guide, Harvest Timeline and Harvest Vault. Hybrid Guide's existing page-text normalization also masks only the random numerator in “best candidate matched N/32 bytes”; its denominator and computational/context-case assertions remain pinned.

## Remaining follow-ups

- **Curve Lens:** add P-384 in a separate pass. This update does not add it or change curve arithmetic, vectors or the student challenge engine. Also review unused legacy recommendation strings in `src/realcurve.ts`; the updated page does not render them.
- **What Is PQC:** review the source-only comment in `src/exchange/x25519.ts` asserting current X25519 status. The rendered copy is corrected; this cryptographic source file was deliberately untouched.

## Source limitations to preserve

- The original NSA PDF host denied access. The advisory itself was read through the primary-document facsimile linked in the canonical file; the P-384/P-521 exception is scoped to its inventory wording.
- The NYT original was inaccessible. Its reporters' credited syndicated article was read at the Inquirer. Keep its unnamed-curve claim labeled **REPORTED**.
- [Kim–Barbulescu 2016](https://opencryptology.org/2015/1027.pdf) introduces exTNFS but does not give the requested BN254-specific numeric estimate. Do not attribute an approximately 100-bit number to that paper. The later [Barbulescu–Duquesne paper, §6.2](https://link.springer.com/content/pdf/10.1007/s00145-018-9280-5.pdf) gives 99.69 bits for its specific 256-bit BN example; the [CFRG draft, §1.3](https://datatracker.ietf.org/doc/html/draft-irtf-cfrg-pairing-friendly-curves-16#section-1.3) separately discusses the historical approximately 100-bit BN254 estimate. These are historical estimates, not a quantified explanation of the December warning.
- Buterin's own candidate post for the approximately 78-bit estimate could not be read. Omit that estimate until the original post can be verified. Do not infer an undisclosed attack or equate the separate announcements.

## Update of 31 December 2026

The [joint statement of 30 December](https://www.nist.gov/news-events/news/2026/12/usg-follow-joint-statement-post-quantum-cryptography) and [NIST's new transition dates](https://csrc.nist.gov/projects/crypto-transitions) were added to the shared notice and propagated.

- **Full notice updated (13 labs):** Curve Lens, Chain of Trust, What Is PQC, SNARK Arena, PKI Chain, ZK Arena, Curve448, Hybrid Guide, Harvest Timeline, TLS Handshake, Polynomial Forge, Pairing Gate and STARK Tower. Curve Lens also has a NIST column in its policy table. Pairing Gate, Polynomial Forge, SNARK Arena and STARK Tower say that the group to mitigate immediately includes BLS12-381 pairings.
- **Superseded dates corrected:** Dilithium Seal, Harvest Timeline, PQ Rotation and RSA Forge gave the IR 8547 dates (2030 and 2035). Harvest Timeline, Harvest Vault and PQ Rotation also described the NIST revision as not yet published.
- **Short status section added:** IBE Gate, Attribute Gate, Predicate Gate, Beacon Lock, Pulse Chain, Credential Veil, Rekey Relay and Search Vault (pairings on BLS12-381); Verifiable Ballot (its RFC 5114 §2.3 group is IKE group 24); Key Exchange (X25519, whose README no longer recommends X25519 alone for production).
- **Signature labs and SM9, short status section added:** ECDSA Forge (P-256 is named in both sources; secp256k1 is covered by the category but not named), Ed25519 Forge (named in both sources; its README now tells new systems to plan for post-quantum signatures), Schnorr Forge (secp256k1, covered but not named) and SM9 Forge (pairings; the section replaces the link-only entry above in its README).

No cryptographic code, parameter or test vector changed. ZK Arena's HTML size budget went from 6 KB to 7 KB for the longer notice. Whole-page text baselines were re-recorded in Harvest Timeline and Hybrid Guide, after undoing only these edits in the rendered page reproduced the previous hashes.

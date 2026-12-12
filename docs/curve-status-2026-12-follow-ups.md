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

## Verification and preserved boundaries

Production builds and existing test suites were run for the lab updates. Local checks covered canonical wording, notice rendering, keyboard and pointer dismissal, focus, reload, Further reading and narrow-layout behavior. The normal hosted CI and Pages workflows passed for every listed lab. Deployed HTML and generated assets matched the tested builds, with live browser interaction checked separately.

Some long local accessibility scans crashed the available Chromium renderer. ZK Arena’s local smoke hook also encountered an external font-loading failure; TLS’s narrow animation assertion reproduced its timing failure on untouched main. The existing hosted gates remain unchanged. Hub `npm test` could not start because its pinned Chromium executable was unavailable in this environment; its relevant catalog, knowledge-map and teaching tests and owning generator checks ran separately. These limitations are not reported as successful local full-suite runs.

Cryptographic implementations, pinned vectors, field/curve parameters, scenario arithmetic and numerical proof-size/security-target values are unchanged. The only test-maintenance edits needed for copy were the location of the retained EF quote in SNARK Arena and whole-page text baselines in Hybrid Guide and Harvest Timeline. Hybrid Guide’s existing page-text normalization also masks only the random numerator in “best candidate matched N/32 bytes”; its denominator and computational/context-case assertions remain pinned.

## Remaining follow-ups

- **Curve Lens:** add P-384 in a separate pass. This update does not add it or change curve arithmetic, vectors or the student challenge engine. Also review unused legacy recommendation strings in `src/realcurve.ts`; the updated page does not render them.
- **What Is PQC:** review the source-only comment in `src/exchange/x25519.ts` asserting current X25519 status. The rendered copy is corrected; this cryptographic source file was deliberately untouched.
- Labs whose inspected copy already kept the relevant assumptions and scope clear did not receive speculative changes: SM9 Forge, Harvest Vault, PQ TLS Handshake, HTTPS Padlock and PQ Chooser. Their optional shared-notice links can be considered in a later fleet pass.

## Source limitations to preserve

- The original NSA PDF host denied access. The advisory itself was read through the primary-document facsimile linked in the canonical file; the P-384/P-521 exception is scoped to its inventory wording.
- The NYT original was inaccessible. Its reporters' credited syndicated article was read at the Inquirer. Keep its unnamed-curve claim labeled **REPORTED**.
- [Kim–Barbulescu 2016](https://opencryptology.org/2015/1027.pdf) introduces exTNFS but does not give the requested BN254-specific numeric estimate. Do not attribute an approximately 100-bit number to that paper. The later [Barbulescu–Duquesne paper, §6.2](https://link.springer.com/content/pdf/10.1007/s00145-018-9280-5.pdf) gives 99.69 bits for its specific 256-bit BN example; the [CFRG draft, §1.3](https://datatracker.ietf.org/doc/html/draft-irtf-cfrg-pairing-friendly-curves-16#section-1.3) separately discusses the historical approximately 100-bit BN254 estimate. These are historical estimates, not a quantified explanation of the December warning.
- Buterin's own candidate post for the approximately 78-bit estimate could not be read. Omit that estimate until the original post can be verified. Do not infer an undisclosed attack or equate the separate announcements.

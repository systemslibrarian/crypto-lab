# December 2026 curve update: hub-session follow-ups

Reviewed 12 December 2026 against hub commit `8774b6e4555d457b57cf6d3597847a173dedb922`. The shared wording is in [Curve status · Dec 2026](curve-status-2026-12.md). This record flags work; it does not change cards, teaching modules, or companion entries.

## Wording to correct in the hub session

- `teach/_src/worksheets/public-key/nonce-lattice.md`, Explain question 4, asks what makes ordinary secp256k1 keys “safe.” The same question appears in `teach/public-key/nonce-lattice/index.html#ws-explain` and the Nonce Lattice section of `teach/public-key/print/index.html`. Narrow it to the demonstrated nonce-leakage attack and its assumptions. secp256k1 is **NOT NAMED** in the announcements reviewed by the shared notice; that is not a security guarantee.
- `teach/_src/modules/public-key.json`, the conceptual answer reproduced in `teach/public-key/index.html#notes` and its print counterpart, says attack costs grow “beyond any feasible computation.” It discusses generic discrete-log attacks, but needs an explicit model boundary so it cannot be read as a blanket assurance about every curve.

## Card and companion propagation

These entries have no explicit contradiction with the new notice, but lack its dated context. Update their source and generated counterparts together in the hub session.

| Location | Follow-up |
| --- | --- |
| `index.html`, Curve Lens card and corresponding JSON-LD | Add the separate NSA inventory, Chrome CA-key, and EF advisory context. Arithmetic and seed provenance do not establish current security. |
| `index.html`, Chain of Trust card and corresponding JSON-LD | Add Chrome's CA-versus-leaf distinction and identify the generated P-256 roots as local teaching fixtures. |
| `index.html`, What Is PQC? card and corresponding JSON-LD | Link the beginner version of the dated notice; its present exchange-size description is compatible. |
| `index.html`, SNARK Arena card and corresponding JSON-LD | Add the BN254 warning. Generating or accepting a proof does not establish security against an adversary. Coordinate with the skipped lab update below. |
| `learn/student-corrections/index.html#snark-arena` | Add the BN254 advisory and verification-versus-security distinction. Correct its live-proof fragment from `#realproof` to `#exhibit-realproof`. |
| `learn/understanding-cryptography/index.html#chapter-9` and `index.md`, chapter 9 | Optional dated-notice link for Curve Lens. The existing boundary already says small experiments do not measure production-size security. |
| `learn/modern-cryptography/index.html#chapter-9` and `index.md`, chapter 9 | Optional dated-notice link for Curve Lens. The existing arithmetic-versus-hardness boundary is compatible. |
| `learn/understanding-cryptography/index.html` and `index.md`, chapter 12 | Optional beginner-notice link for What Is PQC?. The exchange, size, and authentication descriptions remain compatible. |
| `learn/boneh-shoup/index.html` and `index.md`, chapter 20 | Optional advisory link for SNARK Arena. The existing text already distinguishes a passing verifier equation from soundness against every adversary. |

The exact lab references found in `teach/index.html` and `teach/index.md` are bibliography entries. No dedicated teaching module or worksheet for these lab names was found, and no exact Chain of Trust companion entry was found under `learn/`.

## Lab follow-ups

- **Curve Lens:** add P-384 in a separate pass. This update does not add a new curve or alter the arithmetic, pinned vectors, or student challenge engine. Legacy recommendation strings in `src/realcurve.ts` are no longer rendered; review that unused metadata separately.
- **What Is PQC?:** review the source-only comment in `src/exchange/x25519.ts` asserting that X25519 is not broken today. Rendered copy is corrected; the cryptographic source was deliberately left untouched in this pass.
- **SNARK Arena: skipped for a concurrent conflict.** It began clean at `ef3a7c433bbeaa499824e54a49b303ed4b600e1b`. Before publication, main advanced to `d873b081fd252433913238e75b01485beb442828` and changed the same `index.html` meta-description line. No prepared edit or About-description change was published. Resume from a freshly pulled, clean main and extend the existing README warning rather than duplicating it. Add the standard notice in the hero's Why it matters section, then check the normal deployment gates.

## Source limitations to preserve

- The original NSA PDF host denied access. The advisory itself was read through the primary-document facsimile linked in the canonical file; the P-384/P-521 exception is scoped to its inventory wording.
- The NYT original was inaccessible. Its reporters' credited syndicated article was read at the Inquirer. Keep its unnamed-curve claim labeled **REPORTED**.
- [Kim–Barbulescu 2016](https://opencryptology.org/2015/1027.pdf) introduces exTNFS but does not give the requested BN254-specific numeric estimate. Do not attribute an approximately 100-bit number to that paper. The later [Barbulescu–Duquesne paper, §6.2](https://link.springer.com/content/pdf/10.1007/s00145-018-9280-5.pdf) gives 99.69 bits for its specific 256-bit BN example; the [CFRG draft, §1.3](https://datatracker.ietf.org/doc/html/draft-irtf-cfrg-pairing-friendly-curves-16#section-1.3) separately discusses the historical approximately 100-bit BN254 estimate. These are historical estimates, not a quantified explanation of the December warning.
- Buterin's own candidate post for the approximately 78-bit estimate could not be read. Omit that estimate until the original post can be verified. Do not infer an undisclosed attack or equate the separate announcements.

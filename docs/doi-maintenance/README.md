# Further reading DOI maintenance

This checkpoint records bibliographic and interface maintenance for **13 published lab pages**, with **42 DOI-linked citation entries**. Full rollout acceptance states and counts remain unchanged.

The [machine-readable record](progress.json) contains exact commits, publisher runs, citation identities, validation scope and dated live observations.

| Lab | Verified implementation | DOI entries | Live evidence |
| --- | --- | ---: | --- |
| [what-is-pqc](https://systemslibrarian.github.io/crypto-lab-what-is-pqc/) | [810a251](https://github.com/systemslibrarian/crypto-lab-what-is-pqc/commit/810a251cb25d0af00e269c44bd5cf387ab73d239) | 5 | [Observed 2026-12-21](evidence/what-is-pqc-live.json) |
| [https-padlock](https://systemslibrarian.github.io/crypto-lab-https-padlock/) | [a3cf746](https://github.com/systemslibrarian/crypto-lab-https-padlock/commit/a3cf746084077e2acd37d7974b07a8a411303a48) | 4 | [Observed 2026-12-21](evidence/https-padlock-live.json) |
| [kmac-gate](https://systemslibrarian.github.io/crypto-lab-kmac-gate/) | [f564db2](https://github.com/systemslibrarian/crypto-lab-kmac-gate/commit/f564db2b5f5bfda11ee9824d8ce46a248afef189) | 2 | [Observed 2026-12-21](evidence/kmac-gate-live.json) |
| [dilithium-seal](https://systemslibrarian.github.io/crypto-lab-dilithium-seal/) | [249c3c7](https://github.com/systemslibrarian/crypto-lab-dilithium-seal/commit/249c3c779ffb5406feb96beefe2794c3eb62ff0b) | 3 | [Observed 2026-12-21](evidence/dilithium-seal-live.json) |
| [curve448](https://systemslibrarian.github.io/crypto-lab-curve448/) | [609bcc3](https://github.com/systemslibrarian/crypto-lab-curve448/commit/609bcc3838ba61de48879eb3823fec6e50348c1a) | 2 | [Observed 2026-12-21](evidence/curve448-live.json) |
| [iron-letter](https://systemslibrarian.github.io/crypto-lab-iron-letter/) | [e05533d](https://github.com/systemslibrarian/crypto-lab-iron-letter/commit/e05533d39748cb2624bcf949b41439553b18bd23) | 3 | [Observed 2026-12-21](evidence/iron-letter-live.json) |
| [locks-and-keys](https://systemslibrarian.github.io/crypto-lab-locks-and-keys/) | [3453e18](https://github.com/systemslibrarian/crypto-lab-locks-and-keys/commit/3453e1833ab05479fb17c0fd191082c8df65bfac) | 1 | [Observed 2026-12-21](evidence/locks-and-keys-live.json) |
| [pq-tls-handshake](https://systemslibrarian.github.io/crypto-lab-pq-tls-handshake/) | [d7ccdff](https://github.com/systemslibrarian/crypto-lab-pq-tls-handshake/commit/d7ccdff1326baef81f3134fddbac626ac9598495) | 5 | [Observed 2026-12-21](evidence/pq-tls-handshake-live.json) |
| [quic-packet](https://systemslibrarian.github.io/crypto-lab-quic-packet/) | [847ab24](https://github.com/systemslibrarian/crypto-lab-quic-packet/commit/847ab245e4d4e2941e75ed78effa4d30d0f6d879) | 2 | [Observed 2026-12-21](evidence/quic-packet-live.json) |
| [pq-chooser](https://systemslibrarian.github.io/crypto-lab-pq-chooser/) | [be70464](https://github.com/systemslibrarian/crypto-lab-pq-chooser/commit/be70464bed409e4eb3ad14c92629780b4995d731) | 3 | [Observed 2026-12-21](evidence/pq-chooser-live.json) |
| [kdf-chain](https://systemslibrarian.github.io/crypto-lab-kdf-chain/) | [6d89b82](https://github.com/systemslibrarian/crypto-lab-kdf-chain/commit/6d89b82404587f4c477c25a4143bc6c89d9ce890) | 4 | [Observed 2026-12-21](evidence/kdf-chain-live.json) |
| [pq-rotation](https://systemslibrarian.github.io/crypto-lab-pq-rotation/) | [e019987](https://github.com/systemslibrarian/crypto-lab-pq-rotation/commit/e019987ff8b84fe743807ee08f7a2aaf5b210263) | 4 | [Observed 2026-12-21](evidence/pq-rotation-live.json) |
| [world-ciphers](https://systemslibrarian.github.io/crypto-lab-world-ciphers/) | [7d8fe54](https://github.com/systemslibrarian/crypto-lab-world-ciphers/commit/7d8fe54a0853622fc40d4a8671a05609f0cb6e69) | 4 | [Observed 2026-12-21](evidence/world-ciphers-live.json) |

Dilithium Seal’s bibliography is published. Its original whole-page snapshot hashes are preserved: the added section has independent complete-copy and DOI assertions before exclusion from the legacy snapshot. All 322 unit and 159 browser tests passed. PQ Rotation uses the same approach for its existing policy-output snapshots and passed 66 unit and 43 browser tests. KDF Chain also corrects a narrow-screen button overflow and includes a 320px reflow regression.

Each live observation compares the served HTML and its directly referenced entry JavaScript/CSS against the tested build, then checks DOI order/text, visible placement outside `<main>`, page errors and reflow at 1280px, 390px and 320px. This is a dated bibliography/interface check, rather than full scientific review or complete dynamic-asset certification. The [verification utility](verify-lab-dois.mjs) is saved with these records.

Catalog identities remain unresolved for RFC 6066, RFC 9525, RFC 9000, RFC 9001, RFC 7914, RFC 3713, RFC 5794, RFC 7801 and RFC 4269. Their publisher DOI metadata is verified; no catalog IDs were invented. Bibliographic normalizations and discrepancies are recorded in each lab’s `docs/doi-verification.json`.

The Node 22.12 compatibility follow-up for the Seal reading script is also published and live-verified. PQ Rotation’s Node 20.19 reading-script correction is next, followed by prepared references for Blind Hello and Shamir vs FROST. Other inventory entries remain outstanding.

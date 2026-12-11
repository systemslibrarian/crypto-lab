# Top-20 source screening

Title/summary screening is distinct from selected-section reading. No full-paper credit.

## dp-noise

| Rank | Paper ID | Title | Disposition and reason |
|---:|---|---|---|
| 1 | ARX-2309.12647v1 | Truncated Laplace and Gaussian mechanisms of RDP | different model: Truncation and Renyi-DP analysis is not the current pure discrete-Laplace game; do not transfer its preprint theorem. |
| 2 | ARX-1911.12060v2 | Reviewing and Improving the Gaussian Mechanism for Differential Privacy | selected scoped source: Classic Gaussian calibration has an epsilon range; use the saved v2 qualification with the primary Balle-Wang theorem. |
| 3 | ARX-1808.10410v1 | The Bounded Laplace Mechanism in Differential Privacy | selected scoped source: Conditioning a bounded Laplace distribution changes normalization and privacy calibration; distinguish clipping from resampling. |
| 4 | ARX-2105.07176v2 | The Laplace Mechanism has optimal utility for differential privacy over continuous queries | context: Optimality is conditional on the paper's assumptions, not an unqualified claim for every loss/function/mechanism. |
| 5 | ARX-2309.06982v1 | Communication-Efficient Laplace Mechanism for Differential Privacy via Random Quantization | selected scoped source: Decoder-visible random quantization data must be included in the privacy transcript. |
| 6 | ARX-2409.08784v4 | Membership Reference Attack against Laplace Mechanism of Differential Privacy | not adopted: Repeated membership queries require composition; the preprint's advertised break is not an accepted new result for this game. |
| 7 | ARX-2109.10528v1 | A unified interpretation of the Gaussian mechanism for differential privacy through the sensitivity index | optional extension: Gaussian privacy profiles/ROC are different from the existing adjacent-count Laplace game; no new exhibit required. |
| 8 | ARX-2104.14808v1 | Improved Matrix Gaussian Mechanism for Differential Privacy | different model: Matrix Gaussian mechanism is outside the scalar count/mean experiment. |
| 9 | ARX-1504.00065v2 | Optimality of the Laplace Mechanism in Differential Privacy | context: Lipschitz-privacy optimality requires different formal assumptions; it is not an unqualified DP optimality source. |
| 10 | ARX-1911.00602v2 | Differential Privacy Via a Truncated and Normalized Laplace Mechanism | corroborating candidate: Normalized truncated Laplace addresses bounded outputs; selected bounded-mechanism source already covers the needed distinction. |
| 11 | CL19043 | Manipulation Attacks in Local Differential Privacy | different model: Manipulation under local privacy is distinct from this central count-release mechanism. |
| 12 | CL19325 | Aggregation and Transformation of Vector-Valued Messages in the Shuffle Model of Differential Privacy | different model: Shuffle-model vector aggregation does not implement the current central mechanism. |
| 13 | CL19288 | AHEAD: Adaptive Hierarchical Decomposition for Range Query under Local Differential Privacy | different model: AHEAD concerns local-DP range-query aggregation. Catalog summary was missing; the saved paper's opening abstract was read for screening only. |
| 14 | ARX-2306.02256v3 | Less is More: Revisiting the Gaussian Mechanism for Differential Privacy | different model: Rank-one matrix Gaussian mechanism and its advertised results do not support the current scalar sampler. |
| 15 | EP2021-0687 | Towards Understanding Practical Randomness Beyond Noise: Differential Privacy and Mixup | different model: Mixup is a distinct protocol and threat model. |
| 16 | ARX-2605.06502v1 | Privacy by Postprocessing the Discrete Laplace Mechanism | optional later source: Recent preprint on post-processing discrete Laplace is not needed for the existing basic post-processing theorem. |
| 17 | CL2668 | Differential Privacy with Imperfect Randomness | different model: Santha-Vazirani/imperfect-randomness theory is distinct from the finite-precision/capped-sampler boundary reviewed here. |
| 18 | ARX-2503.07048v1 | A Failure-Free and Efficient Discrete Laplace Distribution for Differential Privacy in MPC | different model: Failure-free bounded MPC Gaussian sampling is a different multi-party construction. |
| 19 | ARX-2302.03511v4 | Differential Privacy with Higher Utility by Exploiting Coordinate-wise Disparity: Laplace Mechanism Can Beat Gaussian in High Dimensions | different model: Anisotropic Gaussian analysis is not the scalar fixed-sensitivity release. |
| 20 | EP2017-1034 | Tight on Budget? Tight Bounds for r-Fold Approximate Differential Privacy | optional extension: PrivacyBuckets is an approximate-DP accountant; the existing basic pure-DP ledger does not need a new accountant exhibit. |

## elgamal-plain

| Rank | Paper ID | Title | Disposition and reason |
|---:|---|---|---|
| 1 | EP2022-0422 | Verifiable Mix-Nets and Distributed Decryption for Voting from Lattice-Based Assumptions | different construction: Lattice-based verifiable mix-nets do not describe the current finite-field ElGamal game. |
| 2 | EP2018-0930 | A study on the fast ElGamal encryption | different construction: CRT ElGamal variant is not implemented here. |
| 3 | EP2005-0079 | Zero-Knowledge Proofs for Mix-nets of Secret Shares and a Version of ElGamal with Modular Homomorphism | different protocol: Secret-sharing/mixnet protocol does not supply the current raw-message character attack. |
| 4 | CL12099 | Meta-ElGamal signature schemes | different construction: Meta-signature variants are not the current classic ElGamal signature implementation. |
| 5 | CL17009 | Why Textbook ElGamal and RSA Encryption Are Insecure | selected scoped source: Primary textbook insecurity analysis directly distinguishes message encoding, small domains and the Legendre character. |
| 6 | EP2021-1499 | Improved Lattice-Based Mix-Nets for Electronic Voting | different protocol: Lattice verifiable mix-nets are outside this finite-field exhibit. |
| 7 | ARX-1301.3258v1 | New variant of ElGamal signature scheme | different construction: Signature variant is not the implemented classic equation. |
| 8 | EP2012-0063 | Randomized Partial Checking Revisited | different protocol: Randomized partial checking mix-nets and their proofs are not implemented. |
| 9 | ARX-1509.01504v1 | Insecure primitive elements in an ElGamal signature protocol | background candidate: Weak-generator signature background; the original Bleichenbacher source was selected independently. |
| 10 | CL5668 | Compact Verifiable Shuffles for ElGamal Ciphertexts | different protocol: Recent verifiable-shuffle proof is not an implemented feature or a prerequisite for this game. |
| 11 | EP2012-0243 | COMPRESS MULTIPLE CIPHERTEXTS USING ELGAMAL ENCRYPTION SCHEMES | different construction: Ciphertext compression changes the construction; not the current character-leak contract. |
| 12 | EP2020-0496 | Linear Generalized ElGamal Encryption Scheme | different construction: Generalized ElGamal variant is not the actual prime-field scheme. |
| 13 | ARX-1301.2907v1 | Conditions on the generator for forging ElGamal signature | background candidate: Weak-generator forgery context; use the original Bleichenbacher primary source for the concrete existing scheme. |
| 14 | EP2022-0877 | A New Approach to the Constant-Round Re-encryption Mix-Net | different protocol: Mixnet variant is unrelated to this one-ciphertext challenge. |
| 15 | EP2019-0995 | Blackbox Constructions from Mix-Nets | different protocol: Black-box mixnet construction is not implemented. |
| 16 | ARX-1405.0914v1 | The Discrete Logarithm problem in the ElGamal cryptosystem over the abelian group U(n) Where n= p^m,or 2p^m | different construction: An abelian-group extension does not establish security of this actual finite-field encoding. |
| 17 | EP2022-0127 | CCA secure ElGamal encryption over an integer group where ICDH assumption holds | different assumption: Hashed ElGamal under ICDH is distinct from raw ElGamal and from this finite character probe. |
| 18 | EP2007-0388 | On Ciphertext Undetectability | different game: Ciphertext undetectability is a distinct privacy game; not a replacement for the current chosen-message bit. |
| 19 | EP2017-0544 | Securing Abe's Mix-net Against Malicious Verifiers via Witness Indistinguishability | different protocol: Abe-style witness-indistinguishable proofs are absent from the current implementation. |
| 20 | ARX-2111.08476v1 | An analogue of the ElGamal scheme based on the Markovski algorithm | unrelated: Markovskian analogue does not give the cryptographic group/message condition required here. |

## oram-vault

| Rank | Paper ID | Title | Disposition and reason |
|---:|---|---|---|
| 1 | CL4530 | TWORAM: Efficient Oblivious RAM in Two Rounds with Applications to Searchable Encryption | different construction: TWORAM two-round searchable-encryption setting is not this Path ORAM client. |
| 2 | CL4546 | Unified Oblivious-RAM: Improving Recursive ORAM with Locality and Pseudorandomness | different construction: Recursive/locality construction is not the current nonrecursive position-map implementation. |
| 3 | CL4523 | Blurry-ORAM: A Multi-Client Oblivious Storage Architecture | different construction: Blurry multi-client ORAM differs from this lab's actual Path ORAM and distinct multi-client exhibit. |
| 4 | CL4552 | Design Space Exploration and Optimization of Path Oblivious RAM in Secure Processors | context: Processor/timing observations delimit a stronger model; current contract must equalize schedule rather than claim timing protection. |
| 5 | CL4517 | Deterministic, Stash-Free Write-Only ORAM | different model: Deterministic write-only ORAM does not cover the present read/write address game. |
| 6 | CL4529 | Oblivious Parallel RAM: Improved Efficiency and Generic Constructions | different construction: Parallel ORAM is distinct from the serialized client. |
| 7 | CL4507 | Simple and Efficient Two-Server ORAM | different construction: Two-server ORAM is not the singleton server used here. |
| 8 | CL4525 | SE-ORAM: A Storage-Efficient Oblivious RAM for Privacy-Preserving Access to Cloud Storage | different construction: SEORAM is not the current Path ORAM access algorithm. |
| 9 | EP2026-2820 | The Minimum Bucket Capacity for Reliable Path ORAM | not transferred: Recent minimum-capacity preprint advertises Z=4 bounds; do not apply them to this demo, which enforces no finite stash capacity. |
| 10 | CL4511 | Oblivious Hashing Revisited, and Applications to Asymptotically Efficient ORAM and OPRAM | context: Oblivious hashing is relevant to another finite hierarchy exhibit, not proof of its asymptotic complexity or this Path contract. |
| 11 | CL4520 | ORAMs in a Quantum World | different model: Quantum ORAM is outside the classic client/server model. |
| 12 | CL4524 | MSKT-ORAM: Multi-server K-ary Tree Oblivious RAM without Homomorphic Encryption | different construction: PIR-based construction is not the actual Path ORAM. |
| 13 | CL266 | Path ORAM: An Extremely Simple Oblivious RAM Protocol | selected scoped source: Primary Path ORAM access/position-map/stash proof; preserve saved eight-author version and the theorem's Z=5 condition. |
| 14 | CL4551 | Optimizing ORAM and Using it Efficiently for Secure Computation | different application: Tree ORAM optimized for secure computation has a different computational cost model. |
| 15 | CL4549 | Write-Only Oblivious RAM based Privacy-Preserved Access of Outsourced Data | different model: Write-only model is weaker than the proposed read-sequence privacy contract. |
| 16 | CL4541 | Recursive Trees for Practical ORAM | different construction: Recursive implementation is not present in this Path client. |
| 17 | CL4543 | A Low-Latency, Low-Area Hardware Oblivious RAM Controller | different platform: Tiny ORAM hardware performance is not a browser runtime claim. |
| 18 | CL4544 | Private Database Access With HE-over-ORAM Architecture | different construction: Homomorphic-encryption ORAM construction is absent. |
| 19 | CL4531 | Is There an Oblivious RAM Lower Bound? | background candidate: Lower bounds are model-specific; read the direct Larsen-Nielsen source before applying any universal claim. |
| 20 | CL4540 | KT-ORAM: An Efficient ORAM Built on k-ary Tree of PIR Nodes | different construction: PIR-based construction is absent; unverified catalog DOI must not be represented as verified. |


# Page layout and reading rollout: handover, 2026-12-23 (paused for credit)

The rollout brings every lab to one page layout (Hidden Bit top: hero, Challenge callout, exhibit strip; then the exhibits;
then Further reading, Related demos and the verse footer, all on one content column) and puts the research and attack papers
behind each lab in Further reading, in one format (src/reading.json, src/related.json, scripts/reading-sync.mjs). The rules are
in PAGE-STANDARD.md and READING.md in this folder; reading-sync.mjs is the standard generator (byte-identical in every lab).

## Where it stands (snapshot at 18:00 UTC; status-2026-12-23.json has every lab)

- **Live with the new layout: 164 of 271.** Pushed to main after the page gate; GitHub CI then ran each lab's full suite.
- **Laid out locally, not yet on GitHub: 58** (state `layout-local`). A no-cost queue on the old session machine keeps
  publishing the ones whose independent checker finished; if that machine is gone, these commits are lost and the labs need the work again.
  Not yet checked by the second agent (do not push without the check): blind-relay, card-trick, dp-noise, enclave-breach, time-lock-puzzle, time-trust, tls-handshake, vdf, verifiable-ballot.
- **Not started: 35** (state `not-started`), mostly ChatGPT-built labs whose Challenge review fix is live:
  aes-anatomy, aes-modes, air-stream, ascon, attribute-gate, babel-hash, bcrypt-forge, biham-lens, bitcoin-wallet, broken-trust, chacha20-stream, ciphertext-mirror, cold-boot, curve-lens, dead-sea-cipher, ecdsa-forge, frodo-vault, hash-hunt, kmac-gate, nonce-collision, otp-vault, patron-shield, pseudorandom-code, residue-gate, ring-sign, split-point, stego-suite, subliminal-channels, subverted-cipher, token-tell, web-of-trust, webauthn, what-is-pqc, world-ciphers, zk-arena.
- **Other local work: 14** (Challenge review commits not yet verified and shipped): corrupted-oracle, covert-channel-studio, dedup-vault, dkg-gate, drbg-arena, drift-key, enigma-forge, entropy-collapse, export-grade, hidden-bit, lwe-hints, oram-vault, ot-gate, shadow-vault.
- Live but with local commits after the layout (CI fixes in progress when paused): factor-forge, honey-encryption, iron-letter, multivariate.

## Still to do when work resumes

1. Re-clone any lab whose local state was lost; check each `layout-local` lab against GitHub (git log origin/main) before redoing it.
2. Run the page workflow (tools/page2-workflow.js: a work agent, then a fresh checker that publishes through the page gate) for the
   not-started and unchecked labs.
3. Verify and ship the remaining ChatGPT-Challenge review commits (tools/gptship-workflow.js: an independent agent checks that no
   test or gate was weakened and no vector changed, then the full repair gate). Reviews of about 15 ChatGPT labs had not started.
4. GitHub deploy failures that were being fixed when paused (tools/cifix-workflow.js): hawk (a11y at 380 px in CI), ratchet-wire
   (e2e/hybrid.spec.ts:72), multivariate (links in section#precomputation-heading), iron-letter (e2e/student-review.spec.ts:79),
   and sm2-forge (a11y gate failure from an earlier commit, a second .equation-details element).
5. Labs whose page gate failed only on time limits on the overloaded 4-core machine; rerun when the machine is quiet:
   - fte: src/aead.test.ts 'rejects every substitution' sets its own 10 s limit and misses it at load ~45-57; retry the page gate when the machine is quieter
   - musig-gate: page gate still failing at 10:42: musig-gate NOT ACCEPTED /tmp/claude-0/s/573121781924/scratchpad/shipped/musig-gate.log:  FAIL unit or kit tests (/tmp/claude-0/s/573121781924/scratchpad/accept/crypto-lab-musig-gate/unit.log) 
   - model-breach: page gate still failing at 11:14: model-breach NOT ACCEPTED /tmp/claude-0/s/573121781924/scratchpad/shipped/model-breach.log:  FAIL unit or kit tests (/tmp/claude-0/s/573121781924/scratchpad/accept/crypto-lab-model-breach/unit.log) 
   - adaptor-gate: page gate still failing at 12:02: adaptor-gate NOT ACCEPTED /tmp/claude-0/s/573121781924/scratchpad/shipped/adaptor-gate.log:  FAIL unit or kit tests (/tmp/claude-0/s/573121781924/scratchpad/accept/crypto-lab-adaptor-gate/unit.log) /t
   - adaptor-gate: unit time-outs at 12:02 (retryq); retry when the machine is quieter
   - covert-channel-studio: full repair gate (shipfix), only failure a11y.spec.js:123 axe scan timed out at 43 s under load; rerun shipfix when quieter
   - ec-point-arithmetic: page gate still failing at 13:16: ec-point-arithmetic NOT ACCEPTED /tmp/claude-0/s/573121781924/scratchpad/shipped/ec-point-arithmetic.log:  FAIL page end not lined up (/tmp/claude-0/s/573121781924/scratchpad/accept/crypto-lab-ec-poin
   - rsa-small-roots: unit 15 s budget under load
   - timing-oracle: ui.test 4 s waitFor under load
   - world-hashes: vitest 5 s time-outs under load
   - vrf-gate: a11y beacon step under load
   - lll-break: page gate still failing at 14:32: lll-break has nothing to push 
   - wep-crack: rc4 bias statistical unit test (5 s) and claims.spec.ts:739 RC4 bias verdict time out under load; 3 runs
   - key-mirror: page gate still failing at 15:55: key-mirror NOT ACCEPTED /tmp/claude-0/s/573121781924/scratchpad/shipped/key-mirror.log:  FAIL browser tests (/tmp/claude-0/s/573121781924/scratchpad/accept/crypto-lab-key-mirror/e2e.log) /tmp/claude-0
   - feistel-forge: page gate still failing at 16:10: /tmp/claude-0/s/573121781924/scratchpad/accept/crypto-lab-feistel-forge/e2e.log:  ✓  17 [claims] › e2e/claims.spec.ts:403:3 › Same Circuit Both Ways › FAILURE CODE SEMI_WEAK_KEY names the part
   - blind-oracle: page gate still failing at 16:17: /tmp/claude-0/s/573121781924/scratchpad/shipped/blind-oracle.log:  FAIL browser tests (/tmp/claude-0/s/573121781924/scratchpad/accept/crypto-lab-blind-oracle/e2e.log) /tmp/claude-0/s/573121781924/scra
   - bulletproofs: page gate still failing at 17:22: /tmp/claude-0/s/573121781924/scratchpad/shipped/bulletproofs.log:  FAIL browser tests (/tmp/claude-0/s/573121781924/scratchpad/accept/crypto-lab-bulletproofs/e2e.log) /tmp/claude-0/s/573121781924/scra
   - format-ward: page gate still failing at 17:25: /tmp/claude-0/s/573121781924/scratchpad/accept/crypto-lab-format-ward/e2e.log:  ✓  74 [chromium] › e2e/student-challenge.spec.ts:178:3 › message-recovery challenge › FAIL-CLOSED: Python except
   - frost-threshold: page gate still failing at 17:25: frost-threshold has uncommitted changes 
   - pq-tls-handshake: unit timing assertion in scripts/phase-checks.ts fails under load (3 runs)
   - scloud-vault: a11y #bm-run click and claims.spec.ts:77 time out under load (benchmark blocks the main thread); align clash fixed
   - garbled-gate: page gate still failing at 17:31: garbled-gate has uncommitted changes 
   - ghost-commit: page gate still failing at 17:31: ghost-commit has uncommitted changes 
   - format-ward: e2e/start-here.spec.ts:180 (focus through a failed request and retry) failed once in the page gate; rerun when quiet, then cifix if it repeats
   - harvest-timeline: page gate still failing at 18:01: harvest-timeline NOT ACCEPTED /tmp/claude-0/s/573121781924/scratchpad/shipped/harvest-timeline.log:  FAIL browser tests (/tmp/claude-0/s/573121781924/scratchpad/accept/crypto-lab-harvest-timeline/e2e.
   - glass-box: page gate still failing at 18:06: /tmp/claude-0/s/573121781924/scratchpad/shipped/glass-box.log:  FAIL unit or kit tests (/tmp/claude-0/s/573121781924/scratchpad/accept/crypto-lab-glass-box/unit.log) /tmp/claude-0/s/573121781924/scrat
   - good-randomness: page gate still failing at 18:06: good-randomness has uncommitted changes 
   - hash-zoo: page gate still failing at 18:06: hash-zoo has uncommitted changes
6. By hand: ablation-wire (Rust/WASM, page in web/, no root npm app) and confirmer-signatures (nested research app).
7. Cleanup pass across labs: move every Python kit's student program into a separate process (the shared template runs it in the
   game's own process, so a program that inspects the interpreter can read the hidden answer; already fixed in nonce-collision,
   enclave-breach and several reviewed ChatGPT labs); make the lazy Challenge panel also load when a reader lands below it
   (fixed in traitor-trace bb54968; about 21 labs use the same loader).

## Gate (what publishing checked)

Clean build, reading check, unit and kit tests, the lab's layout, navigation, reading and accessibility browser specs, the
Challenge spec's layout tests on every Chromium project (mobile included), tools/align.cjs (Further reading, Related demos and the
footer on exactly the content column's edges at 1280 and 380 px, in that order, the verse last, no sideways scroll), and for a lab
with a Challenge the hub's placement check. Pixel-snapshot specs and the lab's other workflow steps were left to GitHub CI, which
runs the whole suite before it deploys; a failure there leaves the old page live.

## Decisions for the owner

- Biham Lens: a meet-in-the-middle program still wins the Challenge without the differential counting the lab teaches (the
  brute-force hole is fixed). Accept MITM as a second valid route and say so on the card, or harden the game.
- Shadow Vault: the tracked WASM was built outside the pinned toolchain and holds a home-directory path in its panic strings;
  the live site already serves the reproducible rebuild. Commit the reproducible WASM and make reproduce-wasm.py fail on a mismatch.
- LWE Hints: no Challenge was built (a safety filter stopped the builder).
- Frodo Vault: an uncited "three to five years" sentence (the cited Reuters source could not be opened).
- Whether to build the 45 planned non-attack ("scenario") Challenges.

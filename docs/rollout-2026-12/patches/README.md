# Finished layouts that were not yet on GitHub when the rollout paused (2026-12-23, 18:30 UTC)

One file per lab: `git format-patch --stdout origin/main..HEAD` from the paused session's clone. Each holds the lab's
"Add research and attack papers to Further reading" and "Bring the page to the shared layout" commits (and any checker repair).

To use one: clone the lab, check that its GitHub main has not already got the layout (`git log --format=%s origin/main | grep 'Bring the page'`;
the paused session's queue may have pushed it), then `git am <lab>.patch` on top of the base commit listed below. If main has moved since
that base, apply and rebase, then rerun the checks. Every lab still has to pass the page gate (build, reading check, unit and kit tests,
layout/reading/accessibility browser specs, align.cjs at 1280 and 380 px) before it is pushed.

Labs marked "check NOT yet run" were laid out by the first agent only: run the independent checker step (see ../tools/page2-workflow.js,
checkPrompt) before publishing them.

lab | base commit on main | commits | state
--- | --- | --- | ---
ablation-wire | base b070b31 | 2 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
adaptor-gate | base 0f49c7a | 3 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
blind-oracle | base f389761 | 3 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
blind-relay | base 1d82591 | 2 commits | layout done, second-agent check NOT yet run
bulletproofs | base 5d0f48c | 3 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
card-trick | base 23edaec | 2 commits | layout done, second-agent check NOT yet run
circuit-gate | base f63bbbf | 2 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
ckks-lab | base 256e9d1 | 3 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
commit-gate | base 32d65a8 | 2 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
confirmer-signatures | base 632879c | 2 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
dp-noise | base 4848afc | 2 commits | layout done, second-agent check NOT yet run
enclave-breach | base adb28c3 | 3 commits | layout done, second-agent check NOT yet run
fte | base 3563f12 | 2 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
harvest-timeline | base 99842c5 | 2 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
hpke-envelope | base b6d4246 | 3 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
hqc-timing | base 66312eb | 3 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
key-mirror | base e34c548 | 2 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
lattice-fault | base be2f7dc | 2 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
model-breach | base 0e5555f | 2 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
musig-gate | base c041115 | 2 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
oblivious-shelf | base 2f4b7b6 | 3 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
pq-chooser | base f704dba | 2 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
pq-families | base 697819c | 2 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
pq-rotation | base 9e274ce | 3 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
pq-tls-handshake | base d7ccdff | 3 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
pqxdh-wire | base f79679c | 3 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
predicate-gate | base 145b9ee | 2 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
pulse-chain | base 266d936 | 3 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
rsa-small-roots | base 2e64cb9 | 3 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
salamander | base 26fe7dc | 2 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
scloud-vault | base 2386933 | 3 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
shor | base 4ff5300 | 2 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
signed-bytes | base 0eebb80 | 3 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
sm2-forge | base d116a3c | 3 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
syndrome-hints | base 7859cab | 2 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
time-lock-puzzle | base 7d31b24 | 2 commits | layout done, second-agent check NOT yet run
time-trust | base 9a3300a | 3 commits | layout done, second-agent check NOT yet run
timing-oracle | base 38d618f | 1 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
tls-handshake | base 7f5839d | 3 commits | layout done, second-agent check NOT yet run
vdf | base 16ac0a0 | 3 commits | layout done, second-agent check NOT yet run
verifiable-ballot | base 65c226d | 2 commits | layout done, second-agent check NOT yet run
vigenere-break | base a8a5dda | 2 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
vrf-gate | base 90fad0e | 4 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
vss-gate | base 37f4600 | 3 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
wep-crack | base 8c1e8c4 | 3 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed
world-hashes | base 977b666 | 2 commits | layout done and checked by a second agent; page gate not yet passed or not yet pushed

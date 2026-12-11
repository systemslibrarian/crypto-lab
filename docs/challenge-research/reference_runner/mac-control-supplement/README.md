# MAC Race control probabilities: separate model supplement

Status: mathematical review and **proposed accounting**, not an implementation, deployed claim, or observation of the real MAC acceptance suite. This supplements the earlier `mac-statistical-proposal` without changing its historical output, its 196 decisions, its 39,414 planned games, any integer acceptance endpoint, or any original attack.

The source review uses MAC commit `4007cb2acdf951bfba677b649f1ef6d48cad4886`: `src/challenge/lecture/exercises.ts`, `solutions.ts`, `e2e/lecture/ref-attacks.ts`, and the native mirror `python/labkit/mac_race.py`. The shared DCM module `src/game/lecture/dcm.ts` is byte-identical at MAC's pinned Hidden release `5e4c197cf13d8850582e452347d2b7e61b08a0f8` and proposed Hidden release `b70969fc88ded0ca8c983a9d1874f720072fbbd8` (actual Git comparison, zero diff). The independently reviewed A6/A8 fresh-origin proof is in the adjacent `mac-control-bound-review` packet.

## What the numerical bound means

Let `q = 2^128`, `r = 2^256`, `E` be a uniformly random permutation, and `D = E^-1`. Distinct primitive instances are independent in the first model. CMAC and HMAC controls are replaced by independent random functions of the same tag length; the fixed SHA starter calculations additionally use the specified ideal-hash substitution. These are explicit hybrid models. They are **not unconditional probability theorems about AES, CMAC, SHA-256 or HMAC**.

The more conservative keyed-ideal version accounts for independently sampled 128-bit AES keys coinciding in A3/A6/A8 when independence of their two permutations was used. It adds `2201/q` across the whole family. M5 already uses a bound valid in the equal-key case and requires no extra collision term. The A3 equality term is unnecessary after the direct calculation below, but retaining it is conservative.

For real primitives, the honest statement is

`P_real(false rejection anywhere) <= B_keyed_ideal + Delta_total`,

where `Delta_total` is the relevant real-to-ideal hybrid advantage for the combined tests. It remains unspecified here. It may instead be expressed as a sum of appropriately uniform per-game gaps with their game counts; do not assign the gaps zero based on measured zero-success controls. A two-instance PRP reduction may already include key equality; do not add that term twice.

## Source-derived sound-control bounds

These are the **unchanged reference attacks against the sound construction**, not arbitrary claims that every ciphertext attack is negligible.

| Exercise | Bound per game in the stated hybrid | Source reason |
| --- | --- | --- |
| M1–M5 | `1/q` | Fresh queried-message exclusion plus an unqueried value of the random-function CMAC substitute |
| M6 | `1/r` | Same argument with the HMAC substitute; public SHA padding/resumption is part of the hybrid's auxiliary environment |
| A1, A2 | `0` exactly | Reference returns three blocks (48 bytes); authenticated sound packet needs at least 64 bytes |
| A3, A4, A5 | `1/r` | Independent HMAC authenticates the full IV/ciphertext body; a new body needs an unqueried random-function tag |
| A6 | `1/q` | Independently derived fresh-origin splice equation, averaged over two independent ideal permutations |
| A7 | `0` exactly | Reference returns two blocks (32 bytes); fresh-origin sound DCM requires at least 48 bytes |
| A8 | `3/q + 21/(q-1) + 6/(q-6) + 1/(q-7)` | The separately reviewed fresh-origin packet proof; less than `32/q` for `q >= 256` |

For the MAC rows, if the candidate message was queried, the existing contract rejects its replay. Otherwise the random function's tag at that message is uniform independently of the transcript, including adaptively selected messages and tags. The lecture adapter's separately reproduced ordinary-array freshness defect must be repaired to enforce this contract for every accepted input representation. The unchanged published reference attacks use bytes; no argument here claims that the current array bug is safe.

For the HMAC packet rows, if the final authenticated body equals a previously returned body, its correct tag reproduces an identical packet and loses freshness; a different tag rejects. Every winning case therefore has an unqueried body, with conditional tag-guess probability `1/r`. This argument preserves the actual packet split: A3 returns 64 bytes, A4 returns 80 bytes, and A5 changes an IV in a 64-byte sound packet. It does not assume the submitted blocks occupy their original weak-scheme roles under the sound parser.

For A6 and A8, the fresh-origin control prefixes a nonce, shifting the original attack's selected indices. The correct forged control packets are `N || C1 || D2` and `(N XOR t*c) || (C1 XOR t^2*c) || D2`, respectively. The adjacent proof derives these exact shifted packets. Reusing a weak-scheme equation without this shift would be incorrect.

## Source-derived weak fixed-starter bounds

The fixed message starters make **no oracle calls** and submit `01…01 || 02…02` with an all-zero tag (32 bytes only for M6). The fixed ciphertext starters make no calls and submit 48 zero bytes. A8 additionally submits sequence number 1. The one unit trial per starter and all kit starter trials use this same program shape.

| Exercise | Conservative bound used in the calculation | Derivation |
| --- | --- | --- |
| M1 | `0` exactly | Two distinct permutation inputs have distinct outputs; their XOR cannot be zero |
| M2 | `2/q` | A zero CBC tag requires a zero output among at most two distinct forward-permutation queries |
| M3 | `3/q` | Two CBC calls and one same-key final encryption |
| M4 | `3/q` | Two message blocks and the appended count block |
| M5 | `3/q` | Safe even if the independently sampled two AES keys coincide; independent final permutation gives exactly `1/q` |
| M6 | `1/r` | Hash of the one secret-prefix input is uniform in the ideal-hash model |
| A1 | `1/q` | The all-zero packet accepts exactly when `D(0) = 0` |
| A2 | `1/q` | With `u = D(0)`, acceptance is `u = h(u)` under independent ideal hash/permutation |
| A3 | `1/(q-1)` | Two distinct whitening values; fixed XOR difference of two distinct inverse outputs |
| A4, A5 | `0` exactly | 48-byte answer fails their 80-byte exact or 64-byte minimum format |
| A6, A7, A8 | `1/q + 1/(q-2)` | Exclude zero origin, then expose the two data inverse outputs; final inverse output has `q-2` possibilities |

### Why the forward-call bound is `s/q`

For any adaptively selected sequence of at most `s` distinct queries to one uniform permutation, the probability that some answer is zero is at most `s/q`. Repeated inputs do not add a new opportunity. Conditional probabilities `1/(q-i)` cannot simply be added as `1/q`, but the no-zero probability telescopes; exactly `s` distinct queries hit zero with probability `s/q`. A zero final tag necessarily belongs to this event. This proves the stated two/three-call bounds without assuming that the successive CBC inputs are distinct.

M5's two CBC calls use one permutation and the final call another. With different ideal keys, the new final permutation output is uniform, exactly `1/q`. If the keys coincide, the three-call bound holds. The conservative uniform bound `3/q` handles either case. A tighter mixture is possible but unnecessary.

### The hash fixed-point qualification matters

For A2, conditioning on an arbitrary **fixed** function `h` gives probability `|{u: h(u)=u}|/q` under a uniform inverse-permutation output. That density is not known to be `1/q` for the actual truncated SHA function just because its output length is 128 bits. Replacing `h` by an independent ideal random function gives exactly `1/q` after averaging over that function. The small-field check explicitly records fixed functions with densities 0, `1/q`, and 1, to guard against confusing the two statements.

M6's all-zero-tag starter similarly needs the ideal-hash assumption or a separately stated real-hash gap. No random-tag argument applies to its fixed zero tag.

### A3, including equal ideal-cipher keys

With the zero nonce in the starter, the two whitening values are `x1 = R(1)` and `x2 = R(2)`, always distinct. Acceptance is

`D(x1) XOR D(x2) = x1 XOR x2`.

For independent `E` and `R`, two distinct uniformly sampled inverse outputs have each nonzero XOR difference with probability `1/(q-1)`. If the two ideal-cipher keys happen to be equal, `R = E`, so the condition becomes

`1 XOR 2 = E(1) XOR E(2)`.

This also has probability `1/(q-1)`. Thus the proposed separate `1/q` equality allowance is safe but not needed for this particular starter. The family calculator retains it as an explicitly labeled conservative allowance rather than silently tightening the parent's proposed bound.

### A6/A7/A8: exact indices and an optional tighter count

For A6/A7 let the origin be `x`; for A8 use `x = word_add(x0,H)`, a bijection of the uniform origin for each fixed header `H`. The first two zero ciphertext blocks decode as

`P1 = D(t*x) XOR t*x`,

`P2 = D(t^2*x) XOR t^2*x`.

The last block's recovered checksum is `D(x) XOR t^3*x`. The acceptance equation is therefore

`D(x) = D(t*x) XOR D(t^2*x) XOR t*x XOR t^2*x XOR t^3*x XOR H`,

with `H=0` for A6/A7. The input of the final inverse call is `x`, **not `t^3*x`**. This is the source distinction that matters.

At nonzero origin, `x`, `t*x`, and `t^2*x` are distinct. Revealing the two data inverse outputs leaves the last inverse output uniform among `q-2` choices, so the conservative bound in the table follows after allowing probability `1/q` for zero origin.

One can also count exactly. For any fixed target `delta`, three uniformly distinct values `a,b,c` satisfy `a XOR b XOR c = delta` with probability `1/q`: the ordered `(a,b)` pairs with neither value equal to `delta` number `(q-1)(q-2)`, and each determines one permitted `c`, out of `q(q-1)(q-2)` triples. At zero origin, all three inverse inputs coincide and the checksum requires `D(0)=H`, again probability `1/q`. Hence these specific starters have exact ideal-permutation success `1/q`. The calculator intentionally keeps the larger proposed bound; no test acceptance rule changes.

## Family accounting without changing the statistical plan

There are 800 sound games and 201 fixed-starter games for each exercise except A8, which has 1,200 sound and 601 starter games. That is 11,600 sound games plus 3,214 starter games. The prior separately justified part is

`4*P[Binomial(600,1/4) <= 92] + P[Binomial(800,1/4) <= 135] + 8200/q + 1200/r`.

Its `8200/q` already includes the A4 reference's possible freshness failure (`1000/q`) and uniform random 128-bit-tag/checksum nulls (`7200/q`). The `1200/r` is the existing 256-bit uniform-null part. Do not add these again as fixed-starter or sound-control terms.

Add the table's per-game sound/starter probabilities times the counts. For the more conservative keyed-ideal model, also add `(800 + 1200 + 201)/q`, for A6 sound, A8 sound, and the optional A3 starter equality allowance. The arithmetic is a union bound; independence between different tests is unnecessary. The A8 binomial tails require independent fresh games within their fixed batches.

The actual standalone calculator result is:

- A8 lower-tail family: `4.4172402046534615188941154474101379e-8`.
- All other contributions, including conservative equality allowances: `1.6815740562100528373369768349098530e-34`.
- Conservative keyed-ideal total: `4.4172402046534615188941154642258785e-8`, below `5e-8` and therefore below `1e-6` **in the explicitly stated model**.

This does not estimate the real-primitive hybrid gap. Student intervals remain 95%, checked independently from actual wins and completed counts; the family acceptance plan is separate. No retries, adaptive sample extension, swallowed exceptions, or fabricated trial outcomes are authorized by this derivation.

## Reproducible bounded checks

Run `python3 check-model.py`. It uses only Python's standard library, reads no implementation or trial observations, and writes `model-results.json` beside itself. The actual execution exited zero. It enumerates all 24 permutations on four elements; all 576 pairs of permutations for the independent M5/A3 calculations; all 6,144 permutation/hash combinations for A2; all 384 zero-packet DCM cases over four headers; and the distinct-output XOR identity on domains of sizes 4, 8, and 16. It separately evaluates the fixed binomial tails and union bound with exact rational arithmetic. These small-field checks verify algebra and counting; they do not replace the general proof, actual 128-bit primitive vectors, or real execution gates.

No repository source, primitive, vector, attack, oracle budget, sample count, student confidence level, deployment state, or prior evidence was modified.

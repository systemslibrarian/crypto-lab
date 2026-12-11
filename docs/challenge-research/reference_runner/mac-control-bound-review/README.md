# Independent review of the A6/A8 fresh-origin control bound

## Conclusion and scope

The proposed equations and the bound are valid for these two unchanged attack programs in the model where the data permutation E and origin permutation R are independent uniform permutations of GF(2^128). I found no block-indexing error or conditioning gap after writing the exceptional events in the order below. The result concerns these particular fixed programs against the fresh-origin control; it is not a proof that the control is a secure authenticated-encryption mode and is not an unconditional probability theorem for real AES.

The independent source check used MAC baseline 4007cb2acdf951bfba677b649f1ef6d48cad4886 and the unchanged DCM core in Hidden candidate b70969fc88ded0ca8c983a9d1874f720072fbbd8. No product module was imported or executed. `check-independent.py` contains a separate small-field seal/open calculation, verifies the reindexed equations, and evaluates the bound with exact rational arithmetic. It imports only Python's standard library.

The crucial implementation detail is the extra nonce block: the existing attack still indexes C[0] as though it were the first encrypted data block. In the control it is the nonce. Therefore A6 submits N,C1,D2, and A8 submits N XOR tc,C1 XOR t²c,D2. Both outputs are three blocks, shorter than either ciphertext queried by that program, so freshness is certain. The checks below correctly analyze those unchanged programs, without “repairing” their indexing to fit the control.

## A6: exact 1/q under independent ideal permutations

Let q=2^128, multiplication by t be the chosen invertible field map, and a be the attack's fixed first plaintext block. The two independent uniform nonce draws N,M give x=R(N), y=R(M) independent uniform field values, even allowing N=M. This follows for every fixed permutation R because applying a bijection separately to independent uniform draws preserves their independence. E is independent of x,y.

The first queried message is (a,a,z0), the second (0,0). The submitted one-data-block packet uses nonce N, the original first data block C1=E(a XOR tx) XOR tx, and second-query second data block D2=E(t²y) XOR t²y as its purported checksum. Its data decrypts to a. Checksum acceptance is exactly:

    E(t²y) XOR t²y = E(a XOR t²x) XOR x.

Put u=t²y, v=a XOR t²x, delta=u XOR x. The independent pair (x,y) ranges over q² values. Since t²+1 is nonzero, precisely one pair has both u=v and delta=0. The sets u=v and delta=0 each contain q pairs. Thus:

- one pair has u=v and delta=0 and always succeeds;
- pairs with exactly one of these equalities cannot succeed, because E is a permutation;
- (q−1)² pairs have u≠v and delta≠0. For each such fixed pair, a uniform permutation satisfies E(u) XOR E(v)=delta with probability 1/(q−1).

The resulting average is [1+(q−1)²/(q−1)]/q² = 1/q. No claim of 1/q for every fixed real permutation/key is needed or made. Extra encryption blocks computed and returned by the oracle do not enter this fixed attack's output; marginalizing them does not alter this pairwise calculation.

## A8: the explicit conditioning argument

Write HP,HQ for the two public headers, and c for the fixed nonzero field element in the attack. Let Q1=P1 and Q2=P2 XOR tc XOR t²c, as in the submitted reference. Let the encryption nonces be N,M, and define x=R(N), y=R(M), z=R(N XOR tc).

1. Exclude M=N and M=N XOR tc. Because tc is nonzero and M is independently uniform, their union has probability exactly 2/q. Given their complement, the three R inputs are distinct, so x,y,z are a uniform ordered triple of distinct field elements, independent of E.

2. The six known E inputs from the two encryption calls are:

       u1=P1 XOR tx
       u2=P2 XOR t²x
       u3=HP XOR P1 XOR P2 XOR t³x
       v1=Q1 XOR ty
       v2=Q2 XOR t²y
       v3=HQ XOR Q1 XOR Q2 XOR t³y.

   Each of the fifteen pairwise collisions has probability at most 1/(q−1) under the distinct-origin distribution. A same-origin pair gives one linear equation in a uniform x or y and has probability 1/q because t,t²,t³ are distinct. A cross-origin pair determines at most one y for each x among q−1 allowed y values. Some pairs are impossible, but the conservative union bound is 15/(q−1).

3. Define A=t(x XOR z) XOR t²c and B=HQ XOR (t+t²)z. Under the distinct-origin distribution, A=0 has probability 1/(q−1): x XOR z must equal the fixed nonzero tc. B=0 has probability 1/q because z is marginally uniform and t+t² is nonzero. These two probabilities are bounded **before** conditioning on the absence of the six-input collisions or other exceptional events. Their unconditional conditional-on-step-1 bounds can be added by the union bound; assuming they remain that small after arbitrary further conditioning would be unjustified.

4. Fix any good origin triple (six distinct inputs, A≠0, B≠0). Let w=E(u1) XOR A. It cannot equal E(u1). For each of the other five known outputs, the probability that it equals w is 1/(q−1), conditional only on E(u1) and the fixed inputs. Their union is at most 5/(q−1). Do not apply that same denominator as a sequence of conditions on earlier misses; the argument is a single union over five events.

5. After exposing all six E input/output pairs and excluding that output-hit event, r=E^−1(w) is uniformly distributed among q−6 unused inputs. This is the usual deferred-decision property of a uniform permutation. The forged data block decrypts to r XOR tz. Directly rearranging the checksum equation gives:

       E(r XOR B) = E(v2) XOR t²y XOR z.

   The right side is already fixed by the exposed transcript and the origins.

6. Since B≠0, r XOR B cannot equal r. It hits one of the six known input positions with probability at most 6/(q−6): each position prescribes at most one allowed value of r. Otherwise it is a new seventh remaining domain location after exposing E(r)=w. Its output is uniform among q−7 unused outputs, so it equals the fixed target with probability at most 1/(q−7); if that target is already used, the probability is zero.

Adding the exceptional-event probabilities and the final chance gives:

    Pr[A8 control accepts]
      <= 3/q + 21/(q−1) + 6/(q−6) + 1/(q−7).

The 21 coefficient is 15 input-collision events, one A=0 event, and five inverse-target hits. The 3/q comprises two nonce coincidences plus B=0. This expression is approximately 31/q but is slightly greater than 31/q; use the exact expression or the safe simpler bound 32/q (valid for q≥256), not an asserted upper bound of 31/q.

The source's header values and SPI do not create an omitted E input: the checksum of each two-block query is exactly u3 or v3 above. The forged packet has one encrypted data block and one checksum block after its altered nonce, so HQ belongs in B exactly once. These observations are what make the apparent block-index shift important.

## Real-AES and key-model qualification

The proof uses two independently sampled ideal permutations. Independently sampling two keys for one ideal keyed cipher can sample the same key with probability 1/q. If that model is used explicitly, condition on different keys and add at most 1/q for equality, unless the chosen two-instance PRP hybrid bound already includes that effect. Do not silently claim two independently keyed AES calls are independent ideal permutations, and do not double count key equality when it is already covered by a fully specified hybrid argument.

For actual AES, state the relevant two-instance PRP distinguishing gaps with the fixed attack's small encryption/decryption query resources. The ideal contribution may be substituted into the statistical-plan bound only with this qualification. The result must not be generalized to arbitrary chosen-ciphertext attacks, arbitrary adaptive programs, or a security claim for the fresh-origin mode.

In the currently proposed acceptance family, the A6 sound controls contribute 800/q and the A8 sound controls contribute 1200 times the expression above. These are bounds on false rejection caused by a correct sound control winning unexpectedly. They resolve those two symbolic epsilon terms in the ideal model only; other starter/sound terms still need their own stated assumptions.

## Actual independent check

The completed script evaluated 1,536 exhaustive A6 small-field cases (all 24 permutations and all 16 origin pairs, for each of four constants), and 4,096 separate A8 small-field block-indexing fixtures, including nonce coincidences. Every compact equation matched the independently calculated seal/open decision. The exact large-field A8 upper bound evaluated to approximately 9.110081218872728e−38 and is below 32/2^128. Full output is `independent-results.json`.

These finite examples check algebra and indexing; the proof above, not their observed frequencies, justifies the large-field bound. An initial local script draft mistakenly represented unreduced t² as the integer 4 in GF(4), causing an out-of-range indexing exception before a result was written. The final script computes t² using field multiplication; no product failure or product measurement is inferred from that draft error.

# Crypto Lab audit corpus — STEGANOGRAPHY

Generated 2026-12-29T22:27:46.771Z from 4 lab record(s).

Every finding must cite **commit_sha + lab slug + field**. A field printed as
`MISSING` was not found by the generator; it is not a claim that the lab lacks it.

---
## Stego Suite

- **slug**: `crypto-lab-stego-suite`
- **repo**: https://github.com/systemslibrarian/crypto-lab-stego-suite
- **live**: https://systemslibrarian.github.io/crypto-lab-stego-suite/
- **commit_sha**: `c4621138c193a8a25ea6aab26ec407a9a5c427ac` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: STEGANOGRAPHY  ·  **level**: beginner  ·  **--accent**: #ff9f1c
- **MISSING FIELDS**: verification

**Name (H1)**: Stego Suite  — _read from src/main.ts_

**Subtitle**: LSB · DCT · Adaptive embedding · Chi-squared steganalysis  — _read from src/main.ts_

**Description**: Hide a message inside a picture, look at the result and see nothing, read the message back out — then hand the same picture to a narrow statistical detector and see what that run reports.  — _read from src/main.ts_

**Why it matters**: Sometimes the risk is not that someone can read your message. It is that anyone can see you sent one at all. Hiding a message inside something ordinary answers that — and the catch is that hidden is not the same as safe, because whether it stays hidden depends on how much you hide and who is looking.  — _read from src/main.ts_

**Card copy**: Hide a message in an image three ways (LSB, DCT and adaptive) and try to detect it with a chi-squared test. Optional passphrase encryption records its key-derivation version and warns about older images.

**Chips**: LSB · DCT · Adaptive Embedding · Chi-Squared Steganalysis

**Implements**: AES `src/lib/crypto.ts:12`, AES-GCM `src/lib/crypto.ts:24`, PBKDF2 `src/lib/crypto.ts:15`, SHA-256 `src/lib/crypto.ts:15`

**Attacks shown**: _none derived_

**References**: HMAC, SNOW 2.0

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/10719724_5` — first seen README.md:118 (3×)
- `10.1007/3-540-45496-9_21` — first seen README.md:120 (2×)
- `10.1007/978-1-4684-4730-9_5` — first seen README.md:121 (2×)
- `10.1109/5.771065` — first seen README.md:122 (2×)
- `10.1109/TIFS.2012.2190402` — first seen README.md:123 (2×)
- `10.1117/12.465263` — first seen README.md:119 (2×)
- `10.1186/1687-417x-2014-1` — first seen README.md:124 (2×)
- `10.48550/arXiv.1410.6656` — first seen README.md:125 (3×)
- `doi.org/10.1007/10719724_5` — first seen README.md:118 (2×)
- `doi.org/10.1007/3-540-45496-9_21` — first seen README.md:120 (2×)
- `doi.org/10.1007/978-1-4684-4730-9_5` — first seen README.md:121 (2×)
- `doi.org/10.1109/5.771065` — first seen README.md:122 (2×)
- `doi.org/10.1109/TIFS.2012.2190402` — first seen README.md:123 (2×)
- `doi.org/10.1117/12.465263` — first seen README.md:119 (2×)
- `doi.org/10.1186/1687-417x-2014-1` — first seen README.md:124 (2×)
- `doi.org/10.48550/arXiv.1410.6656` — first seen README.md:125 (2×)

**README — What Can Go Wrong**:

```text
- **The detector can be wrong** — an untouched image can be flagged, and a modified image can fall below the threshold.
- **JPEG compression destroys LSB** — re-encoding a JPEG wipes LSB modifications, so spatial LSB is useless for JPEG carriers (use DCT-domain methods instead).
- **Embedding in smooth regions** — flat areas make statistical anomalies obvious; adaptive schemes concentrate changes in textured regions for exactly this reason.
- **Stego without encryption** — steganography hides existence, not content; once a payload is detected, an unencrypted message is fully exposed.
- **Weak passphrase or old encrypted PNG** — a discovered encrypted payload can be guessed offline. Mode 1 images used 120,000 PBKDF2 iterations; the app still opens them but warns you to recover and re-embed using the newer mode and a strong passphrase. Do not assume hiding a payload prevents offline guessing if it is found.
- **Capacity vs detectability** — under this lab’s fixed carrier and pair-count model, higher payload rates can increase the fraction of runs that cross the classroom threshold; no rate guarantees a flag.
```

**Claims tested** (e2e/claims.spec.ts, 31 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:57
    - :57 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:82
    - :82 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:83
    - :83 `toBeEnabled` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:90
    - :90 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:91
    - :91 `toBeEnabled` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:124
    - :124 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:130
    - :130 `toBeVisible` expected _no expected value_ _(none)_
- `file pickers remain keyboard focusable inside their visible labels` — e2e/claims.spec.ts:133
    - :137 `expect` expected _no expected value_ _(none)_
    - :138 `toHaveAttribute` expected `'hidden', ''` _(expression)_
- `cover: the shared sample carrier is the size every exhibit budgets against` — e2e/claims.spec.ts:144
    - :146 `expect` expected _no expected value_ _(none)_
    - :147 `toEqual` expected `[COVER_W, COVER_H]` _(expression)_
    - :150 `toBe` expected `CAPACITY_BITS` _(expression)_
- `capacity meter: the payload budget is the packet size, and encryption adds exactly its overhead` — e2e/claims.spec.ts:153
    - :159 `toBe` expected `expected` _(expression)_
    - :160 `toBe` expected `CAPACITY_BITS` _(expression)_
    - :162 `toBe` expected `Number(((expected / CAPACITY_BITS) * 100).toFixed(2))` _(expression)_
    - :167 `toBe` expected `AES_OVERHEAD * 8` _(expression)_
    - :168 `expect` expected _no expected value_ _(none)_
    - :174 `toBeCloseTo` expected `(packetBits(200) / CAPACITY_BITS) * 100, 2` _(expression)_
- `walkthrough: every step hides the real packet bit, in the right channel, at the right pixel` — e2e/claims.spec.ts:179
    - :184 `toBeDisabled` expected _no expected value_ _(none)_
    - :190 `toBe` expected `step + 1` _(expression)_
    - :191 `toBe` expected `bits.length` _(expression)_
    - :192 `toBe` expected `bits[step]` _(expression)_
    - :196 `expect` expected _no expected value_ _(none)_
    - :197 `toBe` expected `channel` _(expression)_
    - :200 `toEqual` expected `[pixel % COVER_W, Math.floor(pixel / COVER_W)]` _(expression)_
    - :206 `toHaveLength` expected `8` _(literal)_
    - :208 `toBe` expected `shown` _(expression)_
    - :209 `toBe` expected `bits[step]` _(expression)_
    - :215 `toBe` expected `(before & 0xfe) | bits[step]` _(expression)_
    - :216 `toBe` expected `1` _(literal)_
    - :217 `toBe` expected `shown` _(expression)_
    - :220 `toBe` expected `bits[step]` _(expression)_
    - :221 `toBe` expected `shown` _(expression)_
    - :224 `toBeDisabled` expected _no expected value_ _(none)_
    - :228 `toBe` expected `1` _(literal)_
    - :229 `toBeDisabled` expected _no expected value_ _(none)_
- `walkthrough: the packet-byte note counts bytes, not bits` — e2e/claims.spec.ts:232
    - :239 `toBe` expected `(step % 8) + 1` _(expression)_
    - :241 `toBe` expected `Math.floor(step / 8) + 1` _(expression)_
    - :242 `expect` expected _no expected value_ _(none)_
    - :243 `expect` expected _no expected value_ _(none)_
- `LSB embed: the reported payload, capacity and fidelity are all recomputable` — e2e/claims.spec.ts:249
    - :255 `toBe` expected `bytes` _(expression)_
    - :256 `toBe` expected `bytes` _(expression)_
    - :257 `toBe` expected `CAPACITY_BITS / 8` _(expression)_
    - :258 `expect` expected _no expected value_ _(none)_
    - :261 `toBe` expected `1` _(literal)_
    - :263 `expect` expected _no expected value_ _(none)_
    - :268 `expect` expected _no expected value_ _(none)_
    - :269 `expect` expected _no expected value_ _(none)_
    - :274 `toBe` expected `(before & 0xfe) | bit` _(expression)_
    - :275 `toBe` expected `before & 1` _(expression)_
    - :276 `toBe` expected `after & 1` _(expression)_
    - :277 `toBe` expected `before` _(expression)_
- `LSB round trip: the extracted message is the message that was embedded` — e2e/claims.spec.ts:280
    - :285 `expect` expected _no expected value_ _(none)_
    - :286 `expect` expected _no expected value_ _(none)_
- `LSB: extracting before embedding, and after a reset, refuses instead of inventing a message` — e2e/claims.spec.ts:290
    - :291 `expect` expected _no expected value_ _(none)_
    - :294 `expect` expected _no expected value_ _(none)_
    - :298 `toContainText` expected `'reset to the current cover'` _(literal)_
    - :299 `expect` expected _no expected value_ _(none)_
- `LSB: an empty message and a passphrase-less encryption are both refused` — e2e/claims.spec.ts:302
    - :304 `expect` expected _no expected value_ _(none)_
    - :309 `expect` expected _no expected value_ _(none)_
- `AES: encrypt-then-embed stores exactly the overhead, and only the right passphrase recovers it` — e2e/claims.spec.ts:312
    - :320 `toBe` expected `plain` _(expression)_
    - :321 `toBe` expected `plain + AES_OVERHEAD` _(expression)_
    - :322 `expect` expected _no expected value_ _(none)_
    - :323 `toBe` expected `1` _(literal)_
    - :325 `expect` expected _no expected value_ _(none)_
    - :326 `expect` expected _no expected value_ _(none)_
    - :331 `expect` expected _no expected value_ _(none)_
    - :332 `expect` expected _no expected value_ _(none)_
    - :337 `expect` expected _no expected value_ _(none)_
    - :338 `expect` expected _no expected value_ _(none)_
- `carrier: the exported stego PNG re-uploads and extracts the same message` — e2e/claims.spec.ts:343
    - :353 `toBe` expected `'stego-lsb.png'` _(literal)_
    - :356 `expect` expected _no expected value_ _(none)_
    - :357 `expect` expected _no expected value_ _(none)_
    - :358 `expect` expected _no expected value_ _(none)_
- `carrier: flipping one bit of the length header makes extraction fail outright` — e2e/claims.spec.ts:361
    - :366 `expect` expected _no expected value_ _(none)_
    - :367 `expect` expected _no expected value_ _(none)_
- `carrier: altering the payload region corrupts the recovered message` — e2e/claims.spec.ts:370
    - :378 `expect` expected _no expected value_ _(none)_
    - :383 `toHaveLength` expected `message.length` _(expression)_
    - :385 `toHaveLength` expected `1` _(literal)_
- `carrier: a cover image that never carried a payload is reported as empty` — e2e/claims.spec.ts:388
    - :390 `expect` expected _no expected value_ _(none)_
- `carrier: JPEG re-encoding destroys the hidden bits, exactly as the README warns` — e2e/claims.spec.ts:393
    - :399 `expect` expected _no expected value_ _(none)_
    - :400 `expect` expected _no expected value_ _(none)_
    - :401 `expect` expected _no expected value_ _(none)_
- `chi-squared: the verdict follows the probability the test computed` — e2e/claims.spec.ts:413
    - :415 `toContainText` expected `'Cover test'` _(literal)_
    - :417 `expect` expected _no expected value_ _(none)_
    - :418 `toBe` expected `cover.pct > 50` _(expression)_
    - :419 `toBe` expected `false` _(expression)_
    - :424 `expect` expected _no expected value_ _(none)_
    - :425 `expect` expected _no expected value_ _(none)_
    - :429 `toContainText` expected `'Stego test'` _(literal)_
    - :431 `toBe` expected `stego.pct > 50` _(expression)_
- `chi-squared: testing the stego image before anything is hidden says so` — e2e/claims.spec.ts:434
    - :436 `toContainText` expected `'No LSB embedding done yet'` _(literal)_
    - :437 `toBeVisible` expected _no expected value_ _(none)_
    - :441 `toBeHidden` expected _no expected value_ _(none)_
- `chi-squared: the detectability curve only fires near full capacity` — e2e/claims.spec.ts:444
    - :446 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :451 `toHaveLength` expected `3` _(literal)_
    - :455 `toBeCloseTo` expected `rates[i], 5` _(expression)_
    - :456 `toBe` expected `Math.floor(CAPACITY_BITS * rates[i])` _(expression)_
    - :459 `toBe` expected `pct > 50` _(expression)_
    - :464 `expect` expected _no expected value_ _(none)_
    - :465 `expect` expected _no expected value_ _(none)_
    - :466 `expect` expected _no expected value_ _(none)_
    - :467 `expect` expected _no expected value_ _(none)_
- `chi-squared toy: the residual falls off as (1 - fraction)^2 and vanishes at full embedding` — e2e/claims.spec.ts:470
    - :485 `toBe` expected `0` _(literal)_
    - :486 `expect` expected _no expected value_ _(none)_
    - :487 `toBe` expected `false` _(expression)_
    - :495 `toHaveText` expected `'${f}%'` _(expression)_
    - :497 `toBe` expected `f` _(expression)_
    - :500 `toBeCloseTo` expected `base.chi2 * (1 - f / 100) ** 2, 1` _(expression)_
    - :501 `expect` expected _no expected value_ _(none)_
    - :503 `toBe` expected `now.chi2 < 2` _(expression)_
    - :505 `toBe` expected `0` _(literal)_
- `DCT: the bit count is the packet size, and the message survives the coefficient round trip` — e2e/claims.spec.ts:510
    - :516 `toContainText` expected `'Computed 8×8 block DCT'` _(literal)_
    - :520 `toContainText` expected `'Embedded', { timeout: 30_000 }` _(expression)_
    - :523 `toBe` expected `(4 + utf8(message).length) * 8` _(expression)_
    - :524 `expect` expected _no expected value_ _(none)_
    - :525 `expect` expected _no expected value_ _(none)_
    - :528 `toContainText` expected `'Inverse DCT rendered'` _(literal)_
    - :532 `toContainText` expected `'Recovered', { timeout: 30_000 }` _(expression)_
    - :533 `expect` expected _no expected value_ _(none)_
- `DCT: keyboard-selectable axes expose the DC scale and a high-frequency basis` — e2e/claims.spec.ts:536
    - :541 `toContainText` expected `'DC term — 8 × (mean luminance − 128)'` _(literal)_
    - :544 `toContainText` expected `'Coefficient (u=0, v=7): AC term'` _(literal)_
- `DCT: extracting before embedding refuses instead of decoding noise` — e2e/claims.spec.ts:547
    - :551 `toContainText` expected `'No message embedded in DCT yet'` _(literal)_
    - :552 `expect` expected _no expected value_ _(none)_
- `adaptive: the comparison numbers back the stealth claim, and the chi verdict follows the data` — e2e/claims.spec.ts:557
    - :564 `toContainText` expected `'Sobel gradient magnitude'` _(literal)_
    - :568 `toContainText` expected `'Adaptive embedding wrote', { timeout: 30_000 }` _(expression)_
    - :569 `toBe` expected `bits` _(expression)_
    - :572 `toContainText` expected `'Sequential baseline plotted'` _(literal)_
    - :576 `toContainText` expected `'different placement', { timeout: 30_000 }` _(expression)_
    - :580 `toBe` expected `bits` _(expression)_
    - :584 `expect` expected _no expected value_ _(none)_
    - :588 `expect` expected _no expected value_ _(none)_
    - :589 `expect` expected _no expected value_ _(none)_
    - :590 `expect` expected _no expected value_ _(none)_
    - :604 `expect` expected _no expected value_ _(none)_
- `adaptive: comparing before both placements exist refuses instead of comparing nothing` — e2e/claims.spec.ts:607
    - :610 `toContainText` expected `'Run both adaptive and sequential embedding first'` _(literal)_
    - :611 `toBeVisible` expected _no expected value_ _(none)_
    - :614 `toContainText` expected `'Adaptive embedding wrote', { timeout: 30_000 }` _(expression)_
    - :617 `toContainText` expected `'Run both adaptive and sequential embedding first'` _(literal)_
    - :620 `toContainText` expected `'Sequential baseline plotted'` _(literal)_
    - :621 `toBeHidden` expected _no expected value_ _(none)_
    - :624 `toContainText` expected `'different placement', { timeout: 30_000 }` _(expression)_

**Mutation records** (1 file(s)):

- `audits/mutation-observations.json` (6415 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 20121 bytes):

```markdown
## What It Is

Stego Suite demonstrates three steganographic techniques — LSB (Least Significant Bit) substitution, F5-inspired DCT-domain embedding, and WOW-inspired adaptive steganography — alongside corresponding steganalysis ideas. Steganography hides the existence of a message rather than its content, making it fundamentally different from encryption. The demo covers the complete hiding-and-detection cycle: embed a payload, attempt detection with a chi-squared test, compare sequential vs adaptive embedding strategies, and examine real-world deployments from printer tracking dots to malware covert channels. Its Challenge lets students write a Python program that tells a fresh cover from a full LSB fill, run it on many fresh games, and measure how often it is right instead of trusting one score.
```

Full README: https://github.com/systemslibrarian/crypto-lab-stego-suite/blob/HEAD/README.md

---

## J-UNIWARD

- **slug**: `crypto-lab-j-uniward`
- **repo**: https://github.com/systemslibrarian/crypto-lab-j-uniward
- **live**: https://systemslibrarian.github.io/crypto-lab-j-uniward/
- **commit_sha**: `4f9df4085b9cd81c6a9814f5308c378b09854379` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: STEGANOGRAPHY  ·  **level**: advanced  ·  **--accent**: MISSING
- **MISSING FIELDS**: accent, mutations, verification

**Name (H1)**: J-UNIWARD  — _read from index.html_

**Subtitle**: Adaptive JPEG Steganography · Holub & Fridrich, ACM IH&MMSec 2013  — _read from index.html_

**Description**: Embed a message with a Daubechies-8 wavelet distortion cost and watch, side by side, where J-UNIWARD, F5, and naïve LSB place their changes across the image.  — _read from index.html_

**Why it matters**: Content-blind embedding leaves statistical fingerprints that modern detectors read easily. Steering edits into textured, hard-to-model regions is what keeps hidden data hidden — the difference between private communication and a flagged file.  — _read from index.html_

**Card copy**: A foundational benchmark for hiding data in JPEG images: J-UNIWARD scores where a change is least noticeable and embeds there. It does not measure detector success or prove the hiding is undetectable.

**Chips**: J-UNIWARD · DCT · Wavelet Distortion · Adaptive Embedding

**Implements**: AES `src/stc-keys.ts:37`, AES-CTR `src/stc-keys.ts:37`, HKDF `src/kdf.ts:14`, HMAC `src/steg/Embedder.ts:168`, PBKDF2 `src/kdf.ts:45`, SHA-256 `src/kdf.ts:23`

**Attacks shown**: Brute force `README.md:9`

**References**: Private information retrieval

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-45496-9_21` — first seen README.md:138 (2×)
- `10.1109/TIFS.2011.2134094` — first seen README.md:137 (2×)
- `10.1109/TIFS.2012.2190402` — first seen README.md:139 (2×)
- `10.1109/TIFS.2016.2555281` — first seen README.md:140 (2×)
- `10.1145/3577163.3595093` — first seen README.md:141 (2×)
- `10.1186/1687-417X-2014-1` — first seen README.md:136 (2×)
- `10.48550/arxiv.2305.19776` — first seen README.md:142 (2×)
- `doi.org/10.1007/3-540-45496-9_21` — first seen README.md:138 (2×)
- `doi.org/10.1109/TIFS.2011.2134094` — first seen README.md:137 (2×)
- `doi.org/10.1109/TIFS.2012.2190402` — first seen README.md:139 (2×)
- `doi.org/10.1109/TIFS.2016.2555281` — first seen README.md:140 (2×)
- `doi.org/10.1145/3577163.3595093` — first seen README.md:141 (2×)
- `doi.org/10.1186/1687-417X-2014-1` — first seen README.md:43 (3×)
- `doi.org/10.48550/arxiv.2305.19776` — first seen README.md:142 (2×)
- `RFC 5869` — first seen src/kdf.ts:11 (1×)

**README — What Can Go Wrong**:

```text
- **Placement is a proxy, not a detector.** The analysis averages the cost percentiles of changed coefficients. A separate classifier evaluation on original and modified images measures false alarms and missed detections. Figure 9 in the [UNIWARD paper](https://doi.org/10.1186/1687-417X-2014-1) reports classification error for that experiment.
- **Higher payloads spend costlier coefficients.** As the rate rises the cheap textured coefficients run out, so the average change lands in a costlier spot — measured on `sample-grass.jpg`, J-UNIWARD's mean exposure climbs 7.1% → 11.7% → 17.0% → 21.8% → 27.7% from 0.10 to 0.50 bpnzac, and its worst single placement reaches the 96th percentile at 0.50. There is no universally safe payload; the panel shows the climb for your cover rather than naming a threshold.
- **COM marker sideband.** Salt, rate, and payload length are stored in a JPEG COM marker for extraction. This metadata may be stripped by image pipelines or social media compression — and it makes any file this demo produces trivially identifiable by a metadata scanner, without touching a single DCT coefficient. It exists so the browser round trip is reproducible, not because it is covert.
- **Fragile, not robust.** This is fragile steganography, not watermarking. The payload lives in the exact stego DCT coefficients, so recompression, quality-factor changes, resizing, cropping, rotation, or lossless JPEG optimization all alter those coefficients and break extraction. The recipient generally needs the original stego JPEG bytes.
- **Not "undetectable," and not automatically the winner here.** Placement is what this lab measures, and on that measure F5's per-change average often beats J-UNIWARD's (see above). Real statistical security is established with trained detectors over image corpora, not by grading an algorithm against its own objective.
- **Educational tool.** This is a teaching and portfolio demo, not suitable for adversarial environments.
```

**Claims tested** (e2e/claims.spec.ts, 32 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:37
    - :37 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:62
    - :62 `toContainText` expected `'(${name},', { timeout: 120_000 });` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:63
    - :63 `toContainText` expected `'Cost map ready'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:64
    - :64 `toBeEnabled` expected `{ timeout: 120_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:82
    - :82 `toHaveClass` expected `/hidden/, { timeout: 180_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:83
    - :83 `toBeEnabled` expected `{ timeout: 180_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:88
    - :88 `toBeEnabled` expected `{ timeout: 180_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:89
    - :89 `toHaveClass` expected `/hidden/` _(regex)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:96
    - :96 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:104
    - :104 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:137
    - :137 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:150
    - :150 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:162
    - :162 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:163
    - :163 `toMatch` expected `/_stego\.jpg$/` _(regex)_
- `a valid JPEG clears the previous upload error and shows its exact file size` — e2e/claims.spec.ts:177
    - :182 `toHaveClass` expected `/alert-error/` _(regex)_
    - :187 `toContainText` expected _no expected value_ _(none)_
    - :190 `toHaveClass` expected `/alert-error/` _(regex)_
- `the capacity table is consistent with the NZAC count the page reported` — e2e/claims.spec.ts:193
    - :198 `expect` expected _no expected value_ _(none)_
    - :203 `toHaveLength` expected `3` _(literal)_
    - :212 `toBe` expected `Math.max(0, Math.floor((nzac * rate) / 8) - 20)` _(expression)_
    - :213 `expect` expected _no expected value_ _(none)_
    - :215 `toMatch` expected `/Lower payload|Medium payload|Higher payload/` _(regex)_
    - :216 `toMatch` expected `/\bSafe\b|\bRisky\b/` _(regex)_
    - :221 `expect` expected _no expected value_ _(none)_
    - :222 `expect` expected _no expected value_ _(none)_
    - :228 `expect` expected _no expected value_ _(none)_
    - :229 `expect` expected _no expected value_ _(none)_
    - :230 `toBe` expected `'${msgBytes} bytes'` _(expression)_
    - :231 `toBe` expected `'${Array.from(message).length} Unicode code points'` _(expression)_
    - :232 `toBe` expected `''` _(literal)_
    - :238 `toMatch` expected `/Low-texture carrier|Moderate-texture carrier|High-texture carrier/` _(regex)_
    - :240 `expect` expected _no expected value_ _(none)_
    - :241 `toBe` expected `nzac` _(expression)_
    - :242 `toBe` expected `blocks * 63` _(expression)_
    - :243 `toBeCloseTo` expected `(nzac / (blocks * 63)) * 100, 1` _(expression)_
    - :244 `expect` expected _no expected value_ _(none)_
- `a cover too small for the envelope says so on every surface, and never prints a negative capacity` — e2e/claims.spec.ts:259
    - :269 `toBe` expected `0.1` _(literal)_
    - :275 `expect` expected _no expected value_ _(none)_
    - :276 `expect` expected _no expected value_ _(none)_
    - :277 `toMatch` expected `/-\d/` _(regex)_
    - :282 `toHaveClass` expected `/alert-error/` _(regex)_
    - :283 `toMatch` expected `/-\d+ bytes/` _(regex)_
    - :284 `expect` expected _no expected value_ _(none)_
    - :287 `expect` expected _no expected value_ _(none)_
    - :292 `toHaveClass` expected `/alert-error/` _(regex)_
    - :293 `expect` expected _no expected value_ _(none)_
    - :294 `toHaveClass` expected `/hidden/` _(regex)_
    - :297 `expect` expected _no expected value_ _(none)_
- `embed verdict, summary and steganalysis all describe the same run` — e2e/claims.spec.ts:303
    - :314 `expect` expected _no expected value_ _(none)_
    - :315 `expect` expected _no expected value_ _(none)_
    - :316 `expect` expected _no expected value_ _(none)_
    - :317 `expect` expected _no expected value_ _(none)_
    - :318 `toHaveClass` expected `/alert-success/` _(regex)_
    - :325 `expect` expected _no expected value_ _(none)_
    - :327 `toBe` expected `msgBytes` _(expression)_
    - :328 `toBe` expected `4` _(literal)_
    - :329 `toBe` expected `16` _(literal)_
    - :330 `toBe` expected `msgPart + hdrPart + macPart` _(expression)_
    - :338 `expect` expected _no expected value_ _(none)_
    - :340 `toBe` expected `blocks * 63` _(expression)_
    - :341 `toBe` expected `nzac` _(expression)_
    - :342 `expect` expected _no expected value_ _(none)_
    - :343 `expect` expected _no expected value_ _(none)_
    - :348 `toBe` expected `changes` _(expression)_
    - :349 `expect` expected _no expected value_ _(none)_
    - :354 `toBeCloseTo` expected `(total * 8) / nzac, 3` _(expression)_
    - :355 `expect` expected _no expected value_ _(none)_
    - :357 `toMatch` expected `/^\d+(\.\d+)?$/` _(regex)_
    - :358 `expect` expected _no expected value_ _(none)_
    - :361 `toHaveClass` expected `/hidden/` _(regex)_
    - :362 `toBeVisible` expected _no expected value_ _(none)_
    - :363 `expect` expected _no expected value_ _(none)_
    - :367 `toHaveClass` expected `/hidden/` _(regex)_
    - :377 `toEqual` expected `['LSB', 'F5', 'J-UNIWARD']` _(expression)_
    - :379 `toMatch` expected `/Low|Medium|High|Negligible/` _(regex)_
    - :382 `expect` expected _no expected value_ _(none)_
    - :383 `expect` expected _no expected value_ _(none)_
    - :385 `expect` expected _no expected value_ _(none)_
    - :401 `expect` expected _no expected value_ _(none)_
    - :404 `expect` expected _no expected value_ _(none)_
    - :407 `toBe` expected `lowest.label` _(expression)_
    - :409 `toBe` expected `Number(lowest.value.replace('%', ''))` _(expression)_
    - :415 `expect` expected _no expected value_ _(none)_
    - :417 `expect` expected _no expected value_ _(none)_
    - :419 `expect` expected _no expected value_ _(none)_
    - :425 `expect` expected _no expected value_ _(none)_
    - :426 `expect` expected _no expected value_ _(none)_
    - :428 `expect` expected _no expected value_ _(none)_
    - :429 `toBe` expected `changes` _(expression)_
    - :430 `expect` expected _no expected value_ _(none)_
    - :431 `expect` expected _no expected value_ _(none)_
    - :436 `expect` expected _no expected value_ _(none)_
    - :437 `toBe` expected `changes` _(expression)_
    - :438 `toBe` expected `blocks * 63` _(expression)_
    - :440 `expect` expected _no expected value_ _(none)_
    - :445 `toContainText` expected `'LSB (spatial)'` _(literal)_
    - :446 `expect` expected _no expected value_ _(none)_
    - :449 `toBe` expected `blocks * 63` _(expression)_
    - :450 `expect` expected _no expected value_ _(none)_
- `a method that could not carry the payload is marked invalid, not ranked` — e2e/claims.spec.ts:463
    - :483 `expect` expected _no expected value_ _(none)_
    - :492 `expect` expected _no expected value_ _(none)_
    - :495 `expect` expected _no expected value_ _(none)_
    - :496 `expect` expected _no expected value_ _(none)_
    - :497 `toBe` expected `Number(m![3])` _(expression)_
    - :498 `expect` expected _no expected value_ _(none)_
    - :504 `expect` expected _no expected value_ _(none)_
    - :509 `expect` expected _no expected value_ _(none)_
    - :510 `expect` expected _no expected value_ _(none)_
    - :513 `expect` expected _no expected value_ _(none)_
- `extract recovers exactly the message that was embedded` — e2e/claims.spec.ts:519
    - :525 `toHaveText` expected `'${Array.from(message).length} Unicode code points'` _(expression)_
    - :531 `toHaveClass` expected `/alert-success/` _(regex)_
    - :532 `toBe` expected `message` _(expression)_
    - :533 `expect` expected _no expected value_ _(none)_
- `a downloaded stego JPEG round-trips back through upload and extraction` — e2e/claims.spec.ts:540
    - :546 `toEqual` expected `Buffer.from([0xff, 0xd8])` _(expression)_
    - :548 `toEqual` expected `Buffer.from([0xff, 0xfe])` _(expression)_
    - :557 `toHaveClass` expected `/alert-success/` _(regex)_
    - :558 `toBe` expected `message` _(expression)_
- `empty message and empty key are refused by name` — e2e/claims.spec.ts:563
    - :568 `toHaveClass` expected `/alert-error/` _(regex)_
    - :569 `toBe` expected `'Message cannot be empty.'` _(literal)_
    - :570 `toHaveClass` expected `/hidden/` _(regex)_
    - :575 `toHaveClass` expected `/alert-error/` _(regex)_
    - :576 `toBe` expected `'Key cannot be empty.'` _(literal)_
    - :577 `toHaveClass` expected `/hidden/` _(regex)_
    - :580 `toBeEnabled` expected _no expected value_ _(none)_
    - :585 `toBe` expected `'Key cannot be empty.'` _(literal)_
    - :586 `toBeEnabled` expected _no expected value_ _(none)_
- `an over-capacity message is refused, and the refusal quotes the same budget as the banner` — e2e/claims.spec.ts:595
    - :601 `expect` expected _no expected value_ _(none)_
    - :608 `expect` expected _no expected value_ _(none)_
    - :609 `toHaveClass` expected `/alert-error/` _(regex)_
    - :612 `toBeEnabled` expected _no expected value_ _(none)_
    - :613 `toHaveClass` expected `/alert-error/` _(regex)_
    - :616 `expect` expected _no expected value_ _(none)_
    - :617 `expect` expected _no expected value_ _(none)_
    - :620 `toHaveClass` expected `/hidden/` _(regex)_
    - :621 `toHaveClass` expected `/hidden/` _(regex)_
    - :625 `expect` expected _no expected value_ _(none)_
    - :632 `expect` expected _no expected value_ _(none)_
- `the wrong key fails extraction and says why` — e2e/claims.spec.ts:635
    - :645 `toHaveClass` expected `/alert-error/` _(regex)_
    - :646 `toMatch` expected `/^Extraction failed: /` _(regex)_
    - :648 `toHaveLength` expected `1` _(literal)_
    - :649 `toMatch` expected `/HMAC|header|corrupt/i` _(regex)_
    - :650 `expect` expected _no expected value_ _(none)_
    - :655 `toBe` expected `'Only for the key holder.'` _(literal)_
- `a tampered stego JPEG fails the integrity check and says why` — e2e/claims.spec.ts:658
    - :674 `toHaveClass` expected `/alert-error/` _(regex)_
    - :675 `toMatch` expected `/^Extraction failed: /` _(regex)_
    - :676 `toMatch` expected `/HMAC|header|corrupt|invalid/i` _(regex)_
    - :677 `expect` expected _no expected value_ _(none)_
    - :683 `toBe` expected `'Integrity matters.'` _(literal)_
- `a stego JPEG stripped of its COM sideband reports the missing parameters` — e2e/claims.spec.ts:686
    - :693 `toEqual` expected `Buffer.from([0xff, 0xfe])` _(expression)_
    - :701 `toHaveClass` expected `/alert-error/` _(regex)_
    - :702 `toBe` expected _no expected value_ _(none)_
- `extracting with nothing loaded, and uploading a non-JPEG, both name the cause` — e2e/claims.spec.ts:707
    - :713 `toBe` expected _no expected value_ _(none)_
    - :725 `toHaveClass` expected `/alert-error/` _(regex)_
    - :726 `toMatch` expected `/could not be decoded as a JPEG|Failed to load stego JPEG/` _(regex)_
    - :735 `toContainText` expected `'Please upload a JPEG'` _(literal)_
    - :736 `toBeDisabled` expected _no expected value_ _(none)_
- `the embed verdict retires when ${name}` — e2e/claims.spec.ts:763
    - :768 `expect` expected _no expected value_ _(none)_
    - :773 `expect` expected _no expected value_ _(none)_
    - :774 `expect` expected _no expected value_ _(none)_
    - :775 `expect` expected _no expected value_ _(none)_
    - :776 `toHaveClass` expected `/alert-success/` _(regex)_
    - :779 `toHaveClass` expected `/hidden/` _(regex)_
    - :780 `toHaveClass` expected `/hidden/` _(regex)_
    - :781 `toHaveClass` expected `/hidden/` _(regex)_
    - :782 `expect` expected _no expected value_ _(none)_
    - :789 `expect` expected _no expected value_ _(none)_
    - :790 `expect` expected _no expected value_ _(none)_
    - :795 `expect` expected _no expected value_ _(none)_
- `loading a different cover retires the previous embed` — e2e/claims.spec.ts:799
    - :803 `toHaveClass` expected `/hidden/` _(regex)_
    - :808 `toHaveClass` expected `/hidden/` _(regex)_
    - :809 `toHaveClass` expected `/hidden/` _(regex)_
    - :810 `expect` expected _no expected value_ _(none)_
    - :811 `toHaveClass` expected `/hidden/` _(regex)_
- `an uploaded stego file wins over the embed still held in memory` — e2e/claims.spec.ts:818
    - :831 `toBe` expected `'The uploaded one.'` _(literal)_
- `reset clears the session and the page still works afterwards` — e2e/claims.spec.ts:836
    - :842 `toHaveClass` expected `/hidden/` _(regex)_
    - :843 `toHaveClass` expected `/hidden/` _(regex)_
    - :844 `toHaveClass` expected `/hidden/` _(regex)_
    - :845 `toBe` expected `''` _(literal)_
    - :846 `toBe` expected `''` _(literal)_
    - :847 `toBe` expected `'0.1'` _(literal)_
    - :848 `toBe` expected `'0.10 bpnzac'` _(literal)_
    - :851 `toBeEnabled` expected _no expected value_ _(none)_
    - :856 `toBe` expected `'After reset.'` _(literal)_
- `the embed button keeps its shipped label across runs` — e2e/claims.spec.ts:859
    - :863 `expect` expected _no expected value_ _(none)_
    - :868 `toBe` expected `label` _(expression)_
    - :869 `expect` expected _no expected value_ _(none)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 18365 bytes):

```markdown
## What It Is

*An interactive research lab that teaches why adaptive steganography works.*

Browser-native implementation of **J-UNIWARD** (JPEG Universal Wavelet Relative Distortion) — a foundational and widely used benchmark for adaptive JPEG steganography. Implements the pipeline from Holub, Fridrich & Denemark, *Universal distortion function for steganography in an arbitrary domain* (EURASIP Journal on Information Security 2014:1; conference version ACM IH&MMSec 2013):

- **Cost function:** the published UNIWARD distortion, as defined. The cost of changing a DCT coefficient is the sum of *relative* changes of every wavelet coefficient in the **three first-level undecimated** directional subbands (LH, HL, HH) — built from the Daubechies-8 (`db8`, 16-tap) low-pass/high-pass pair as the outer products K⁽¹⁾ = h·gᵀ, K⁽²⁾ = g·hᵀ, K⁽³⁾ = g·gᵀ — with the stabilizing constant **σ = 2⁻⁶** the paper selects for J-UNIWARD. Nothing is decimated and there is no second or third decomposition level. It is evaluated in closed form: because the undecimated transform is shift-invariant and both the filter bank and the DCT basis are outer products, the ripple factorises along each axis. So it runs in well under a second *and* is the literal definition rather than an approximation of it — the test suite pins it against a brute-force implementation that perturbs actual pixels and re-runs the transform, and the two agree to ~1e-12 relative, at the image boundary as well as inside.
- **Embedding:** Syndrome coding with a 12-bit constraint height (4096 states), solved exactly by Viterbi search (Filler, Judas & Fridrich 2011). The payload is spread across the whole image by a keyed permutation over the full AC coefficient pool. **The search is optimal within each 12-bit syndrome block over its own window of carriers, not across the whole image**: the trellis restarts every 12 message bits rather than running one shifted parity-check matrix along the full carrier stream, so this is block-optimal syndrome embedding rather than the long shifted-submatrix STC construction of the paper. That restart is also why the placement comparison below does not always come out in J-UNIWARD's favour.
- **Key schedule:** PBKDF2-SHA-256 (600k iterations) → HKDF domain separation → AES-CTR hat matrix + Fisher-Yates permutation. HMAC-SHA-256 integrity tag; a real embed→download→upload→extract round-trip recovers the message and verifies the tag.
- **Steganalysis:** Three-way comparison (LSB vs F5 vs J-UNIWARD) at the same payload, with each method's *actually carried* bit count reported — F5 exhausts the non-zero ACs on smooth covers and its comparison is then marked invalid rather than ranked. LSB's spatial edits are re-projected into the quantized DCT domain via a real forward DCT, then every method's changes are ranked against the cost map by *where they land* — a per-image description of placement — plus a DCT histogram view (with the cover distribution overlaid so the F5 shrinkage tell is visible).

Everything runs locally in your browser. No backends and no simulated math: the cost map, the coefficient edits, the JPEG round trip and the extraction are all computed. The comparison ratings and the STC schematic are teaching models.

**The comparison is not rigged in J-UNIWARD's favour, and it does not always favour it.** Measured with this repo's own engine across the three bundled covers and six rates, F5's *per-change* mean exposure is lower than J-UNIWARD's in 13 of the 15 (cover, rate) states measured — 9 of the 11 in which F5 carried the whole payload, and all 4 of the ones in which it did not — including the shipped 0.10 bpnzac default on `sample-grass.jpg` (J-UNIWARD 7.1%, F5 4.5%). The reason is structural and worth teaching: F5 only ever edits non-zero AC coefficients, and those are already the cheap textured ones, while J-UNIWARD's carrier pool is *every* AC coefficient, zeros included, so each 12-bit syndrome block sometimes has to spend on a flatter co

[…truncated here; the full text is in labs.jsonl]
```

Full README: https://github.com/systemslibrarian/crypto-lab-j-uniward/blob/HEAD/README.md

---

## Regex Veil — FTE

- **slug**: `crypto-lab-fte`
- **repo**: https://github.com/systemslibrarian/crypto-lab-fte
- **live**: https://systemslibrarian.github.io/crypto-lab-fte/
- **commit_sha**: `d380c91e81041233f2d67c71d9c57dcfd0ddd608` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: STEGANOGRAPHY | ENCRYPTION  ·  **level**: advanced  ·  **--accent**: #9f88ff
- **MISSING FIELDS**: verification

**Name (H1)**: Format-Transforming Encryption  — _read from src/ui/template.ts_

**Subtitle**: FTE · regex-ranked steganography · FF1 (NIST SP 800-38G)  — _read from src/ui/template.ts_

**Description**: Compile a regular expression to a minimal DFA, count its length-n language exactly, and encipher real AES-CTR ciphertext into that count — so the output is guaranteed to be a member of the language, and a regex classifier watching the wire sees a phone number.  — _read from src/ui/template.ts_

**Why it matters**: Censorship systems and DPI middleboxes classify traffic by what it looks like. FTE was built to answer that: it makes ciphertext satisfy the classifier's own regex, exactly and provably, without weakening the cipher underneath.  — _read from src/ui/template.ts_

**Card copy**: Disguise encrypted traffic as text a firewall's DPI rule accepts: compile a regex, count its length-n strings exactly, and encipher real AES-CTR bytes into them with FF1. A substitution attack proves nothing is authenticated.

**Chips**: FF1 · DFA Ranking · Cycle Walking · AES-256-CTR

**Implements**: AES `src/ff1.ts:86`, AES-CBC `src/ff1.ts:90`, AES-CTR `src/keys.ts:106`, ECDH `src/handshake.ts:75`, FF1 `src/aead.ts:54`, Format-transforming encryption `src/aead.ts:45`, HKDF `src/schedule.ts:76`, HMAC `src/schedule.ts:156`, P-256 `src/handshake.ts:75`, PBKDF2 `src/schedule.ts:42`, SHA-256 `src/handshake.ts:143`, X25519 `src/handshake.ts:75`

**Attacks shown**: Brute force `README.md:402`, Known-plaintext attack `README.md:532`

**References**: EC point arithmetic, MD5, SHA-384

**Standards body**: IETF, NIST

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/3-540-44448-3_41` — first seen README.md:631 (2×)
- `10.1145/2508859.2516657` — first seen README.md:624 (2×)
- `10.1145/2810103.2813715` — first seen README.md:630 (2×)
- `10.1145/2976749.2978390` — first seen README.md:629 (2×)
- `10.17487/RFC5869` — first seen README.md:626 (2×)
- `10.17487/RFC7748` — first seen README.md:627 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:625 (2×)
- `10.6028/NIST.SP.800-38G` — first seen README.md:628 (2×)
- `ASIACRYPT 2000` — first seen README.md:631 (2×)
- `doi.org/10.1007/3-540-44448-3_41` — first seen README.md:631 (2×)
- `doi.org/10.1145/2508859.2516657` — first seen README.md:624 (2×)
- `doi.org/10.1145/2810103.2813715` — first seen README.md:630 (2×)
- `doi.org/10.1145/2976749.2978390` — first seen README.md:629 (2×)
- `doi.org/10.17487/RFC5869` — first seen README.md:626 (2×)
- `doi.org/10.17487/RFC7748` — first seen README.md:627 (2×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:625 (2×)
- `doi.org/10.6028/NIST.SP.800-38G` — first seen README.md:628 (3×)
- `eprint.iacr.org/2009/251` — first seen README.md:428 (1×)
- `eprint.iacr.org/2012/494` — first seen README.md:431 (1×)
- `FIPS 197` — first seen README.md:625 (2×)
- `ISO/IEC 7816-4` — first seen src/aead.ts:134 (1×)
- `NIST SP 800-38G` — first seen README.md:5 (8×)
- `RFC 1918` — first seen src/decoys.ts:67 (1×)
- `RFC 3629` — first seen README.md:261 (1×)
- `RFC 5869` — first seen README.md:626 (2×)
- `RFC 6479` — first seen src/replay.ts:11 (1×)
- `RFC 7748` — first seen README.md:627 (2×)
- `SP 800-38G` — first seen README.md:432 (2×)
- `SP 800-38G Rev. 1` — first seen README.md:314 (4×)

**README — What Can Go Wrong**:

```text
- **Salt reuse is a two-time pad.** AES-CTR here runs from an all-zero counter block. That is
  safe *only* because a fresh 16-byte salt is drawn on every encode, so the AES-256 key is never
  reused. Encrypt two different messages under the same passphrase **and** the same salt and the
  keystream repeats. The UI generates a new salt every time for exactly this reason, and displays
  the salt rather than hiding it so the reuse is visible if it ever happens. Do not lift
  `keys.ts` into anything that reuses a salt.
- **Lose the salt, the pattern or `n` and the message is gone.** None of the three fit inside the
  stego string. That is a real cost of FTE, not a shortcut taken here.
- **A message that does not fit grows `n`.** The encoder picks the shortest length that holds the
  payload and tells you it did, rather than silently changing the format — but a longer message
  then produces a visibly longer string. See "Length leakage" below.
- **Decode failures are not integrity checks, and the frame byte is weaker than it looks.** The
  `0x01` byte exists so that a big-endian integer can remember its leading zero bytes. The obvious
  guess — that a wrong key passes it 1 time in 256 — is wrong, because the leading byte of a
  *minimal* big-endian encoding is not uniform over `0..255`. A wrong passphrase lands uniformly in
  `[0, N)`, and the fraction of that range beginning with `0x01` is a property of `N`:
  **0.431 for the phone preset** (all of `[2^32, 2^33)` is inside `[0, 10^10)`), 0.0043 for IPv4,
  and `1/255` for hex and base64 — the last two only because their `N` is an exact power of 256,
  which is the coincidence that makes the folklore number sound right. `src/fte.test.ts` computes
  all four in closed form. The strict UTF-8 decode behind it catches most of what gets through;
  "most" is not a security property, and a check whose strength swings by two orders of magnitude
  depending on whether the format happens to be byte-aligned is exactly what a MAC is not.
  End to end on the phone preset, roughly **one wrong passphrase in thirty** clears both checks and
  returns four bytes of plausible-looking garbage rather than an error. The page says so in the
  decode panel. What never happens is recovering the real message: confidentiality is a property
  of AES, and it does not depend on any of this.
- **The ranking order is code-point order, not the format's own order.** For
  `[A-Za-z0-9+/]{64}`, index 0 is 64 `+` characters and index `N-1` is 64 `z` characters, because
  `+` is `0x2B` and `z` is `0x7A`. Base64's own alphabet order is irrelevant to the bijection.
- **Some patterns are rejected, on purpose.** Under 8 bits of capacity at every length up to
  `n_max` ("a format has to have choices in it to hide anything"); over 4096 DFA states, which
  `[ab]*a[ab]{20}` reaches because subset construction is exponential in the worst case; a count
  table over 50 MB; a language slice under the FF1 minimum domain of `10^6`.
```

**Claims tested** (e2e/claims.spec.ts, 88 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:35
    - :35 `toContainText` expected `'Compiled.'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:44
    - :44 `toHaveClass` expected `/is-working/, { timeout: 120_000 }` _(expression)_
- `the format panel agrees with itself` — e2e/claims.spec.ts:51
- `every preset label matches the capacity the DFA actually computes` — e2e/claims.spec.ts:52
    - :61 `toBe` expected `4` _(literal)_
    - :65 `expect` expected _no expected value_ _(none)_
    - :69 `toContainText` expected `'Compiled.'` _(literal)_
    - :70 `toHaveValue` expected `n` _(expression)_
    - :71 `toHaveText` expected `'${bits} bits'` _(expression)_
- `capacity is floor(log2 N), re-derived from the N the page printed` — e2e/claims.spec.ts:75
    - :80 `toMatch` expected `/^\d+$/` _(regex)_
    - :82 `toBe` expected `'${floorLog2(BigInt(printedN))} bits'` _(expression)_
    - :84 `toBe` expected `10n ** 10n` _(expression)_
- `the highlighted count-table row is the row the stat grid describes` — e2e/claims.spec.ts:87
    - :90 `toHaveCount` expected `1` _(literal)_
    - :93 `toBe` expected `await page.inputValue('#length')` _(expression)_
    - :94 `toBe` expected `await text(page, 'stat-total')` _(expression)_
    - :95 `toBe` expected `await text(page, 'stat-capacity')` _(expression)_
- `the count table is C[q0][k] = 16^k for hex, checked in closed form` — e2e/claims.spec.ts:98
    - :101 `toContainText` expected `'Compiled.'` _(literal)_
    - :107 `toBe` expected `22` _(literal)_
    - :112 `toBe` expected `'${floorLog2(expected)} bits'` _(expression)_
    - :115 `toBe` expected `'32'` _(literal)_
    - :116 `toBe` expected `'128 bits'` _(literal)_
- `the SVG draws one circle per state plus one per accepting state` — e2e/claims.spec.ts:119
    - :133 `toBe` expected `await text(page, 'stat-states')` _(expression)_
    - :134 `toHaveCount` expected `states.size + accepting.size` _(expression)_
- `the display cap is applied to the state count the page itself reports` — e2e/claims.spec.ts:137
    - :146 `toContainText` expected `'Compiled.'` _(literal)_
    - :147 `toBe` expected `'65'` _(literal)_
    - :148 `expect` expected _no expected value_ _(none)_
    - :149 `toHaveCount` expected `0` _(literal)_
    - :150 `toHaveText` expected `'Layout: not drawn'` _(literal)_
    - :152 `toBe` expected `'384 bits'` _(literal)_
    - :153 `expect` expected _no expected value_ _(none)_
    - :158 `toHaveValue` expected `'custom'` _(literal)_
    - :159 `toBe` expected `'64'` _(literal)_
    - :160 `toHaveCount` expected `65` _(literal)_
- `a pattern that stops compiling clears the drawing, not just the numbers` — e2e/claims.spec.ts:163
    - :168 `toHaveCount` expected `16` _(literal)_
    - :171 `toHaveValue` expected `'custom'` _(literal)_
    - :172 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :177 `toBe` expected `'—'` _(literal)_
    - :178 `expect` expected _no expected value_ _(none)_
    - :179 `toHaveCount` expected `0` _(literal)_
    - :180 `toHaveCount` expected `0` _(literal)_
    - :181 `toHaveText` expected `'Layout: —'` _(literal)_
    - :184 `toHaveCount` expected `1` _(literal)_
    - :185 `toHaveCount` expected `1` _(literal)_
    - :186 `expect` expected _no expected value_ _(none)_
    - :190 `toContainText` expected `'Compiled.'` _(literal)_
    - :191 `toHaveCount` expected `34` _(literal)_
- `nothing carries a hidden attribute while still being visible` — e2e/claims.spec.ts:194
    - :205 `toEqual` expected `[]` _(expression)_
- `the CDN scripts are an enhancement, not a dependency` — e2e/claims.spec.ts:209
- `with jsDelivr blocked outright, the automaton still draws and the page says so` — e2e/claims.spec.ts:210
    - :220 `toHaveText` expected `'Layout: built-in'` _(literal)_
    - :223 `toHaveCount` expected `16` _(literal)_
    - :224 `expect` expected _no expected value_ _(none)_
    - :230 `toMatch` expected `/^\(\d{3}\) \d{3}-\d{4}$/` _(regex)_
- `the encode path tells the truth` — e2e/claims.spec.ts:234
- `the stego string is a member of the language, per the platform regex engine` — e2e/claims.spec.ts:235
    - :242 `toContainText` expected `'Encoded.'` _(literal)_
    - :245 `toBe` expected `PHONE` _(expression)_
    - :248 `toBe` expected `true` _(expression)_
    - :249 `toBe` expected `await page.inputValue('#length')` _(expression)_
- `the capacity bar figures are the message bytes and the printed capacity` — e2e/claims.spec.ts:252
    - :260 `expect` expected _no expected value_ _(none)_
    - :263 `toBe` expected `8 * (new TextEncoder().encode(message).length + 1)` _(expression)_
    - :264 `toBe` expected `await text(page, 'stat-capacity')` _(expression)_
    - :265 `toHaveAttribute` expected _no expected value_ _(none)_
- `the step trace quotes the same N the stat grid does, and lands inside it` — e2e/claims.spec.ts:271
    - :281 `toBe` expected `6` _(literal)_
    - :284 `expect` expected _no expected value_ _(none)_
    - :286 `toBe` expected `await text(page, 'stat-total')` _(expression)_
    - :287 `toBe` expected `await text(page, 'stat-capacity')` _(expression)_
    - :292 `expect` expected _no expected value_ _(none)_
    - :293 `expect` expected _no expected value_ _(none)_
- `n grows to exactly the length the payload needs, and says so` — e2e/claims.spec.ts:296
    - :302 `toHaveValue` expected `'custom'` _(literal)_
    - :303 `toHaveText` expected `'513'` _(literal)_
    - :316 `toContainText` expected _no expected value_ _(none)_
    - :319 `toBe` expected `String(expectedN)` _(expression)_
    - :320 `toBe` expected `expectedN` _(expression)_
- `an over-capacity message is refused, and the refusal names the real ceiling` — e2e/claims.spec.ts:323
    - :329 `toHaveClass` expected `/is-over/` _(regex)_
    - :335 `expect` expected _no expected value_ _(none)_
    - :336 `toBe` expected `'33 bits'` _(literal)_
    - :338 `toHaveClass` expected `/is-empty/` _(regex)_
- `the decode path tells the truth` — e2e/claims.spec.ts:342
- `the round trip returns the exact message` — e2e/claims.spec.ts:343
    - :346 `toContainText` expected `'Compiled.'` _(literal)_
    - :352 `toContainText` expected `'Encoded.'` _(literal)_
    - :357 `toBe` expected `message` _(expression)_
- `the decode status quotes an index genuinely inside the printed N` — e2e/claims.spec.ts:360
    - :371 `expect` expected _no expected value_ _(none)_
    - :373 `toBe` expected `await text(page, 'stat-total')` _(expression)_
    - :374 `expect` expected _no expected value_ _(none)_
    - :379 `toBe` expected `BigInt(index)` _(expression)_
- `each failure path fails, and the page names the actual cause` — e2e/claims.spec.ts:382
    - :395 `toContainText` expected `'Compiled.'` _(literal)_
    - :407 `toMatch` expected _no expected value_ _(none)_
    - :410 `toHaveClass` expected `/is-empty/` _(regex)_
    - :416 `expect` expected _no expected value_ _(none)_
    - :417 `toHaveClass` expected `/is-empty/` _(regex)_
    - :423 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :424 `expect` expected _no expected value_ _(none)_
    - :428 `expect` expected _no expected value_ _(none)_
    - :436 `expect` expected _no expected value_ _(none)_
    - :442 `expect` expected _no expected value_ _(none)_
- `a wrong key never returns the real message, even when it is not rejected` — e2e/claims.spec.ts:445
    - :465 `toBe` expected `'hi'` _(literal)_
    - :473 `toBe` expected `'hi'` _(literal)_
- `stale results are retired, and only when they are stale` — e2e/claims.spec.ts:477
- `changing the format retires the stego string and says so` — e2e/claims.spec.ts:478
    - :483 `toHaveClass` expected `/is-empty/` _(regex)_
    - :486 `toHaveClass` expected `/is-empty/` _(regex)_
    - :487 `expect` expected _no expected value_ _(none)_
    - :488 `toBeDisabled` expected _no expected value_ _(none)_
    - :489 `toBeDisabled` expected _no expected value_ _(none)_
- `changing n alone also retires it` — e2e/claims.spec.ts:492
    - :495 `toHaveValue` expected `'custom'` _(literal)_
    - :496 `toHaveText` expected `'65'` _(literal)_
    - :501 `toHaveClass` expected `/is-empty/` _(regex)_
    - :504 `toHaveClass` expected `/is-empty/` _(regex)_
    - :505 `expect` expected _no expected value_ _(none)_
- `no-op guard: re-selecting the SAME preset must not retire a fresh result` — e2e/claims.spec.ts:508
    - :516 `expect` expected _no expected value_ _(none)_
    - :520 `toBe` expected `stego` _(expression)_
    - :521 `expect` expected _no expected value_ _(none)_
    - :522 `toBeEnabled` expected _no expected value_ _(none)_
- `the n the encoder grew into is not treated as a change` — e2e/claims.spec.ts:525
    - :528 `toHaveValue` expected `'custom'` _(literal)_
    - :529 `toHaveText` expected `'513'` _(literal)_
    - :536 `expect` expected _no expected value_ _(none)_
    - :537 `toHaveClass` expected `/is-empty/` _(regex)_
    - :538 `toBeEnabled` expected _no expected value_ _(none)_
- `the classifier tells the truth about the adversary` — e2e/claims.spec.ts:548
- `the verdicts match what the platform regex engine says about the printed payloads` — e2e/claims.spec.ts:549
    - :556 `toContainText` expected `'Encode a message first'` _(literal)_
    - :559 `toBe` expected `PHONE` _(expression)_
    - :568 `toHaveLength` expected `3` _(literal)_
    - :576 `expect` expected _no expected value_ _(none)_
- `the stego string passes the same rule the raw ciphertext fails` — e2e/claims.spec.ts:580
    - :594 `expect` expected _no expected value_ _(none)_
    - :595 `toHaveLength` expected `2` _(literal)_
    - :596 `expect` expected _no expected value_ _(none)_
    - :597 `toContainText` expected `'entire product'` _(literal)_
- `a rule sharper than the format flags the stego string, and the page admits it` — e2e/claims.spec.ts:604
    - :622 `expect` expected _no expected value_ _(none)_
    - :623 `toContainText` expected `'honest limit'` _(literal)_
- `resetting restores the format regex and the textbook result` — e2e/claims.spec.ts:626
    - :635 `toBe` expected `PHONE` _(expression)_
    - :636 `toContainText` expected `'both raw encodings dropped'` _(literal)_
- `the pipeline and the cycle walk quote the encode they came from` — e2e/claims.spec.ts:640
- `every pipeline node carries a value the trace also reports` — e2e/claims.spec.ts:641
    - :648 `toBe` expected `stego` _(expression)_
    - :650 `expect` expected _no expected value_ _(none)_
    - :651 `expect` expected _no expected value_ _(none)_
    - :653 `toBe` expected `'—'` _(literal)_
- `the walk draws exactly as many landings as the status line counts` — e2e/claims.spec.ts:657
    - :666 `expect` expected _no expected value_ _(none)_
    - :670 `toBe` expected `steps` _(expression)_
    - :673 `toBe` expected `1` _(literal)_
    - :674 `toBe` expected `steps - 1` _(expression)_
    - :675 `toContainText` expected `'FF1 application'` _(literal)_
- `the highlighted path is the path the string actually walks` — e2e/claims.spec.ts:679
- `the scrubber spans the string, and each step names a real transition` — e2e/claims.spec.ts:680
    - :687 `toBe` expected `String(stego.length)` _(expression)_
    - :688 `toBe` expected `stego.length` _(expression)_
    - :702 `expect` expected _no expected value_ _(none)_
    - :703 `expect` expected _no expected value_ _(none)_
    - :706 `toContainText` expected `'accepting state'` _(literal)_
- `the highlight marks exactly one current state, and only states on the path` — e2e/claims.spec.ts:709
    - :717 `toBe` expected `1` _(literal)_
    - :720 `expect` expected _no expected value_ _(none)_
    - :721 `expect` expected _no expected value_ _(none)_
    - :725 `toContainText` expected `'start state'` _(literal)_
    - :726 `toBe` expected `1` _(literal)_
- `the in-page NIST vectors are the ones the test suite runs` — e2e/claims.spec.ts:730
- `nine rows, none failing, and the unsupported ones say why` — e2e/claims.spec.ts:731
    - :746 `toHaveLength` expected `9` _(literal)_
    - :747 `toEqual` expected `[]` _(expression)_
    - :753 `toBe` expected `row.expected` _(expression)_
    - :755 `toBe` expected `'UNSUPPORTED'` _(literal)_
    - :756 `expect` expected _no expected value_ _(none)_
    - :764 `toHaveLength` expected `3` _(literal)_
    - :766 `toContainText` expected `'${ran} of ${rows.length}'` _(expression)_
    - :767 `toContainText` expected `'crbug.com/533699'` _(literal)_
- `the two sentences about the AES-192 split come from the run-time probe` — e2e/claims.spec.ts:770
    - :776 `toContainText` expected `'6 of the 9 reproduce here'` _(literal)_
    - :777 `toContainText` expected `'depends on your browser'` _(literal)_
    - :779 `toContainText` expected `'6 of the 9 run here'` _(literal)_
    - :781 `toContainText` expected `'the Web Cryptography API allows it'` _(literal)_
- `the FF1 citation names the section SP 800-38G actually puts FF1 in` — e2e/claims.spec.ts:784
    - :789 `toContainText` expected `'SP 800-38G'` _(literal)_
    - :790 `toContainText` expected `'§5.1'` _(literal)_
    - :791 `toContainText` expected `'§5.2'` _(literal)_
- `spot the fake compares uniform language draws with realistic ones` — e2e/claims.spec.ts:795
- `every candidate is a member of the language the page compiled` — e2e/claims.spec.ts:796
    - :803 `expect` expected _no expected value_ _(none)_
    - :810 `toBe` expected `true` _(expression)_
    - :812 `toBe` expected `values.length` _(expression)_
- `the reveal scores against the truth and names a tell for every candidate` — e2e/claims.spec.ts:815
    - :825 `expect` expected _no expected value_ _(none)_
    - :826 `toBe` expected `count` _(expression)_
    - :829 `expect` expected _no expected value_ _(none)_
    - :834 `toEqual` expected `[]` _(expression)_
    - :835 `expect` expected _no expected value_ _(none)_
    - :836 `expect` expected _no expected value_ _(none)_
- `the game declines to invent a corpus for hex, and says why` — e2e/claims.spec.ts:839
    - :842 `toContainText` expected `'Compiled.'` _(literal)_
    - :844 `toContainText` expected `'no single defensible real-world distribution'` _(literal)_
    - :845 `toBe` expected `0` _(literal)_
- `the shareable link carries state and never carries secrets` — e2e/claims.spec.ts:849
- `the fragment restores pattern, n and message in a fresh page` — e2e/claims.spec.ts:850
    - :853 `toContainText` expected `'Compiled.'` _(literal)_
    - :858 `expect` expected _no expected value_ _(none)_
    - :862 `toContainText` expected `'Compiled.'` _(literal)_
    - :863 `toBe` expected `'[0-9a-f]{32}'` _(literal)_
    - :864 `toBe` expected `'shared'` _(literal)_
    - :865 `toBe` expected `'32'` _(literal)_
- `a real passphrase and the salt are provably absent from the URL` — e2e/claims.spec.ts:869
    - :879 `expect` expected _no expected value_ _(none)_
    - :883 `expect` expected _no expected value_ _(none)_
    - :884 `expect` expected _no expected value_ _(none)_
- `out-of-range and unknown fragment fields are ignored, not applied` — e2e/claims.spec.ts:893
    - :895 `toContainText` expected `'Compiled.'` _(literal)_
    - :897 `toBe` expected `PHONE` _(expression)_
    - :898 `toBe` expected `'14'` _(literal)_
    - :900 `toBeHidden` expected _no expected value_ _(none)_
    - :902 `expect` expected _no expected value_ _(none)_
    - :904 `toBe` expected `''` _(literal)_
- `a fragment carrying an uncompilable pattern fails visibly and stays usable` — e2e/claims.spec.ts:907
    - :911 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :912 `toBeDisabled` expected _no expected value_ _(none)_
    - :913 `toBeHidden` expected _no expected value_ _(none)_
    - :917 `toContainText` expected `'Compiled.'` _(literal)_
    - :918 `toBeEnabled` expected _no expected value_ _(none)_
- `the guided path ends where it should` — e2e/claims.spec.ts:922
- `seven steps, and the last one is the honest limitations` — e2e/claims.spec.ts:923
    - :926 `toBeVisible` expected _no expected value_ _(none)_
    - :927 `toBe` expected `'7'` _(literal)_
    - :930 `toBe` expected `String(step)` _(expression)_
    - :933 `toBe` expected `'7'` _(literal)_
    - :934 `toContainText` expected `'Spot the fake'` _(literal)_
    - :935 `toContainText` expected `'honest'` _(literal)_
    - :939 `toBeHidden` expected _no expected value_ _(none)_
- `the hero encoder cannot disagree with the panel below it` — e2e/claims.spec.ts:943
- `one encode, one stego string, shown in both places` — e2e/claims.spec.ts:944
    - :953 `toBe` expected `panel` _(expression)_
    - :954 `toBe` expected `'hi'` _(literal)_
    - :957 `toBe` expected `true` _(expression)_
    - :960 `toHaveText` expected `'Hide a message in a phone number'` _(literal)_
    - :961 `toContainText` expected `'ciphertext in the form of a phone number.'` _(literal)_
    - :963 `toHaveText` expected `'Hide a message in a Base64 block'` _(literal)_
    - :966 `toContainText` expected `'ciphertext in the form of a Base64 block.'` _(literal)_
    - :967 `toMatch` expected `new RegExp('^(?:${await page.inputValue('#pattern')})$')` _(expression)_
    - :970 `toHaveText` expected `'Hide a message in a dotted quad'` _(literal)_
    - :971 `toHaveText` expected `'Seal into dotted quads'` _(literal)_
- `length leakage is shown, not just asserted` — e2e/claims.spec.ts:981
- `a fixed-length preset is one bucket, and the page says it leaks nothing` — e2e/claims.spec.ts:982
    - :986 `toContainText` expected `'leaks nothing about the message size'` _(literal)_
    - :994 `toBe` expected `1` _(literal)_
    - :995 `toBe` expected `'14 characters'` _(literal)_
- `a variable-length pattern separates every size, and the ladder matches closed form` — e2e/claims.spec.ts:998
    - :1003 `toContainText` expected `'Compiled.'` _(literal)_
    - :1004 `toContainText` expected `'distinct wire lengths'` _(literal)_
    - :1016 `toBe` expected `8 * (row.bytes + 1)` _(expression)_
    - :1017 `toBe` expected `String(2 * (row.bytes + 1))` _(expression)_
- `the chosen n is highlighted in the ladder, as it is in the count table` — e2e/claims.spec.ts:1021
    - :1026 `expect` expected _no expected value_ _(none)_
- `the substitution attack runs for real` — e2e/claims.spec.ts:1030
- `no substitution ever returns the message that was sent` — e2e/claims.spec.ts:1031
    - :1040 `toContainText` expected `'None returned your message'` _(literal)_
    - :1045 `toBe` expected `'"hi"'` _(literal)_
- `every substituted string is a genuine member of the language` — e2e/claims.spec.ts:1048
    - :1062 `expect` expected _no expected value_ _(none)_
    - :1064 `toBe` expected `true` _(expression)_
    - :1066 `toBe` expected `original` _(expression)_
- `the three outcomes partition the run, and the totals agree` — e2e/claims.spec.ts:1070
    - :1080 `expect` expected _no expected value_ _(none)_
    - :1086 `toBe` expected `total` _(expression)_
    - :1087 `toBe` expected `60` _(literal)_
- `the measured pass-the-frame rate tracks the closed-form prediction it prints` — e2e/claims.spec.ts:1095
    - :1107 `expect` expected _no expected value_ _(none)_
    - :1112 `expect` expected _no expected value_ _(none)_
    - :1113 `expect` expected _no expected value_ _(none)_
    - :1115 `expect` expected _no expected value_ _(none)_
    - :1121 `toBe` expected `measured` _(expression)_
- `changing the format retires the attack along with the stego string` — e2e/claims.spec.ts:1124
    - :1131 `toHaveText` expected `'—'` _(literal)_
    - :1134 `toContainText` expected `'Compiled.'` _(literal)_
    - :1135 `toHaveText` expected `'—'` _(literal)_
    - :1136 `toContainText` expected `'Nothing substituted yet'` _(literal)_
- `the authenticated mode does what the limitations say is missing` — e2e/claims.spec.ts:1146
    - :1151 `toContainText` expected `'Compiled.'` _(literal)_
    - :1157 `toContainText` expected `'Sealed at counter'` _(literal)_
- `the budget table matches the arithmetic, and refuses what it says it refuses` — e2e/claims.spec.ts:1161
    - :1168 `toHaveLength` expected `4` _(literal)_
    - :1177 `toBe` expected `'${expected} bytes'` _(expression)_
    - :1178 `toBe` expected `'does not fit'` _(literal)_
- `a phone number is refused, and the refusal shows the arithmetic` — e2e/claims.spec.ts:1183
    - :1189 `toContainText` expected `'does not fit'` _(literal)_
    - :1190 `toContainText` expected `'4 whole bytes'` _(literal)_
    - :1191 `toHaveClass` expected `/is-empty/` _(regex)_
- `the sealed string is a member of the language, and nothing travels with it` — e2e/claims.spec.ts:1194
    - :1199 `toBe` expected `true` _(expression)_
    - :1201 `toContainText` expected `'Nothing travels beside it'` _(literal)_
    - :1202 `expect` expected _no expected value_ _(none)_
- `the wire length is constant across message sizes — the length leak is closed` — e2e/claims.spec.ts:1205
    - :1213 `toBe` expected `1` _(literal)_
- `n is never grown — an over-long message is refused, not accommodated` — e2e/claims.spec.ts:1216
    - :1222 `toContainText` expected `'leaves room for'` _(literal)_
    - :1223 `toBe` expected `'64'` _(literal)_
- `the receiver resynchronises without being told the counter` — e2e/claims.spec.ts:1226
    - :1229 `toContainText` expected `'Compiled.'` _(literal)_
    - :1237 `toContainText` expected `'Opened "gap"'` _(literal)_
    - :1238 `toContainText` expected `'found counter 6'` _(literal)_
    - :1239 `toContainText` expected `'without being told'` _(literal)_
- `the substitution attack that beats the unauthenticated mode is refused outright` — e2e/claims.spec.ts:1247
    - :1261 `expect` expected _no expected value_ _(none)_
    - :1267 `toContainText` expected `'60 substitutions, 0 accepted'` _(literal)_
    - :1268 `toContainText` expected `'one in 2^128'` _(literal)_
- `the page does not claim the branchless ranking is constant-time` — e2e/claims.spec.ts:1271
    - :1274 `expect` expected _no expected value_ _(none)_
    - :1275 `expect` expected _no expected value_ _(none)_
    - :1276 `expect` expected _no expected value_ _(none)_
- `the key exchange derives a shared root without sending one` — e2e/claims.spec.ts:1287
- `two different public keys, one identical root` — e2e/claims.spec.ts:1288
    - :1300 `toEqual` expected `['Alice', 'Bob']` _(expression)_
    - :1302 `toBe` expected `rows[1].pub` _(expression)_
    - :1304 `toBe` expected `rows[1].root` _(expression)_
    - :1305 `toBe` expected `rows[0].pub` _(expression)_
    - :1306 `toContainText` expected `'nothing secret crossed the channel'` _(literal)_
    - :1308 `toContainText` expected `'its own private key'` _(literal)_
- `a fresh exchange gives a fresh root every time` — e2e/claims.spec.ts:1311
    - :1321 `toBe` expected `3` _(literal)_
- `the page does not claim the exchange is authenticated` — e2e/claims.spec.ts:1324
    - :1327 `expect` expected _no expected value_ _(none)_
    - :1328 `expect` expected _no expected value_ _(none)_
    - :1329 `expect` expected _no expected value_ _(none)_
- `fragments carry what one string cannot` — e2e/claims.spec.ts:1333
- `a phone number carries an authenticated message once it is fragmented` — e2e/claims.spec.ts:1334
    - :1343 `toContainText` expected `'does not fit'` _(literal)_
    - :1352 `toBe` expected `PHONE` _(expression)_
    - :1354 `expect` expected _no expected value_ _(none)_
    - :1356 `toBe` expected `true` _(expression)_
    - :1357 `toBe` expected `wire.length` _(expression)_
    - :1361 `toContainText` expected `'"meet me at six"'` _(literal)_
- `the plan states a fragment count the seal then produces` — e2e/claims.spec.ts:1364
    - :1370 `toHaveText` expected `plan` _(expression)_
    - :1372 `toHaveText` expected `plan` _(expression)_
    - :1374 `expect` expected _no expected value_ _(none)_
    - :1379 `toHaveLength` expected `Number(planned![1])` _(expression)_
    - :1381 `toHaveText` expected `'Seal into phone numbers'` _(literal)_
    - :1382 `toContainText` expected _no expected value_ _(none)_
    - :1388 `toHaveText` expected `'Seal into Base64 blocks'` _(literal)_
    - :1389 `toHaveText` expected `'Nothing sealed yet.'` _(literal)_
    - :1390 `toContainText` expected `'the old fragments were removed'` _(literal)_
    - :1391 `toContainText` expected `'the old fragments were removed'` _(literal)_
    - :1392 `toContainText` expected `'A long message becomes several strings in a row'` _(literal)_
    - :1394 `toHaveText` expected `'Seal something first.'` _(literal)_
    - :1397 `expect` expected _no expected value_ _(none)_
    - :1400 `toHaveLength` expected `1` _(literal)_
    - :1401 `toContainText` expected `'This message fits in a Base64 block'` _(literal)_
    - :1405 `toContainText` expected `'1 string, one tag over all of them'` _(literal)_
- `tampering with one fragment fails the whole message` — e2e/claims.spec.ts:1408
    - :1415 `toContainText` expected `'refused'` _(literal)_
    - :1416 `toContainText` expected `'tampering with any single piece fails all of it'` _(literal)_
- `freshness is separate from authenticity` — e2e/claims.spec.ts:1420
- `the same strings open once, then are refused as a replay` — e2e/claims.spec.ts:1421
    - :1429 `toContainText` expected `'"once only"'` _(literal)_
    - :1430 `toContainText` expected `'Highest accepted: 0'` _(literal)_
    - :1435 `toContainText` expected `'Authentication failed'` _(literal)_
- `the refusal is the same message a forgery gets — no replay oracle` — e2e/claims.spec.ts:1438
    - :1455 `toContainText` expected `'Compiled.'` _(literal)_
    - :1457 `toContainText` expected `'Compiled.'` _(literal)_
    - :1458 `expect` expected _no expected value_ _(none)_
    - :1459 `toMatch` expected `/replay|counter \d+|already/i` _(regex)_
- `resetting the window makes the same strings acceptable again` — e2e/claims.spec.ts:1462
    - :1471 `toContainText` expected `'Authentication failed'` _(literal)_
    - :1476 `toContainText` expected `'"again please"'` _(literal)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (15000 bytes)
- `scripts/challenge-mutations.mjs` (10270 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 52708 bytes):

```markdown
**Format-Transforming Encryption via regex-ranked steganography.** A regular expression is
compiled to a minimal DFA, the DFA's length-n language slice is counted exactly, and real
AES-CTR ciphertext is enciphered into that slice with FF1 (NIST SP 800-38G) plus cycle-walking,
then unranked back into a string the regular expression accepts.

Live: <https://systemslibrarian.github.io/crypto-lab-fte/> · Source: <https://github.com/systemslibrarian/crypto-lab-fte>

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-fte/blob/HEAD/README.md

---

## Covert Channel Studio

- **slug**: `crypto-lab-covert-channel-studio`
- **repo**: https://github.com/systemslibrarian/crypto-lab-covert-channel-studio
- **live**: https://systemslibrarian.github.io/crypto-lab-covert-channel-studio/
- **commit_sha**: `99bff8ccd6a6c6cd50fab0565e23a50d9c14bc7f` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: STEGANOGRAPHY | ATTACKS  ·  **level**: advanced  ·  **--accent**: #2dd4bf
- **MISSING FIELDS**: claims, verification

**Name (H1)**: Covert Channel Studio  — _read from index.html_

**Subtitle**: Hidden communication in protocols, timing & media  — _read from index.html_

**Description**: See how covert channels work, how they differ from ordinary tunneling and steganography, and, just as importantly, how defenders detect them, in a simulation that runs entirely in your browser.  — _read from index.html_

**Why it matters**: Hidden information does not always live in a packet payload. It can live in a field value, in an ordering, in a protocol’s structure, or simply in when something happens. Hiding content is not the same as hiding the existence or purpose of communication.  — _read from index.html_

**Card copy**: The same bits sent eleven hidden ways, from DNS labels and ICMP echoes to timing gaps, packet order and cache lines, each scored by a cited detector. A warden then closes several while their anomaly score falls, leaving no record.

**Chips**: Storage & Timing · Protocol Hopping · Flush+Reload · Active Warden

**Implements**: N/A

**Attacks shown**: Cache timing `js/content/atlas.js:308`, Frequency analysis `js/content/references.js:123`, Side-channel (unspecified) `js/content/atlas.js:305`, Timing side-channel `js/content/quiz.js:265`

**References**: AES, LMS, Pairing, RSA, SHA-256, Shamir secret sharing

**Standards body**: _none_

**Implementation**: N/A (model or attack)

**Spec citations, exactly as written**:

- `10.1007/10719724_5` — first seen README.md:288 (2×)
- `10.1145/1030083.1030108` — first seen README.md:284 (3×)
- `10.1145/1315245.1315284` — first seen README.md:285 (2×)
- `10.1145/2684195` — first seen README.md:283 (3×)
- `10.1145/3339252.3341477` — first seen README.md:287 (2×)
- `10.1145/362375.362389` — first seen README.md:282 (2×)
- `10.1145/3729165` — first seen js/content/atlas.js:45 (1×)
- `10.48550/arxiv.1306.2252` — first seen README.md:289 (2×)
- `arXiv:1406.2901` — first seen js/content/atlas.js:43 (1×)
- `doi.org/10.1007/10719724_5` — first seen README.md:288 (2×)
- `doi.org/10.1145/1030083.1030108` — first seen README.md:284 (2×)
- `doi.org/10.1145/1315245.1315284` — first seen README.md:285 (2×)
- `doi.org/10.1145/2684195` — first seen README.md:283 (2×)
- `doi.org/10.1145/3339252.3341477` — first seen README.md:287 (2×)
- `doi.org/10.1145/362375.362389` — first seen README.md:282 (2×)
- `doi.org/10.48550/arxiv.1306.2252` — first seen README.md:289 (2×)
- `RFC 2606` — first seen README.md:175 (2×)
- `RFC 4648` — first seen js/channels/dns.js:27 (1×)
- `RFC 5508` — first seen js/channels/icmp.js:24 (3×)
- `RFC 5737` — first seen README.md:186 (5×)
- `RFC 6761` — first seen js/channels/dns.js:7 (1×)
- `RFC 792` — first seen js/channels/icmp.js:5 (2×)

**README — Limitations**:

```text
Be honest about what this is:

- **It is a simulation.** Real networks add noise, middleboxes, retransmission, and adversarial monitoring that no browser demo reproduces.
- **Simple statistics are indicators, not verdicts.** The detection console uses entropy, frequency, and regularity measures as teaching instruments. Real detection pipelines combine many signals, baselines, and context; a lit indicator here means "worth a look," never "proven covert channel."
- **Toy messages only.** The 24-byte cap keeps every example small enough to trace bit-by-bit; nothing here says anything about real-world channel capacity.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (1 file(s)):

- `docs/evidence/student-challenge-mutations.json` (182670 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 32178 bytes):

```markdown
> Hidden communication in protocols, timing, and media.

Covert Channel Studio is a polished, browser-based **educational security lab** — part of the [**Crypto-Lab**](https://github.com/systemslibrarian/crypto-lab) collection of browser-based cryptography and security exhibits. It teaches how covert channels work, how they differ from ordinary tunneling and steganography, and — just as importantly — how defenders detect them. Everything in the lab is a **100% client-side simulation**: every packet, DNS query, resolver, and timing event is a plain JavaScript object rendered in your browser. Nothing ever touches a real network.
```

Full README: https://github.com/systemslibrarian/crypto-lab-covert-channel-studio/blob/HEAD/README.md

---

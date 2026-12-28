# Crypto Lab audit corpus — PRIVACY

Generated 2026-12-28T21:25:03.834Z from 12 lab record(s).

Every finding must cite **commit_sha + lab slug + field**. A field printed as
`MISSING` was not found by the generator; it is not a claim that the lab lacks it.

---
## Patron Shield

- **slug**: `crypto-lab-patron-shield`
- **repo**: https://github.com/systemslibrarian/crypto-lab-patron-shield
- **live**: https://systemslibrarian.github.io/crypto-lab-patron-shield/
- **commit_sha**: `ccc73f406e8eac954d088a3529e2e11e2d8738bc` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PRIVACY  ·  **level**: advanced  ·  **--accent**: var(--color-teal)
- **MISSING FIELDS**: verification

**Name (H1)**: Patron Shield  — _read from index.html_

**Subtitle**: 2-Server IT-PIR · Chor et al. 1995  — _read from index.html_

**Description**: Retrieve one book from a catalog by sending each of two servers a random XOR mask that differ in exactly one bit, then XOR the replies to rebuild the record neither server could identify.  — _read from index.html_

**Why it matters**: Every catalog search you run can be logged, exposing your medical, political, and personal reading interests. Information-theoretic PIR hides which record you fetched with no assumptions about server compute — provably private as long as the two servers never collude.  — _read from index.html_

**Card copy**: Look up a library catalog record without any single server learning which one you wanted: information-theoretic private information retrieval, linking library ethics to a mathematical guarantee.

**Chips**: IT-PIR · XOR Secret Sharing · Chor et al. 1995

**Implements**: Private information retrieval `src/pir.ts:256`

**Attacks shown**: _none derived_

**References**: AES, AES-CTR, Private set intersection, Shamir secret sharing, Simon

**Standards body**: _none_

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1109/focs.2004.44` — first seen README.md:169 (2×)
- `10.1109/jproc.2026.3716615` — first seen README.md:170 (2×)
- `10.1109/sfcs.1995.492461` — first seen README.md:166 (3×)
- `10.1109/sp.2007.23` — first seen README.md:167 (2×)
- `10.1109/sp54263.2024.00095` — first seen README.md:168 (2×)
- `doi.org/10.1109/focs.2004.44` — first seen README.md:169 (2×)
- `doi.org/10.1109/jproc.2026.3716615` — first seen README.md:170 (2×)
- `doi.org/10.1109/sfcs.1995.492461` — first seen README.md:166 (2×)
- `doi.org/10.1109/sp.2007.23` — first seen README.md:167 (2×)
- `doi.org/10.1109/sp54263.2024.00095` — first seen README.md:168 (2×)

**Stated limitations (page)**:

- _(scope-note, index.html)_ Scoped precisely: from its own mask, either server learns zero information about which record you requested. It does not hide that a query happened, who asked, when, how often, or the response size — those are transport and identity problems this protocol does not address.
- _(scope-note, index.html)_ These three figures count query bits only — what the client sends. Each server still returns a record-sized response, so the total bytes on the wire are the two queries plus two responses; in the matrix scheme each server returns one parity per row, so the responses grow with √N as well. PIR shrinks the query, not the reply.

**README — What Can Go Wrong**:

```text
- **Server collusion breaks everything:** if the two servers share their query masks, XORing them (`S ⊕ S′ = {i}`) reveals the requested index — exactly the attack the demo lets you trigger.
- **Metadata is not protected:** two-server IT-PIR hides the index, not the query timing, frequency, size, IP address, or the fact that a query happened at all.
- **O(n) communication:** each query touches the entire database, so naive IT-PIR does not scale to large catalogs without further engineering (e.g. RAID-PIR-style optimizations).
- **Sampler quality matters:** the privacy proof assumes a fresh, uniformly random mask. The browser uses Web Crypto's cryptographically strong generator, but that API does not prove a physical information-theoretic entropy lower bound for a particular device. A biased, predictable, or compromised sampler weakens or destroys the guarantee.
- **Scope is the lookup only:** it protects the catalog query, not any downstream borrowing transaction or logs the surrounding application keeps outside the protocol.
```

**Claims tested** (e2e/claims.spec.ts, 30 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:41
    - :41 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:54
    - :54 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:62
    - :62 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:117
    - :117 `toHaveClass` expected `/selected/` _(regex)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:122
    - :122 `toHaveClass` expected `/phase-visible/, { timeout: 30_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:123
    - :123 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:124
    - :124 `toBeEnabled` expected `{ timeout: 30_000 }` _(expression)_
- `nothing runs until a book is chosen` — e2e/claims.spec.ts:134
    - :137 `toBeDisabled` expected _no expected value_ _(none)_
    - :138 `toHaveAttribute` expected `'aria-disabled', 'true'` _(expression)_
    - :139 `toHaveText` expected _no expected value_ _(none)_
    - :142 `toHaveClass` expected `/phase-visible/` _(regex)_
    - :144 `toHaveClass` expected `/phase-hidden/` _(regex)_
    - :146 `toBeHidden` expected _no expected value_ _(none)_
    - :150 `toHaveClass` expected `/phase-hidden/` _(regex)_
- `selecting a book names it and arms the query` — e2e/claims.spec.ts:153
    - :156 `toHaveLength` expected `DB_SIZE` _(expression)_
    - :161 `expect` expected _no expected value_ _(none)_
    - :162 `expect` expected _no expected value_ _(none)_
    - :163 `toBeEnabled` expected _no expected value_ _(none)_
    - :164 `toHaveAttribute` expected `'aria-disabled', 'false'` _(expression)_
    - :165 `toHaveCount` expected `1` _(literal)_
    - :168 `toBe` expected `encodeURIComponent(titles[5])` _(expression)_
    - :172 `toHaveCount` expected `1` _(literal)_
    - :173 `expect` expected _no expected value_ _(none)_
    - :174 `toBe` expected `encodeURIComponent(titles[2])` _(expression)_
- `the query button exposes the same disabled state to every user` — e2e/claims.spec.ts:177
    - :184 `toBeDisabled` expected _no expected value_ _(none)_
    - :185 `toHaveAttribute` expected `'aria-disabled', 'true'` _(expression)_
    - :187 `toHaveClass` expected `/phase-visible/, { timeout: 30_000 }` _(expression)_
    - :188 `toBeEnabled` expected `{ timeout: 30_000 }` _(expression)_
    - :189 `toHaveAttribute` expected `'aria-disabled', 'false'` _(expression)_
- `the two masks differ in exactly the bit the page says they do` — e2e/claims.spec.ts:192
    - :203 `toBe` expected `target` _(expression)_
    - :204 `toBe` expected `1 << differing` _(expression)_
    - :205 `expect` expected _no expected value_ _(none)_
    - :206 `expect` expected _no expected value_ _(none)_
    - :214 `toHaveCount` expected `DB_SIZE` _(expression)_
    - :216 `toHaveClass` expected _no expected value_ _(none)_
    - :221 `toHaveCount` expected `1` _(literal)_
    - :222 `toHaveClass` expected `/bit-highlight/` _(regex)_
    - :226 `toBe` expected _no expected value_ _(none)_
- `the reconstruction hex is the XOR of the two responses, and it is the title` — e2e/claims.spec.ts:231
    - :244 `expect` expected _no expected value_ _(none)_
    - :245 `toBe` expected `r1.length` _(expression)_
    - :246 `toBe` expected `r1.length` _(expression)_
    - :249 `expect` expected _no expected value_ _(none)_
    - :255 `toEqual` expected `r1` _(expression)_
    - :256 `toEqual` expected `r2` _(expression)_
    - :269 `toEqual` expected _no expected value_ _(none)_
    - :272 `toEqual` expected `setBits(await hexValue(page, 'mask-s2-hex'), DB_SIZE)` _(expression)_
    - :273 `toEqual` expected _no expected value_ _(none)_
    - :276 `toEqual` expected _no expected value_ _(none)_
    - :283 `expect` expected _no expected value_ _(none)_
    - :288 `toBe` expected `expectedTitle` _(expression)_
    - :289 `toBe` expected `expectedTitle` _(expression)_
    - :293 `toBeVisible` expected _no expected value_ _(none)_
    - :294 `toBe` expected `CORRECT_BADGE` _(expression)_
    - :295 `expect` expected _no expected value_ _(none)_
    - :296 `expect` expected _no expected value_ _(none)_
- `the download claim matches the number of responses the page shows` — e2e/claims.spec.ts:299
    - :312 `expect` expected _no expected value_ _(none)_
    - :315 `toBe` expected `2` _(literal)_
    - :316 `toHaveLength` expected `DB_SIZE` _(expression)_
    - :319 `expect` expected _no expected value_ _(none)_
    - :322 `expect` expected _no expected value_ _(none)_
    - :325 `toBe` expected `CORRECT_BADGE` _(expression)_
    - :326 `expect` expected _no expected value_ _(none)_
- `the cancellation grid survives exactly the requested record` — e2e/claims.spec.ts:329
    - :343 `toHaveCount` expected `union.length` _(expression)_
    - :349 `toBe` expected `'db[${idx}]'` _(expression)_
    - :354 `toBe` expected _no expected value_ _(none)_
    - :357 `toBe` expected _no expected value_ _(none)_
    - :364 `toBe` expected `'✓ keeps'` _(literal)_
    - :365 `toBe` expected `target` _(expression)_
    - :367 `toBe` expected `'✕ cancels'` _(literal)_
    - :370 `toBe` expected `1` _(literal)_
    - :371 `toBe` expected `String(target)` _(expression)_
    - :374 `expect` expected _no expected value_ _(none)_
- `the privacy counters add up to the index lists beside them` — e2e/claims.spec.ts:379
    - :395 `toEqual` expected _no expected value_ _(none)_
    - :401 `expect` expected _no expected value_ _(none)_
    - :402 `toBe` expected `listed.length` _(expression)_
    - :403 `toBe` expected `DB_SIZE` _(expression)_
    - :404 `expect` expected _no expected value_ _(none)_
    - :412 `toEqual` expected `[target]` _(expression)_
    - :416 `toEqual` expected `b1` _(expression)_
    - :418 `toEqual` expected `b2` _(expression)_
- `every book in the catalog is retrieved correctly` — e2e/claims.spec.ts:421
    - :430 `toBe` expected `titles[i]` _(expression)_
    - :431 `toBe` expected _no expected value_ _(none)_
    - :434 `toBe` expected `i` _(expression)_
    - :437 `toBe` expected `1 << i` _(expression)_
- `Run again redraws the mask but recovers the same book` — e2e/claims.spec.ts:441
    - :451 `toHaveClass` expected `/phase-visible/, { timeout: 30_000 }` _(expression)_
    - :452 `toBeEnabled` expected `{ timeout: 30_000 }` _(expression)_
    - :455 `toBe` expected `titles[7]` _(expression)_
    - :456 `toBe` expected _no expected value_ _(none)_
    - :460 `expect` expected _no expected value_ _(none)_
- `the collusion attack recovers exactly the book that was requested` — e2e/claims.spec.ts:468
    - :478 `toBeHidden` expected _no expected value_ _(none)_
    - :479 `toHaveAttribute` expected `'aria-expanded', 'false'` _(expression)_
    - :482 `toBeVisible` expected _no expected value_ _(none)_
    - :483 `toHaveAttribute` expected `'aria-expanded', 'true'` _(expression)_
    - :484 `toBe` expected `'Servers colluded — query exposed'` _(literal)_
    - :487 `toBe` expected `s1` _(expression)_
    - :488 `toBe` expected `s2` _(expression)_
    - :490 `toBe` expected `s1 ^ s2` _(expression)_
    - :491 `toBe` expected `0` _(literal)_
    - :494 `toBe` expected `target` _(expression)_
    - :497 `toBe` expected `'[${target}]'` _(expression)_
    - :498 `toBe` expected `'"${titles[target]}"'` _(expression)_
    - :499 `toBe` expected `'(unknown)'` _(literal)_
    - :503 `toBeHidden` expected _no expected value_ _(none)_
    - :504 `toHaveAttribute` expected `'aria-expanded', 'false'` _(expression)_
    - :505 `toBe` expected `'Simulate the servers colluding →'` _(literal)_
- `a new run retires the previous collusion result instead of leaving it up` — e2e/claims.spec.ts:508
    - :516 `toBe` expected `'"${titles[0]}"'` _(expression)_
    - :521 `toBeHidden` expected _no expected value_ _(none)_
    - :522 `toHaveAttribute` expected `'aria-expanded', 'false'` _(expression)_
    - :525 `toBe` expected `'"${titles[5]}"'` _(expression)_
    - :526 `toBe` expected `'[5]'` _(literal)_
- `choosing a different book clears the finished run` — e2e/claims.spec.ts:529
    - :534 `toHaveClass` expected `/phase-visible/` _(regex)_
    - :537 `toHaveClass` expected `/phase-hidden/` _(regex)_
    - :538 `toHaveClass` expected `/phase-hidden/` _(regex)_
    - :539 `toHaveClass` expected `/phase-visible/` _(regex)_
    - :540 `expect` expected _no expected value_ _(none)_
    - :541 `toHaveText` expected `'??'` _(literal)_
    - :542 `expect` expected _no expected value_ _(none)_
    - :543 `expect` expected _no expected value_ _(none)_
    - :544 `expect` expected _no expected value_ _(none)_
    - :545 `expect` expected _no expected value_ _(none)_
    - :547 `toHaveText` expected `'Project Hail Mary'` _(literal)_
    - :548 `toBeVisible` expected _no expected value_ _(none)_
- `Query a different book clears the selection and returns keyboard focus to the catalog` — e2e/claims.spec.ts:551
    - :559 `toHaveClass` expected `/phase-visible/` _(regex)_
    - :560 `toHaveCount` expected `0` _(literal)_
    - :561 `toHaveText` expected _no expected value_ _(none)_
    - :564 `toHaveText` expected `'[select a book above]'` _(literal)_
    - :565 `toBeDisabled` expected _no expected value_ _(none)_
    - :566 `toHaveAttribute` expected `'aria-disabled', 'true'` _(expression)_
    - :567 `expect` expected _no expected value_ _(none)_
    - :571 `toHaveClass` expected `/phase-hidden/` _(regex)_
- `the √N column mask can address every record, at every slider position` — e2e/claims.spec.ts:576
    - :594 `toBe` expected `n` _(expression)_
    - :595 `toBe` expected `n` _(expression)_
    - :598 `expect` expected _no expected value_ _(none)_
    - :600 `expect` expected _no expected value_ _(none)_
    - :608 `expect` expected _no expected value_ _(none)_
    - :616 `toBe` expected _no expected value_ _(none)_
    - :622 `expect` expected _no expected value_ _(none)_
    - :626 `expect` expected _no expected value_ _(none)_
    - :629 `expect` expected _no expected value_ _(none)_
    - :638 `toBe` expected `3` _(literal)_
    - :639 `expect` expected _no expected value_ _(none)_
    - :647 `expect` expected _no expected value_ _(none)_
    - :648 `expect` expected _no expected value_ _(none)_
- `the naive / PIR toggle shows exactly one panel` — e2e/claims.spec.ts:651
    - :655 `expect` expected _no expected value_ _(none)_
    - :656 `expect` expected _no expected value_ _(none)_
    - :658 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :659 `toBeVisible` expected _no expected value_ _(none)_
    - :660 `toBeHidden` expected _no expected value_ _(none)_
    - :663 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :664 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :665 `toBeVisible` expected _no expected value_ _(none)_
    - :666 `toBeHidden` expected _no expected value_ _(none)_
    - :669 `toBeVisible` expected _no expected value_ _(none)_
    - :670 `toBeHidden` expected _no expected value_ _(none)_
- `the catalog toggle shows the count it claims to show` — e2e/claims.spec.ts:673
    - :680 `expect` expected _no expected value_ _(none)_
    - :681 `toHaveCount` expected `Number(m![1])` _(expression)_
    - :685 `toHaveCount` expected `total` _(expression)_
    - :686 `toBe` expected `'Show ${m![1]} of ${total}'` _(expression)_
    - :689 `toHaveCount` expected `Number(m![1])` _(expression)_
- `a book can be chosen and queried from the keyboard alone` — e2e/claims.spec.ts:692
    - :699 `toHaveClass` expected `/selected/` _(regex)_
    - :703 `toHaveClass` expected `/phase-visible/, { timeout: 30_000 }` _(expression)_
    - :707 `toHaveText` expected `titles[4], { timeout: 30_000 }` _(expression)_
- `the skip link lands on the main region it names` — e2e/claims.spec.ts:712
    - :716 `toMatch` expected `/^#.+/` _(regex)_
    - :723 `toHaveCount` expected `1` _(literal)_
    - :728 `expect` expected _no expected value_ _(none)_
    - :731 `toBe` expected `targetId` _(expression)_
    - :732 `toContainText` expected `'Library Catalog'` _(literal)_
- `the page links to the repository it actually lives in` — e2e/claims.spec.ts:735
    - :740 `expect` expected _no expected value_ _(none)_
    - :742 `expect` expected _no expected value_ _(none)_
- `the visualizer says the servers are simulated in this one browser` — e2e/claims.spec.ts:748
    - :751 `expect` expected _no expected value_ _(none)_
    - :752 `expect` expected _no expected value_ _(none)_
    - :753 `expect` expected _no expected value_ _(none)_
- `privacy is scoped to the index, and correctness is not claimed from it` — e2e/claims.spec.ts:756
    - :765 `expect` expected _no expected value_ _(none)_
    - :767 `expect` expected _no expected value_ _(none)_
    - :773 `expect` expected _no expected value_ _(none)_
    - :774 `expect` expected _no expected value_ _(none)_
    - :776 `expect` expected _no expected value_ _(none)_
    - :782 `expect` expected _no expected value_ _(none)_
    - :783 `expect` expected _no expected value_ _(none)_
    - :784 `expect` expected _no expected value_ _(none)_
    - :785 `expect` expected _no expected value_ _(none)_
    - :787 `toMatch` expected _no expected value_ _(none)_
- `the query-space figure is computed from the database size, not hardcoded` — e2e/claims.spec.ts:792
    - :798 `toBe` expected `DB_SIZE` _(expression)_
    - :799 `toBe` expected `2 ** DB_SIZE` _(expression)_

**Mutation records** (3 file(s)):

- `docs/evidence/student-challenge-mutations.json` (27546 bytes)
- `mutation-evidence.json` (7656 bytes)
- `scripts/claim-mutations.mjs` (6803 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 16736 bytes):

```markdown
## What It Is

This project is a browser demo of Two-Server Information-Theoretic Private Information Retrieval (IT-PIR), implemented from the Chor et al. (1995) protocol shown in the app and code. It demonstrates how a user can retrieve one catalog entry without revealing which entry was requested to either server. The problem it solves is query privacy for database lookups, especially in library-search settings where search logs expose sensitive interests. The security model is two-server, non-colluding, information-theoretic privacy rather than computational hardness. The final Challenge lets students write a Python distinguisher and measure uniform, biased-randomness and colluding-server games.
```

Full README: https://github.com/systemslibrarian/crypto-lab-patron-shield/blob/HEAD/README.md

---

## Oblivious Shelf

- **slug**: `crypto-lab-oblivious-shelf`
- **repo**: https://github.com/systemslibrarian/crypto-lab-oblivious-shelf
- **live**: https://systemslibrarian.github.io/crypto-lab-oblivious-shelf/
- **commit_sha**: `6344ee393386c8c8eb4ece14cd25d47c4726bc5b` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PRIVACY  ·  **level**: advanced  ·  **--accent**: #c8a96e
- **MISSING FIELDS**: verification

**Name (H1)**: Oblivious Shelf  — _read from src/main.ts_

**Subtitle**: IT-PIR · Chor–Goldreich–Kushilevitz–Sudan 1995  — _read from src/main.ts_

**Description**: Fetch one bit of a library catalog record — its checked-out flag — by sending XOR-based queries to two non-colluding servers, watching each server stay blind to which book you requested.  — _read from src/main.ts_

**Why it matters**: What you read, search, or look up is sensitive metadata. Within its protocol assumptions, IT-PIR hides the requested index from either server without relying on a computational hardness assumption.  — _read from src/main.ts_

**Card copy**: Retrieve one catalog bit with two-server XOR PIR, then run a bounded 2-out-of-5 GF(8) robustness lesson with missing, dishonest, stale, colluding and exceeded-bound cases.

**Chips**: XOR PIR · Chor et al. 1995 · 2-Server PIR · Robust PIR · Privacy Audit

**Implements**: Private information retrieval `src/pir.ts:160`

**Attacks shown**: _none derived_

**References**: Diffie-Hellman, LWE, Private set intersection, Shamir secret sharing

**Standards body**: _none_

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/s00145-007-0424-2` — first seen README.md:89 (2×)
- `10.1109/JPROC.2026.3716615` — first seen README.md:95 (2×)
- `10.1109/SP.2007.23` — first seen README.md:90 (2×)
- `10.1109/SP54263.2024.00095` — first seen README.md:93 (2×)
- `10.1145/2746539.2746546` — first seen README.md:94 (2×)
- `10.1145/293347.293350` — first seen README.md:88 (2×)
- `10.1145/359168.359176` — first seen README.md:54 (4×)
- `10.4230/LIPIcs.ITC.2025.8` — first seen README.md:92 (2×)
- `doi.org/10.1007/s00145-007-0424-2` — first seen README.md:89 (2×)
- `doi.org/10.1109/JPROC.2026.3716615` — first seen README.md:95 (2×)
- `doi.org/10.1109/SP.2007.23` — first seen README.md:90 (2×)
- `doi.org/10.1109/SP54263.2024.00095` — first seen README.md:93 (2×)
- `doi.org/10.1145/2746539.2746546` — first seen README.md:94 (2×)
- `doi.org/10.1145/293347.293350` — first seen README.md:88 (2×)
- `doi.org/10.1145/359168.359176` — first seen README.md:91 (2×)
- `doi.org/10.4230/LIPIcs.ITC.2025.8` — first seen README.md:92 (2×)
- `ePrint 2026/1959` — first seen src/main.ts:438 (1×)
- `eprint.iacr.org/2026/1959` — first seen README.md:56 (2×)

**Stated limitations (page)**:

- _(limitation, src/main.ts)_ Query only, not borrowing. IT-PIR protects the catalog lookup. It does not protect the physical act of borrowing a book, requesting an interlibrary loan, or checking out a physical item — those transactions leave records by necessity. Non-collusion is a real assumption. If both servers are operated by the same institution, share infrastructure, or are jointly subpoenaed, the guarantee collapses immediately. The scheme requires genuinely independent and adversarially separated servers. O(n) communication is expensive. For a catalog of one million entries, each query requires transmitting one million bits to each server. Practical deployment at scale requires systems engineering (e.g., RAID-PIR) beyond this basic scheme. Metadata is not protected. IT-PIR hides the queried index, not the fact that a query occurred, its timing, its frequency, the patron's IP address, or traffic patterns. Traffic analysis can correlate repeated queries from the same network over time.
- _(limitation, src/robust-ui.ts)_ Privacy, availability and answer correctness are different properties. Correcting a bad answer does not undo query collusion, and hiding a target does not authenticate a reply. Agreement is not provenance. There is no signature, MAC, external database commitment or freshness proof. Enough replicas agreeing on stale data can return stale data. The threshold is a guarantee, not a detector. Beyond 2b+u ≤ 3, this decoder may refuse, recover by luck, or accept a wrong line; the pinned exceeded-bound preset demonstrates the last outcome. This is the linear unit-vector/Shamir warmup. It is a bounded teaching adaptation of Beimel–Stahl's sharing and Reed–Solomon robustness principles, not their sublinear Theorem 5.2 construction, Goldberg's full 2007 protocol, Percy++ or production PIR. Operational metadata remains visible. The server count, catalog size, query occurrence, timing, source address and client identity are outside this protocol. Primary sources: Beimel and Stahl, §§2.2, 2.3.1, 5–6; Goldberg 2007, §§1–3; Shamir 1979.

**README — What Can Go Wrong**:

```text
- **Server collusion:** if both servers share logs or are controlled by the same party, the guarantee fails — the scheme provides no protection against a colluding pair.
- **Dishonest or stale robust replicas:** Robust Shelf corrects only within `2b + u <= 3`. A server's self-reported digest would not authenticate its answer, and enough replicas agreeing on stale or false data can make the client accept it.
- **Query linkage:** repeated queries from the same IP for the same item are not protected by PIR alone; traffic analysis can correlate queries over time.
- **O(n) communication in the basic XOR scheme:** the construction this demo runs sends an n-bit subset indicator to each server, so a catalog of 1 million items costs 1 million bits per server per query. This is a property of the simplest scheme, not of 2-server IT-PIR in general — Chor et al.'s same paper gives a 2-server scheme with O(n^(1/3)) communication — but practical deployment still needs the engineering in systems like RAID-PIR.
- **Implementation bugs in subset generation:** if the random subset S is not uniformly distributed, the privacy proof breaks. Use a cryptographically secure PRNG.
- **Metadata leakage:** PIR protects the index, not the fact that a query occurred, its timing, its size, or the patron's identity.
```

**Claims tested** (e2e/claims.spec.ts, 19 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:37
    - :37 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:50
    - :50 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:62
    - :62 `toHaveAttribute` expected `'aria-busy', 'false', {` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:65
    - :65 `toHaveCount` expected `8, { timeout: 15_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:87
    - :87 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:93
    - :93 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:108
    - :108 `expect` expected _no expected value_ _(none)_
- `before any selection the demo is inert and says so` — e2e/claims.spec.ts:126
    - :129 `toBeDisabled` expected _no expected value_ _(none)_
    - :130 `toBeDisabled` expected _no expected value_ _(none)_
    - :131 `toContainText` expected `'No book selected'` _(literal)_
    - :132 `toHaveCount` expected `0` _(literal)_
    - :133 `toBeHidden` expected _no expected value_ _(none)_
    - :137 `toHaveCount` expected `0` _(literal)_
    - :138 `toBeHidden` expected _no expected value_ _(none)_
- `scope, research timeline, and legal caveats stay accurate` — e2e/claims.spec.ts:141
    - :145 `toContainText` expected `'one bit'` _(literal)_
    - :146 `toContainText` expected `'view limited to the protocol'` _(literal)_
    - :149 `toContainText` expected `'Random draws can occasionally repeat'` _(literal)_
    - :152 `toContainText` expected `'Dvir and Gopi'` _(literal)_
    - :153 `toContainText` expected `"Dvir–Gopi's sub-polynomial upper bound"` _(literal)_
    - :154 `toContainText` expected `'C ≥ (5 − o(1)) log₂ n'` _(literal)_
    - :155 `toContainText` expected `'C ≥ (6 − o(1)) log₂ n'` _(literal)_
    - :156 `toContainText` expected `'preprint'` _(literal)_
    - :157 `expect` expected _no expected value_ _(none)_
    - :159 `expect` expected _no expected value_ _(none)_
    - :161 `toContainText` expected `'ITC 2025 literature summary'` _(literal)_
    - :162 `toContainText` expected `'Microsoft SEAL'` _(literal)_
    - :163 `toContainText` expected `'millions of entries'` _(literal)_
    - :166 `toContainText` expected `'expired on March 15, 2020'` _(literal)_
    - :167 `toContainText` expected `'45-minute window'` _(literal)_
    - :168 `toContainText` expected `'not legal advice'` _(literal)_
    - :169 `toContainText` expected `'both query shares together reveals the target'` _(literal)_
- `selecting a book arms the demo and retargets the explanation diagrams` — e2e/claims.spec.ts:172
    - :175 `expect` expected _no expected value_ _(none)_
    - :179 `toBeEnabled` expected _no expected value_ _(none)_
    - :180 `toBeEnabled` expected _no expected value_ _(none)_
    - :181 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :182 `toHaveCount` expected `1` _(literal)_
    - :183 `toContainText` expected `'#4'` _(literal)_
    - :186 `toHaveText` expected `'#4'` _(literal)_
    - :187 `toHaveText` expected `'#4'` _(literal)_
    - :188 `toHaveText` expected `'#4'` _(literal)_
    - :189 `toHaveText` expected `'4'` _(literal)_
    - :190 `toHaveText` expected `'4'` _(literal)_
    - :193 `toHaveText` expected `'#11'` _(literal)_
    - :194 `toHaveText` expected `'11'` _(literal)_
- `the recovered bit is the protocol output and agrees with the catalog` — e2e/claims.spec.ts:197
    - :205 `toBe` expected `ra !== rb` _(expression)_
    - :209 `toBe` expected _no expected value_ _(none)_
    - :219 `expect` expected _no expected value_ _(none)_
    - :222 `expect` expected _no expected value_ _(none)_
    - :223 `expect` expected _no expected value_ _(none)_
    - :226 `expect` expected _no expected value_ _(none)_
    - :229 `expect` expected _no expected value_ _(none)_
    - :232 `toHaveText` expected _no expected value_ _(none)_
    - :238 `expect` expected _no expected value_ _(none)_
    - :239 `expect` expected _no expected value_ _(none)_
- `both server XOR chains recompute to the responses the recovery step used` — e2e/claims.spec.ts:242
    - :256 `toEqual` expected `[TARGET]` _(expression)_
    - :259 `toEqual` expected `S` _(expression)_
    - :265 `toEqual` expected `S` _(expression)_
    - :266 `toEqual` expected `S2` _(expression)_
    - :269 `toBe` expected _no expected value_ _(none)_
    - :272 `toBe` expected _no expected value_ _(none)_
    - :278 `toBe` expected `ra` _(expression)_
    - :279 `toBe` expected `rb` _(expression)_
    - :282 `toHaveCount` expected `0` _(literal)_
    - :283 `toHaveCount` expected `0` _(literal)_
    - :287 `expect` expected _no expected value_ _(none)_
- `the anonymity-set counters are the whole catalog and sum consistently` — e2e/claims.spec.ts:294
    - :306 `expect` expected _no expected value_ _(none)_
    - :307 `toBe` expected `S.length` _(expression)_
    - :311 `toHaveLength` expected `2` _(literal)_
    - :313 `toBe` expected `n` _(expression)_
    - :314 `toBe` expected `n` _(expression)_
    - :321 `expect` expected _no expected value_ _(none)_
    - :322 `expect` expected _no expected value_ _(none)_
    - :325 `expect` expected _no expected value_ _(none)_
    - :326 `expect` expected _no expected value_ _(none)_
    - :329 `toBeVisible` expected _no expected value_ _(none)_
    - :336 `expect` expected _no expected value_ _(none)_
    - :338 `toBe` expected `n` _(expression)_
    - :339 `toBe` expected `expected` _(expression)_
    - :340 `expect` expected _no expected value_ _(none)_
    - :349 `toBe` expected `'S = ${fmt(S)}'` _(expression)_
    - :350 `toBe` expected _no expected value_ _(none)_
- `every book in the catalog recovers its own bit` — e2e/claims.spec.ts:355
    - :365 `toBe` expected `ra !== rb` _(expression)_
    - :366 `toBe` expected _no expected value_ _(none)_
    - :371 `toContainText` expected `'book #${i}'` _(expression)_
    - :372 `toHaveText` expected `'Step 7 — Patron recovers db[${i}]'` _(expression)_
    - :380 `toEqual` expected `[i]` _(expression)_
- `Run Again redraws S but recovers the same bit` — e2e/claims.spec.ts:384
    - :400 `toBe` expected `1` _(literal)_
    - :401 `expect` expected _no expected value_ _(none)_
- `communication counts both query masks and both replies` — e2e/claims.spec.ts:407
    - :411 `toContainText` expected `'${2 * entries + 2} bits, compared with downloading the ${entries}-bit database'` _(expression)_
- `changing the selection clears the previous verdict instead of leaving it stale` — e2e/claims.spec.ts:414
    - :420 `toHaveText` expected `'Step 7 — Patron recovers db[2]'` _(literal)_
    - :425 `toHaveCount` expected `0` _(literal)_
    - :426 `toBeHidden` expected _no expected value_ _(none)_
    - :427 `toContainText` expected `'#13'` _(literal)_
    - :428 `toContainText` expected `'Selected book 13'` _(literal)_
    - :429 `toContainText` expected `'Recovered'` _(literal)_
    - :433 `toHaveText` expected `'Step 7 — Patron recovers db[13]'` _(literal)_
    - :435 `toBe` expected `await cardSaysCheckedOut(page, 13)` _(expression)_
- `regression: interrupting a run mid-animation leaves the demo usable` — e2e/claims.spec.ts:438
    - :446 `toBeVisible` expected `{ timeout: 5_000 }` _(expression)_
    - :449 `toHaveCount` expected `0` _(literal)_
    - :450 `toHaveAttribute` expected `'aria-busy', 'false'` _(expression)_
    - :454 `toHaveText` expected `'Step 7 — Patron recovers db[3]'` _(literal)_
    - :457 `toBe` expected `ra !== rb` _(expression)_
    - :458 `toBe` expected `await cardSaysCheckedOut(page, 3)` _(expression)_
- `keyboard selection drives the same protocol as the mouse` — e2e/claims.spec.ts:461
    - :470 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :474 `toHaveText` expected `'Step 7 — Patron recovers db[2]'` _(literal)_
    - :476 `toBe` expected `await cardSaysCheckedOut(page, 2)` _(expression)_

**Mutation records** (1 file(s)):

- `scripts/mutations.mjs` (9541 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 14933 bytes):

```markdown
## What It Is

crypto-lab-oblivious-shelf implements the basic 2-server XOR Information-Theoretic Private Information Retrieval (IT-PIR) construction from Chor, Goldreich, Kushilevitz, and Sudan (1995), plus a bounded robust-PIR companion. A patron chooses one of 16 books, but either protocol retrieves only that book's one-bit checked-out flag, not its title or full catalog record. The original lesson sends a uniformly random subset to one server and that subset with the target toggled to the other. Robust Shelf instead uses five replicated servers and degree-one unit-vector shares over GF(8), so any two known-correct answers reconstruct; unknown wrong or missing answers are correctable exactly within `2b + u <= 3`. One query recipient learns nothing about the index, while any two can recover it. Both lessons are one-round browser teaching models whose guarantees require the assumptions stated on the page; they are not deployed private retrieval services.
```

Full README: https://github.com/systemslibrarian/crypto-lab-oblivious-shelf/blob/HEAD/README.md

---

## ORAM Vault

- **slug**: `crypto-lab-oram-vault`
- **repo**: https://github.com/systemslibrarian/crypto-lab-oram-vault
- **live**: https://systemslibrarian.github.io/crypto-lab-oram-vault/
- **commit_sha**: `a28106e9cda0525475c6c2aef5c6136cf1b721e3` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PRIVACY  ·  **level**: advanced  ·  **--accent**: var(--client)
- **MISSING FIELDS**: verification

**Name (H1)**: ORAM Vault  — _read from src/main.ts_

**Subtitle**: Path ORAM · bounded hierarchical ORAM · access-pattern privacy  — _read from src/main.ts_

**Description**: Drive live reads and writes through a binary-tree ORAM, then compare its real traffic with a bounded executable hierarchy that probes every level and rebuilds on a public binary schedule.  — _read from src/main.ts_

**Why it matters**: Encryption hides file contents, but the sequence of locations you read still leaks behavior — routines, relationships, panic. In its stated semi-honest model, Path ORAM hides which logical block each storage access targets; access count and timing remain visible.  — _read from src/main.ts_

**Card copy**: Hide which records you read, not just their contents: compare executable Path ORAM and a bounded hierarchical ORAM, then test distrustful clients, signed updates, rollback limits, and what leaks when client and server collude.

**Chips**: Path ORAM · Hierarchical ORAM · Multi-Client ORAM · Access Patterns

**Implements**: AES `src/multiclient/envelope.ts:176`, AES-GCM `src/client/encryption.ts:103`, ECDSA `src/multiclient/protocol.ts:236`, HMAC `src/hierarchical/client.ts:185`, P-256 `src/multiclient/protocol.ts:236`, SHA-256 `src/multiclient/protocol.ts:219`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: Private information retrieval `src/multiclient/envelope.ts:49`

**References**: Merkle tree, Oblivious transfer, Private information retrieval, Private set intersection, Shamir secret sharing

**Standards body**: IETF, NIST

**Implementation**: WebCrypto AES-GCM, P-256 ECDSA, HMAC and SHA-256 / local TypeScript Path, bounded hierarchical and bounded multi-client ORAM teaching implementations

**Spec citations, exactly as written**:

- `10.1007/978-3-030-77883-5_12` — first seen README.md:257 (2×)
- `10.1007/978-3-319-45744-4_17` — first seen README.md:258 (2×)
- `10.1007/978-3-319-61204-1_32` — first seen README.md:255 (2×)
- `10.1007/978-3-319-96881-0_18` — first seen README.md:254 (2×)
- `10.1109/tifs.2022.3155274` — first seen README.md:259 (2×)
- `10.1145/233551.233553` — first seen README.md:253 (3×)
- `10.1145/3177872` — first seen README.md:252 (3×)
- `10.3233/jcs-171030` — first seen README.md:256 (2×)
- `arXiv:1007.1259v2` — first seen README.md:165 (1×)
- `arXiv:1811.04366` — first seen src/main.ts:779 (1×)
- `arXiv:1811.04366v4` — first seen src/multiclient/naive.ts:26 (2×)
- `ASIACRYPT 2020` — first seen README.md:238 (1×)
- `doi.org/10.1007/978-3-030-71522-9_1550` — first seen README.md:240 (1×)
- `doi.org/10.1007/978-3-030-77883-5_12` — first seen README.md:257 (2×)
- `doi.org/10.1007/978-3-319-45744-4_17` — first seen README.md:258 (2×)
- `doi.org/10.1007/978-3-319-61204-1_32` — first seen README.md:255 (2×)
- `doi.org/10.1007/978-3-319-96881-0_18` — first seen README.md:254 (2×)
- `doi.org/10.1109/tifs.2022.3155274` — first seen README.md:259 (2×)
- `doi.org/10.1145/233551.233553` — first seen README.md:166 (4×)
- `doi.org/10.1145/3177872` — first seen README.md:252 (2×)
- `doi.org/10.3233/jcs-171030` — first seen README.md:256 (2×)
- `ePrint 2015/224` — first seen README.md:236 (9×)
- `ePrint 2016/678` — first seen README.md:239 (7×)
- `ePrint 2017/329` — first seen README.md:176 (17×)
- `ePrint 2020/1551` — first seen README.md:238 (8×)
- `eprint.iacr.org/2015/224` — first seen README.md:236 (2×)
- `eprint.iacr.org/2016/678` — first seen README.md:239 (2×)
- `eprint.iacr.org/2017/329` — first seen README.md:237 (2×)
- `eprint.iacr.org/2020/1551` — first seen README.md:238 (2×)
- `EUROCRYPT 2021` — first seen README.md:164 (3×)
- `RFC 4231` — first seen README.md:304 (2×)

**Stated limitations (page)**:

- _(caveat, src/main.ts)_ Implementation complexityTrivialModerate (16-line pseudocode)

**README — What Can Go Wrong**:

```text
- **Stash capacity and occupancy are separate.** A Path ORAM implementation with a provisioned stash can fail if the persistent stash remaining after write-back exceeds that capacity. The probability depends on bucket size and stash capacity. This demo enforces no stash capacity. Its peak measures transient occupancy after loading the path and before eviction. Position-map recursion addresses a separate storage cost.
- **Timing and termination leakage** remains. This browser code is not constant-time and does not schedule or pad application operations.
- **Count position-map entries and bits separately.** Each of the N blocks has an L-bit leaf label, so the packed map takes NL bits (64 bits in this toy). JavaScript objects may take more space. Path ORAM §3.3 expresses this as O(N) blocks when the block size is at least on the order of log N bits. Recursion stores the map in smaller ORAM instances.
- **The bounded hierarchy trades away asymptotic efficiency.** Its 341 slots are about 21.31N, and a rebuild decrypts up to all 16 real blocks into trusted memory. The cited constructions require efficient oblivious hashing/sorting machinery that this table intentionally does not reproduce.
- **The module boundary is informational, not isolation.** Client and server code share one page; a malicious same-origin script can inspect client state.
- **No path freshness/completeness proof.** AES-GCM now rejects malformed or modified individual blobs, and missing target blocks fail closed, but a malicious server can still replay or omit valid data. Path ORAM §6.4 describes a Merkle-tree extension for integrity with freshness; Onion ORAM describes a malicious-server construction. Ring ORAM is a different bandwidth-optimized construction, not a malicious-security layer for this demo.
- **Side-channels in the browser.** Cache timing, allocation and garbage collection can leak information. A deployment must separately engineer the client, scheduling, padding and hardware for its side-channel threat model.
- **Client–server collusion changes the security model.** [Maliciously Secure Multi-Client ORAM §§2.2–2.3](https://www.dominique-schroeder.de/publications/2017_Maliciously_Secure_Multi-Client_ORAM.pdf#page=5), Theorem 1, requires linear server work in its malicious-client model. The theorem counts average physical addresses touched per read and write as the database grows and allows sublinear communication. The exhibit's five-of-thirty-one bucket count is a measurement for its fixed path configuration.
- **The multi-client store detects and attributes unauthorised changes after storage.** An unauthorised write can land on the server. Honest readers reject it and `blame` names the writer in this classroom demonstration. [Maffei et al. §2.1](https://www.dominique-schroeder.de/publications/2017_Maliciously_Secure_Multi-Client_ORAM.pdf#page=5) call detection *tamper resistance* and reserve *integrity* for preventing unauthorised writes. A protocol can let the server verify authorisation without revealing the entry index by using a zero-knowledge proof. This exhibit omits that server-side check.
- **The multi-client store refuses concurrency rather than supporting it.** Two overlapping accesses race on the shared leaf map and the path write-back; the lesson serialises accesses, refuses an overlapping one with a stated reason, and exhibits the lost update that appears when the refusal is lifted. Linearizability is not claimed.
```

**Claims tested** (e2e/claims.spec.ts, 37 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:34
    - :34 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:57
    - :57 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:65
    - :65 `toBe` expected `p.L + 1` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:66
    - :66 `toBe` expected `(1 << (p.L + 1)) - 1` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:67
    - :67 `toBe` expected `p.Z * p.buckets` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:68
    - :68 `toBe` expected `1 << p.L` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:97
    - :97 `toContainText` expected `'Initialized:', READY` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:103
    - :103 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:116
    - :116 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:136
    - :136 `expect` expected _no expected value_ _(none)_
- `the replay hides record identity but retains the visible timing cluster` — e2e/claims.spec.ts:163
    - :168 `toHaveText` expected `'Not yet run.'` _(literal)_
    - :170 `toContainText` expected `'Done.', READY` _(expression)_
    - :181 `toHaveLength` expected `6` _(literal)_
    - :182 `toHaveLength` expected `6` _(literal)_
    - :186 `toBe` expected `clientRows[i][1]` _(expression)_
    - :188 `toBe` expected `blobsPerAccess` _(expression)_
    - :189 `toBe` expected `blobsPerAccess` _(expression)_
    - :191 `expect` expected _no expected value_ _(none)_
    - :192 `expect` expected _no expected value_ _(none)_
    - :194 `toBe` expected `Number(clientRows[i][3]) % p.N` _(expression)_
    - :201 `expect` expected _no expected value_ _(none)_
    - :202 `expect` expected _no expected value_ _(none)_
    - :203 `expect` expected _no expected value_ _(none)_
    - :204 `toContainText` expected _no expected value_ _(none)_
    - :211 `expect` expected _no expected value_ _(none)_
    - :214 `expect` expected _no expected value_ _(none)_
- `a written block reads back, and each access reads the path the last one assigned` — e2e/claims.spec.ts:220
    - :230 `toContainText` expected `'WRITE(block 5', READY);` _(expression)_
    - :234 `toContainText` expected `'READ(block 5', READY);` _(expression)_
    - :238 `expect` expected _no expected value_ _(none)_
    - :243 `toBe` expected `wrote.newLeaf` _(expression)_
    - :244 `expect` expected _no expected value_ _(none)_
    - :245 `expect` expected _no expected value_ _(none)_
    - :249 `toContainText` expected `'path P(${read1.newLeaf})', READY` _(expression)_
    - :251 `toBe` expected `read1.newLeaf` _(expression)_
    - :255 `toBe` expected `p.N` _(expression)_
    - :257 `expect` expected _no expected value_ _(none)_
    - :258 `expect` expected _no expected value_ _(none)_
    - :260 `toBe` expected _no expected value_ _(none)_
    - :263 `toContainText` expected _no expected value_ _(none)_
- `the server tree shows no block IDs and the client tree accounts for every slot` — e2e/claims.spec.ts:268
    - :275 `toContainText` expected `'re-randomised', READY` _(expression)_
    - :278 `toHaveCount` expected `0` _(literal)_
    - :283 `toHaveCount` expected `slots` _(expression)_
    - :286 `toBe` expected `slots` _(expression)_
    - :287 `toBe` expected `real.length` _(expression)_
    - :289 `expect` expected _no expected value_ _(none)_
    - :290 `expect` expected _no expected value_ _(none)_
    - :294 `toHaveCount` expected `p.L + 1` _(expression)_
    - :295 `toHaveCount` expected `p.L + 1` _(expression)_
    - :296 `toHaveCount` expected `p.buckets` _(expression)_
    - :299 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :301 `expect` expected _no expected value_ _(none)_
    - :302 `expect` expected _no expected value_ _(none)_
    - :303 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :304 `toHaveCount` expected `0` _(literal)_
    - :305 `toHaveCount` expected `p.N` _(expression)_
    - :308 `toEqual` expected `[]` _(expression)_
    - :311 `expect` expected _no expected value_ _(none)_
    - :312 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :313 `toHaveCount` expected `slots` _(expression)_
    - :314 `toEqual` expected `real` _(expression)_
    - :318 `expect` expected _no expected value_ _(none)_
    - :319 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :320 `expect` expected _no expected value_ _(none)_
    - :322 `expect` expected _no expected value_ _(none)_
    - :323 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
- `the eviction explanation is legal under the position map it is drawn from` — e2e/claims.spec.ts:326
    - :333 `toContainText` expected `'re-randomised', READY` _(expression)_
    - :340 `expect` expected _no expected value_ _(none)_
    - :341 `expect` expected _no expected value_ _(none)_
    - :344 `toBe` expected `rows.length` _(expression)_
    - :349 `expect` expected _no expected value_ _(none)_
    - :351 `toBe` expected _no expected value_ _(none)_
    - :356 `expect` expected _no expected value_ _(none)_
    - :363 `expect` expected _no expected value_ _(none)_
- `an out-of-range block ID is refused by name and runs no access` — e2e/claims.spec.ts:369
    - :374 `toContainText` expected `'re-randomised', READY` _(expression)_
    - :385 `expect` expected _no expected value_ _(none)_
    - :391 `toHaveText` expected _no expected value_ _(none)_
    - :397 `toBe` expected `readsBefore` _(expression)_
    - :398 `toBe` expected `writesBefore` _(expression)_
    - :399 `toEqual` expected `mapBefore` _(expression)_
    - :406 `toContainText` expected `'at most 32 UTF-8 bytes'` _(literal)_
    - :407 `toBe` expected `readsBefore` _(expression)_
    - :408 `toBe` expected `writesBefore` _(expression)_
    - :409 `toEqual` expected `mapBefore` _(expression)_
    - :413 `toContainText` expected `'READ(block 0)', READY` _(expression)_
    - :414 `expect` expected _no expected value_ _(none)_
- `regression: re-initializing drops the previous vault\` — e2e/claims.spec.ts:417
    - :426 `toBeVisible` expected `READY` _(expression)_
    - :430 `toContainText` expected `'Initialized:', READY` _(expression)_
    - :432 `toHaveCount` expected `0` _(literal)_
    - :433 `toContainText` expected _no expected value_ _(none)_
    - :436 `toBe` expected `stale` _(expression)_
    - :438 `toContainText` expected _no expected value_ _(none)_
- `regression: a replaced vault refuses to answer instead of answering wrong` — e2e/claims.spec.ts:443
    - :456 `toContainText` expected `'WRITE(block 5', READY);` _(expression)_
    - :458 `toContainText` expected `'READ(block 5) = "SECRET"', READY` _(expression)_
    - :463 `toContainText` expected `'Initialized.', READY` _(expression)_
    - :467 `toContainText` expected `'Vault replaced', READY` _(expression)_
    - :468 `toContainText` expected `'another exhibit initialized the shared server'` _(literal)_
    - :469 `toContainText` expected `'Press Initialize'` _(literal)_
    - :471 `toContainText` expected `'(empty)'` _(literal)_
    - :472 `toContainText` expected `'SECRET'` _(literal)_
    - :475 `toBeDisabled` expected _no expected value_ _(none)_
    - :477 `toHaveCount` expected `0` _(literal)_
    - :481 `toContainText` expected `'Initialized:', READY` _(expression)_
    - :482 `toBeEnabled` expected _no expected value_ _(none)_
    - :485 `toContainText` expected `'WRITE(block 5', READY);` _(expression)_
    - :487 `toContainText` expected `'READ(block 5) = "SECRET"', READY` _(expression)_
- `the walkthrough reads and writes one path and returns the stored value` — e2e/claims.spec.ts:492
    - :499 `toContainText` expected `'Ready.', READY` _(expression)_
    - :500 `toHaveText` expected `'(no accesses yet)'` _(literal)_
    - :507 `toContainText` expected `'Step 6/7 preview'` _(literal)_
    - :508 `toHaveText` expected `'(no current access yet)'` _(literal)_
    - :510 `toContainText` expected `'Complete!', READY` _(expression)_
    - :515 `expect` expected _no expected value_ _(none)_
    - :516 `toEqual` expected `pathBuckets(oldLeaf, p.L)` _(expression)_
    - :521 `toEqual` expected `[` _(expression)_
    - :525 `toMatch` expected `/position|block 5|decrypt|stash/i` _(regex)_
    - :533 `toContainText` expected `'map entry is now leaf ${newLeaf}'` _(expression)_
    - :534 `toContainText` expected _no expected value_ _(none)_
    - :537 `expect` expected _no expected value_ _(none)_
    - :540 `toHaveText` expected `'Returned: "HELLO, PATH ORAM!"'` _(literal)_
    - :541 `toContainText` expected `'Block 5 = "HELLO, PATH ORAM!"'` _(literal)_
    - :544 `toHaveCount` expected `6` _(literal)_
    - :545 `toHaveCount` expected `1` _(literal)_
    - :546 `toHaveClass` expected `/active/` _(regex)_
    - :547 `toBeDisabled` expected _no expected value_ _(none)_
- `the walkthrough is inert before initialization and resets between runs` — e2e/claims.spec.ts:550
    - :555 `toBeDisabled` expected _no expected value_ _(none)_
    - :557 `toHaveText` expected `'Initialize ORAM to begin walkthrough.'` _(literal)_
    - :558 `toHaveCount` expected `0` _(literal)_
    - :559 `toHaveCount` expected `0` _(literal)_
    - :562 `toContainText` expected `'Ready.', READY` _(expression)_
    - :563 `toContainText` expected `'Block 5 = "HELLO, PATH ORAM!"'` _(literal)_
    - :566 `toHaveCount` expected `1` _(literal)_
    - :567 `toHaveClass` expected `/active/` _(regex)_
    - :569 `toHaveText` expected `'WRITE: stash[5] ← "UPDATED PATH ORAM"'` _(literal)_
    - :570 `toHaveText` expected `'(no current access yet)'` _(literal)_
    - :572 `toContainText` expected `'Block 5 written as "UPDATED PATH ORAM".', READY` _(expression)_
    - :573 `toHaveText` expected `'Written: "UPDATED PATH ORAM"'` _(literal)_
    - :577 `toContainText` expected `'Block 5 = "UPDATED PATH ORAM"', READY` _(expression)_
    - :578 `toHaveText` expected `'Returned: "UPDATED PATH ORAM"'` _(literal)_
    - :581 `toEqual` expected `[]` _(expression)_
    - :585 `toContainText` expected `'Ready.', READY` _(expression)_
    - :586 `toHaveText` expected `'(no accesses yet)'` _(literal)_
    - :587 `toHaveCount` expected `0` _(literal)_
    - :588 `toHaveCount` expected `0` _(literal)_
    - :589 `toBeDisabled` expected _no expected value_ _(none)_
    - :607 `expect` expected _no expected value_ _(none)_
    - :614 `expect` expected _no expected value_ _(none)_
    - :616 `toBe` expected `20` _(literal)_
    - :625 `expect` expected _no expected value_ _(none)_
    - :626 `expect` expected _no expected value_ _(none)_
    - :627 `expect` expected _no expected value_ _(none)_
    - :628 `toBe` expected `numLeaves - 1` _(expression)_
    - :634 `toBe` expected _no expected value_ _(none)_
- `the adversary panel counts, χ² and verdict are all the same sample` — e2e/claims.spec.ts:654
    - :661 `toBeDisabled` expected _no expected value_ _(none)_
    - :662 `toBeDisabled` expected _no expected value_ _(none)_
    - :664 `toContainText` expected `'Initialized.', READY` _(expression)_
    - :667 `toContainText` expected `'Done.', READY` _(expression)_
    - :670 `toBe` expected `20` _(literal)_
    - :671 `toHaveCount` expected `h.total` _(expression)_
    - :672 `toHaveCount` expected `h.total` _(expression)_
    - :675 `expect` expected _no expected value_ _(none)_
    - :680 `toBe` expected `Number((h.total / numLeaves).toFixed(1))` _(expression)_
    - :681 `toBeCloseTo` expected _no expected value_ _(none)_
    - :688 `expect` expected _no expected value_ _(none)_
    - :689 `expect` expected _no expected value_ _(none)_
    - :690 `expect` expected _no expected value_ _(none)_
    - :691 `toContainText` expected `h.verdict` _(expression)_
    - :696 `toContainText` expected `'${20 * (i + 2)} total accesses', READY` _(expression)_
    - :700 `toBe` expected `5 * numLeaves` _(expression)_
    - :701 `toBe` expected `h.total` _(expression)_
    - :702 `toBe` expected `Number((h.total / numLeaves).toFixed(1))` _(expression)_
    - :703 `expect` expected _no expected value_ _(none)_
    - :705 `toBeCloseTo` expected `recomputed, 1` _(expression)_
    - :706 `expect` expected _no expected value_ _(none)_
    - :710 `toBe` expected `'These counts do not reject the independent uniform-draw model at α=0.05.'` _(literal)_
    - :712 `toBe` expected _no expected value_ _(none)_
- `the adversary log shows paths only, and each path is the leaf last assigned` — e2e/claims.spec.ts:718
    - :726 `toContainText` expected `'Initialized.', READY` _(expression)_
    - :728 `toContainText` expected `'Done.', READY` _(expression)_
    - :732 `toBe` expected `clientRows.length` _(expression)_
    - :738 `toBe` expected `i + 1` _(expression)_
    - :739 `toBe` expected `i + 1` _(expression)_
    - :744 `expect` expected _no expected value_ _(none)_
    - :749 `expect` expected _no expected value_ _(none)_
    - :751 `expect` expected _no expected value_ _(none)_
    - :752 `expect` expected _no expected value_ _(none)_
    - :763 `expect` expected _no expected value_ _(none)_
    - :771 `expect` expected _no expected value_ _(none)_
    - :775 `toHaveCount` expected `0` _(literal)_
    - :776 `toHaveCount` expected `0` _(literal)_
    - :777 `toHaveText` expected `'Log cleared.'` _(literal)_
    - :780 `toContainText` expected `'Done. 20 total accesses', READY` _(expression)_
    - :781 `toHaveCount` expected `20` _(literal)_
- `the costs table arithmetic matches the ORAM the demo actually runs` — e2e/claims.spec.ts:786
    - :795 `toHaveText` expected `'1 for a read, 0 for a write'` _(literal)_
    - :796 `toHaveText` expected `'0 for a read, 1 for a write'` _(literal)_
    - :798 `toBe` expected `'Z·(L+1) = ${perAccess} slots'` _(expression)_
    - :800 `toBe` expected `reads` _(expression)_
    - :802 `toHaveText` expected `'1 slot'` _(literal)_
    - :803 `toHaveText` expected _no expected value_ _(none)_
    - :806 `toContainText` expected `'Network round trips depend on how requests are batched.'` _(literal)_
    - :807 `toContainText` expected _no expected value_ _(none)_
    - :810 `toContainText` expected `'actual JS objects can use more memory'` _(literal)_
    - :814 `expect` expected _no expected value_ _(none)_
    - :815 `expect` expected _no expected value_ _(none)_
    - :820 `expect` expected _no expected value_ _(none)_
    - :822 `toHaveText` expected `'Logical block addresses and read/write choices visible'` _(literal)_
    - :823 `toContainText` expected `'Logical block addresses and read/write choices hidden'` _(literal)_
    - :824 `toContainText` expected `'Both columns assume encrypted block contents.'` _(literal)_
    - :825 `toContainText` expected `'comparing access sequences of equal length'` _(literal)_
    - :826 `toBeVisible` expected _no expected value_ _(none)_
    - :827 `toHaveAttribute` expected `'href', '#caveats'` _(expression)_
    - :829 `expect` expected _no expected value_ _(none)_
    - :831 `expect` expected _no expected value_ _(none)_
    - :834 `toContainText` expected `'PIR hides the requested index under its protocol assumptions.'` _(literal)_
    - :835 `toContainText` expected `'Differential privacy limits how much one person’s data can change the distribution of a released analysis.'` _(literal)_
    - :841 `toEqual` expected `[]` _(expression)_
- `scope copy distinguishes TEE leakage, Ring ORAM, and missing freshness` — e2e/claims.spec.ts:844
    - :848 `toContainText` expected `'A TEE alone does not automatically hide its access pattern'` _(literal)_
    - :849 `toContainText` expected `'Obladi'` _(literal)_
    - :850 `toContainText` expected `'Ring ORAM rather than Path ORAM'` _(literal)_
    - :851 `toContainText` expected `'no authenticated tree for path completeness or freshness'` _(literal)_
    - :852 `toContainText` expected `'paper proves an exponential tail for Z=5'` _(literal)_
    - :853 `toContainText` expected `'reports empirical support for Z=4'` _(literal)_
    - :854 `toContainText` expected `'perfect access-pattern privacy'` _(literal)_
- `server-view copy retains the transcript information the server really observes` — e2e/claims.spec.ts:857
    - :861 `toContainText` expected `'encrypted path reads/writes and their size, order, and timing'` _(literal)_
    - :862 `toContainText` expected `'receives no logical block ID or logical READ/WRITE label'` _(literal)_
    - :863 `toContainText` expected `'does not prove that client timing hides the logical operation'` _(literal)_
    - :864 `toContainText` expected `'Nothing else'` _(literal)_
- `the caveats link from exhibit 1 crosses to the exhibit that holds them` — e2e/claims.spec.ts:867
    - :869 `toBeVisible` expected _no expected value_ _(none)_
    - :870 `toBeHidden` expected _no expected value_ _(none)_
    - :873 `toBeVisible` expected _no expected value_ _(none)_
    - :874 `toBeHidden` expected _no expected value_ _(none)_
    - :875 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :876 `toBeVisible` expected _no expected value_ _(none)_
    - :877 `toHaveCount` expected `1` _(literal)_
- `the comparison table recomputes real Path and hierarchy traffic` — e2e/claims.spec.ts:882
    - :887 `toContainText` expected _no expected value_ _(none)_
    - :904 `toHaveCount` expected `expectedOperations.length` _(expression)_
    - :911 `toBe` expected `expectedOperations[index]` _(expression)_
    - :912 `toBe` expected `expectedResults[index]` _(expression)_
    - :916 `expect` expected _no expected value_ _(none)_
    - :917 `toBe` expected `pathOneWay` _(expression)_
    - :918 `toBe` expected `pathOneWay` _(expression)_
    - :919 `toBe` expected `2 * pathOneWay` _(expression)_
    - :922 `toBe` expected `2 * fixedHierarchyOneWay` _(expression)_
    - :937 `toBe` expected `'${expectedLevels} / ${expectedRebuildSlots}'` _(expression)_
    - :938 `expect` expected _no expected value_ _(none)_
    - :942 `expect` expected _no expected value_ _(none)_
    - :943 `expect` expected _no expected value_ _(none)_
    - :944 `expect` expected _no expected value_ _(none)_
    - :948 `expect` expected _no expected value_ _(none)_
    - :949 `expect` expected _no expected value_ _(none)_
    - :950 `expect` expected _no expected value_ _(none)_
    - :951 `expect` expected _no expected value_ _(none)_
- `the skipped-probe control returns equal data but exposes the cache hit` — e2e/claims.spec.ts:954
    - :958 `toContainText` expected _no expected value_ _(none)_
    - :963 `toHaveCount` expected `2` _(literal)_
    - :964 `toContainText` expected `'DEPTH-CONTROL'` _(literal)_
    - :965 `toContainText` expected `'DEPTH-CONTROL'` _(literal)_
    - :966 `toContainText` expected `'5 probes and read 31 lookup slots'` _(literal)_
    - :967 `toContainText` expected `'stopped after 1 probe and 1 lookup slot'` _(literal)_
    - :968 `toContainText` expected `'correct plaintext did not imply an oblivious access'` _(literal)_
- `the hierarchy lesson keeps its finite adaptation and threat-model limits visible` — e2e/claims.spec.ts:971
    - :975 `toContainText` expected `'about 21.31N server slots'` _(literal)_
    - :976 `toContainText` expected `'transient O(N) client memory'` _(literal)_
    - :977 `toContainText` expected `'not a performance benchmark'` _(literal)_
    - :978 `toContainText` expected `'not a transferred security proof'` _(literal)_
    - :979 `toContainText` expected `'does not reproduce Alibi\'s combined-stash attack or repair'` _(literal)_
    - :980 `toContainText` expected `'informational, not process isolation'` _(literal)_
    - :981 `toContainText` expected `'does not hide timing or termination'` _(literal)_
    - :982 `toHaveCount` expected `1` _(literal)_
    - :983 `toHaveCount` expected `1` _(literal)_
    - :984 `toHaveCount` expected `1` _(literal)_
    - :1001 `toBeVisible` expected _no expected value_ _(none)_
- `every multi-client refusal is the one the rendered rights table predicts` — e2e/claims.spec.ts:1021
    - :1029 `toBe` expected `16` _(literal)_
    - :1033 `toContainText` expected `'released', HEAVY` _(expression)_
    - :1037 `expect` expected _no expected value_ _(none)_
    - :1042 `expect` expected _no expected value_ _(none)_
    - :1049 `toBe` expected _no expected value_ _(none)_
    - :1059 `toBe` expected _no expected value_ _(none)_
    - :1065 `toMatch` expected `/AccessDeniedError|EntryVerificationError|EnvelopeAuthError/` _(regex)_
    - :1068 `expect` expected _no expected value_ _(none)_
    - :1069 `toEqual` expected `[]` _(expression)_
- `the shared-key deployment exposes a clinician entry to the billing client` — e2e/claims.spec.ts:1072
    - :1078 `toContainText` expected `'Three outcomes computed', HEAVY` _(expression)_
    - :1085 `expect` expected _no expected value_ _(none)_
    - :1087 `toBe` expected `entry` _(expression)_
    - :1088 `expect` expected _no expected value_ _(none)_
    - :1089 `expect` expected _no expected value_ _(none)_
    - :1096 `toBe` expected `leaves[2]` _(expression)_
    - :1100 `expect` expected _no expected value_ _(none)_
    - :1101 `expect` expected _no expected value_ _(none)_
    - :1103 `expect` expected _no expected value_ _(none)_
    - :1104 `expect` expected _no expected value_ _(none)_
    - :1106 `toEqual` expected `[]` _(expression)_
- `the collusion table’s candidate set always contains the entry it names` — e2e/claims.spec.ts:1109
    - :1113 `toContainText` expected `'mean candidate set', HEAVY` _(expression)_
    - :1116 `toBe` expected `8` _(literal)_
    - :1129 `toBe` expected `candidates.length` _(expression)_
    - :1131 `expect` expected _no expected value_ _(none)_
    - :1132 `expect` expected _no expected value_ _(none)_
    - :1135 `toEqual` expected `[actual]` _(expression)_
    - :1140 `expect` expected _no expected value_ _(none)_
    - :1144 `toBe` expected `narrowed` _(expression)_
    - :1145 `toEqual` expected `[]` _(expression)_
- `the collusion panel states the bound as evidence rather than as a proof` — e2e/claims.spec.ts:1148
    - :1151 `toContainText` expected `'mean candidate set', HEAVY` _(expression)_
    - :1153 `toContainText` expected `'evidence consistent with'` _(literal)_
    - :1154 `toContainText` expected `'not a proof of it'` _(literal)_
    - :1155 `toContainText` expected `'o(n)'` _(literal)_
    - :1156 `toContainText` expected `'implements neither'` _(literal)_
- `every multi-client control behaves as the page says it expects` — e2e/claims.spec.ts:1159
    - :1163 `toContainText` expected `'controls', HEAVY` _(expression)_
    - :1166 `toBe` expected `12` _(literal)_
    - :1169 `toBe` expected _no expected value_ _(none)_
    - :1174 `toContainText` expected _no expected value_ _(none)_
    - :1180 `toContainText` expected `'EnvelopeAuthError'` _(literal)_
    - :1181 `toContainText` expected `'EntryVerificationError'` _(literal)_
    - :1182 `toContainText` expected `'StaleEntryError'` _(literal)_
    - :1183 `toContainText` expected `'ConcurrencyRefusedError'` _(literal)_
    - :1184 `toContainText` expected `'AccessDeniedError'` _(literal)_
    - :1185 `toEqual` expected `[]` _(expression)_
- `the server view and the omniscient view are different panels with different content` — e2e/claims.spec.ts:1188
    - :1193 `toContainText` expected `'controls', HEAVY` _(expression)_
    - :1200 `toMatch` expected `/path:read:\d+/` _(regex)_
    - :1201 `expect` expected _no expected value_ _(none)_
    - :1202 `expect` expected _no expected value_ _(none)_
    - :1203 `expect` expected _no expected value_ _(none)_
    - :1208 `toMatch` expected `/^(?:(?:log|state|path|stash):(?:read|write):\d+\|?)+$/` _(regex)_
    - :1218 `expect` expected _no expected value_ _(none)_
    - :1219 `toBe` expected `reads` _(expression)_
    - :1220 `toBe` expected `writes` _(expression)_
    - :1223 `toMatch` expected `/(Clinician|Billing|Contractor) (read|write) entry \d+ via leaf \d+/` _(regex)_
    - :1224 `toMatch` expected `/(Clinician|Billing|Contractor) (read|write) entry \d+ via leaf/` _(regex)_
    - :1225 `expect` expected _no expected value_ _(none)_
- `starting one multi-client scenario retires the others` — e2e/claims.spec.ts:1228
    - :1231 `toContainText` expected `'released', HEAVY` _(expression)_
    - :1233 `expect` expected _no expected value_ _(none)_
    - :1236 `toContainText` expected `'controls', HEAVY` _(expression)_
    - :1240 `toContainText` expected `'Retired'` _(literal)_
    - :1241 `toContainText` expected `'Retired'` _(literal)_
    - :1242 `toHaveCount` expected `1` _(literal)_
    - :1243 `toContainText` expected `'AccessDeniedError'` _(literal)_
- `the multi-client lesson keeps its actors, collusion model and non-claims visible` — e2e/claims.spec.ts:1246
    - :1252 `toContainText` expected `'Data owner'` _(literal)_
    - :1253 `toContainText` expected `'honest by assumption'` _(literal)_
    - :1254 `toContainText` expected `'No coordinator and no key service'` _(literal)_
    - :1256 `toContainText` expected `'Client ↔ client'` _(literal)_
    - :1257 `toContainText` expected `'Client ↔ server'` _(literal)_
    - :1258 `toContainText` expected `'Server → client'` _(literal)_
    - :1260 `toContainText` expected `'Secrecy — claimed'` _(literal)_
    - :1261 `toContainText` expected `'Tamper resistance — claimed'` _(literal)_
    - :1262 `toContainText` expected `'Accountable integrity — claimed'` _(literal)_
    - :1267 `toContainText` expected `'Write-prevention integrity — outside this demo'` _(literal)_
    - :1268 `toContainText` expected `'An unauthorized update can land on the server'` _(literal)_
    - :1269 `toContainText` expected `'honest readers reject it'` _(literal)_
    - :1270 `toContainText` expected `/(?<!Accountable )integrity — claimed/i` _(regex)_
    - :1271 `toContainText` expected `'Anonymity — NOT claimed'` _(literal)_
    - :1272 `toContainText` expected `'Concurrency or linearizability — refused outright'` _(literal)_
    - :1273 `toContainText` expected `'Freshness / rollback resistance'` _(literal)_
    - :1274 `toContainText` expected `'A first-contact client cannot detect the same rollback'` _(literal)_
    - :1275 `toContainText` expected `'The lower bound is on server work. Communication can still be sublinear.'` _(literal)_
    - :1276 `toContainText` expected `'five of thirty-one buckets on one path, which is a count for this configuration'` _(literal)_
    - :1281 `toEqual` expected `[]` _(expression)_
    - :1283 `toContainText` expected `'key-exposure-free'` _(literal)_
    - :1284 `toContainText` expected `'oblivious gossiping protocol'` _(literal)_
    - :1285 `toContainText` expected `'informational'` _(literal)_
    - :1286 `toContainText` expected `'docs/multi-client-design.md'` _(literal)_
    - :1288 `toHaveCount` expected `1` _(literal)_
    - :1289 `toHaveCount` expected `1` _(literal)_
    - :1290 `toHaveCount` expected `1` _(literal)_
    - :1291 `toHaveCount` expected `1` _(literal)_
    - :1292 `toHaveCount` expected `1` _(literal)_
- `multi-client lesson separates private write prevention from later detection` — e2e/claims.spec.ts:1295
    - :1300 `toContainText` expected `'before accepting the write'` _(literal)_
    - :1301 `toContainText` expected `'without revealing the entry index'` _(literal)_
    - :1302 `toContainText` expected `'after storage'` _(literal)_
    - :1303 `toBeVisible` expected _no expected value_ _(none)_
    - :1304 `toBeVisible` expected _no expected value_ _(none)_
    - :1305 `toHaveText` expected `'Not yet run.'` _(literal)_
    - :1306 `toHaveText` expected `'Not yet run.'` _(literal)_
    - :1309 `toEqual` expected `[]` _(expression)_

**Mutation records** (3 file(s)):

- `docs/evidence/student-challenge-mutations.json` (78248 bytes)
- `scripts/challenge-mutation-evidence.mjs` (8041 bytes)
- `scripts/mutations.mjs` (18528 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 37018 bytes):

```markdown
## What It Is

**Browser-based ORAM lab** implementing Path ORAM from Stefanov et al. "Path ORAM: An Extremely Simple Oblivious RAM Protocol" (CCS 2013, JACM 2018) and a bounded hierarchical-ORAM teaching adaptation grounded in Alibi §2.5/Figure 2 and Goodrich–Mitzenmacher §5/Figure 2.

Its Python Challenge lets students play the storage server: they choose two
read schedules of the same length and guess, from the storage traffic alone,
which one ran. Without ORAM their program wins every game; against the lab's
real Path ORAM, run in an isolated Worker, no program does better than a coin
toss. A dependency-free take-home kit plays the same game.

A fully interactive browser demo of Path ORAM — an Oblivious RAM construction that hides which logical block a client accesses from a storage server in the protocol's stated model. Encryption hides data contents; Path ORAM randomizes and rewrites a full tree path so physical storage locations do not reveal the logical address. Related ORAM research includes secure-processor prototypes, SGX memory/file systems, and oblivious databases, but those systems do not all use Path ORAM.

The demo separates client and server APIs: the server module stores fixed-size encrypted blobs and receives whole-path read/write requests, never logical block IDs, the position map, or stash contents. This is an explanatory module boundary inside one browser page, not process or cryptographic isolation. Blocks use AES-256-GCM through Web Crypto; within the demo's encryption module, a private per-key counter gives every supported block encryption a distinct 96-bit nonce, and random leaf assignments use `crypto.getRandomValues`.

The hierarchical extension executes the generic scan/probe/delete/reinsert/rebuild schedule with a one-block cache and levels of logical capacity 2, 4, 8 and 16. Each hashed level gets a fresh secret HMAC-SHA-256 placement key on rebuild; after a hit, later levels receive unique dummy labels. Its bucket table is deliberately overprovisioned so a level containing at most `c` real blocks has `c` buckets of `c` slots each. That eliminates data-dependent build failure for this fixed `N=16` lesson, but costs 341 server slots and transient `O(N)` client rebuild memory. It is not the papers' asymptotically efficient oblivious hash table or a transferred security proof. It has no cuckoo stash or combined stash, so it neither reproduces nor claims to repair the combined-stash vulnerability studied later in Alibi.

**Parameters:** both routes use N=16 logical blocks and 32-byte data. Path ORAM uses Z=4, L=4 and 124 encrypted server slots. The bounded hierarchy uses five levels (cache plus capacities 2/4/8/16), 341 encrypted server slots, four placement keys and fixed 31-slot reads plus 31-slot rewrites before scheduled rebuild traffic. Both use 12-byte AES-GCM nonces.

Enter a block ID using decimal digits. A fractional or out-of-range entry is refused before any vault access. The Path ORAM text editor accepts one line of up to 32 UTF-8 bytes. An overlong or multiline entry stays visible and is refused before touching a block. The editor shows blank text as `""` and the literal text `(empty)` as `"(empty)"` so the two inputs remain distinguishable.

Tree initialization clears the previous tree, position map, stash and counts. Access controls become available after all classroom blocks have been written. The tree traffic totals count buckets, including 16 provisioning paths and 16 sample-block writes during setup. Each path reads and writes five buckets. If setup fails, initialize again to start a fresh vault.
```

Full README: https://github.com/systemslibrarian/crypto-lab-oram-vault/blob/HEAD/README.md

---

## PSI Gate

- **slug**: `crypto-lab-psi-gate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-psi-gate
- **live**: https://systemslibrarian.github.io/crypto-lab-psi-gate/
- **commit_sha**: `4a7e2af5f4294c5a9d35bba7c56529fd5a564b24` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PRIVACY  ·  **level**: advanced  ·  **--accent**: var(--alice)
- **MISSING FIELDS**: verification

**Name (H1)**: PSI Gate  — _read from src/main.ts_

**Subtitle**: DH-PSI · ristretto255 · three-round Diffie-Hellman  — _read from src/main.ts_

**Description**: Watch two parties compute A ∩ B by commutatively blinding hashed elements, so each learns only the matches and never the other's non-matching set.  — _read from src/main.ts_

**Why it matters**: Contact discovery, ad-conversion measurement, and compromised-password checks all need to intersect private lists without leaking the rest. PSI delivers that guarantee, resting on commutative blinding and the DDH assumption.  — _read from src/main.ts_

**Card copy**: Two parties find the items they share and learn nothing else beyond each other's set size: classic Diffie-Hellman private set intersection over ristretto255 with RFC 9380 hash-to-curve.

**Chips**: DH-PSI · ristretto255 · Hash-to-Curve · Contact Discovery

**Implements**: EC point arithmetic `src/group.ts:192`, Hash-to-curve `src/group.ts:167`, OPRF `src/attacks.ts:389`, Private set intersection `src/oprf-psi.ts:92`, ristretto255 `src/attacks.ts:353`, SHA-256 `src/oprf-psi.ts:96`

**Attacks shown**: Dictionary attack `src/attacks.ts:77`, Replay attack `src/attacks.ts:126`, Side-channel (unspecified) `src/main.ts:1942`, Signature malleability `src/attacks.ts:298`

**References**: Bloom filter, Diffie-Hellman, Double Ratchet, Ed25519, OPAQUE, Oblivious transfer, Paillier, Private information retrieval, SHA-512, TFHE, X25519

**Standards body**: IETF, NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/978-3-642-19379-8_10` — first seen README.md:312 (2×)
- `10.1109/CSF.2019.00013` — first seen README.md:314 (2×)
- `10.1109/SP.1986.10022` — first seen README.md:307 (2×)
- `10.14722/ndss.2021.23159` — first seen README.md:276 (3×)
- `10.17487/RFC9380` — first seen README.md:309 (2×)
- `10.17487/RFC9496` — first seen README.md:308 (2×)
- `10.17487/RFC9497` — first seen README.md:311 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:310 (2×)
- `doi.org/10.1007/978-3-642-15317-4_26` — first seen README.md:232 (1×)
- `doi.org/10.1007/978-3-642-19379-8_10` — first seen README.md:312 (2×)
- `doi.org/10.1109/CSF.2019.00013` — first seen README.md:314 (2×)
- `doi.org/10.1109/SP.1986.10022` — first seen README.md:307 (2×)
- `doi.org/10.14722/ndss.2021.23159` — first seen README.md:276 (3×)
- `doi.org/10.17487/RFC9380` — first seen README.md:309 (3×)
- `doi.org/10.17487/RFC9496` — first seen README.md:308 (3×)
- `doi.org/10.17487/RFC9497` — first seen README.md:311 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:310 (2×)
- `ePrint 2010/220` — first seen README.md:49 (4×)
- `eprint.iacr.org/2010/220` — first seen README.md:49 (1×)
- `eprint.iacr.org/2020/193` — first seen README.md:50 (1×)
- `eprint.iacr.org/2020/729` — first seen README.md:52 (1×)
- `FIPS 180-4` — first seen README.md:310 (2×)
- `RFC 9380` — first seen README.md:10 (13×)
- `RFC 9496` — first seen README.md:119 (18×)
- `RFC 9497` — first seen README.md:311 (4×)
- `rfc9496` — first seen README.md:119 (1×)

**Stated limitations (page)**:

- _(caveat, src/main.ts)_ Not constant-time. JavaScript BigInt and array ops leak timing through engine internals (GC, JIT). Use a native constant-time library (libsodium, BoringSSL) in production. Not malicious-secure. No ZK proofs of correct β-application, no commitment to set sizes, no DoS defenses. See VOLE-PSI for malicious security. Not side-channel hardened. No defense against cache, branch, or power side channels. Not formally verified. The simulator sketch above is a proof intuition, not a machine-checked proof. See Hazay-Lindell or Pinkas-Schneider-Zohner for full proofs. PSI Protocol Comparison Protocol Year Communication Computation Security Notes DH-PSI (this demo) 1986 O(n + m) group elts O(n + m) scalar muls Semi-honest, DDH Simple, slow; baseline for understanding PSI Basic OPRF-PSI (inspired by JL10) 2010 O(n + m) group elts O(n + m) scalar muls Semi-honest (this demo) Simplified exponentiation OPRF; inspired by JL10, but omits its malicious-security machinery KKRT16 2016 O(n) ciphertexts O(n) symmetric ops Semi-honest OT-extension based; ~10⁶ elts/sec in C++ SpOT-Light (PRTY19) / CM20 2019 / 2020 O(n) bits asymptotic O(n) Semi-honest Communication-optimal for small intersection PaXoS (PRTY20) / VOLE-PSI (RS21) 2020 / 2021 O(n) O(n) field ops Malicious State-of-the-art; malicious security at near-semi-honest cost FHE-PSI (Chen-Laine-Rindal) 2017 O(n) ciphertexts Heavy (FHE) Semi-honest Asymmetric: useful when one party has tiny set, other has huge

**README — What Can Go Wrong**:

```text
- **Set sizes are revealed.** Both parties learn how many elements the other has.
  Hiding a set size takes a protocol built for that: size-hiding PSI keeps the
  client's set size secret (Ateniese, De Cristofaro and Tsudik,
  [ePrint 2010/220](https://eprint.iacr.org/2010/220)). The faster protocols named
  below are not that — [PaXoS](https://eprint.iacr.org/2020/193) buys security
  against malicious participants at close to semi-honest speed, and
  [CM20](https://eprint.iacr.org/2020/729) buys a better
  computation/communication balance; neither hides how large a set is.

- **Dictionary attacks work against small domains.** Alice receives the intersection
  in this construction, so malicious Alice can place an enumerable domain (phone
  numbers, PINs, short codes) in A and recover Bob's matching elements. An online
  service needs authenticated queries, strict batch and rate limits, and abuse
  monitoring. A bare OPRF-PSI protocol does not prevent the receiver from submitting
  the same dictionary.

- **Scalar reuse is catastrophic.** If Alice reuses α across sessions with Bob, Bob
  can link sessions and detect which elements changed. Fresh α per session is mandatory.

- **Semi-honest security only.** The protocol assumes both parties follow it honestly.
  An actively malicious party can deviate — reuse scalars intentionally, inflate or
  deflate its set, or lie about results. Malicious-security PSI requires additional
  ZK proofs. Received-point validation *is* implemented on every receive path, so a
  malformed or identity encoding aborts rather than corrupting the run; that closes
  one specific active attack, not the model.

- **Inherent information leakage.** Even a perfect PSI tells Alice which of her elements
  are in Bob's set. That fact alone may be sensitive depending on context.
```

**Claims tested** (e2e/claims.spec.ts, 25 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:46
    - :46 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:50
    - :50 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:75
    - :75 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:76
    - :76 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:85
    - :85 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:114
    - :114 `toHaveText` expected `'Step ${index + 1} / 6'` _(expression)_
- `exhibit 1 reports the true intersection of the two lists it printed` — e2e/claims.spec.ts:134
    - :141 `expect` expected _no expected value_ _(none)_
    - :142 `expect` expected _no expected value_ _(none)_
    - :144 `expect` expected _no expected value_ _(none)_
    - :147 `toBe` expected `0` _(literal)_
    - :150 `toBeVisible` expected _no expected value_ _(none)_
    - :153 `toBe` expected `expected.length` _(expression)_
    - :154 `toBe` expected `aliceContacts.length` _(expression)_
    - :155 `toBe` expected `serverUsers.length` _(expression)_
    - :159 `toEqual` expected `sorted(expected)` _(expression)_
    - :163 `toEqual` expected `sorted(expected)` _(expression)_
    - :164 `toEqual` expected _no expected value_ _(none)_
    - :168 `toBe` expected `aliceContacts.length` _(expression)_
    - :176 `expect` expected _no expected value_ _(none)_
    - :177 `toEqual` expected `[` _(expression)_
    - :186 `toHaveText` expected `'Run PSI Again'` _(literal)_
    - :188 `toHaveText` expected `'Run PSI Again'` _(literal)_
    - :189 `toEqual` expected `sorted(expected)` _(expression)_
- `exhibit 2 converges only the shared element, and only after both locks` — e2e/claims.spec.ts:194
    - :199 `toContainText` expected `'unlinkable as long as the Decisional Diffie-Hellman (DDH) problem is hard'` _(literal)_
    - :200 `toContainText` expected `'provably unlinkable'` _(literal)_
    - :206 `toBe` expected `true` _(expression)_
    - :210 `toEqual` expected `['bob@example.com']` _(expression)_
    - :219 `toHaveLength` expected `2` _(literal)_
    - :220 `toBe` expected `bothSides[1]` _(expression)_
    - :222 `toBe` expected `hashOf.size` _(expression)_
    - :230 `toEqual` expected `[]` _(expression)_
    - :232 `toHaveCount` expected `2` _(literal)_
    - :236 `toBe` expected `'false'` _(literal)_
    - :246 `toEqual` expected `shared` _(expression)_
    - :247 `toEqual` expected `shared` _(expression)_
    - :250 `toBe` expected `sharedHexB` _(expression)_
    - :256 `toEqual` expected `[]` _(expression)_
    - :260 `toHaveClass` expected `/e2-snap ok/` _(regex)_
    - :262 `toHaveLength` expected `2` _(literal)_
    - :263 `toBe` expected `snapHexes[1]` _(expression)_
    - :264 `toBe` expected `true` _(expression)_
    - :269 `toEqual` expected `sorted(shared)` _(expression)_
    - :270 `toEqual` expected `sorted(shared)` _(expression)_
    - :271 `toBe` expected `'✓ YES'` _(literal)_
    - :272 `toHaveText` expected `'✓ YES'` _(literal)_
    - :273 `toEqual` expected `shared` _(expression)_
    - :274 `toBe` expected `bobSet.length` _(expression)_
    - :275 `toBe` expected `aliceSet.length` _(expression)_
    - :278 `toBeDisabled` expected _no expected value_ _(none)_
    - :280 `toBeDisabled` expected _no expected value_ _(none)_
- `the simulator reports the intersection of the sets in its own textareas` — e2e/claims.spec.ts:294
    - :298 `expect` expected _no expected value_ _(none)_
    - :299 `expect` expected _no expected value_ _(none)_
    - :302 `toBeVisible` expected `{ timeout: 15_000 }` _(expression)_
    - :305 `toBe` expected `alice.length` _(expression)_
    - :306 `toBe` expected `bob.length` _(expression)_
    - :307 `toBe` expected `expected.length` _(expression)_
    - :308 `toBe` expected `'✓'` _(literal)_
    - :309 `toEqual` expected `sorted(expected)` _(expression)_
    - :313 `toEqual` expected `[expected.length, bob.length]` _(expression)_
    - :314 `toEqual` expected `[alice.length]` _(expression)_
    - :315 `toEqual` expected `[` _(expression)_
- `the alignment grid ticks exactly the matching rows and leaks nothing else` — e2e/claims.spec.ts:321
    - :327 `toBeVisible` expected `{ timeout: 15_000 }` _(expression)_
    - :340 `toHaveLength` expected `2` _(literal)_
    - :344 `toHaveLength` expected `alice.length` _(expression)_
    - :345 `toHaveLength` expected `bob.length` _(expression)_
    - :346 `toHaveLength` expected `expected.length` _(expression)_
    - :347 `toHaveLength` expected `expected.length` _(expression)_
    - :355 `toEqual` expected `tickedB` _(expression)_
    - :357 `toEqual` expected `[]` _(expression)_
    - :359 `toEqual` expected `[]` _(expression)_
    - :360 `toBe` expected _no expected value_ _(none)_
    - :365 `toBe` expected `true` _(expression)_
    - :366 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :369 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :370 `toHaveText` expected `'Hide plaintext'` _(literal)_
    - :383 `toEqual` expected `sorted(alice)` _(expression)_
    - :384 `toEqual` expected `sorted(bob)` _(expression)_
    - :385 `toEqual` expected `sorted(expected)` _(expression)_
    - :386 `toEqual` expected `sorted(expected)` _(expression)_
    - :387 `toBe` expected `true` _(expression)_
    - :390 `toHaveText` expected `'Reveal plaintext'` _(literal)_
    - :391 `toBeHidden` expected _no expected value_ _(none)_
- `editing a set retracts the verdict instead of leaving it standing` — e2e/claims.spec.ts:394
    - :397 `toBeVisible` expected `{ timeout: 15_000 }` _(expression)_
    - :403 `toHaveCount` expected `0` _(literal)_
    - :404 `toHaveCount` expected `0` _(literal)_
    - :405 `toBeEnabled` expected _no expected value_ _(none)_
    - :406 `toHaveText` expected `'Run PSI'` _(literal)_
    - :411 `toBeVisible` expected `{ timeout: 15_000 }` _(expression)_
    - :413 `toBe` expected `1` _(literal)_
    - :414 `toEqual` expected `['y@example.com']` _(expression)_
    - :419 `toHaveCount` expected `0` _(literal)_
    - :421 `toBeVisible` expected `{ timeout: 15_000 }` _(expression)_
    - :423 `toBe` expected `1` _(literal)_
- `an empty set is refused, and the refusal names the reason` — e2e/claims.spec.ts:426
    - :431 `toHaveText` expected `'Both sets must be non-empty.'` _(literal)_
    - :432 `toHaveCount` expected `0` _(literal)_
    - :433 `toBeEnabled` expected _no expected value_ _(none)_
    - :439 `toHaveText` expected `'Both sets must be non-empty.'` _(literal)_
    - :443 `toBeVisible` expected `{ timeout: 15_000 }` _(expression)_
- `OPRF-PSI and over-size sets each say why there is no alignment grid` — e2e/claims.spec.ts:446
    - :454 `toBeVisible` expected `{ timeout: 15_000 }` _(expression)_
    - :455 `toBe` expected `2` _(literal)_
    - :456 `toEqual` expected `['b@x.com', 'c@x.com']` _(expression)_
    - :457 `toHaveCount` expected `0` _(literal)_
    - :458 `toContainText` expected _no expected value_ _(none)_
    - :468 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :470 `toBe` expected `5` _(literal)_
    - :471 `toBe` expected `'✓'` _(literal)_
    - :472 `toHaveCount` expected `0` _(literal)_
    - :473 `toContainText` expected _no expected value_ _(none)_
- `attack 1: the inflated size Alice sees is the real size plus the padding` — e2e/claims.spec.ts:480
    - :483 `toBeVisible` expected _no expected value_ _(none)_
    - :489 `toBe` expected `actual + delta` _(expression)_
    - :490 `expect` expected _no expected value_ _(none)_
    - :491 `expect` expected _no expected value_ _(none)_
    - :493 `expect` expected _no expected value_ _(none)_
    - :494 `toContainText` expected _no expected value_ _(none)_
    - :504 `toContainText` expected _no expected value_ _(none)_
    - :507 `toContainText` expected _no expected value_ _(none)_
    - :510 `toContainText` expected _no expected value_ _(none)_
- `attack 2: output-holder Alice learns the covered fraction of Bob\` — e2e/claims.spec.ts:515
    - :518 `toBeVisible` expected _no expected value_ _(none)_
    - :526 `expect` expected _no expected value_ _(none)_
    - :527 `toBe` expected `Math.round((learned.length / bobSize) * 100)` _(expression)_
    - :528 `expect` expected _no expected value_ _(none)_
    - :530 `toHaveLength` expected `bobSize` _(expression)_
    - :531 `toBe` expected `100` _(literal)_
    - :535 `toEqual` expected `[dictSize, learned.length, bobSize, coverage]` _(expression)_
    - :536 `expect` expected _no expected value_ _(none)_
- `attack 3: reused α links exactly the elements that stayed put` — e2e/claims.spec.ts:539
    - :542 `toBeVisible` expected _no expected value_ _(none)_
    - :553 `toBe` expected `trueIntersection(s1, s2).length` _(expression)_
    - :554 `toBe` expected `s2.filter((el) => !s1.includes(el)).length` _(expression)_
    - :555 `toBe` expected `s1.filter((el) => !s2.includes(el)).length` _(expression)_
    - :556 `toBe` expected `s1.length` _(expression)_
    - :557 `toBe` expected `s2.length` _(expression)_
    - :562 `toBe` expected `stable` _(expression)_
    - :563 `toBe` expected `s1.length` _(expression)_
    - :564 `toBe` expected `'✗ YES — privacy violation'` _(literal)_
    - :565 `expect` expected _no expected value_ _(none)_
    - :570 `toBe` expected `linked! > 0` _(expression)_
    - :572 `toHaveLength` expected `Math.min(3, linked!)` _(expression)_
    - :573 `toMatch` expected `/^[0-9a-f]{16}…$/` _(regex)_
    - :578 `toBe` expected `true` _(expression)_
    - :582 `expect` expected _no expected value_ _(none)_
    - :583 `toEqual` expected `[linked!, added, removed]` _(expression)_
    - :584 `expect` expected _no expected value_ _(none)_
- `attack 4: every invalid encoding is rejected on the real receive path` — e2e/claims.spec.ts:587
    - :590 `toBeVisible` expected _no expected value_ _(none)_
    - :596 `expect` expected _no expected value_ _(none)_
    - :597 `toHaveLength` expected `rows.length` _(expression)_
    - :609 `expect` expected _no expected value_ _(none)_
    - :610 `toBe` expected `'✓ rejected'` _(literal)_
    - :611 `toBe` expected `'✓ rejected by validation'` _(literal)_
    - :612 `toMatch` expected `/^[0-9a-f]{16}…[0-9a-f]{4}$/` _(regex)_
    - :619 `expect` expected _no expected value_ _(none)_
    - :621 `toBe` expected `randomAccepted ? '✗ multiplied by β' : '✓ rejected by validation'` _(expression)_
    - :626 `toMatch` expected `/^All 3 invalid-by-construction encodings were rejected by psi\.ts's bobRound2/` _(regex)_
    - :627 `expect` expected _no expected value_ _(none)_
    - :628 `expect` expected _no expected value_ _(none)_
    - :633 `expect` expected _no expected value_ _(none)_
    - :634 `expect` expected _no expected value_ _(none)_
- `attack 5: a lying OPRF Bob produces exactly the phantoms and omissions claimed` — e2e/claims.spec.ts:637
    - :640 `toBeVisible` expected _no expected value_ _(none)_
    - :647 `expect` expected _no expected value_ _(none)_
    - :648 `expect` expected _no expected value_ _(none)_
    - :653 `toHaveLength` expected `3` _(literal)_
    - :667 `toBe` expected `label` _(expression)_
    - :668 `toBe` expected `fSize` _(expression)_
    - :669 `toEqual` expected `sorted(intersection)` _(expression)_
    - :672 `expect` expected _no expected value_ _(none)_
    - :673 `expect` expected _no expected value_ _(none)_
    - :674 `expect` expected _no expected value_ _(none)_
    - :681 `toEqual` expected `[` _(expression)_
    - :689 `expect` expected _no expected value_ _(none)_
    - :690 `expect` expected _no expected value_ _(none)_
    - :691 `expect` expected _no expected value_ _(none)_
- `exhibit 5 gate tests all pass` — e2e/claims.spec.ts:696
    - :698 `toBeVisible` expected `{ timeout: 15_000 }` _(expression)_
    - :703 `expect` expected _no expected value_ _(none)_
    - :705 `expect` expected _no expected value_ _(none)_
    - :706 `toBe` expected `true` _(expression)_
    - :708 `toHaveCount` expected `0` _(literal)_
    - :713 `toContainText` expected `"Signal's published design for the same problem uses attested enclaves"` _(literal)_
    - :714 `toContainText` expected `'Signal solves'` _(literal)_
- `the canonical test vectors are self-consistent and imply the stated intersection` — e2e/claims.spec.ts:730
    - :732 `toBeVisible` expected _no expected value_ _(none)_
    - :737 `toHaveLength` expected `3` _(literal)_
    - :738 `toHaveLength` expected `3` _(literal)_
    - :742 `toBe` expected `rows.get('α seed')` _(expression)_
    - :743 `toBe` expected `rows.get('β seed')` _(expression)_
    - :751 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :753 `toBe` expected `prev` _(expression)_
    - :756 `toBe` expected `new Set([...A, ...B]).size` _(expression)_
    - :757 `toBe` expected `hashOf.size` _(expression)_
    - :768 `toEqual` expected `[A.length, A.length, B.length, B.length]` _(expression)_
    - :769 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :771 `toBe` expected `batch.length` _(expression)_
    - :778 `toEqual` expected `sorted(trueIntersection(A, B))` _(expression)_
    - :779 `expect` expected _no expected value_ _(none)_
    - :781 `expect` expected _no expected value_ _(none)_
    - :783 `expect` expected _no expected value_ _(none)_
    - :787 `toEqual` expected `[...rows.entries()]` _(expression)_
- `the wire transcript is the same trace, and its byte counts add up` — e2e/claims.spec.ts:790
    - :792 `toBeVisible` expected _no expected value_ _(none)_
    - :804 `expect` expected _no expected value_ _(none)_
    - :805 `toBe` expected `match![1]` _(expression)_
    - :808 `toHaveLength` expected `3` _(literal)_
    - :809 `toHaveLength` expected `3` _(literal)_
    - :810 `toHaveLength` expected `3` _(literal)_
    - :812 `toHaveLength` expected `0` _(literal)_
    - :817 `toHaveLength` expected `2` _(literal)_
    - :822 `expect` expected _no expected value_ _(none)_
    - :825 `toBe` expected `count * 32` _(expression)_
    - :829 `toBe` expected `lines.length` _(expression)_
    - :831 `toEqual` expected `[bytes, points]` _(expression)_
    - :832 `expect` expected _no expected value_ _(none)_
- `the copied JSON is the trace the page is showing` — e2e/claims.spec.ts:835
    - :838 `toBeVisible` expected _no expected value_ _(none)_
    - :842 `toHaveText` expected `/^Copied [\d,]+ bytes\.$/` _(regex)_
    - :844 `toBe` expected `copied.length` _(expression)_
    - :847 `toBe` expected `'PSI-GATE-v1'` _(literal)_
    - :848 `toBe` expected `'ristretto255'` _(literal)_
    - :849 `toEqual` expected `splitList(rows.get('A = {a_i}')!)` _(expression)_
    - :850 `toEqual` expected `splitList(rows.get('B = {b_j}')!)` _(expression)_
    - :851 `toBe` expected `rows.get('α (32 bytes, big-endian)')` _(expression)_
    - :852 `toBe` expected `rows.get('β (32 bytes, big-endian)')` _(expression)_
    - :854 `toBe` expected `rows.get('X_${i + 1} = α·H(a${i + 1})')` _(expression)_
    - :855 `toBe` expected `rows.get('Y_${i + 1} = β·X_${i + 1}')` _(expression)_
    - :858 `toBe` expected `rows.get('Z_${j + 1} = β·H(b${j + 1})')` _(expression)_
    - :859 `toBe` expected `rows.get('W_${j + 1} = α·Z_${j + 1}')` _(expression)_
    - :861 `toEqual` expected `sorted(trueIntersection(json.inputs.A, json.inputs.B))` _(expression)_
    - :864 `toHaveText` expected `'', { timeout: 10_000 }` _(expression)_
- `a blocked clipboard falls back and says so` — e2e/claims.spec.ts:867
    - :878 `toBeVisible` expected _no expected value_ _(none)_
    - :881 `toHaveText` expected `'Clipboard blocked — see console for JSON.'` _(literal)_
    - :884 `expect` expected _no expected value_ _(none)_
    - :885 `toBe` expected `'PSI-GATE-v1'` _(literal)_
- `the DDH sampler reaches the verdict its own statistic implies` — e2e/claims.spec.ts:888
    - :891 `toBeVisible` expected `{ timeout: 90_000 }` _(expression)_
    - :892 `toHaveCount` expected `2` _(literal)_
    - :893 `toBeEnabled` expected `{ timeout: 90_000 }` _(expression)_
    - :897 `toBe` expected `observations` _(expression)_
    - :898 `toBe` expected `30` _(literal)_
    - :899 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :907 `expect` expected _no expected value_ _(none)_
    - :908 `expect` expected _no expected value_ _(none)_
    - :912 `toHaveClass` expected `/status ok/` _(regex)_
    - :913 `toContainText` expected `'cannot reject H₀ even at α = 0.05'` _(literal)_
    - :915 `toHaveClass` expected `/status warn/` _(regex)_
    - :916 `toContainText` expected `'Rejected at α = 0.05, not rejected at α = 0.01'` _(literal)_
    - :918 `toHaveClass` expected `/status warn/` _(regex)_
    - :919 `toContainText` expected `'Rejected at α = 0.01'` _(literal)_
    - :927 `toBe` expected `0` _(literal)_
    - :928 `toBe` expected `count` _(expression)_
    - :930 `toHaveCount` expected `0` _(literal)_
- `the benchmark table is arithmetically consistent with its own timings` — e2e/claims.spec.ts:933
    - :937 `toBeVisible` expected `{ timeout: 180_000 }` _(expression)_
    - :938 `toBeEnabled` expected `{ timeout: 180_000 }` _(expression)_
    - :944 `expect` expected _no expected value_ _(none)_
    - :945 `toBe` expected `true` _(expression)_
    - :946 `toEqual` expected `['hashToPoint', 'scalarMul', 'randomScalar']` _(expression)_
    - :953 `expect` expected _no expected value_ _(none)_
    - :954 `expect` expected _no expected value_ _(none)_
    - :960 `expect` expected _no expected value_ _(none)_
    - :964 `expect` expected _no expected value_ _(none)_
    - :972 `expect` expected _no expected value_ _(none)_
    - :974 `expect` expected _no expected value_ _(none)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (19004 bytes)
- `scripts/challenge-mutations.mjs` (12343 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 24524 bytes):

```markdown
## What It Is

Browser-based Private Set Intersection (PSI) demo implementing the classic
Diffie-Hellman-based PSI protocol (Meadows 1986, Huberman-Franklin-Hogg 1999).
Two parties compute `A ∩ B` without revealing non-matching elements to each other.

Uses **ristretto255** via `@noble/curves` for DDH-hard group operations and
RFC 9380-compliant hash-to-curve. Demonstrates the three-round interactive protocol,
side-by-side comparison of what each party learns, and five executable attack scenarios
(set size inflation, dictionary enumeration, scalar reuse, malformed points, and a lying
OPRF publisher) with honest discussion of PSI's limitations. All cryptography runs
in-browser — no backends, no servers.

A **Challenge** tab lets students write the dictionary attack themselves in Python, inside the
page: as a dishonest Alice they learn the server's whole list of invented phone numbers, and then
measure how the same attack fails when the range of possible numbers is ten times larger than the
budget.
```

Full README: https://github.com/systemslibrarian/crypto-lab-psi-gate/blob/HEAD/README.md

---

## Blind Relay

- **slug**: `crypto-lab-blind-relay`
- **repo**: https://github.com/systemslibrarian/crypto-lab-blind-relay
- **live**: https://systemslibrarian.github.io/crypto-lab-blind-relay/
- **commit_sha**: `60d654239b2a251d5788c06d6db782ee7bc0de4f` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PRIVACY | PROTOCOLS  ·  **level**: advanced  ·  **--accent**: #7e22ce
- **MISSING FIELDS**: verification

**Name (H1)**: Blind Relay  — _read from index.html_

**Subtitle**: Oblivious HTTP · RFC 9458 · HPKE  — _read from index.html_

**Description**: Runs a real HPKE-sealed, BHTTP-encoded request through a simulated relay and gateway so you can watch exactly what each party knows — then flip the switch that lets them compare notes.  — _read from index.html_

**Why it matters**: A direct HTTP connection gives the server your network address and your request. OHTTP separates those across a relay and a gateway. The gateway can still recognize you if your request contains a name or account identifier.  — _read from index.html_

**Card copy**: Oblivious HTTP splits what is known: a relay sees your address and a gateway sees your request. Turn on collusion and watch the privacy guarantee disappear.

**Chips**: OHTTP · HPKE · Binary HTTP · RFC 9458

**Implements**: ChaCha20 `src/main.ts:3`, ChaCha20-Poly1305 `src/main.ts:3`, DHKEM `src/main.ts:2`, HKDF `src/ohttp/response.ts:22`, HPKE `vite.config.ts:15`, Poly1305 `src/main.ts:3`, SHA-256 `src/ohttp/response.ts:23`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: AES `src/relay/exchange.ts:103`, X25519 `src/ohttp/keyconfig.ts:32`

**References**: AES, Diffie-Hellman, Encrypted Client Hello, Privacy Pass, Private information retrieval, X25519

**Standards body**: IETF, NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1109/sp.2005.12` — first seen README.md:202 (2×)
- `10.1145/2508859.2516651` — first seen README.md:203 (2×)
- `10.1145/358549.358563` — first seen README.md:199 (2×)
- `10.14722/ndss.2020.24301` — first seen README.md:201 (3×)
- `10.17487/rfc9180` — first seen README.md:198 (2×)
- `10.17487/rfc9458` — first seen README.md:197 (3×)
- `10.2478/popets-2021-0085` — first seen README.md:200 (2×)
- `doi.org/10.1109/sp.2005.12` — first seen README.md:202 (2×)
- `doi.org/10.1145/2508859.2516651` — first seen README.md:203 (2×)
- `doi.org/10.1145/358549.358563` — first seen README.md:199 (2×)
- `doi.org/10.14722/ndss.2020.24301` — first seen README.md:201 (2×)
- `doi.org/10.17487/rfc9180` — first seen README.md:198 (2×)
- `doi.org/10.17487/rfc9458` — first seen README.md:197 (2×)
- `doi.org/10.2478/popets-2021-0085` — first seen README.md:200 (2×)
- `ePrint 2020/243` — first seen README.md:204 (2×)
- `eprint.iacr.org/2020/243` — first seen README.md:204 (2×)
- `RFC 2606` — first seen src/relay/exchange.ts:38 (1×)
- `RFC 5737` — first seen README.md:29 (4×)
- `RFC 9000` — first seen src/ohttp/bhttp.ts:37 (1×)
- `RFC 9180` — first seen README.md:16 (6×)
- `RFC 9292` — first seen README.md:22 (14×)
- `RFC 9458` — first seen README.md:1 (25×)
- `RFC 9576` — first seen README.md:114 (2×)
- `rfc9458` — first seen README.md:8 (2×)
- `rfc9576` — first seen README.md:114 (2×)

**Stated limitations (page)**:

- _(honesty, src/ui/statics.ts)_ Real: every cryptographic byte. HPKE (RFC 9180) runs the hub lab's implementation — DHKEM(X25519, HKDF-SHA256), HKDF-SHA256, AES-128-GCM / ChaCha20-Poly1305 — and this lab adds the genuine RFC 9458 encapsulation around it: key config, 7-byte header, info binding, and the exported-secret response schedule, all verified against the RFC 9458 Appendix A test vector. Requests are genuinely BHTTP-encoded (RFC 9292). The relay panel shows the actual ciphertext; the gateway panel shows the actual decryption.

**README — What Can Go Wrong**:

```text
- **Collusion** — the guarantee is a promise between two organizations; the demo's switch shows
  the failure is total and requires no cryptanalysis.
- **Per-user key configs** — a gateway handing each client a distinct key config turns the key
  itself into a tracking cookie (RFC 9458 §7 requires key consistency).
- **Identifying request content** — OHTTP anonymizes the envelope, not the letter; cookies or
  account tokens inside the request re-link everything.
- **Traffic analysis** — one request in, one request out: anyone reading both logs can correlate
  by size and timing without the parties "colluding" formally — exhibit 3 performs the size join
  live and shows BHTTP padding as the (partial) countermeasure.
- **Malleability is not the risk** — flipping any byte fails closed (AEAD); a hostile relay can
  deny service but cannot read or undetectably alter.
```

**Claims tested** (e2e/claims.spec.ts, 18 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:44
    - :44 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:61
    - :61 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:82
    - :82 `toBeEnabled` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:84
    - :84 `toContainText` expected `'Step 9 of 9'` _(literal)_
- `editing a request retires its exchange, then preserves the exact new input on rerun` — e2e/claims.spec.ts:87
    - :92 `expect` expected _no expected value_ _(none)_
    - :93 `toContainText` expected `'identifier'` _(literal)_
    - :96 `toBeDisabled` expected _no expected value_ _(none)_
    - :97 `toBeDisabled` expected _no expected value_ _(none)_
    - :98 `toBeDisabled` expected _no expected value_ _(none)_
    - :99 `toBeDisabled` expected _no expected value_ _(none)_
    - :100 `toBeHidden` expected _no expected value_ _(none)_
    - :101 `toContainText` expected `'No exchange yet'` _(literal)_
    - :102 `expect` expected _no expected value_ _(none)_
    - :103 `toHaveCount` expected `0` _(literal)_
    - :104 `toEqual` expected `[]` _(expression)_
    - :112 `toBe` expected `true` _(expression)_
    - :118 `toBe` expected `'0003'` _(literal)_
    - :125 `toBe` expected `Buffer.byteLength(JSON.stringify({ note: '' }))` _(expression)_
    - :130 `toBeEnabled` expected _no expected value_ _(none)_
    - :131 `toBeEnabled` expected _no expected value_ _(none)_
- `pipeline: the wire bytes the relay carries ARE the client\` — e2e/claims.spec.ts:138
    - :145 `toEqual` expected `[` _(expression)_
    - :157 `toBe` expected `sealed` _(expression)_
    - :162 `toHaveLength` expected `64` _(literal)_
    - :163 `toBe` expected `enc` _(expression)_
    - :164 `expect` expected _no expected value_ _(none)_
    - :170 `toBe` expected `'${label}00${sealed.slice(0, 14)}'` _(expression)_
    - :175 `expect` expected _no expected value_ _(none)_
    - :176 `toBe` expected `sealed.length / 2` _(expression)_
    - :178 `toBe` expected `carriedResponse.length / 2` _(expression)_
    - :181 `toBe` expected `knows(client, 'request (plaintext)')` _(expression)_
    - :182 `toBe` expected `knows(client, 'request (plaintext)')` _(expression)_
    - :186 `expect` expected _no expected value_ _(none)_
    - :187 `expect` expected _no expected value_ _(none)_
- `pipeline: the sealed request really is sealed — the query is visible to the client and gateway, absent from the relay` — e2e/claims.spec.ts:191
    - :204 `expect` expected _no expected value_ _(none)_
    - :205 `expect` expected _no expected value_ _(none)_
    - :206 `expect` expected _no expected value_ _(none)_
    - :211 `expect` expected _no expected value_ _(none)_
    - :212 `expect` expected _no expected value_ _(none)_
    - :213 `expect` expected _no expected value_ _(none)_
- `pipeline: facts appear only at the step where the party acquires them` — e2e/claims.spec.ts:216
    - :220 `toContainText` expected `'Step 1 of 9'` _(literal)_
    - :224 `toEqual` expected `[]` _(expression)_
    - :225 `toEqual` expected `[]` _(expression)_
    - :226 `expect` expected _no expected value_ _(none)_
    - :228 `toBeDisabled` expected _no expected value_ _(none)_
    - :229 `toBeEnabled` expected _no expected value_ _(none)_
    - :233 `toContainText` expected `'Step 4 of 9'` _(literal)_
    - :235 `expect` expected _no expected value_ _(none)_
    - :236 `toBe` expected `raw(knows(parties[0], 'sealed request'))` _(expression)_
    - :238 `toEqual` expected `[]` _(expression)_
    - :242 `toContainText` expected `'Step 5 of 9'` _(literal)_
    - :244 `toBe` expected `knows(parties[0], 'request (plaintext)')` _(expression)_
    - :248 `toContainText` expected `'Step 9 of 9'` _(literal)_
    - :249 `toBeDisabled` expected _no expected value_ _(none)_
    - :250 `toBeDisabled` expected _no expected value_ _(none)_
    - :251 `toBeEnabled` expected _no expected value_ _(none)_
- `key schedules: salt is literally enc ‖ response_nonce, the response nonce rides the wire, and both sides derive the same key` — e2e/claims.spec.ts:258
    - :270 `toBe` expected `enc + nonce` _(expression)_
    - :273 `toHaveLength` expected `64` _(literal)_
    - :276 `toHaveLength` expected `32` _(literal)_
    - :277 `toHaveLength` expected `24` _(literal)_
    - :278 `toBe` expected `sched(rows, 'labeled key schedule')` _(expression)_
    - :284 `toBe` expected `true` _(expression)_
    - :288 `expect` expected _no expected value_ _(none)_
    - :289 `expect` expected _no expected value_ _(none)_
    - :290 `expect` expected _no expected value_ _(none)_
    - :294 `expect` expected _no expected value_ _(none)_
    - :295 `toBe` expected `'200'` _(literal)_
    - :297 `toBe` expected `'chest pain symptoms'` _(literal)_
    - :298 `toBe` expected `true` _(expression)_
- `the AEAD you pick is bound into the header on the wire and changes the derived key length` — e2e/claims.spec.ts:301
    - :311 `toBe` expected `'01' + '0020' + '0001' + '0001'` _(expression)_
    - :312 `toBe` expected `true` _(expression)_
    - :313 `toHaveLength` expected `32` _(literal)_
    - :319 `toBe` expected `'01' + '0020' + '0001' + '0003'` _(expression)_
    - :320 `toBe` expected `true` _(expression)_
    - :322 `toHaveLength` expected `64` _(literal)_
- `POST shape: the gateway reads the body it was sent and the target echoes its exact byte length` — e2e/claims.spec.ts:325
    - :333 `toBe` expected `'POST https://api.example.com/v1/submit'` _(literal)_
    - :334 `toBe` expected `'POST https://api.example.com/v1/submit'` _(literal)_
    - :338 `toBe` expected `'POST'` _(literal)_
    - :339 `toBe` expected `'/v1/submit'` _(literal)_
    - :343 `toBe` expected `expected` _(expression)_
- `collusion: the joined row is exactly the relay\` — e2e/claims.spec.ts:350
    - :358 `toBe` expected `knows(client, 'own identity')` _(expression)_
    - :361 `toHaveAttribute` expected `'aria-checked', 'false'` _(expression)_
    - :362 `toContainText` expected `'HOLDS'` _(literal)_
    - :363 `toHaveCount` expected `0` _(literal)_
    - :366 `toHaveAttribute` expected `'aria-checked', 'true'` _(expression)_
    - :370 `expect` expected _no expected value_ _(none)_
    - :371 `expect` expected _no expected value_ _(none)_
    - :375 `expect` expected _no expected value_ _(none)_
    - :376 `expect` expected _no expected value_ _(none)_
    - :377 `expect` expected _no expected value_ _(none)_
    - :380 `toContainText` expected `'Every HPKE seal/open verified'` _(literal)_
    - :381 `toHaveCount` expected `0` _(literal)_
    - :385 `toHaveAttribute` expected `'aria-checked', 'false'` _(expression)_
    - :386 `toContainText` expected `'HOLDS'` _(literal)_
    - :387 `toHaveCount` expected `0` _(literal)_
- `attacks: a wrong key and a flipped byte both fail closed; the leaked key recovers the exact plaintext` — e2e/claims.spec.ts:394
    - :405 `toBeVisible` expected _no expected value_ _(none)_
    - :408 `expect` expected _no expected value_ _(none)_
    - :410 `toBe` expected `raw(knows(gateway, 'HPKE private key'))` _(expression)_
    - :411 `expect` expected _no expected value_ _(none)_
    - :412 `expect` expected _no expected value_ _(none)_
    - :413 `toContainText` expected `'HOLDS'` _(literal)_
    - :414 `toHaveCount` expected `0` _(literal)_
    - :415 `toContainText` expected `'decryption failed'` _(literal)_
    - :421 `expect` expected _no expected value_ _(none)_
    - :423 `expect` expected _no expected value_ _(none)_
    - :424 `expect` expected _no expected value_ _(none)_
    - :425 `expect` expected _no expected value_ _(none)_
    - :426 `expect` expected _no expected value_ _(none)_
    - :427 `toContainText` expected `'fails closed'` _(literal)_
    - :428 `toHaveCount` expected `0` _(literal)_
    - :432 `toBeVisible` expected _no expected value_ _(none)_
    - :435 `expect` expected _no expected value_ _(none)_
    - :438 `toBe` expected `raw(knows(client, 'request as BHTTP bytes'))` _(expression)_
    - :440 `expect` expected _no expected value_ _(none)_
    - :441 `toBe` expected `knows(gateway, 'request (decrypted)')` _(expression)_
    - :442 `toContainText` expected `'BROKEN'` _(literal)_
    - :443 `toHaveCount` expected `0` _(literal)_
    - :444 `toContainText` expected `'Decryption succeeded'` _(literal)_
- `correlation, unpadded: the size join identifies every client, and every row it claims is backed by the logs` — e2e/claims.spec.ts:451
    - :459 `toHaveLength` expected `4` _(literal)_
    - :460 `toHaveLength` expected `4` _(literal)_
    - :466 `toBe` expected `4` _(literal)_
    - :467 `toEqual` expected `gatewaySizes` _(expression)_
    - :468 `toEqual` expected `[...gatewaySizes].sort((a, b) => a - b)` _(expression)_
    - :469 `toBe` expected `4` _(literal)_
    - :473 `toHaveLength` expected `4` _(literal)_
    - :478 `expect` expected _no expected value_ _(none)_
    - :479 `expect` expected _no expected value_ _(none)_
    - :481 `toHaveCount` expected `0` _(literal)_
    - :486 `expect` expected _no expected value_ _(none)_
    - :487 `expect` expected _no expected value_ _(none)_
    - :488 `toContainText` expected `'nothing was decrypted'` _(literal)_
    - :489 `toHaveCount` expected `0` _(literal)_
    - :494 `toHaveLength` expected `4` _(literal)_
    - :497 `expect` expected _no expected value_ _(none)_
    - :498 `expect` expected _no expected value_ _(none)_
    - :500 `toContainText` expected _no expected value_ _(none)_
- `correlation, padded: sizes collapse to one anonymity set, timing still names everyone` — e2e/claims.spec.ts:505
    - :514 `expect` expected _no expected value_ _(none)_
    - :521 `toBeDisabled` expected _no expected value_ _(none)_
    - :522 `toBeDisabled` expected _no expected value_ _(none)_
    - :523 `toContainText` expected `'Padding ON'` _(literal)_
    - :530 `toBe` expected `1` _(literal)_
    - :533 `toBe` expected `padTo + overhead` _(expression)_
    - :534 `toEqual` expected `relaySizes` _(expression)_
    - :536 `toBe` expected `4` _(literal)_
    - :539 `toHaveCount` expected `0` _(literal)_
    - :541 `toHaveLength` expected `1` _(literal)_
    - :542 `expect` expected _no expected value_ _(none)_
    - :543 `expect` expected _no expected value_ _(none)_
    - :544 `expect` expected _no expected value_ _(none)_
    - :547 `expect` expected _no expected value_ _(none)_
    - :548 `toHaveCount` expected `0` _(literal)_
    - :553 `toHaveLength` expected `4` _(literal)_
    - :555 `expect` expected _no expected value_ _(none)_
    - :556 `expect` expected _no expected value_ _(none)_
    - :557 `expect` expected _no expected value_ _(none)_
    - :558 `toHaveCount` expected `0` _(literal)_
- `play advances the pipeline and pause stops it` — e2e/claims.spec.ts:565
    - :569 `toContainText` expected `'Step 1 of 9'` _(literal)_
    - :572 `toContainText` expected `'Pause'` _(literal)_
    - :573 `toContainText` expected `'Step 3 of 9', { timeout: 10000 }` _(expression)_
    - :576 `toContainText` expected `'Play all steps'` _(literal)_
    - :579 `toBe` expected `frozen` _(expression)_
- `the comparison table states an assumption for each of the four architectures` — e2e/claims.spec.ts:582
    - :585 `toHaveCount` expected `5` _(literal)_
    - :587 `toHaveCount` expected `4` _(literal)_
    - :588 `toContainText` expected `'2 specific parties do not collude'` _(literal)_
    - :589 `toContainText` expected `'information-theoretic'` _(literal)_
- `changing padding retires an in-flight crowd result before it can overwrite the new state` — e2e/claims.spec.ts:592
    - :596 `toContainText` expected `'Padding ON'` _(literal)_
    - :598 `toContainText` expected `'Padding ON'` _(literal)_
    - :599 `toHaveCount` expected `0` _(literal)_
    - :600 `toBeDisabled` expected _no expected value_ _(none)_
    - :601 `toBeDisabled` expected _no expected value_ _(none)_

**Mutation records** (1 file(s)):

- `docs/evidence/student-challenge-mutations.json` (26426 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 20037 bytes):

```markdown
## What It Is

An interactive browser demo of **Oblivious HTTP (RFC 9458)**: a three-party HTTP request where the
**relay** sees the client connection address and an encrypted request. The **gateway** sees the relay’s
address and decrypts the request. A name, cookie, or account identifier in that request can identify the client
even when the operators keep their records separate ([RFC 9458 §6.1](https://www.rfc-editor.org/rfc/rfc9458.html#section-6.1)).

The point it teaches: encryption stops a party from *reading* data — it does nothing about a party
*knowing that you asked*. OHTTP gets privacy from a different move entirely: splitting knowledge
between two parties who must not collude. **Privacy as an architecture, not an algorithm.**

The cryptography is real and runs in your tab:

- **HPKE (RFC 9180)** — consumed from the hub lab
  [crypto-lab-hpke-envelope](https://github.com/systemslibrarian/crypto-lab-hpke-envelope)
  (DHKEM(X25519, HKDF-SHA256) · HKDF-SHA256 · AES-128-GCM / ChaCha20-Poly1305), not reimplemented here.
- **RFC 9458 encapsulation** — hand-rolled in this repo: key configuration, the 7-byte header,
  the `info` binding, and the exported-secret response key schedule, all verified against the
  RFC 9458 Appendix A test vector.
- **Binary HTTP (RFC 9292)** — a hand-rolled known-length codec covering exactly the messages the
  demo sends (not a conformance suite).
- **Challenge** — write a Python program that reads the relay's and the gateway's records from
  fresh two-client OHTTP games and names the client that sent a sensitive request. Four
  constructions show which records protect the client and which records give the client away.

The **network is simulated**: all four parties live in one page, and the IP addresses are
RFC 5737 documentation placeholders. The relay and gateway must operate independently. Request content and observable metadata can still link exchanges.
**Not production crypto — a teaching demo.**
```

Full README: https://github.com/systemslibrarian/crypto-lab-blind-relay/blob/HEAD/README.md

---

## DP Noise

- **slug**: `crypto-lab-dp-noise`
- **repo**: https://github.com/systemslibrarian/crypto-lab-dp-noise
- **live**: https://systemslibrarian.github.io/crypto-lab-dp-noise/
- **commit_sha**: `adaaf23fec64f36ad757c125767e59de9cd5fbdb` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PRIVACY  ·  **level**: advanced  ·  **--accent**: #ec4899
- **MISSING FIELDS**: verification

**Name (H1)**: DP Noise  — _read from index.html_

**Subtitle**: Differential privacy · ε-δ · Laplace mechanism  — _read from index.html_

**Description**: Compare noisy counts from two payrolls that differ by one person. With discrete Laplace noise, ε bounds how much a release can change the odds between those two possibilities. Switch to Gaussian noise to see how δ enters the guarantee, then explore what repeated releases cost.  — _read from index.html_

**Why it matters**: Publishing only aggregates is not privacy: two innocuous totals subtract to one person's salary. Differential privacy is the first definition that survives an attacker who already knows everything else, and it is what now stands between you and the 2020 US Census, your iPhone keyboard, and Chrome's telemetry.  — _read from index.html_

**Card copy**: Real payroll differential privacy keeps distinguishing advantage bounded; an expert card computes distinct ℓ-diversity, ordered t-closeness, utility loss, and linked-release disclosure, while geo-indistinguishability computes its ε-times-distance privacy bound.

**Chips**: Laplace Mechanism · Gaussian Mechanism · Planar Laplace Mechanism · &#949;-&#948; Budget · Composition · ℓ-Diversity · t-Closeness

**Implements**: Gaussian mechanism `src/dp/discrete.ts:40`, Laplace mechanism `src/dp/laplace.ts:45`, Planar Laplace mechanism `src/dp/geo.ts:134`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: Bloom filter `src/dp/params.ts:62`

**References**: Bloom filter, CKKS

**Standards body**: _none_

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/11681878_14` — first seen README.md:235 (2×)
- `10.1109/sp46214.2022.9833672` — first seen README.md:238 (2×)
- `10.1145/1401890.1401926` — first seen README.md:236 (2×)
- `10.1145/2382196.2382264` — first seen README.md:237 (2×)
- `10.1561/0400000042` — first seen README.md:234 (4×)
- `10.29012/jpc.784` — first seen README.md:240 (4×)
- `10.48550/arxiv.1808.10410` — first seen README.md:239 (2×)
- `arXiv:0803.0032` — first seen README.md:125 (2×)
- `arXiv:1212.1984` — first seen README.md:33 (2×)
- `doi.org/10.1007/11681878_14` — first seen README.md:235 (2×)
- `doi.org/10.1109/sp46214.2022.9833672` — first seen README.md:238 (2×)
- `doi.org/10.1145/1401890.1401926` — first seen README.md:236 (2×)
- `doi.org/10.1145/2382196.2382264` — first seen README.md:237 (2×)
- `doi.org/10.1561/0400000042` — first seen README.md:234 (2×)
- `doi.org/10.29012/jpc.784` — first seen README.md:240 (2×)
- `doi.org/10.48550/arxiv.1808.10410` — first seen README.md:239 (2×)

**README — What Can Go Wrong**:

```text
- **A float sampler.** `b·ln(u)` over a double-precision uniform does not have the Laplace distribution — it has one with gaps and duplicated masses whose low-order bits depend on the true answer. Mironov (CCS 2012) recovers the answer from them. Exhibit 4 offers this mode, labelled; the page's default draws only exact rational Bernoullis.
- **A lattice mismatch.** If neighbouring answers lie at different offsets from the grid, adding integer grid steps leaves disjoint supports. The page rounds the true answer onto a shared grid first and uses a conservative rounded sensitivity bound of `gridSteps + 1`. Discrete Laplace divides ε by that bound. Discrete Gaussian evaluates its numerical δ using the same shift bound and its own sampled variance. The dial's noise interval is centred on the rounded answer when rounding applies.
- **Sensitivity read off the data.** Δ must come from a declared bound. A Δ computed from the observed maximum salary is itself a function of the data and leaks it.
- **No composition accounting.** Exhibit 5 runs the averaging attack: individually private answers, averaged, give the true value. Privacy that is displayed but never charged is not privacy.
- **A budget that warns instead of refusing.** A release cannot be un-released. The only fail-closed response to an exhausted budget is to stop answering, which is what `Ledger.request` does — it returns `null`, and the caller is required to treat that as "no answer exists".
- **Quoting an ε without its provenance or its conversion.** Exhibit 6 shows the same Census release carrying defensible ε labels from 17.43 to 19.61, depending only on which bound converted ρ and whether two files' ε were added or their ρ summed first.
- **Quoting a location ε without a metric or unit.** `ε = 0.5` in Exhibit 7 means `0.5 km⁻¹` on a local Euclidean plane. Changing kilometres to metres without changing ε changes the guarantee by a factor of one thousand.
- **Clamping a noisy count.** Drawing once and clamping the released value to a fixed public range preserves its privacy guarantee, though it can bias the estimate. Redrawing until a value falls in range conditions the distribution on acceptance. Its normalising constant can depend on the confidential input, so that bounded mechanism needs its own privacy analysis and calibration. [The Bounded Laplace Mechanism](https://arxiv.org/abs/1808.10410).
- **What the decoder observes.** A guarantee for the stored, decoded value alone does not cover everything the decoder saw. If a release protocol sends quantization messages or shares random dither, its analysis must cover their joint distribution. Any observable timing or retained state also belongs in the stated threat model. [Communication-Efficient Laplace Mechanism via Random Quantization](https://arxiv.org/abs/2309.06982).
- **Cropping and renormalising at a map boundary.** A finite output set gives different normalising constants to inputs near its border. The executable grid control shows the naive rate-ε shortcut violating an εd bound; deterministic post-processing of an already-private ideal draw and defining a new renormalised grid mechanism are not the same operation.
- **Treating one protected point as a protected path.** Independent releases compose, and correlated trajectories require an explicit model. The path panel pays the sum of the per-point bounds and labels its two-candidate example rather than claiming general trajectory privacy.
- **Treating ℓ-diversity or t-closeness as a privacy guarantee.** They are criteria on one published table. Two tables that each satisfy them, published independently, can still disclose an individual's sensitive value exactly — the card in Exhibit 1 does it with two releases of the same sixteen people. Neither criterion quantifies over what else has been released, which is the gap differential privacy was defined to close.
- **Expecting DP to protect a group.** ε bounds what can be learned about *one person*. Conclusions about a 
```

**Claims tested** (e2e/claims.spec.ts, 13 test(s)):

- `the differencing comparison follows the session budget without charging or resampling it` — e2e/claims.spec.ts:3
    - :11 `toContainText` expected `'ε = 2 per run'` _(literal)_
    - :12 `toContainText` expected `'ε = 10 across the five runs'` _(literal)_
    - :13 `toContainText` expected `'budget 1.50, charged 0.000, remaining 1.500'` _(literal)_
    - :14 `toContainText` expected `'admit the first query and refuse the second'` _(literal)_
    - :15 `toContainText` expected `'Nothing released yet.'` _(literal)_
    - :18 `toContainText` expected `'budget 3.00, charged 0.000, remaining 3.000'` _(literal)_
    - :19 `toContainText` expected `'admit both queries of one run'` _(literal)_
    - :20 `toEqual` expected `answers` _(expression)_
    - :21 `toContainText` expected `'Nothing released yet.'` _(literal)_
    - :24 `toContainText` expected `'budget 3.00, charged 1.500, remaining 1.500'` _(literal)_
    - :25 `toContainText` expected `'admit the first query and refuse the second'` _(literal)_
    - :27 `toContainText` expected `'budget 3.00, charged 2.500, remaining 0.500'` _(literal)_
    - :28 `toContainText` expected `'refuse the first query'` _(literal)_
    - :31 `toContainText` expected `'admit both queries of one run'` _(literal)_
    - :33 `toContainText` expected `'budget 10.00, charged 0.000, remaining 10.000'` _(literal)_
    - :34 `toContainText` expected `'admit both queries of one run'` _(literal)_
    - :35 `toContainText` expected `'all five runs would remain within this budget'` _(literal)_
    - :37 `toContainText` expected `'Nothing released yet.'` _(literal)_
    - :38 `toContainText` expected `'does not charge the session ledger'` _(literal)_
- `the scope card points to current CI evidence instead of a stale test count` — e2e/claims.spec.ts:41
    - :45 `toContainText` expected `'current CI run'` _(literal)_
    - :46 `toContainText` expected `'executes the full Vitest suite before it can build or deploy'` _(literal)_
    - :47 `toContainText` expected `'rather than a test count copied into this page'` _(literal)_
    - :48 `toContainText` expected `/\b\d+ tests pass\b/i` _(regex)_
    - :49 `toHaveAttribute` expected _no expected value_ _(none)_
    - :57 `expect` expected _no expected value_ _(none)_
- `geo bound and finite-grid labels follow independently recomputed probabilities` — e2e/claims.spec.ts:104
    - :108 `expect` expected _no expected value_ _(none)_
    - :109 `expect` expected _no expected value_ _(none)_
    - :113 `toBeCloseTo` expected `epsilon * separation, 14` _(expression)_
    - :114 `toBeCloseTo` expected `epsilon * separation, 14` _(expression)_
    - :115 `toBeCloseTo` expected `Math.exp(epsilon * separation), 14` _(expression)_
    - :133 `toBeCloseTo` expected `naive, 14` _(expression)_
    - :134 `toBeCloseTo` expected `repaired, 14` _(expression)_
    - :135 `expect` expected _no expected value_ _(none)_
    - :136 `expect` expected _no expected value_ _(none)_
    - :137 `toContainText` expected `'violates bound'` _(literal)_
    - :138 `toContainText` expected `'within bound'` _(literal)_
- `geo sampled utility is the current seeded run and parameter edits retire it` — e2e/claims.spec.ts:141
    - :165 `toBeCloseTo` expected `sum / 2_000, 13` _(expression)_
    - :166 `toBeCloseTo` expected `within / 2_000, 14` _(expression)_
    - :167 `toBeCloseTo` expected `nearest / 2_000, 14` _(expression)_
    - :168 `toBeCloseTo` expected `4, 14` _(expression)_
    - :169 `toBeCloseTo` expected `1 - 2 / Math.E, 14` _(expression)_
    - :172 `toContainText` expected `'No planar samples drawn yet'` _(literal)_
    - :173 `toContainText` expected `'No release transcript yet'` _(literal)_
- `geo path inference uses the visible transcript and pays for every release` — e2e/claims.spec.ts:176
    - :191 `toBeCloseTo` expected `loss, 13` _(expression)_
    - :192 `toBeCloseTo` expected `4 * 0.5 * 1, 14` _(expression)_
    - :193 `toBeCloseTo` expected `posterior, 13` _(expression)_
    - :194 `toHaveCount` expected `4` _(literal)_
    - :195 `toContainText` expected _no expected value_ _(none)_
- `the class table is the arithmetic the registry rows imply, not a label` — e2e/claims.spec.ts:267
    - :272 `toHaveLength` expected `16` _(literal)_
    - :273 `toBe` expected `2` _(literal)_
    - :274 `toBe` expected `3` _(literal)_
    - :277 `toEqual` expected `[4, 3, 3, 4, 2]` _(expression)_
    - :290 `toHaveLength` expected `groups.size` _(expression)_
    - :296 `expect` expected _no expected value_ _(none)_
    - :304 `toBe` expected `members!.length` _(expression)_
    - :305 `toBe` expected `'[${counts.join(',')}]'` _(expression)_
    - :306 `toBe` expected `distinct` _(expression)_
    - :307 `toBe` expected `'${expected.n}/${expected.d}'` _(expression)_
    - :312 `toBe` expected `withinT` _(expression)_
- `the similarity class is distinct 3-diverse and still over t, computed both ways` — e2e/claims.spec.ts:316
    - :330 `toBe` expected `3` _(literal)_
    - :331 `toBe` expected `true` _(expression)_
    - :336 `toBe` expected `true` _(expression)_
    - :339 `toHaveText` expected `'${d.n}/${d.d}'` _(expression)_
    - :340 `toContainText` expected `'over t'` _(literal)_
    - :341 `toContainText` expected `'still over t'` _(literal)_
- `the repaired release passes t at equality and the page says what it cost` — e2e/claims.spec.ts:344
    - :364 `toBe` expected `'9/64'` _(literal)_
    - :366 `toContainText` expected `'Meets k'` _(literal)_
    - :374 `toHaveText` expected `String(truth)` _(expression)_
    - :375 `toHaveText` expected `'[0, ${possible}]'` _(expression)_
    - :376 `toHaveText` expected `String(possible)` _(expression)_
    - :381 `toHaveText` expected `'[${truth}, ${truth}]'` _(expression)_
    - :382 `toHaveText` expected `'0'` _(literal)_
- `the intersection is the one the two rendered candidate sets imply` — e2e/claims.spec.ts:385
    - :391 `toHaveLength` expected `3` _(literal)_
    - :392 `toContainText` expected _no expected value_ _(none)_
    - :397 `toContainText` expected `'not attacker-visible'` _(literal)_
    - :430 `toBe` expected `k` _(expression)_
    - :431 `toBe` expected `l` _(expression)_
    - :432 `toBe` expected `'${max.n}/${max.d}'` _(expression)_
    - :433 `toBe` expected `true` _(expression)_
    - :434 `expect` expected _no expected value_ _(none)_
    - :438 `toHaveText` expected `'{${expected.join(', ')}}'` _(expression)_
    - :443 `toBe` expected `true` _(expression)_
    - :444 `toBe` expected `true` _(expression)_
    - :447 `toBe` expected `true` _(expression)_
    - :452 `toBe` expected `true` _(expression)_
    - :453 `expect` expected _no expected value_ _(none)_
- `the deterministic-release counterexample is computed, and keeps its scope` — e2e/claims.spec.ts:456
    - :462 `toContainText` expected `'differ'` _(literal)_
    - :463 `toContainText` expected `'1 ≤ e^ε · 0'` _(literal)_
    - :464 `toContainText` expected `'no finite ε satisfies that'` _(literal)_
    - :468 `toContainText` expected `'about THIS'` _(literal)_
    - :469 `toContainText` expected `'could never appear inside some differentially private mechanism'` _(literal)_
    - :470 `toContainText` expected `'does not stop a release teaching true things about a population'` _(literal)_
- `the recap quotes the averaging slider\` — e2e/claims.spec.ts:473
    - :479 `toHaveValue` expected `'600'` _(literal)_
    - :480 `toHaveText` expected `'600'` _(literal)_
    - :482 `toContainText` expected `'Six hundred individually-private answers'` _(literal)_
    - :483 `toContainText` expected `'Two thousand'` _(literal)_
- `Gaussian tail probability, excess and posterior follow the selected mechanism` — e2e/claims.spec.ts:486
    - :496 `toBeCloseTo` expected `Math.exp(signedLog), 4` _(expression)_
    - :497 `toBe` expected `signedLog` _(expression)_
    - :499 `toContainText` expected `'73.1%'` _(literal)_
    - :510 `toContainText` expected `'tail probability under P is ${tail}'` _(expression)_
    - :511 `toContainText` expected `'minimum δ for these two distributions is approximately ${excess}'` _(expression)_
    - :512 `toContainText` expected `'Arbitrarily close to 100%'` _(literal)_
    - :516 `toContainText` expected `'73.1%'` _(literal)_
    - :517 `toContainText` expected `'Arbitrarily close'` _(literal)_
    - :520 `toContainText` expected `'Not quite'` _(literal)_
    - :522 `toContainText` expected `'Correct'` _(literal)_
    - :523 `toContainText` expected `'sum the differences'` _(literal)_
- `privacy dial uses the selected mechanism for certainty and its 95% error interval` — e2e/claims.spec.ts:526
    - :534 `expect` expected _no expected value_ _(none)_
    - :535 `toHaveText` expected `'0'` _(literal)_
    - :536 `toContainText` expected `'±0'` _(literal)_
    - :538 `toHaveText` expected `'3'` _(literal)_
    - :539 `toHaveText` expected `'73.1%'` _(literal)_
    - :541 `toHaveText` expected `'7'` _(literal)_
    - :542 `toHaveText` expected `'Arbitrarily close to 100%'` _(literal)_
    - :543 `toContainText` expected `'Arbitrarily close to 100%'` _(literal)_
    - :545 `toHaveText` expected `'0'` _(literal)_
    - :546 `toHaveText` expected `'100%'` _(literal)_
    - :547 `toContainText` expected `'if the two true answers differ'` _(literal)_
    - :549 `toHaveText` expected `'73.1%'` _(literal)_
    - :550 `toContainText` expected `'ideal continuous model only'` _(literal)_

**Mutation records** (2 file(s)):

- `docs/evidence/student-challenge-mutations.json` (91273 bytes)
- `scripts/mutations.mjs` (10258 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 56930 bytes):

```markdown
**Differential privacy · ε-δ · Laplace mechanism** — compare two payrolls that differ by one person. Under pure ε-DP, a release changes the odds between the two possibilities by at most a factor of `e^ε`. Compare the discrete Laplace mechanism with a Gaussian and see how the probability bound changes when δ is positive.

**Live demo:** https://systemslibrarian.github.io/crypto-lab-dp-noise/
**Teaching with it:** [TEACHING.md](TEACHING.md) — prerequisites, 15/30/60-minute routes, discussion prompts, expected misconceptions, and which interactions are stochastic.

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-dp-noise/blob/HEAD/README.md

---

## Search Vault

- **slug**: `crypto-lab-search-vault`
- **repo**: https://github.com/systemslibrarian/crypto-lab-search-vault
- **live**: https://systemslibrarian.github.io/crypto-lab-search-vault/
- **commit_sha**: `d671b0fe1aab726522236cd87eed63dda82b1fdd` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PRIVACY | ATTACKS  ·  **level**: intermediate  ·  **--accent**: #14b8a6
- **MISSING FIELDS**: verification

**Name (H1)**: Search Vault  — _read from index.html_

**Subtitle**: Exact SSE · OXT · PEKS · fuzzy and multi-user search  — _read from index.html_

**Description**: Builds and attacks a real encrypted index, compares naïve two-token AND with bounded OXT, runs pairing-based public-key search, measures gram-based typo recovery, and executes multi-user collusion.  — _read from index.html_

**Why it matters**: Encrypted search separates what storage can read from what it can find. Exact SSE, OXT, PEKS, fuzzy bundles, and multi-user delegation expose different equality, volume, access, guessing, neighborhood, and collusion surfaces. The role split changes. The need to state and test leakage does not.  — _read from index.html_

**Card copy**: Search encrypted data: exact, fuzzy, Boolean, public-key and multi-user search with real pairings and Paillier split trust, then see what still leaks through similarity, query patterns, result integrity and collusion.

**Chips**: SSE · OXT · PEKS · BLS12-381 · Fuzzy Search · Edit Distance · Similarity Leakage · MUSE · Paillier · Split Trust · Collusion · Leakage Abuse · Query Integrity

**Implements**: AES `src/core/aead.ts:14`, AES-GCM `src/core/aead.ts:65`, BLS12-381 `src/muse/core.ts:143`, Hash-to-curve `src/muse/core.ts:276`, HMAC `src/core/prf.ts:25`, OXT `src/oxt/core.ts:226`, Paillier `src/muse/math.ts:27`, Pairing `src/muse/core.ts:143`, PEKS `src/peks/core.ts:113`, ristretto255 `src/oxt/core.ts:22`, SHA-256 `src/core/prf.ts:37`, SHA-512 `src/core/prf.ts:46`

**Attacks shown**: Dictionary attack `src/peks/dictionary.ts:12`, Keyword inference `src/ui/attack-view.ts:43`

**Comment-only (named in code comments, not executed)**: Bloom filter `src/muse/zgbf.ts:1`, EC point arithmetic `src/peks/core.ts:134`

**References**: Bloom filter, Boneh-Franklin IBE, Diffie-Hellman, Private information retrieval, Private set intersection, SHA-1

**Standards body**: IETF, NIST

**Implementation**: WebCrypto AES-GCM / @noble/curves BLS12-381 and ristretto255 / hand-rolled Paillier / bounded local models

**Spec citations, exactly as written**:

- `10.1007/978-3-031-95764-2_15` — first seen README.md:282 (2×)
- `10.1145/2810103.2813700` — first seen README.md:281 (2×)
- `10.1515/popets-2017-0034` — first seen README.md:283 (2×)
- `10.17487/RFC2104` — first seen README.md:286 (2×)
- `10.17487/RFC9496` — first seen README.md:287 (2×)
- `10.3233/jcs-2011-0426` — first seen README.md:280 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:285 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:284 (2×)
- `CRYPTO 2005` — first seen README.md:195 (1×)
- `CRYPTO 2013` — first seen README.md:183 (1×)
- `doi.org/10.1007/11844662_6` — first seen README.md:193 (1×)
- `doi.org/10.1007/978-3-031-95764-2_15` — first seen README.md:282 (2×)
- `doi.org/10.1145/2810103.2813700` — first seen README.md:182 (4×)
- `doi.org/10.1515/popets-2017-0034` — first seen README.md:283 (2×)
- `doi.org/10.17487/RFC2104` — first seen README.md:286 (2×)
- `doi.org/10.17487/RFC9496` — first seen README.md:287 (2×)
- `doi.org/10.3233/jcs-2011-0426` — first seen README.md:280 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:285 (2×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:284 (2×)
- `ePrint 2009/593` — first seen README.md:46 (3×)
- `ePrint 2015/668` — first seen README.md:198 (1×)
- `ePrint 2016/718` — first seen README.md:182 (1×)
- `eprint.iacr.org/2009/593` — first seen README.md:184 (1×)
- `eprint.iacr.org/2013/169` — first seen README.md:183 (1×)
- `eprint.iacr.org/2015/668` — first seen README.md:189 (1×)
- `eprint.iacr.org/2016/718` — first seen README.md:182 (1×)
- `eprint.iacr.org/2018/090` — first seen README.md:186 (1×)
- `eprint.iacr.org/2018/1168` — first seen README.md:190 (1×)
- `EUROCRYPT 2004` — first seen README.md:42 (2×)
- `FIPS 180-4` — first seen README.md:231 (3×)
- `FIPS 197` — first seen README.md:284 (2×)
- `FIPS 198-1` — first seen README.md:19 (2×)
- `NIST SP 800-38D` — first seen README.md:22 (2×)
- `RFC 2104` — first seen README.md:19 (4×)
- `RFC 4231` — first seen README.md:229 (3×)
- `RFC 9380` — first seen README.md:42 (3×)
- `RFC 9496` — first seen README.md:31 (7×)
- `rfc9380` — first seen README.md:192 (1×)
- `rfc9496` — first seen README.md:187 (1×)

**README — What Can Go Wrong**:

```text
- **Access-pattern leakage is not a footnote.** With exact background statistics, the attack in Exhibit 4 recovers all 14 queries in tens of milliseconds. The jitter slider is a synthetic sensitivity control; no value is calibrated to realistic attacker error.
- **Result volume is visible in this design.** A unique size identifies a candidate only given correct external counts for the relevant vocabulary. Making reply sizes equal does not hide the directly observed index probe count. A volume-hiding design has to account for those observations as well as the replies.
- **Deterministic tokens link queries over time.** The server cannot read a token, but it recognises every repeat, so it can build a per-user query-frequency profile and line it up against public word-frequency data.
- **Background similarity is an assumption to evaluate.** The adversary needs statistics for a *similar* corpus, not yours — leaked archives, public filings, and comparable organisations all supply them.
- **A static index hides an ongoing hazard.** This demo builds the index once. Adding documents later leaks whether a new document matches an earlier query unless the scheme is explicitly forward-private.
- **Tampering fails closed, and that is deliberate.** Each posting is sealed with its own address as associated data, so a server that relocates, forges or flips a row causes the whole result to be rejected rather than silently mis-answered. Six tests cover this path.
- **Authentic records can still form an incomplete or stale answer.** Omitting one valid posting leaves every returned AES-GCM ciphertext authentic; replaying a previously valid answer can also preserve record authenticity. The integrity exercise detects those cases only because the client retained an independent checkpoint for the expected answer and current snapshot. That checkpoint is intentionally a teaching construction, not a claim of a general verifiable-SSE protocol.
- **OXT changes leakage; it does not erase it.** This adapter avoids sending the full x-term posting list, but it reveals a repeatable stag for `s`, the s-list size, one candidate point and exact membership outcome per s-list row, result volume, and the final document-identifier access request. Same-x queries repeat candidate points only where their s-lists overlap; zero repeats therefore does not prove that x changed.
- **Exact XSet membership is not active result verification.** It avoids Bloom-filter false positives when the honest-but-curious server executes the lookup. AES-GCM rejects changed or relocated identifier ciphertexts, but a malicious server can still omit a valid match or falsely include an authentic s-list row that failed the x-term test. The client therefore gets neither active-server soundness/correctness nor completeness from these mechanisms; the static adapter also supplies no version/freshness proof. The complete OXT theorem is not claimed for the flat TSet substitution.
- **The ORAM comparison has a narrow trust boundary.** Padding this 24-document corpus to three logical fetches costs 144 encrypted block transfers under the displayed `Z=4`, `L=5`, one-document-per-block model. It hides final addresses and volume only from a separate non-colluding semi-honest storage server; it does not hide the OXT search transcript, query volume, or timing, and no ORAM is executed here.
- **An exposed PEKS trapdoor is a keyword oracle for a small dictionary.** Anyone with the public key and trapdoor can create a fresh tag for a candidate and invoke public `Test` locally. A secure channel can stop an outside capture, but not the search server that receives the trapdoor.
- **A bounded miss proves only a bounded miss.** If no tested candidate passes, the target may be absent or beyond the chosen bound. It does not establish trapdoor privacy or security.
- **Public writers are not authenticated.** Basic PEKS lets anyone with `X` make a tag, but does not prove a word appears in a separately encrypted body, bind 
```

**Claims tested** (e2e/claims.spec.ts, 27 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:28
    - :28 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:34
    - :34 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:54
    - :54 `expect` expected _no expected value_ _(none)_
- `search leakage captions distinguish inference from a unique label` — e2e/claims.spec.ts:66
    - :70 `toContainText` expected `'these observations can fit both labels even with exact background statistics'` _(literal)_
    - :71 `toContainText` expected `'only if exactly one candidate has six results'` _(literal)_
    - :72 `toContainText` expected `'volume alone leaves the label ambiguous'` _(literal)_
    - :73 `toBeVisible` expected _no expected value_ _(none)_
    - :74 `toBeVisible` expected _no expected value_ _(none)_
    - :75 `toBeVisible` expected _no expected value_ _(none)_
    - :76 `toHaveCount` expected `0` _(literal)_
    - :80 `toEqual` expected `[]` _(expression)_
- `the scope distinguishes dynamic update privacy from the static search` — e2e/claims.spec.ts:83
    - :88 `toContainText` expected `'supports neither insertions nor deletions'` _(literal)_
    - :89 `toContainText` expected `'link an update to earlier searches at update time'` _(literal)_
    - :90 `toContainText` expected `'later searches can reveal about deleted matches'` _(literal)_
    - :91 `toHaveAttribute` expected `'href', 'https://acmccs.github.io/papers/p1465-bostA.pdf#page=4'` _(expression)_
    - :93 `toContainText` expected `'Rotating a counter alone does not establish either property'` _(literal)_
    - :96 `toEqual` expected `[]` _(expression)_
- `exhibit 1: every keyword indexes to its own row count, and the 14 parts sum to the store` — e2e/claims.spec.ts:99
    - :106 `toHaveLength` expected `KEYWORD_COUNT` _(expression)_
    - :114 `expect` expected _no expected value_ _(none)_
    - :116 `expect` expected _no expected value_ _(none)_
    - :119 `expect` expected _no expected value_ _(none)_
    - :120 `toBe` expected _no expected value_ _(none)_
    - :123 `toBe` expected `'${rows} of ${rows} rows shown'` _(expression)_
    - :124 `toHaveCount` expected `rows` _(expression)_
    - :132 `toBe` expected `'${stored} rows across ${KEYWORD_COUNT} keywords and ${TOTAL_DOCS} documents'` _(expression)_
    - :135 `toBe` expected `stored` _(expression)_
    - :136 `toHaveCount` expected `stored` _(expression)_
- `exhibit 1: the stepper reveals the address before the sealed row` — e2e/claims.spec.ts:139
    - :153 `expect` expected _no expected value_ _(none)_
    - :154 `toBe` expected _no expected value_ _(none)_
    - :159 `toBe` expected `'Step 3 of ${steps}.'` _(expression)_
    - :160 `toBe` expected `'0 of ${postings} rows shown'` _(expression)_
    - :161 `toContainText` expected `'no rows shown yet'` _(literal)_
    - :162 `expect` expected _no expected value_ _(none)_
    - :166 `toContainText` expected `'crypto-lab/search-vault/v1/'` _(literal)_
    - :167 `toContainText` expected `'four-byte big-endian byte length'` _(literal)_
    - :168 `toContainText` expected `'D("token") ‖ frame(keyword)'` _(literal)_
    - :169 `toContainText` expected `'D("posting-key") ‖ frame(keyword)'` _(literal)_
    - :170 `toContainText` expected `'D("address") ‖ frame(U32BE(0))'` _(literal)_
    - :176 `toHaveText` expected `expectedAddress` _(expression)_
    - :177 `toBe` expected `'0 of ${postings} rows shown'` _(expression)_
    - :178 `toHaveCount` expected `1` _(literal)_
    - :181 `toBe` expected `'1 of ${postings} rows shown'` _(expression)_
    - :182 `toHaveCount` expected `0` _(literal)_
    - :183 `toHaveCount` expected `1` _(literal)_
    - :191 `expect` expected _no expected value_ _(none)_
    - :193 `toBe` expected `12 + Buffer.byteLength(docId, 'utf8') + 16` _(expression)_
    - :194 `toContainText` expected _no expected value_ _(none)_
    - :200 `toContainText` expected `'INDEXED'` _(literal)_
    - :201 `toHaveCount` expected `postings` _(expression)_
    - :203 `toBeDisabled` expected _no expected value_ _(none)_
    - :204 `toBeDisabled` expected _no expected value_ _(none)_
    - :205 `expect` expected _no expected value_ _(none)_
    - :207 `expect` expected _no expected value_ _(none)_
    - :210 `toContainText` expected `'INDEXED'` _(literal)_
    - :211 `expect` expected _no expected value_ _(none)_
    - :214 `toEqual` expected `[]` _(expression)_
- `exhibit 2: the verdict, the client results, the access pattern and the ledger name one set` — e2e/claims.spec.ts:221
    - :226 `toContainText` expected `'values already computed when the vault loaded'` _(literal)_
    - :227 `toHaveCount` expected `55` _(literal)_
    - :228 `toContainText` expected `'no rows shown yet'` _(literal)_
    - :230 `toContainText` expected `'the server receives the search token'` _(literal)_
    - :231 `toContainText` expected `'The posting decryption key stays with the client.'` _(literal)_
    - :237 `toContainText` expected `'These observations can help it infer the keyword'` _(literal)_
    - :242 `toContainText` expected `'ANSWERED — AND OBSERVED'` _(literal)_
    - :249 `toHaveLength` expected `claimed` _(expression)_
    - :250 `expect` expected _no expected value_ _(none)_
    - :251 `expect` expected _no expected value_ _(none)_
    - :252 `toContainText` expected `'In this direct lookup'` _(literal)_
    - :253 `toEqual` expected `['d02', 'd13', 'd15', 'd22']` _(expression)_
    - :259 `toEqual` expected `claimedIds` _(expression)_
    - :260 `toContainText` expected `'every posting authenticated under AES-GCM'` _(literal)_
    - :263 `toBe` expected `'${claimed} documents'` _(expression)_
    - :264 `toBe` expected `claimedIds.join(', ')` _(expression)_
    - :265 `toBe` expected _no expected value_ _(none)_
    - :271 `toHaveLength` expected `claimed + 1` _(expression)_
    - :272 `expect` expected _no expected value_ _(none)_
    - :273 `expect` expected _no expected value_ _(none)_
    - :276 `toBe` expected `setupToken` _(expression)_
    - :283 `expect` expected _no expected value_ _(none)_
    - :284 `toBe` expected `address` _(expression)_
    - :285 `expect` expected _no expected value_ _(none)_
    - :288 `expect` expected _no expected value_ _(none)_
    - :289 `toContainText` expected `'no rows shown yet'` _(literal)_
    - :292 `toBe` expected `'The server’s log — 1 queries observed'` _(literal)_
    - :294 `toHaveCount` expected `1` _(literal)_
    - :295 `toBe` expected `String(claimed)` _(expression)_
    - :296 `toBe` expected `claimedIds.join(' ')` _(expression)_
    - :297 `toContainText` expected `'document IDs the server supplied during ordinary searches'` _(literal)_
    - :301 `toEqual` expected `[]` _(expression)_
- `exhibit 2: a keyword outside the index reaches the miss path and names the keyword` — e2e/claims.spec.ts:304
    - :312 `toContainText` expected `'NO MATCH'` _(literal)_
    - :314 `expect` expected _no expected value_ _(none)_
    - :315 `expect` expected _no expected value_ _(none)_
    - :318 `toHaveText` expected `'No results'` _(literal)_
    - :319 `toContainText` expected _no expected value_ _(none)_
    - :322 `toContainText` expected `'authenticated under AES-GCM'` _(literal)_
    - :323 `toBe` expected `'0 documents'` _(literal)_
    - :324 `toBe` expected `'—'` _(literal)_
    - :327 `toHaveLength` expected `1` _(literal)_
    - :328 `expect` expected _no expected value_ _(none)_
    - :331 `toBe` expected `'The server’s log — 1 queries observed'` _(literal)_
    - :333 `toBe` expected `'0'` _(literal)_
    - :334 `toBe` expected `'—'` _(literal)_
- `exhibit 2: an empty query is refused and never reaches the server` — e2e/claims.spec.ts:337
    - :343 `toContainText` expected `'NOTHING TO SEARCH'` _(literal)_
    - :344 `expect` expected _no expected value_ _(none)_
    - :345 `expect` expected _no expected value_ _(none)_
    - :346 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :347 `expect` expected _no expected value_ _(none)_
    - :349 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :350 `toBe` expected `'The server’s log — 0 queries observed'` _(literal)_
    - :351 `toContainText` expected `'No ordinary searches logged yet.'` _(literal)_
    - :354 `toEqual` expected `[]` _(expression)_
    - :357 `toHaveAttribute` expected `'aria-invalid'` _(literal)_
    - :358 `expect` expected _no expected value_ _(none)_
    - :360 `toContainText` expected `'1 queries observed'` _(literal)_
- `the search reports a logged query separately from a local body check failure` — e2e/claims.spec.ts:363
    - :384 `toHaveAttribute` expected `'data-body-check-pending', 'true'` _(expression)_
    - :385 `toHaveText` expected `'Searching for “breach”…'` _(literal)_
    - :386 `expect` expected _no expected value_ _(none)_
    - :387 `toHaveAttribute` expected `'aria-busy', 'true'` _(expression)_
    - :389 `toBeDisabled` expected _no expected value_ _(none)_
    - :391 `toHaveText` expected `'Searching for “breach”…'` _(literal)_
    - :392 `toHaveCount` expected `1` _(literal)_
    - :394 `toContainText` expected `'The server logged this query'` _(literal)_
    - :395 `toContainText` expected `'No decrypted results are shown'` _(literal)_
    - :396 `toContainText` expected `'ANSWERED'` _(literal)_
    - :397 `toHaveCount` expected `1` _(literal)_
    - :400 `toEqual` expected `[]` _(expression)_
    - :402 `toContainText` expected `'ANSWERED — AND OBSERVED'` _(literal)_
    - :403 `toHaveCount` expected `2` _(literal)_
- `exhibit 2: clearing the log empties it and retires every verdict drawn from it` — e2e/claims.spec.ts:406
    - :415 `toContainText` expected `'QUERIES RECONSTRUCTED'` _(literal)_
    - :417 `toContainText` expected `'IKK attack'` _(literal)_
    - :421 `toBe` expected `'The server’s log — 0 queries observed'` _(literal)_
    - :422 `toContainText` expected `'No ordinary searches logged yet.'` _(literal)_
    - :423 `toHaveCount` expected `0` _(literal)_
    - :424 `toContainText` expected `'NOT ENOUGH OBSERVED YET'` _(literal)_
    - :425 `toContainText` expected `'Nothing to work with yet'` _(literal)_
    - :427 `toContainText` expected `'QUERIES RECONSTRUCTED'` _(literal)_
    - :428 `toHaveCount` expected `0` _(literal)_
    - :429 `toContainText` expected `'Press “Run the attack”'` _(literal)_
    - :430 `expect` expected _no expected value_ _(none)_
    - :434 `toContainText` expected `'NOTHING TO ATTACK YET'` _(literal)_
    - :435 `expect` expected _no expected value_ _(none)_
- `exhibit 3: the exposure headline is the page’s own touched/total, and the charts agree` — e2e/claims.spec.ts:442
    - :445 `toContainText` expected `'NOT ENOUGH OBSERVED YET'` _(literal)_
    - :447 `toContainText` expected `'OF THE DATABASE HAS BEEN IN SOME RESULT SET'` _(literal)_
    - :456 `toBe` expected `TOTAL_DOCS` _(expression)_
    - :457 `toBe` expected `Math.round((touched / total) * 100)` _(expression)_
    - :458 `expect` expected _no expected value_ _(none)_
    - :461 `toBe` expected _no expected value_ _(none)_
    - :464 `toHaveCount` expected `queries` _(expression)_
    - :469 `toHaveCount` expected `tokens` _(expression)_
    - :473 `toBe` expected `queries` _(expression)_
    - :477 `toBe` expected `tokens` _(expression)_
    - :479 `toHaveCount` expected `tokens` _(expression)_
    - :480 `toHaveCount` expected `pairs` _(expression)_
    - :482 `toHaveCount` expected `pairs` _(expression)_
    - :486 `toHaveCount` expected `touched` _(expression)_
    - :506 `toBe` expected `Math.round((correct / total) * 100)` _(expression)_
    - :509 `toHaveCount` expected `total` _(expression)_
    - :517 `toBe` expected `total` _(expression)_
    - :518 `toHaveLength` expected `correct` _(expression)_
    - :523 `toHaveLength` expected `pinned` _(expression)_
    - :524 `toBe` expected `true` _(expression)_
- `exhibit 4: the headline recovery is the tally of the attack’s own per-token table` — e2e/claims.spec.ts:529
    - :533 `toBeVisible` expected _no expected value_ _(none)_
    - :539 `toBe` expected `KEYWORD_COUNT` _(expression)_
    - :540 `toBe` expected `total` _(expression)_
    - :541 `toBe` expected `100` _(literal)_
    - :544 `expect` expected _no expected value_ _(none)_
    - :547 `toContainText` expected _no expected value_ _(none)_
- `exhibit 4: degrading the adversary’s background knowledge degrades recovery` — e2e/claims.spec.ts:552
    - :555 `toHaveText` expected `'exact'` _(literal)_
    - :557 `toBeVisible` expected _no expected value_ _(none)_
    - :562 `toHaveText` expected `'±150% synthetic jitter'` _(literal)_
    - :564 `toBeVisible` expected _no expected value_ _(none)_
    - :567 `toBe` expected `exact.total` _(expression)_
    - :568 `expect` expected _no expected value_ _(none)_
- `exhibit 4: a zero-result token is excluded, and the exclusion is stated` — e2e/claims.spec.ts:571
    - :574 `toContainText` expected `'NO MATCH'` _(literal)_
    - :576 `toBeVisible` expected _no expected value_ _(none)_
    - :580 `expect` expected _no expected value_ _(none)_
    - :585 `toBe` expected `total + 1` _(expression)_
- `exhibit 5: the score counts exactly the rows it marked, and a wrong guess names the truth` — e2e/claims.spec.ts:592
    - :598 `toBeVisible` expected _no expected value_ _(none)_
    - :613 `toBe` expected `KEYWORD_COUNT` _(expression)_
    - :618 `toEqual` expected `new Set(truth.keys())` _(expression)_
    - :640 `toBe` expected `boardSize` _(expression)_
    - :641 `toBe` expected `rightIdx.length` _(expression)_
    - :642 `toBe` expected `rightIdx.length + wrongIdx.length` _(expression)_
    - :643 `toBe` expected `correct` _(expression)_
    - :649 `toHaveLength` expected `boardSize` _(expression)_
    - :650 `toHaveLength` expected `correct` _(expression)_
    - :651 `toHaveLength` expected `boardSize - answered` _(expression)_
    - :653 `toHaveLength` expected `answered - correct` _(expression)_
    - :657 `expect` expected _no expected value_ _(none)_
    - :662 `toContainText` expected `'THE PATTERN WAS THE SECRET'` _(literal)_
    - :672 `toBe` expected `'${correct} / ${boardSize}'` _(expression)_
    - :675 `toBe` expected `'${attack.correct} / ${attack.total}'` _(expression)_
    - :676 `toBe` expected _no expected value_ _(none)_
- `exhibit 5: with nothing observed the board refuses and its buttons are disabled` — e2e/claims.spec.ts:681
    - :684 `toContainText` expected `'Nothing to work with yet'` _(literal)_
    - :685 `toBeDisabled` expected _no expected value_ _(none)_
    - :686 `toBeDisabled` expected _no expected value_ _(none)_
    - :689 `toHaveCount` expected `KEYWORD_COUNT` _(expression)_
    - :690 `toBeEnabled` expected _no expected value_ _(none)_
    - :691 `toBeEnabled` expected _no expected value_ _(none)_
    - :700 `expect` expected _no expected value_ _(none)_
    - :701 `toHaveLength` expected `Number(m![1])` _(expression)_
- `the comparison separates matching identifiers from decrypted documents` — e2e/claims.spec.ts:709
    - :713 `toBeVisible` expected _no expected value_ _(none)_
    - :716 `toContainText` expected `'opaque identifiers of the fetched documents'` _(literal)_
    - :717 `toContainText` expected `'The server does not receive the decrypted titles or bodies'` _(literal)_
    - :718 `expect` expected _no expected value_ _(none)_
    - :724 `toEqual` expected `[]` _(expression)_
- `exhibit 6: the per-search figure is the measured total over the measured runs` — e2e/claims.spec.ts:727
    - :735 `toBe` expected `0` _(literal)_
    - :750 `toEqual` expected `{ disabled: 'true', busy: 'true', focused: true, status: 'Timing 50 searches. Please wait.' }` _(expression)_
    - :751 `toContainText` expected `'MS PER SEARCH'` _(literal)_
    - :752 `toBeEnabled` expected _no expected value_ _(none)_
    - :753 `toHaveAttribute` expected `'aria-busy', 'true'` _(expression)_
    - :754 `expect` expected _no expected value_ _(none)_
    - :757 `expect` expected _no expected value_ _(none)_
    - :758 `expect` expected _no expected value_ _(none)_
    - :759 `expect` expected _no expected value_ _(none)_
    - :760 `expect` expected _no expected value_ _(none)_
    - :765 `toBe` expected `50` _(literal)_
    - :766 `expect` expected _no expected value_ _(none)_
    - :768 `expect` expected _no expected value_ _(none)_
    - :771 `toBe` expected _no expected value_ _(none)_
    - :774 `toHaveCount` expected `before + runs` _(expression)_
    - :776 `toBeVisible` expected _no expected value_ _(none)_
    - :777 `toContainText` expected `'a checkpoint for each indexed query'` _(literal)_
    - :778 `toContainText` expected `'reads and rewrites a root-to-leaf path'` _(literal)_
    - :779 `toContainText` expected `'Round-trip counts depend on the implementation'` _(literal)_
    - :780 `toContainText` expected `'A recursive design can store the map in smaller ORAMs'` _(literal)_
    - :781 `toContainText` expected `'The evaluator can still see metadata'` _(literal)_
    - :783 `toContainText` expected `'logical request sequences of equal length'` _(literal)_
    - :784 `toContainText` expected `'request timing and the number of requests outside that protection'` _(literal)_
    - :785 `toContainText` expected `'An encrypted full scan touches every record. This is one search design.'` _(literal)_
    - :787 `toContainText` expected `'0 queries observed'` _(literal)_
    - :788 `toContainText` expected `'The server log was cleared'` _(literal)_
    - :789 `toContainText` expected `'MS PER SEARCH'` _(literal)_
    - :791 `toContainText` expected `'MS PER SEARCH'` _(literal)_
    - :792 `toContainText` expected `'50 queries observed'` _(literal)_
    - :793 `toContainText` expected `'One index probe per matching posting plus one final miss'` _(literal)_
    - :794 `toContainText` expected `'A zero-match search still probes once.'` _(literal)_
    - :796 `toContainText` expected `'There is no shared measured baseline'` _(literal)_
    - :797 `toHaveCount` expected `0` _(literal)_
    - :803 `toEqual` expected `[]` _(expression)_
- `auxiliary modes expose sample size and seeded variation without retaining stale recovery` — e2e/claims.spec.ts:806
    - :809 `toBeVisible` expected _no expected value_ _(none)_
    - :811 `toHaveCount` expected `0` _(literal)_
    - :812 `toBeDisabled` expected _no expected value_ _(none)_
    - :814 `toContainText` expected `'Auxiliary sample: 12 documents'` _(literal)_
    - :815 `toContainText` expected `'Actual recovery across seeds'` _(literal)_
    - :818 `toContainText` expected `'Auxiliary sample: 64 documents'` _(literal)_
- `exhibit 2: clearing the ledger retires a batch that was still on its first query` — e2e/claims.spec.ts:821
    - :842 `expect` expected _no expected value_ _(none)_
    - :843 `expect` expected _no expected value_ _(none)_
    - :844 `toBeDisabled` expected _no expected value_ _(none)_
    - :845 `toHaveAttribute` expected `'aria-busy', 'true'` _(expression)_
    - :846 `toContainText` expected `'Searching all 14 indexed keywords'` _(literal)_
    - :848 `toHaveText` expected `'The server’s log — 0 queries observed'` _(literal)_
    - :854 `toBeEnabled` expected _no expected value_ _(none)_
    - :855 `toHaveText` expected `'The server’s log — 0 queries observed'` _(literal)_
    - :856 `toContainText` expected `'BATCH COMPLETE'` _(literal)_
    - :858 `toHaveText` expected `'The server’s log — 1 queries observed'` _(literal)_
    - :861 `toEqual` expected `[]` _(expression)_
- `volume scope distinguishes the visible reply from the server’s probe count` — e2e/claims.spec.ts:864
    - :870 `toContainText` expected `'exposes the actual result count and the number of index probes'` _(literal)_
    - :871 `toContainText` expected `'would leave the probe count visible to the search server'` _(literal)_
    - :875 `toEqual` expected `[]` _(expression)_
- `the introduction explains when matching results leave keywords ambiguous` — e2e/claims.spec.ts:878
    - :880 `toContainText` expected `'how well their outside information matches this collection'` _(literal)_
    - :881 `toContainText` expected _no expected value_ _(none)_
    - :887 `toContainText` expected `'The evidence can leave some words ambiguous.'` _(literal)_
    - :891 `toEqual` expected `[]` _(expression)_
- `confirming composed text does not submit an unfinished keyword` — e2e/claims.spec.ts:894
    - :905 `expect` expected _no expected value_ _(none)_
    - :906 `toHaveCount` expected `0` _(literal)_
    - :907 `expect` expected _no expected value_ _(none)_
    - :911 `toContainText` expected `'ANSWERED'` _(literal)_
    - :912 `toHaveCount` expected `1` _(literal)_
    - :913 `toHaveText` expected `'d02 d06 d14 d19 d21 d22'` _(literal)_
    - :914 `toHaveAttribute` expected `'aria-busy', 'true'` _(expression)_
    - :915 `expect` expected _no expected value_ _(none)_
    - :918 `toEqual` expected `[]` _(expression)_
- `ordinary search controls admit one operation and preserve a batch through draft edits` — e2e/claims.spec.ts:921
    - :940 `toHaveAttribute` expected `'data-search-paused', 'true'` _(expression)_
    - :941 `expect` expected _no expected value_ _(none)_
    - :942 `toHaveAttribute` expected `'aria-busy', 'true'` _(expression)_
    - :946 `toHaveText` expected `'Searching all 14 indexed keywords…'` _(literal)_
    - :947 `toBeDisabled` expected _no expected value_ _(none)_
    - :948 `toBeDisabled` expected _no expected value_ _(none)_
    - :949 `toHaveCount` expected `0` _(literal)_
    - :952 `toContainText` expected `'BATCH COMPLETE'` _(literal)_
    - :953 `toHaveCount` expected `KEYWORD_COUNT` _(expression)_
    - :956 `toBe` expected `KEYWORD_COUNT` _(expression)_
    - :959 `toContainText` expected `'BATCH COMPLETE'` _(literal)_
    - :960 `toHaveCount` expected `KEYWORD_COUNT` _(expression)_
    - :963 `toContainText` expected `'ANSWERED — AND OBSERVED'` _(literal)_
    - :964 `toContainText` expected `'"salary"'` _(literal)_
    - :965 `toHaveCount` expected `KEYWORD_COUNT + 1` _(expression)_
    - :966 `expect` expected _no expected value_ _(none)_
    - :969 `toEqual` expected `[]` _(expression)_
- `editing an ordinary query announces retirement and when search is ready again` — e2e/claims.spec.ts:972
    - :987 `toHaveAttribute` expected `'data-search-paused', 'true'` _(expression)_
    - :990 `toBeDisabled` expected _no expected value_ _(none)_
    - :991 `toHaveText` expected `'Input changed. The previous search is finishing. Its results will stay hidden.'` _(literal)_
    - :992 `expect` expected _no expected value_ _(none)_
    - :995 `toEqual` expected `[]` _(expression)_
    - :997 `toBeEnabled` expected _no expected value_ _(none)_
    - :998 `toHaveText` expected `'Search is ready for the current keyword. Run it to see its results.'` _(literal)_
    - :999 `toHaveCount` expected `0` _(literal)_
    - :1001 `toContainText` expected `'The server returned 4 documents without receiving "bonus" in plaintext.'` _(literal)_

**Mutation records** (5 file(s)):

- `mutation-evidence-challenge.json` (9839 bytes)
- `scripts/challenge-mutations.mjs` (6703 bytes)
- `scripts/check-challenge-mutations.mjs` (7161 bytes)
- `scripts/fuzzy-mutations.mjs` (9985 bytes)
- `scripts/muse-mutations.mjs` (10871 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 52730 bytes):

```markdown
**Single-keyword SSE · OXT conjunctions · public-key and fuzzy search · multi-user collusion**

Executable searchable encryption across five query models: a symmetric encrypted index whose access pattern enables inference attacks, a bounded OXT conjunction whose cross-tokens change the leakage, public-key searchable tags whose exposed trapdoor enables offline keyword guessing, a gram-based fuzzy index whose typo recovery exposes query-neighborhood overlap, and a multi-writer/multi-reader construction whose iterative-testing trace enables collusion.

**Live demo:** https://systemslibrarian.github.io/crypto-lab-search-vault/

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-search-vault/blob/HEAD/README.md

---

## Shelf Oracle

- **slug**: `crypto-lab-shelf-oracle`
- **repo**: https://github.com/systemslibrarian/crypto-lab-shelf-oracle
- **live**: https://systemslibrarian.github.io/crypto-lab-shelf-oracle/
- **commit_sha**: `384f257b592a657b1c09a89e995696da9891d1e7` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PRIVACY  ·  **level**: advanced  ·  **--accent**: #9f88ff
- **MISSING FIELDS**: verification

**Name (H1)**: Shelf Oracle  — _read from index.html_

**Subtitle**: Single-server PIR · RLWE/BFV · query expansion · stateful preprocessing  — _read from index.html_

**Description**: Encrypt a one-hot selection vector under BFV, then compress 64 selectors into four fixed ciphertext blocks and execute their Galois-key expansion. Watch one server scan every record without learning the selected block or index, and account for serialized bytes, major operations and the classroom residual diagnostic. Then trade a full client setup stream and retained private state for an eight-record online parity query, and exercise refresh, loss and database-update boundaries.  — _read from index.html_

**Why it matters**: With uniform random masks and two non-colluding servers, the XOR protocol gives each server the same query distribution for every selected record. The browser uses seeded classroom draws that a published seed can reproduce. Single-server routes use different assumptions. The BFV paths scan every record and spend a finite noise budget. The stateful path streams the public database during setup and retains private one-use state.  — _read from index.html_

**Card copy**: Look up a record privately: compare plain and compressed full-scan BFV with a bounded Piano-style route, where the client streams the database once, keeps private hints, and needs eight probes per lookup, with refresh, loss and update costs shown.

**Chips**: BFV · RLWE · Query Expansion · Noise Budget · Stateful PIR

**Implements**: BFV `src/pir/bfv.ts:88`, ChaCha20 `src/pir/chacha20.ts:123`, NTT `src/pir/ntt.ts:61`, Private information retrieval `src/pir/pir.ts:191`, Ring-LWE `src/pir/bfv.ts:88`, SHA-256 `src/pir/records.ts:80`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: Gaussian mechanism `src/pir/params.ts:55`, Kyber `src/pir/rng.ts:122`, Poly1305 `src/pir/chacha20.ts:24`

**References**: BGV, LWE, Poly1305, Private set intersection

**Standards body**: IETF, NIST

**Implementation**: hand-rolled direct/compressed BFV PIR, bounded Piano-style stateful PIR, NTT and ChaCha20; WebCrypto SHA-256

**Spec citations, exactly as written**:

- `10.1109/JPROC.2026.3716615` — first seen README.md:229 (2×)
- `10.1109/SP.2018.00062` — first seen README.md:223 (2×)
- `10.1109/SP54263.2024.00055` — first seen README.md:224 (2×)
- `10.1137/23M1598507` — first seen README.md:155 (1×)
- `10.1145/2898420.2898427` — first seen README.md:226 (2×)
- `10.1145/293347.293350` — first seen README.md:222 (2×)
- `10.1145/3830454.3846665` — first seen README.md:227 (2×)
- `10.23919/DATE54114.2022.9774724` — first seen README.md:228 (2×)
- `doi.org/10.1109/JPROC.2026.3716615` — first seen README.md:229 (2×)
- `doi.org/10.1109/SP.2018.00062` — first seen README.md:223 (2×)
- `doi.org/10.1109/SP54263.2024.00055` — first seen README.md:224 (2×)
- `doi.org/10.1137/23M1598507` — first seen README.md:119 (2×)
- `doi.org/10.1145/2898420.2898427` — first seen README.md:226 (2×)
- `doi.org/10.1145/293347.293350` — first seen README.md:222 (2×)
- `doi.org/10.1145/3830454.3846665` — first seen README.md:227 (2×)
- `doi.org/10.23919/DATE54114.2022.9774724` — first seen README.md:228 (2×)
- `ePrint 2012/144` — first seen README.md:25 (3×)
- `ePrint 2017/1142` — first seen README.md:151 (1×)
- `ePrint 2022/081` — first seen README.md:153 (1×)
- `ePrint 2022/1703` — first seen README.md:155 (1×)
- `ePrint 2023/452` — first seen README.md:118 (3×)
- `ePrint 2024/1587` — first seen README.md:152 (1×)
- `ePrint 2026/2546` — first seen README.md:87 (1×)
- `eprint.iacr.org/2012/144` — first seen README.md:150 (3×)
- `eprint.iacr.org/2017/1142` — first seen README.md:151 (2×)
- `eprint.iacr.org/2022/081` — first seen README.md:67 (3×)
- `eprint.iacr.org/2022/1703` — first seen README.md:155 (1×)
- `eprint.iacr.org/2023/452` — first seen README.md:23 (4×)
- `eprint.iacr.org/2024/1587` — first seen README.md:152 (2×)
- `eprint.iacr.org/2026/2546` — first seen README.md:87 (1×)
- `EUROCRYPT 2022` — first seen README.md:117 (2×)
- `RFC 8439` — first seen README.md:148 (9×)

**Stated limitations (page)**:

- _(scope-note, index.html)_ Not production cryptography. This is a teaching implementation: schoolbook record products, exact NTT/CRT only for dense expansion-key products, no constant-time discipline, the secret key in ordinary browser memory, and a 64-record shelf. Both "servers" are objects in this page — no network is involved. What is real is the mathematics and state transition: every ciphertext, substitution, key switch, homomorphic multiply, parity, refresh and noise measurement on this page is computed, not scripted.

**README — What Can Go Wrong**:

```text
- **Decryption-feedback research — 20 October 2026.** Ordinary encryption security (IND-CPA), correct decryption, and security when an adversary learns computation results (IND-CPA-D) are different guarantees. Choe, Kang and Stehlé report attacks on particular BFV/BGV configurations using heuristic correctness assumptions, with experiments in OpenFHE and HElib. Crafted operations can exceed heuristic noise bounds; two attacks recover keys, while a third breaks indistinguishability. Parameter tables and noise estimates alone do not establish security in this feedback model. This browser lab does not reproduce those attacks or establish that its implementation is vulnerable. [Choe, Kang and Stehlé, *New IND-CPA-D Attacks on BFV and BGV*, ePrint 2026/2546](https://eprint.iacr.org/2026/2546), received 19 October and revised 20 October 2026; accepted to ACM CCS 2026. **Demonstrated results; attack-model-conditional.**

The threat models, failure states and recovery boundaries.

**Who the adversary is.** An *honest-but-curious* server that follows the selected protocol and tries to learn the index from what it receives, plus a *passive network observer* that sees traffic but no plaintext. The single-server routes make computational privacy claims. The BFV routes rest on decision-RLWE, with the compressed route's additional circular-security assumption. The stateful route depends on pseudorandom secret coordinates and correct one-use client state. In the two-server XOR protocol, each non-colluding server sees the same query distribution for every position when the masks are uniform. The browser uses a seeded ChaCha20 stream for these classroom draws, so anyone with the pinned seed can reproduce them.

**What breaks it.**

- **`NOISE_BUDGET_EXHAUSTED`** — the teaching decoder reports this after decoding if the whole-ring margin reaches zero, any decoded record coefficient is outside `[0, 16)`, or the unkeyed SHA-256 tag does not match. Zero margin removes the strict rounding guarantee. A change in unused coefficients may leave the record intact, and changed record bytes may still use valid nibbles. The whole-ring diagnostic needs the client's secret key and the expected teaching record. Microsoft SEAL's invariant-budget routine uses the ciphertext and decryptor key. Choose parameters for the intended workload and use separate evidence for answer authenticity.
- **`PARAM_UNSAFE`** — the arithmetic guard refuses settings whose intermediate values could exceed JavaScript's safe-integer range. A separate advisory reports when a modulus exceeds the cited HES 2018 128-bit-row ceiling for this ring degree. Classroom retrieval can still run at that setting, and the table alone does not establish this tuple's security.
- **`DIM_MISMATCH`** — the query is not the same length as the shelf. Refused **before any homomorphic work**, because a short query answers over a prefix and a long one reads past the end, and both return a ciphertext that decrypts to something.
- **`INDEX_OUT_OF_RANGE`** — the requested shelf position does not exist.

The stateful path reports its own state-machine failures rather than borrowing BFV's noise codes. `WINDOW_EXHAUSTED` requires a new setup epoch; `STATE_LOST`, `DATABASE_UPDATED` and `ROLLBACK_DETECTED` say why old private state cannot safely answer; and `MALFORMED_RESPONSE` and `REQUEST_ABANDONED` consume the committed request and invalidate the epoch instead of rolling it back. `HINT_UNAVAILABLE`, `NO_COVER_TARGET` and `STATE_INVALID` are defensive fail-closed guards if an internal invariant is ever broken, not naturally exhausted paths in the canonical fixed model: eight one-use targets in a chunk have eight refresh slots, while a 33-commit window cannot consume all 64 cover targets. Preflight failures still send one random index per chunk and accept a 512-byte response before reporting the local error, so a different error-shaped request is not introduced. That fixed shape is not availability: without the reta
```

**Claims tested** (e2e/claims.spec.ts, 57 test(s)):

- `an interrupted shelf startup offers a focused retry before enabling the exhibits` — e2e/claims.spec.ts:5
    - :17 `toContainText` expected `'Could not prepare the shelf'` _(literal)_
    - :18 `toHaveCount` expected `0` _(literal)_
    - :21 `toEqual` expected `[]` _(expression)_
    - :24 `expect` expected _no expected value_ _(none)_
    - :25 `toBeHidden` expected _no expected value_ _(none)_
    - :28 `toHaveText` expected `/512 bytes/` _(regex)_
    - :34 `expect` expected _no expected value_ _(none)_
    - :82 `toHaveCount` expected `64` _(literal)_
    - :87 `toBeVisible` expected _no expected value_ _(none)_
    - :88 `expect` expected _no expected value_ _(none)_
- `the page tells the truth about what it retrieved` — e2e/claims.spec.ts:91
- `CROSS-CHECK: the record the fold returns is the record the shelf shows` — e2e/claims.spec.ts:92
    - :101 `expect` expected _no expected value_ _(none)_
    - :105 `toContainText` expected `'1 of 64'` _(literal)_
    - :107 `toContainText` expected `'The intended partial plaintext is zero', { timeout: 3000 }` _(expression)_
    - :108 `toContainText` expected `'The currently decoded record bytes are all zero'` _(literal)_
    - :109 `toContainText` expected `'The direct fold visits every record'` _(literal)_
    - :110 `toContainText` expected `'the privacy argument relies on decision Ring-LWE'` _(literal)_
    - :111 `toContainText` expected `'valid encryption of nothing'` _(literal)_
    - :114 `toContainText` expected `'scales the phase by t / q'` _(literal)_
    - :115 `toContainText` expected `'signed residual can grow or shrink'` _(literal)_
    - :116 `toContainText` expected `'Scaled rounding residual modulo t'` _(literal)_
    - :117 `toContainText` expected `'Strict bound on its magnitude'` _(literal)_
    - :121 `toContainText` expected `'Signed errors can offset each other'` _(literal)_
    - :122 `toContainText` expected `'8.49 bits (six-sigma estimate)'` _(literal)_
    - :123 `toContainText` expected `'independent products and uniform record nibbles'` _(literal)_
    - :126 `toContainText` expected `'5.49 bits (six-sigma estimate)'` _(literal)_
    - :127 `toBeVisible` expected _no expected value_ _(none)_
    - :132 `toBe` expected `shelfText` _(expression)_
    - :133 `toContainText` expected _no expected value_ _(none)_
    - :136 `toContainText` expected _no expected value_ _(none)_
    - :143 `toEqual` expected `[]` _(expression)_
- `CROSS-CHECK: the fold and the exhaustion panel agree on the budget ceiling` — e2e/claims.spec.ts:146
    - :162 `toBeCloseTo` expected `parseFloat(noiseCeiling), 2` _(expression)_
- `INDEPENDENT RE-DERIVATION: the ceiling is log2(floor(q/t)) from the printed ring` — e2e/claims.spec.ts:165
    - :179 `toBe` expected `1024` _(literal)_
    - :180 `expect` expected _no expected value_ _(none)_
    - :181 `toBe` expected `17` _(literal)_
    - :190 `toBeCloseTo` expected `Math.log2(Math.floor(q / t)), 2` _(expression)_
- `INDEPENDENT RE-DERIVATION + PARTS-SUM-TO-WHOLE: the query is N ciphertexts` — e2e/claims.spec.ts:193
    - :222 `toBeCloseTo` expected `derived, -1` _(expression)_
    - :226 `toBe` expected `64` _(literal)_
    - :227 `toBeCloseTo` expected `tiles, 0` _(expression)_
    - :232 `toHaveCount` expected `16` _(literal)_
    - :239 `toBeCloseTo` expected `16, 0` _(expression)_
- `CROSS-CHECK: the head-to-head upload matches the Server’s View query size` — e2e/claims.spec.ts:242
    - :256 `toBeVisible` expected _no expected value_ _(none)_
    - :263 `toBeCloseTo` expected `fromServerView, -1` _(expression)_
    - :267 `toBe` expected `2 * Math.ceil(64 / 8)` _(expression)_
- `seeded upload estimate is separate from the measured shelf query` — e2e/claims.spec.ts:270
    - :275 `toContainText` expected `'210.0 KiB'` _(literal)_
    - :276 `toContainText` expected `'416.0 KiB'` _(literal)_
    - :277 `toContainText` expected `'The encryption error still needs private randomness.'` _(literal)_
    - :278 `toContainText` expected `'The reproducible lab seed also controls the key'` _(literal)_
    - :280 `toEqual` expected `[]` _(expression)_
    - :285 `toContainText` expected `'105.0 KiB'` _(literal)_
    - :286 `toContainText` expected `'208.0 KiB'` _(literal)_
- `the XOR traffic explanation includes both servers and excludes network timing` — e2e/claims.spec.ts:289
    - :295 `toContainText` expected `'Each XOR server receives one mask'` _(literal)_
    - :296 `toContainText` expected `'16 B of query payload'` _(literal)_
    - :297 `toContainText` expected `'1.0 KiB of reply payload'` _(literal)_
    - :298 `expect` expected _no expected value_ _(none)_
    - :304 `toContainText` expected `'8 B of query payload'` _(literal)_
    - :305 `toContainText` expected `'1.0 KiB of reply payload'` _(literal)_
- `the collusion attack names the position that was actually selected` — e2e/claims.spec.ts:308
    - :311 `toContainText` expected `'Position 41'` _(literal)_
    - :315 `toBeVisible` expected _no expected value_ _(none)_
    - :317 `toContainText` expected `'position 41'` _(literal)_
- `compressed-query expansion is executed and costed from this implementation` — e2e/claims.spec.ts:321
    - :326 `expect` expected _no expected value_ _(none)_
    - :333 `toContainText` expected _no expected value_ _(none)_
    - :336 `expect` expected _no expected value_ _(none)_
- `CROSS-CHECK: direct, expanded and shelf routes return the same selected record` — e2e/claims.spec.ts:339
    - :345 `expect` expected _no expected value_ _(none)_
    - :353 `toContainText` expected _no expected value_ _(none)_
    - :356 `toContainText` expected `'unkeyed SHA-256 checksum matches on both paths'` _(literal)_
    - :360 `toBe` expected `shelfText` _(expression)_
    - :365 `toContainText` expected `'client’s decryption key and the independently known expected plaintext'` _(literal)_
    - :366 `toContainText` expected `'decryptor key without that reference plaintext'` _(literal)_
    - :371 `toEqual` expected `[]` _(expression)_
    - :377 `toContainText` expected `'Plain record: ${shelfText}'` _(expression)_
    - :378 `toContainText` expected `'Direct route: ${shelfText}'` _(expression)_
    - :379 `toContainText` expected `'Compressed route, selected response: ${shelfText}'` _(expression)_
    - :380 `toContainText` expected _no expected value_ _(none)_
- `INDEPENDENT RE-DERIVATION: wire bytes, substitutions, operations and noise match the run` — e2e/claims.spec.ts:385
    - :415 `toBe` expected `4 * ciphertextBytes` _(expression)_
    - :416 `toBe` expected `64 * ciphertextBytes` _(expression)_
    - :417 `toBe` expected `ciphertextBytes` _(expression)_
    - :418 `toBe` expected `4 * ciphertextBytes` _(expression)_
    - :421 `toHaveCount` expected `4` _(literal)_
    - :425 `toBe` expected `16 + 4 * (2 + digits * ciphertextBytes)` _(expression)_
    - :426 `toBe` expected `evaluationKeys + compressedUpload` _(expression)_
    - :437 `toBe` expected `n / inputs + 1` _(expression)_
    - :438 `toBe` expected `'${inputs} → ${inputs * 2}'` _(expression)_
    - :439 `toBe` expected `inputs` _(expression)_
    - :440 `toBe` expected `inputs * digits * 2` _(expression)_
    - :442 `toBe` expected `2 * inputs` _(expression)_
    - :443 `toBe` expected `2 * inputs` _(expression)_
    - :447 `toBe` expected `15` _(literal)_
    - :448 `toBe` expected `15 * digits * 2` _(expression)_
    - :451 `toBe` expected `'64'` _(literal)_
    - :452 `toBe` expected `'4'` _(literal)_
    - :453 `toBe` expected `'64'` _(literal)_
    - :454 `toBe` expected `'64'` _(literal)_
    - :455 `toBe` expected `4 * totalSwitches` _(expression)_
    - :456 `toBe` expected _no expected value_ _(none)_
    - :465 `toBe` expected `Math.floor(evaluationKeys / (directUpload - compressedUpload)) + 1` _(expression)_
    - :476 `expect` expected _no expected value_ _(none)_
    - :477 `expect` expected _no expected value_ _(none)_
    - :479 `toContainText` expected `'does not claim sublinear server work'` _(literal)_
    - :480 `toContainText` expected _no expected value_ _(none)_
    - :483 `toContainText` expected `'Discarded one-response trial'` _(literal)_
    - :484 `toContainText` expected _no expected value_ _(none)_
    - :487 `expect` expected _no expected value_ _(none)_
- `stateful preprocessing PIR executes the claims it prints` — e2e/claims.spec.ts:493
- `INDEPENDENT RE-DERIVATION: the fixed wire and both displayed equations match the run` — e2e/claims.spec.ts:515
    - :529 `toHaveLength` expected `8` _(literal)_
    - :531 `toBe` expected `true` _(expression)_
    - :532 `toBe` expected `chunk` _(expression)_
    - :534 `expect` expected _no expected value_ _(none)_
    - :541 `expect` expected _no expected value_ _(none)_
    - :552 `toHaveLength` expected `32` _(literal)_
    - :554 `toBe` expected `recovery[24 + i]` _(expression)_
    - :559 `toHaveLength` expected `24` _(literal)_
    - :561 `toBe` expected `refresh[16 + i]` _(expression)_
    - :563 `toContainText` expected _no expected value_ _(none)_
    - :566 `toContainText` expected _no expected value_ _(none)_
    - :569 `toContainText` expected _no expected value_ _(none)_
    - :572 `expect` expected _no expected value_ _(none)_
- `CROSS-CHECK: a cached repeat spends a distinct target and survives unrelated panel renders` — e2e/claims.spec.ts:575
    - :590 `expect` expected _no expected value_ _(none)_
    - :593 `expect` expected _no expected value_ _(none)_
    - :599 `toBe` expected `firstEffective` _(expression)_
    - :600 `toBe` expected `'2'` _(literal)_
    - :601 `toBe` expected `'2'` _(literal)_
    - :602 `expect` expected _no expected value_ _(none)_
    - :606 `toBe` expected `'2'` _(literal)_
    - :607 `toBe` expected `'cached-cover'` _(literal)_
- `stateful request-window diagnostics count parsed replies without another retrieval` — e2e/claims.spec.ts:610
    - :619 `toHaveText` expected `String(attempt)` _(expression)_
    - :621 `toHaveText` expected `'33 of 33'` _(literal)_
    - :622 `toHaveText` expected `'1'` _(literal)_
    - :623 `toHaveText` expected `'34'` _(literal)_
    - :624 `toHaveText` expected `'33'` _(literal)_
    - :625 `toContainText` expected `'WINDOW_EXHAUSTED'` _(literal)_
    - :626 `toContainText` expected `'no record was returned'` _(literal)_
    - :631 `toEqual` expected `[]` _(expression)_
- `FAILURE EVIDENCE: a retained non-target update corrupts stale recovery before detection, then rebuilds` — e2e/claims.spec.ts:634
    - :643 `toContainText` expected _no expected value_ _(none)_
    - :655 `expect` expected _no expected value_ _(none)_
    - :663 `toHaveCount` expected `2` _(literal)_
    - :664 `toContainText` expected _no expected value_ _(none)_
    - :667 `toContainText` expected _no expected value_ _(none)_
    - :670 `toHaveText` expected `'DATABASE_UPDATED:'` _(literal)_
    - :671 `expect` expected _no expected value_ _(none)_
    - :676 `toHaveText` expected `'1'` _(literal)_
    - :677 `toHaveText` expected `'8 B'` _(literal)_
    - :678 `toHaveText` expected `'512 B'` _(literal)_
    - :679 `toContainText` expected `'32768 B'` _(literal)_
    - :682 `expect` expected _no expected value_ _(none)_
    - :689 `toContainText` expected _no expected value_ _(none)_
    - :692 `expect` expected _no expected value_ _(none)_
- `INDEPENDENT RE-DERIVATION: the finite bound, crossover, codec and source limits are exact` — e2e/claims.spec.ts:695
    - :703 `expect` expected _no expected value_ _(none)_
    - :709 `toBeCloseTo` expected `independentlyDerived, 18` _(expression)_
    - :710 `toBeCloseTo` expected `Math.log2(independentlyDerived), 2` _(expression)_
    - :711 `expect` expected _no expected value_ _(none)_
    - :714 `expect` expected _no expected value_ _(none)_
    - :716 `expect` expected _no expected value_ _(none)_
    - :718 `expect` expected _no expected value_ _(none)_
    - :721 `toHaveCount` expected `3` _(literal)_
    - :730 `toBe` expected `64 * 512` _(expression)_
    - :731 `toBe` expected `queryCount * (8 + 512)` _(expression)_
    - :732 `toBe` expected `setup + online` _(expression)_
    - :733 `toBe` expected `queryCount * 64 * 512` _(expression)_
    - :735 `toContainText` expected _no expected value_ _(none)_
    - :743 `toContainText` expected `'uint64/protobuf'` _(literal)_
    - :744 `toContainText` expected `'O(N^ε) preprocessing-update time'` _(literal)_
    - :745 `toContainText` expected _no expected value_ _(none)_
    - :748 `toHaveCount` expected `1` _(literal)_
    - :749 `expect` expected _no expected value_ _(none)_
    - :754 `toHaveCount` expected `1` _(literal)_
    - :755 `toHaveCount` expected `1` _(literal)_
- `the failure paths fire, and the page names the actual cause` — e2e/claims.spec.ts:759
- `query length, validity and authorization describe separate checks` — e2e/claims.spec.ts:760
    - :764 `toBeVisible` expected `{ timeout: 2000 }` _(expression)_
    - :767 `toContainText` expected `'checks the query length'` _(literal)_
    - :768 `toContainText` expected `'does not check that the encrypted vector selects exactly one record'` _(literal)_
    - :769 `toContainText` expected `'the server returns an encrypted sum'` _(literal)_
    - :770 `toContainText` expected `'the client decrypts it'` _(literal)_
    - :771 `toContainText` expected `'does not establish either query validity or authorization'` _(literal)_
    - :774 `toEqual` expected `[]` _(expression)_
- `NOISE_BUDGET_EXHAUSTED is real: the same click succeeds at 2^26 and fails at 2^18` — e2e/claims.spec.ts:777
    - :786 `toBeVisible` expected _no expected value_ _(none)_
    - :787 `toContainText` expected `'the record checksum matches'` _(literal)_
    - :789 `toBe` expected `truth` _(expression)_
    - :794 `toHaveText` expected _no expected value_ _(none)_
    - :798 `toBe` expected `truth` _(expression)_
    - :802 `toMatch` expected `/record checksum does not match/` _(regex)_
    - :803 `expect` expected _no expected value_ _(none)_
    - :804 `toContainText` expected `'an unused coefficient can be wrong even when the record bytes match'` _(literal)_
    - :805 `expect` expected _no expected value_ _(none)_
    - :819 `toBe` expected `true` _(expression)_
    - :820 `expect` expected _no expected value_ _(none)_
    - :823 `toEqual` expected `[]` _(expression)_
- `DIM_MISMATCH names both lengths, and they match the shelf on screen` — e2e/claims.spec.ts:826
    - :831 `expect` expected _no expected value_ _(none)_
    - :838 `toBe` expected `shelfValue` _(expression)_
    - :839 `toBe` expected `Math.floor(shelfValue / 2)` _(expression)_
- `INDEX_OUT_OF_RANGE names the range the shelf actually has` — e2e/claims.spec.ts:842
    - :847 `expect` expected _no expected value_ _(none)_
    - :849 `expect` expected _no expected value_ _(none)_
- `the reference advisory is distinct from the arithmetic refusal` — e2e/claims.spec.ts:852
    - :858 `toBeVisible` expected _no expected value_ _(none)_
    - :863 `toContainText` expected `'log2 q = ${ceiling}'` _(expression)_
    - :864 `toContainText` expected `'does not prove'` _(literal)_
    - :869 `expect` expected _no expected value_ _(none)_
    - :873 `toContainText` expected `'the record checksum matches'` _(literal)_
    - :875 `toContainText` expected `'Reference comparison'` _(literal)_
    - :876 `toContainText` expected `'Retrieved position'` _(literal)_
    - :877 `toContainText` expected `'PARAM_UNSAFE'` _(literal)_
    - :881 `expect` expected _no expected value_ _(none)_
    - :882 `expect` expected _no expected value_ _(none)_
    - :883 `toContainText` expected `'the record checksum matches'` _(literal)_
    - :886 `toEqual` expected `[]` _(expression)_
- `the parameter verdict flips both ways with the modulus` — e2e/claims.spec.ts:889
    - :892 `toContainText` expected _no expected value_ _(none)_
    - :896 `toBeVisible` expected _no expected value_ _(none)_
    - :898 `toContainText` expected _no expected value_ _(none)_
- `the six-sigma estimate is below the measured budget in this example` — e2e/claims.spec.ts:903
    - :909 `toBeVisible` expected _no expected value_ _(none)_
    - :922 `expect` expected _no expected value_ _(none)_
    - :923 `expect` expected _no expected value_ _(none)_
- `the indistinguishability claim, measured` — e2e/claims.spec.ts:927
- `the fixed experiment reports both observed counts and percentages` — e2e/claims.spec.ts:928
    - :936 `toHaveCount` expected `2` _(literal)_
    - :943 `toBe` expected `40` _(literal)_
    - :947 `toBe` expected `trials` _(expression)_
    - :951 `expect` expected _no expected value_ _(none)_
    - :955 `toBeCloseTo` expected `(freshHits / trials) * 100, 1` _(expression)_
    - :957 `toBeCloseTo` expected `(reusedHits / trials) * 100, 1` _(expression)_
- `the negative claim, shown` — e2e/claims.spec.ts:961
- `every observed query is the same size, and their times differ` — e2e/claims.spec.ts:962
    - :966 `toContainText` expected `'observer-size-classroom-fixture'` _(literal)_
    - :971 `toHaveCount` expected `i + 1` _(expression)_
    - :972 `toContainText` expected `'One shelf position observed'` _(literal)_
    - :973 `toHaveCount` expected `0` _(literal)_
    - :976 `toHaveCount` expected `3` _(literal)_
    - :990 `toBe` expected `1` _(literal)_
    - :991 `toBe` expected `1` _(literal)_
    - :992 `toBe` expected `425_984` _(expression)_
    - :993 `toBe` expected `6_656` _(expression)_
    - :994 `toBe` expected `0` _(literal)_
    - :995 `toContainText` expected `'No packets are sent.'` _(literal)_
    - :997 `toContainText` expected _no expected value_ _(none)_
    - :1002 `expect` expected _no expected value_ _(none)_
    - :1003 `toContainText` expected _no expected value_ _(none)_
    - :1008 `toEqual` expected `[]` _(expression)_
- `observer query keeps keyboard focus and suppresses a duplicate while pending` — e2e/claims.spec.ts:1011
    - :1029 `toHaveText` expected `'Running a query.'` _(literal)_
    - :1030 `expect` expected _no expected value_ _(none)_
    - :1031 `toHaveAttribute` expected `'aria-disabled', 'true'` _(expression)_
    - :1033 `expect` expected _no expected value_ _(none)_
    - :1035 `toHaveCount` expected `count` _(expression)_
    - :1036 `expect` expected _no expected value_ _(none)_
    - :1037 `toBeEnabled` expected _no expected value_ _(none)_
    - :1042 `toEqual` expected `[]` _(expression)_
- `clearing the observer log retires a query waiting to start` — e2e/claims.spec.ts:1045
    - :1060 `toHaveText` expected `'Running a query.'` _(literal)_
    - :1066 `toHaveText` expected `'The observer has seen no queries yet.'` _(literal)_
    - :1067 `toHaveCount` expected `0` _(literal)_
    - :1068 `toBeEnabled` expected _no expected value_ _(none)_
    - :1070 `toHaveCount` expected `1` _(literal)_
- `the claim table marks occurrence and timing as not hidden` — e2e/claims.spec.ts:1073
    - :1078 `toContainText` expected _no expected value_ _(none)_
    - :1083 `toContainText` expected _no expected value_ _(none)_
    - :1090 `expect` expected _no expected value_ _(none)_
    - :1093 `toContainText` expected `'but constant across indices'` _(literal)_
    - :1094 `toContainText` expected `'scales with shelf size'` _(literal)_
    - :1095 `toContainText` expected `'fixed, public 64-record catalog'` _(literal)_
    - :1097 `toContainText` expected `'one ciphertext per position on the current shelf'` _(literal)_
    - :1098 `toContainText` expected `'the compressed route sends four ciphertexts'` _(literal)_
    - :1099 `toContainText` expected `'the stateful route sends eight one-byte positions'` _(literal)_
    - :1101 `toContainText` expected `'496-byte padded payload and a 16-byte checksum'` _(literal)_
    - :1102 `toContainText` expected `'Lengths stay constant across indices at fixed parameters'` _(literal)_
    - :1104 `toContainText` expected `'Visible, fixed across indices'` _(literal)_
    - :1106 `expect` expected _no expected value_ _(none)_
    - :1108 `expect` expected _no expected value_ _(none)_
    - :1112 `toContainText` expected `'Not verified'` _(literal)_
    - :1113 `toContainText` expected `'The unkeyed checksum checks decoding.'` _(literal)_
    - :1114 `toContainText` expected `'This lesson does not authenticate the server’s answer.'` _(literal)_
    - :1117 `toEqual` expected `[]` _(expression)_
- `verdict retirement` — e2e/claims.spec.ts:1121
- `changing a parameter retires the measurement AND says it was retired` — e2e/claims.spec.ts:1122
    - :1126 `toBeVisible` expected _no expected value_ _(none)_
    - :1135 `toHaveCount` expected `0` _(literal)_
    - :1136 `toContainText` expected _no expected value_ _(none)_
    - :1139 `toContainText` expected _no expected value_ _(none)_
- `a retired comparison cannot report old bytes under a new shelf size` — e2e/claims.spec.ts:1144
    - :1182 `toHaveCount` expected `32` _(literal)_
    - :1193 `toHaveCount` expected `0` _(literal)_
    - :1194 `toContainText` expected `'the shelf length changed to 32 records'` _(literal)_
    - :1198 `toContainText` expected `'208.0 KiB'` _(literal)_
    - :1199 `toContainText` expected `'8 B'` _(literal)_
- `the comparison announces a failed direct retrieval separately from XOR` — e2e/claims.spec.ts:1202
    - :1210 `toHaveText` expected `'no'` _(literal)_
    - :1211 `toHaveText` expected `'yes'` _(literal)_
    - :1212 `toContainText` expected `'Direct RLWE PIR did not recover the record'` _(literal)_
    - :1213 `toContainText` expected `'Two-server XOR PIR recovered it'` _(literal)_
    - :1216 `toEqual` expected `[]` _(expression)_
- `the exhaustion verdict is retired when the modulus moves under it` — e2e/claims.spec.ts:1219
    - :1223 `toBeVisible` expected _no expected value_ _(none)_
    - :1225 `toContainText` expected `'Result retired'` _(literal)_
    - :1226 `toContainText` expected _no expected value_ _(none)_
- `a retired retrieval cannot mix old bytes with a newly selected title` — e2e/claims.spec.ts:1231
    - :1265 `toContainText` expected `'Encrypting, folding, decoding'` _(literal)_
    - :1275 `toContainText` expected `'Result retired'` _(literal)_
    - :1276 `toContainText` expected `'the selected shelf position changed to 5'` _(literal)_
    - :1278 `toContainText` expected `'the retrieval already running was discarded'` _(literal)_
    - :1281 `toHaveCount` expected `0` _(literal)_
    - :1282 `toHaveCount` expected `0` _(literal)_
- `a retired fold completion cannot mix old bytes with a newly selected title` — e2e/claims.spec.ts:1285
    - :1311 `toBeVisible` expected _no expected value_ _(none)_
    - :1316 `toBe` expected `oldTitle` _(expression)_
    - :1322 `toHaveCount` expected `0` _(literal)_
    - :1323 `toContainText` expected `'selected shelf position changed to 1'` _(literal)_
- `NO-OP GUARD: re-selecting the same book does NOT retire a fresh measurement` — e2e/claims.spec.ts:1326
    - :1333 `toBeVisible` expected _no expected value_ _(none)_
    - :1340 `toHaveAttribute` expected _no expected value_ _(none)_
    - :1346 `toBeVisible` expected _no expected value_ _(none)_
    - :1347 `toContainText` expected _no expected value_ _(none)_
    - :1356 `toContainText` expected _no expected value_ _(none)_
- `the page is what it says it is` — e2e/claims.spec.ts:1362
- `every hidden panel is genuinely not displayed` — e2e/claims.spec.ts:1373
    - :1382 `expect` expected _no expected value_ _(none)_
    - :1384 `toBe` expected `'none'` _(literal)_
    - :1385 `toBe` expected `0` _(literal)_
- `the honest-scope claims are on the page, not only in the README` — e2e/claims.spec.ts:1389
    - :1391 `toContainText` expected `'Not production cryptography'` _(literal)_
    - :1392 `toContainText` expected `'no network is involved'` _(literal)_
    - :1395 `toContainText` expected `'What this page does not prove'` _(literal)_
    - :1396 `toContainText` expected `'Schoolbook'` _(literal)_
    - :1397 `toContainText` expected `'No constant-time discipline'` _(literal)_
- `pinning a seed warns that the secret key becomes reproducible` — e2e/claims.spec.ts:1400
    - :1402 `toContainText` expected _no expected value_ _(none)_
    - :1408 `toContainText` expected `'shelf-oracle'` _(literal)_
    - :1409 `toContainText` expected `'including the BFV secret key'` _(literal)_
    - :1411 `toContainText` expected _no expected value_ _(none)_
- `a pinned seed makes the run reproducible, byte for byte` — e2e/claims.spec.ts:1416
    - :1432 `toEqual` expected `first` _(expression)_
    - :1435 `toBe` expected `first.length` _(expression)_
- `the page does not fight the reader` — e2e/claims.spec.ts:1439
- `the eight-tab roving keyboard order includes Stateful PIR` — e2e/claims.spec.ts:1440
    - :1453 `expect` expected _no expected value_ _(none)_
    - :1454 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :1456 `toBeVisible` expected _no expected value_ _(none)_
    - :1459 `expect` expected _no expected value_ _(none)_
    - :1461 `expect` expected _no expected value_ _(none)_
    - :1463 `expect` expected _no expected value_ _(none)_
    - :1464 `toBeVisible` expected _no expected value_ _(none)_
- `activating a control keeps focus on it across the re-render` — e2e/claims.spec.ts:1467
    - :1476 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :1477 `expect` expected _no expected value_ _(none)_
    - :1483 `toContainText` expected `'1 of 64'` _(literal)_
    - :1484 `expect` expected _no expected value_ _(none)_
- `the live region is ONE node that survives every render` — e2e/claims.spec.ts:1487
    - :1493 `toHaveCount` expected `1` _(literal)_
    - :1501 `toHaveAttribute` expected `'data-witness', 'original'` _(expression)_
    - :1502 `toBe` expected `before` _(expression)_
    - :1503 `expect` expected _no expected value_ _(none)_
    - :1507 `toHaveCount` expected `1` _(literal)_
    - :1508 `expect` expected _no expected value_ _(none)_
- `a demonstration failure code does not overwrite a real retrieval verdict` — e2e/claims.spec.ts:1515
    - :1523 `toContainText` expected _no expected value_ _(none)_
    - :1528 `toHaveText` expected _no expected value_ _(none)_
    - :1532 `toContainText` expected _no expected value_ _(none)_
    - :1535 `toHaveCount` expected `0` _(literal)_
- `a small-modulus diagnostic can decode and reports a distinct result` — e2e/claims.spec.ts:1538
    - :1558 `toContainText` expected `'Decoded at the smallest modulus'` _(literal)_
    - :1559 `toContainText` expected `'The record checksum matched'` _(literal)_
    - :1560 `toHaveCount` expected `0` _(literal)_
    - :1561 `toContainText` expected `'Diagnostic: Decoded at the smallest modulus'` _(literal)_
    - :1562 `toContainText` expected `'Not run yet'` _(literal)_
    - :1563 `expect` expected _no expected value_ _(none)_
    - :1566 `toEqual` expected `[]` _(expression)_
- `clear retires a small-modulus diagnostic that has not finished` — e2e/claims.spec.ts:1569
    - :1602 `toContainText` expected `'No diagnostic result'` _(literal)_
    - :1603 `toHaveCount` expected `0` _(literal)_
- `a second parameter change updates the retirement reason, not just the first` — e2e/claims.spec.ts:1606
    - :1614 `toBeVisible` expected _no expected value_ _(none)_
    - :1619 `toContainText` expected _no expected value_ _(none)_
    - :1626 `toContainText` expected _no expected value_ _(none)_
    - :1629 `toContainText` expected _no expected value_ _(none)_
- `the fold panel\` — e2e/claims.spec.ts:1634
    - :1640 `toHaveCount` expected `64` _(literal)_
    - :1641 `expect` expected _no expected value_ _(none)_
    - :1655 `expect` expected _no expected value_ _(none)_
- `the server view separates finite observations from its privacy assumption` — e2e/claims.spec.ts:1664
    - :1669 `toContainText` expected `'No trials run yet. Baseline for a 16-position shelf is 6.3 percent.'` _(literal)_
    - :1670 `toBeVisible` expected _no expected value_ _(none)_
    - :1672 `toContainText` expected `'A uniformly random guess would hit 1 in 64 times on this shelf.'` _(literal)_
    - :1673 `toContainText` expected `'The separate experiment measures one method over 40 trials on a 16-position shelf.'` _(literal)_
    - :1674 `toContainText` expected `'No trials run yet.'` _(literal)_
    - :1676 `toBeVisible` expected _no expected value_ _(none)_
    - :1679 `toBeVisible` expected _no expected value_ _(none)_
    - :1680 `toContainText` expected `'A uniformly random guess would hit 1 in 64 times on this shelf.'` _(literal)_
    - :1681 `toContainText` expected `'No trials run yet.'` _(literal)_
    - :1683 `toBeVisible` expected _no expected value_ _(none)_
    - :1684 `toBeVisible` expected _no expected value_ _(none)_
    - :1687 `toEqual` expected `[]` _(expression)_

**Mutation records** (1 file(s)):

- `scripts/mutations.mjs` (15064 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 56568 bytes):

```markdown
**Single-server computational private information retrieval: direct RLWE and bounded stateful preprocessing, in the browser.**

Live demo: **https://systemslibrarian.github.io/crypto-lab-shelf-oracle/**

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-shelf-oracle/blob/HEAD/README.md

---

## Sphinx Mix

- **slug**: `crypto-lab-sphinx-mix`
- **repo**: https://github.com/systemslibrarian/crypto-lab-sphinx-mix
- **live**: https://systemslibrarian.github.io/crypto-lab-sphinx-mix/
- **commit_sha**: `a1cec8e4528bb1f5434e071c2f366fa56709770b` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PRIVACY  ·  **level**: advanced  ·  **--accent**: #a58cff
- **MISSING FIELDS**: verification

**Name (H1)**: Sphinx Mix  — _read from src/main.ts_

**Subtitle**: Mix-network packet format · Danezis & Goldberg, IEEE S&P 2009  — _read from src/main.ts_

**Description**: Peel a real Sphinx packet across three mixes — per-hop ristretto255 blinding, a header that never changes length, a LIONESS-protected payload — then see how a one-sender network gives zero sender uncertainty while every performed packet check passes.  — _read from src/main.ts_

**Why it matters**: A packet can pass every cryptographic check while its timing still gives an observer clues. Nym and Katzenpost use Sphinx-based formats, and the Loopix design uses a variant. This lesson uses its own teaching profile.  — _read from src/main.ts_

**Card copy**: Peel a real Sphinx packet across three mix servers, with per-hop blinding and a header that never changes length. Then see how a one-sender network yields zero modeled sender uncertainty while packet checks pass.

**Chips**: Sphinx · ristretto255 · LIONESS · Traffic Analysis

**Implements**: ChaCha20 `src/sphinx/kat/vectors.ts:57`, HMAC `src/sphinx/kdf.ts:19`, ristretto255 `src/sphinx/kat/vectors.ts:23`, SHA-256 `src/sphinx/kdf.ts:14`, SHA-512 `src/sphinx/kat/vectors.ts:138`

**Attacks shown**: Ciphertext malleability `README.md:58`

**Comment-only (named in code comments, not executed)**: Diffie-Hellman `src/sphinx/group.ts:6`, EC point arithmetic `src/sphinx/group.ts:30`, Hellman chains `src/sphinx/header.ts:70`, X25519 `src/sphinx/group.ts:4`

**References**: DES, Diffie-Hellman, EC point arithmetic, Ed25519, FF1, Schnorr, X25519

**Standards body**: IETF, NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/3-540-60865-6_48` — first seen README.md:419 (2×)
- `10.1109/sp.2009.15` — first seen README.md:416 (2×)
- `10.1109/SP40000.2020.00039` — first seen README.md:417 (2×)
- `10.1145/358549.358563` — first seen README.md:415 (2×)
- `10.17487/RFC2104` — first seen README.md:421 (2×)
- `10.17487/RFC8439` — first seen README.md:422 (2×)
- `10.17487/RFC9496` — first seen README.md:420 (2×)
- `10.56553/popets-2024-0140` — first seen README.md:418 (2×)
- `arXiv:1910.13772` — first seen README.md:145 (5×)
- `doi.org/10.1007/3-540-60865-6_48` — first seen README.md:419 (2×)
- `doi.org/10.1109/sp.2009.15` — first seen README.md:416 (3×)
- `doi.org/10.1109/SP40000.2020.00039` — first seen README.md:417 (2×)
- `doi.org/10.1145/358549.358563` — first seen README.md:415 (2×)
- `doi.org/10.17487/RFC2104` — first seen README.md:421 (2×)
- `doi.org/10.17487/RFC8439` — first seen README.md:422 (2×)
- `doi.org/10.17487/RFC9496` — first seen README.md:420 (2×)
- `doi.org/10.56553/popets-2024-0140` — first seen README.md:418 (3×)
- `ePrint 2008/475` — first seen README.md:29 (2×)
- `eprint.iacr.org/2008/475` — first seen README.md:29 (1×)
- `FIPS 180-4` — first seen README.md:25 (3×)
- `RFC 2104` — first seen README.md:25 (3×)
- `RFC 4231` — first seen README.md:25 (2×)
- `RFC 7748` — first seen README.md:52 (3×)
- `RFC 8439` — first seen README.md:26 (8×)
- `RFC 9496` — first seen README.md:24 (12×)
- `rfc6973` — first seen src/main.ts:77 (1×)
- `rfc7748` — first seen README.md:52 (1×)
- `rfc8439` — first seen README.md:39 (1×)
- `rfc9496` — first seen README.md:57 (2×)

**README — What Can Go Wrong**:

```text
The threat model, and the places this construction has historically been got wrong.

**The adversary exhibit 6 models.** A global passive observer: it sees every packet on every
link with a timestamp, including the sender-to-first-mix and last-mix-onward links, and it
knows each mix's flushing rule. The model gives the observer no mix private keys and assumes
packet contents supply no links. The calculation averages sender probabilities at each flush.
It reports per-delivery sender uncertainty under that model and leaves open individual
packet matches from the full set of observations.

**Payload tagging is a subtle correlation channel with a long history in mix design.** It is
the reason the payload gets a wide-block permutation rather than a stream cipher, and it is
the specific mistake this lab was nearly built with. A stream-cipher payload lets an adversary
who controls the entry and exit points flip a chosen bit on the way in and look for the
corresponding flip on the way out: a low-noise, targeted link between two observations, costing
one bit. Because the mixes do not authenticate the payload, nothing on the path stops it. The
answer is not to add a MAC — a MAC the mixes could check would have to be re-computable at every
hop, which hands the mixes a linking oracle of their own — but to make the mark unrecognisable.
LIONESS does that. Exhibit 5 lets you perform the attack and watch the flipped bit fail to
survive as a recognisable bit.

**That is not the same as producing no signal at all.** Kuhn, Beck and Strufe
(arXiv:1910.13772, §V-A) point out that the destroyed payload is itself the mark: no mix checks
the payload, so the packet still arrives, and it is the one arrival whose integrity check
fails. In Sphinx as designed the recipient's address is inside the payload the attack destroys,
so "the sender can only be linked to the exit node"; where the recipient is the last relay, as
in HORNET's setup phase, a corrupt recipient "just has to notice that Sphinx's integrity check
at the receiver failed". Exhibit 7 runs it: three senders, one marked packet, one failed check.

**The last mix learns the path length in the original design.** The fixed-size header has
the same byte count at every supported path length. Traffic observations such as timing fall
outside that format property. The exit decrypts the innermost block and sees its zero padding: the run is (2(r − ν) + 1)·κ bytes long, so counting it gives ν. This lab builds the
original design by default, because that is the paper it implements, and an earlier version of
exhibit 3 said the last mix "has no way to tell" padding from filler — which the lab's own
header code contradicted. Exhibit 7 shows the leak and the fix (random padding, same paper);
`src/sphinx/pathleak.test.ts` asserts the exit recovers every ν under zero padding, does no
better than chance under random padding, and that delivery is unaffected.

**Anti-tagging is not integrity, and this lab says which one it chose.** LIONESS is a PRP, not
an authentication code. It converts targeted modification into unpredictable corruption; it
hands nobody an authenticity verdict. This lab uses the paper's route to a corruption check —
**recognisable payload structure**. The exit checks the fixed length, a 16-byte zero prefix
and whether the declared message length fits. For a uniformly random decoded payload,
the probability of passing the prefix check alone is 2⁻¹²⁸. Passing that check and the
length check establishes only the expected structure. An end-to-end authenticator using a key
unavailable to the mixes can provide a separate authenticity check at the application layer.

**Check ordering is load-bearing.** A mix verifies the header MAC *before* recording the replay
tag. Reversed, an adversary could take a legitimate packet in flight, corrupt one byte of the
routing block and race it to the mix; the forged packet would poison the seen-set and the real
packet would be dropped behind it as a replay. That is a o
```

**Claims tested** (e2e/claims.spec.ts, 32 test(s)):

- `the learner check distinguishes the routing MAC and delivery format` — e2e/claims.spec.ts:39
    - :46 `toContainText` expected `'The payload is outside that check.'` _(literal)_
    - :49 `toContainText` expected `'Passing those format checks gives no evidence of who sent the message.'` _(literal)_
    - :50 `expect` expected _no expected value_ _(none)_
    - :52 `toEqual` expected `[]` _(expression)_
    - :58 `toContainText` expected `'MAC verified — this routing block passed the check'` _(literal)_
    - :59 `toContainText` expected `'all 17 message bytes match this sample'` _(literal)_
    - :60 `toContainText` expected `'They do not authenticate the message.'` _(literal)_
- `Build preserves keyboard focus at both ends of the layer walkthrough` — e2e/claims.spec.ts:63
    - :71 `toHaveValue` expected `message` _(expression)_
    - :77 `toBeDisabled` expected _no expected value_ _(none)_
    - :79 `expect` expected _no expected value_ _(none)_
    - :80 `expect` expected _no expected value_ _(none)_
    - :81 `toBeVisible` expected _no expected value_ _(none)_
    - :85 `toBeDisabled` expected _no expected value_ _(none)_
    - :86 `expect` expected _no expected value_ _(none)_
    - :87 `toHaveText` expected `'Step 0 / 3'` _(literal)_
    - :88 `toHaveCount` expected `0` _(literal)_
    - :90 `toHaveText` expected `'Step 1 / 3'` _(literal)_
    - :93 `toEqual` expected `[]` _(expression)_
- `the introductory scope agrees with honest packet measurements` — e2e/claims.spec.ts:96
    - :100 `expect` expected _no expected value_ _(none)_
    - :102 `toContainText` expected `'under Gap Diffie–Hellman'` _(literal)_
    - :104 `toContainText` expected `'the source and destination in exposed network headers'` _(literal)_
    - :105 `toContainText` expected `'On the sender-to-first-mix link, the visible destination is the first relay.'` _(literal)_
    - :106 `expect` expected _no expected value_ _(none)_
    - :108 `toContainText` expected `'Individual bytes can still match after a wide-block change.'` _(literal)_
    - :109 `toContainText` expected `'Passing those checks establishes format only.'` _(literal)_
    - :110 `toContainText` expected `'This lesson uses its own teaching profile.'` _(literal)_
    - :112 `toContainText` expected `'individual primitives against published reference values'` _(literal)_
    - :113 `toContainText` expected `'Complete classroom packets are checked by building them, peeling each hop and comparing the recovered message.'` _(literal)_
    - :114 `expect` expected _no expected value_ _(none)_
    - :120 `toBeVisible` expected _no expected value_ _(none)_
    - :122 `toBeVisible` expected _no expected value_ _(none)_
    - :123 `toHaveCount` expected `0` _(literal)_
    - :124 `toBeDisabled` expected _no expected value_ _(none)_
    - :129 `toHaveCount` expected `0` _(literal)_
    - :132 `toBeDisabled` expected _no expected value_ _(none)_
    - :133 `expect` expected _no expected value_ _(none)_
    - :134 `toHaveText` expected `'meet at the docks'` _(literal)_
    - :135 `toBeVisible` expected _no expected value_ _(none)_
    - :137 `toHaveCount` expected `0` _(literal)_
    - :143 `toHaveCount` expected `5` _(literal)_
    - :144 `toContainText` expected `'This control offers paths from 1 to 5 hops'` _(literal)_
    - :145 `toContainText` expected `'The exit identifies its role from the END instruction'` _(literal)_
    - :146 `toContainText` expected `"This teaching profile uses the original paper's zero-padding rule"` _(literal)_
    - :153 `toBe` expected `32 + 11 * 16 + 16` _(expression)_
    - :154 `toBe` expected `header + payload` _(expression)_
    - :155 `toBe` expected `1248` _(literal)_
    - :157 `expect` expected _no expected value_ _(none)_
    - :164 `toEqual` expected `[]` _(expression)_
    - :167 `toEqual` expected `[]` _(expression)_
    - :177 `toHaveText` expected `'Sphinx Mix'` _(literal)_
    - :182 `toBeVisible` expected _no expected value_ _(none)_
    - :183 `expect` expected _no expected value_ _(none)_
    - :189 `expect` expected _no expected value_ _(none)_
    - :191 `toBe` expected `true` _(expression)_
    - :197 `expect` expected _no expected value_ _(none)_
    - :212 `toBe` expected `0` _(literal)_
    - :247 `expect` expected _no expected value_ _(none)_
- `the page tells the truth` — e2e/claims.spec.ts:253
- `every failure code in the reference is a code the lab actually exports` — e2e/claims.spec.ts:254
    - :258 `toEqual` expected _no expected value_ _(none)_
    - :263 `toBe` expected `pills.length` _(expression)_
- `the builder distinguishes the routing block from the header and retires old layers on edit` — e2e/claims.spec.ts:266
    - :270 `toContainText` expected `'The packet has been built.'` _(literal)_
    - :272 `toContainText` expected `'inspecting this layer'` _(literal)_
    - :281 `toBe` expected `innerFields` _(expression)_
    - :285 `toContainText` expected `'224 bytes'` _(literal)_
    - :288 `toContainText` expected `'176 bytes'` _(literal)_
    - :289 `toContainText` expected `'224-byte header'` _(literal)_
    - :290 `toContainText` expected `'At a forwarding hop'` _(literal)_
    - :291 `toContainText` expected `'the END marker and delivery ID'` _(literal)_
    - :297 `toEqual` expected `[]` _(expression)_
    - :299 `toHaveCount` expected `0` _(literal)_
    - :300 `toBeDisabled` expected _no expected value_ _(none)_
    - :301 `toBeDisabled` expected _no expected value_ _(none)_
    - :302 `toHaveAttribute` expected `'role', 'status'` _(expression)_
    - :303 `toContainText` expected `'Message changed. Build the packet to inspect its layers.'` _(literal)_
    - :304 `expect` expected _no expected value_ _(none)_
    - :306 `toBeEnabled` expected _no expected value_ _(none)_
    - :307 `toHaveText` expected `'Step 0 / 3'` _(literal)_
- `the header sizes the hero implies and the length act prints agree, and sum` — e2e/claims.spec.ts:310
    - :313 `toContainText` expected `'Measured from the current sample'` _(literal)_
    - :319 `toBe` expected `packet` _(expression)_
    - :326 `toBe` expected `header` _(expression)_
    - :331 `toBe` expected `MAX_HOPS` _(expression)_
    - :332 `toBe` expected `(2 * r + 1) * KAPPA` _(expression)_
    - :333 `toBe` expected `KAPPA` _(expression)_
- `the header size does not change with the path length — every value on the control` — e2e/claims.spec.ts:336
    - :342 `toHaveCount` expected `Number(hops)` _(expression)_
    - :350 `toBe` expected `2 * (Number(hops) - 1) * KAPPA` _(expression)_
    - :357 `toBe` expected `beta` _(expression)_
    - :358 `toBe` expected `filler` _(expression)_
    - :362 `toHaveAttribute` expected `'open', ''` _(expression)_
    - :363 `toContainText` expected `'(2r+3)κ−1'` _(literal)_
    - :366 `toHaveLength` expected `2 * beta` _(expression)_
    - :370 `toHaveLength` expected `2 * filler` _(expression)_
    - :371 `toBe` expected `tailHex` _(expression)_
    - :374 `toBe` expected `1` _(literal)_
    - :376 `toBeVisible` expected _no expected value_ _(none)_
    - :377 `toContainText` expected `'Packet size alone cannot distinguish these route lengths'` _(literal)_
    - :378 `toContainText` expected `'when packets are sent and received'` _(literal)_
    - :379 `toContainText` expected `'exit’s decrypted routing block'` _(literal)_
    - :382 `toEqual` expected `[]` _(expression)_
- `the Hamming distance the Peel act prints is the distance between the two dumps it shows` — e2e/claims.spec.ts:385
    - :390 `toHaveText` expected `'Hop 1 / 3: Mix A forwarded the packet.'` _(literal)_
    - :393 `toHaveCount` expected `2` _(literal)_
    - :396 `toHaveLength` expected `176` _(literal)_
    - :397 `toBe` expected `inBytes.length` _(expression)_
    - :403 `toBe` expected `printedBits` _(expression)_
    - :407 `toBeCloseTo` expected `(printedBits / totalBits) * 100, 1` _(expression)_
    - :411 `toBe` expected `inBytes.length` _(expression)_
    - :412 `toBe` expected `blockLen * 8` _(expression)_
    - :413 `toHaveLength` expected `shared` _(expression)_
    - :415 `toBeCloseTo` expected `blockLen / 256, 2` _(expression)_
    - :420 `expect` expected _no expected value_ _(none)_
    - :423 `toEqual` expected `[]` _(expression)_
- `the Peel act’s histogram label carries the same counts as its bars` — e2e/claims.spec.ts:426
    - :431 `expect` expected _no expected value_ _(none)_
    - :433 `toHaveLength` expected `16` _(literal)_
    - :438 `toEqual` expected `observedCounts` _(expression)_
    - :442 `toBe` expected `blockLen` _(expression)_
- `each failure path is reached and the page names the actual cause` — e2e/claims.spec.ts:445
    - :450 `toHaveText` expected `'HMAC_FAIL'` _(literal)_
    - :454 `expect` expected _no expected value_ _(none)_
    - :468 `toBeVisible` expected _no expected value_ _(none)_
    - :470 `toBe` expected `1` _(literal)_
    - :473 `toHaveText` expected `'REPLAY_DETECTED'` _(literal)_
    - :474 `toContainText` expected _no expected value_ _(none)_
    - :477 `toBe` expected `afterAccept` _(expression)_
    - :488 `toHaveText` expected `'HMAC_FAIL'` _(literal)_
    - :489 `toContainText` expected `'delivered normally'` _(literal)_
    - :491 `toBe` expected `beforeForge + 1` _(expression)_
    - :495 `toContainText` expected `'forgotten every tag'` _(literal)_
    - :496 `toBe` expected `0` _(literal)_
- `the sample payload change passes routing checks and fails the exit format check` — e2e/claims.spec.ts:499
    - :505 `expect` expected _no expected value_ _(none)_
    - :507 `toContainText` expected `'Every mix accepted it'` _(literal)_
    - :508 `toContainText` expected `'Payload format rejected'` _(literal)_
    - :518 `toBe` expected `1` _(literal)_
    - :519 `toBe` expected `1024 * 8` _(expression)_
    - :520 `expect` expected _no expected value_ _(none)_
    - :521 `expect` expected _no expected value_ _(none)_
    - :523 `toBeCloseTo` expected `(changed / total) * 100, 1` _(expression)_
- `NEG-1: one sender, immediate forwarding — all checks green, anonymity set 1` — e2e/claims.spec.ts:533
    - :536 `toBeVisible` expected `{ timeout: 120_000 }` _(expression)_
    - :538 `toHaveText` expected _no expected value_ _(none)_
    - :541 `toHaveText` expected `'SENDER CERTAIN FOR EVERY DELIVERY'` _(literal)_
    - :542 `toContainText` expected `'identifies a sender for every delivery'` _(literal)_
    - :548 `toBe` expected `0` _(literal)_
    - :551 `toBe` expected `1` _(literal)_
    - :552 `toBe` expected `1` _(literal)_
    - :558 `expect` expected _no expected value_ _(none)_
    - :564 `toBe` expected `'CERTAIN'` _(literal)_
    - :569 `expect` expected _no expected value_ _(none)_
    - :570 `expect` expected _no expected value_ _(none)_
- `mixing, not cryptography, is what moves the meter — and the ceiling is log2(senders)` — e2e/claims.spec.ts:573
    - :576 `toBeVisible` expected `{ timeout: 120_000 }` _(expression)_
    - :579 `toBeVisible` expected `{ timeout: 180_000 }` _(expression)_
    - :587 `toBe` expected `8` _(literal)_
    - :589 `toBeCloseTo` expected `Math.log2(senders), 2` _(expression)_
    - :590 `expect` expected _no expected value_ _(none)_
    - :591 `expect` expected _no expected value_ _(none)_
    - :595 `toHaveText` expected _no expected value_ _(none)_
    - :603 `toBe` expected `injected` _(expression)_
- `retirement: changing the path length clears the stale filler figure` — e2e/claims.spec.ts:606
    - :622 `toBe` expected `two` _(expression)_
    - :623 `toBe` expected `2 * 4 * KAPPA` _(expression)_
    - :624 `toHaveCount` expected `0` _(literal)_
    - :625 `toContainText` expected `'5 hops'` _(literal)_
    - :626 `toContainText` expected `'2 hops'` _(literal)_
    - :627 `expect` expected _no expected value_ _(none)_
    - :630 `expect` expected _no expected value_ _(none)_
    - :631 `expect` expected _no expected value_ _(none)_
    - :634 `toEqual` expected `[]` _(expression)_
- `no-op guard: re-selecting the same path length does not retire a fresh result` — e2e/claims.spec.ts:637
    - :646 `toBe` expected `before` _(expression)_
    - :647 `toContainText` expected `'4 hops'` _(literal)_
- `the honest-scoping notice says what is real and what is simulated` — e2e/claims.spec.ts:650
    - :653 `expect` expected _no expected value_ _(none)_
    - :654 `toMatch` expected `/What is real/` _(regex)_
    - :655 `toMatch` expected `/What is simulated/` _(regex)_
    - :656 `expect` expected _no expected value_ _(none)_
    - :657 `expect` expected _no expected value_ _(none)_
    - :658 `toMatch` expected `/nothing here is constant-time/i` _(regex)_
- `the parameters panel and the length act agree on kappa and r` — e2e/claims.spec.ts:661
    - :665 `expect` expected _no expected value_ _(none)_
    - :666 `expect` expected _no expected value_ _(none)_
    - :667 `expect` expected _no expected value_ _(none)_
    - :668 `expect` expected _no expected value_ _(none)_
    - :669 `expect` expected _no expected value_ _(none)_
    - :675 `toBe` expected `KAPPA` _(expression)_
    - :676 `toBe` expected `packet` _(expression)_
    - :678 `toBe` expected `32 + (2 * r + 1) * kappa + kappa` _(expression)_
    - :682 `toBe` expected `r` _(expression)_
    - :684 `toBe` expected `header` _(expression)_
- `no act denies the padding leak, and act 3 names it` — e2e/claims.spec.ts:697
    - :709 `toMatch` expected `/no way to tell/i` _(regex)_
    - :710 `toMatch` expected `/cannot tell (which|where|the padding)/i` _(regex)_
    - :716 `toMatch` expected `/uses the original paper's zero-padding rule in this panel/` _(regex)_
    - :717 `toMatch` expected `/zero-padding boundary can reveal the route length to the exit/` _(regex)_
    - :718 `expect` expected _no expected value_ _(none)_
    - :722 `toMatch` expected `/With zero padding the exit learns the path length/` _(regex)_
    - :723 `toMatch` expected `/exit may learn/` _(regex)_
- `zero padding: the exit’s path length is the one on the control, for every length, from the bytes on screen` — e2e/claims.spec.ts:732
    - :735 `toHaveValue` expected `'zero'` _(literal)_
    - :738 `toHaveCount` expected `nu` _(expression)_
    - :740 `toBe` expected `(2 * MAX_HOPS + 1) * KAPPA` _(expression)_
    - :747 `toBe` expected `1` _(literal)_
    - :749 `toBe` expected `nu` _(expression)_
    - :751 `toBe` expected `true` _(expression)_
    - :754 `toBe` expected `run` _(expression)_
    - :755 `toBe` expected `blocks` _(expression)_
    - :756 `toBe` expected `nu` _(expression)_
    - :757 `toBe` expected `nu` _(expression)_
    - :761 `toBe` expected `block.length` _(expression)_
    - :762 `expect` expected _no expected value_ _(none)_
    - :764 `toContainText` expected `'padding: ${nu}.'` _(expression)_
    - :765 `toContainText` expected `'Delivered'` _(literal)_
- `random padding: the run is gone, the page claims no reading, and the packet is still delivered` — e2e/claims.spec.ts:769
    - :775 `toHaveCount` expected `nu` _(expression)_
    - :780 `expect` expected _no expected value_ _(none)_
    - :782 `toBe` expected `run` _(expression)_
    - :783 `toMatch` expected `/Exit computes\s*no run to read/` _(regex)_
    - :784 `toMatch` expected `/Padding\s*\d+ bytes of random bytes/` _(regex)_
    - :785 `toHaveCount` expected `0` _(literal)_
    - :786 `toContainText` expected `'Delivered'` _(literal)_
    - :787 `toContainText` expected `'No run to count'` _(literal)_
    - :791 `toContainText` expected `'padding: ${MAX_HOPS}.'` _(expression)_
- `the “partially” disclosure gives the paper’s real reason, not the tagging one` — e2e/claims.spec.ts:803
    - :808 `expect` expected _no expected value_ _(none)_
    - :809 `expect` expected _no expected value_ _(none)_
    - :810 `toMatch` expected `/says\s*[“"]partially[”"]\s*for that reason/` _(regex)_
    - :811 `expect` expected _no expected value_ _(none)_
- `many packets: every length recovered under zero padding, chance under random, all delivered` — e2e/claims.spec.ts:814
    - :818 `toBeVisible` expected `{ timeout: 120_000 }` _(expression)_
    - :821 `toHaveLength` expected `MAX_HOPS + 1` _(expression)_
    - :827 `expect` expected _no expected value_ _(none)_
    - :829 `toBe` expected `perRow` _(expression)_
    - :831 `toBe` expected `perRow` _(expression)_
    - :838 `toBe` expected `zeroSum` _(expression)_
    - :839 `toBe` expected `randomSum` _(expression)_
    - :840 `toBe` expected `total` _(expression)_
    - :841 `toBe` expected `total` _(expression)_
    - :847 `expect` expected _no expected value_ _(none)_
    - :848 `expect` expected _no expected value_ _(none)_
    - :851 `toBe` expected `total` _(expression)_
    - :852 `toBe` expected `total` _(expression)_
    - :853 `toBeCloseTo` expected _no expected value_ _(none)_
    - :857 `toBeCloseTo` expected `total * p, 1` _(expression)_
    - :858 `toBeCloseTo` expected `sigma, 2` _(expression)_
- `a marked payload: exactly one arrival fails its check and it is the sender on the control` — e2e/claims.spec.ts:861
    - :867 `toContainText` expected `'it is ${sender}’s'` _(expression)_
    - :869 `toHaveLength` expected `3` _(literal)_
    - :872 `toHaveLength` expected `1` _(literal)_
    - :873 `toHaveLength` expected `1` _(literal)_
    - :874 `toBe` expected `marked[0]` _(expression)_
    - :875 `expect` expected _no expected value_ _(none)_
    - :877 `toMatch` expected `/all 3/` _(regex)_
    - :878 `toHaveLength` expected `2` _(literal)_
- `a closed disclosure really is hidden — the [hidden] cascade probe` — e2e/claims.spec.ts:882
    - :901 `toEqual` expected `[]` _(expression)_
- `research boundary is visible in the rendered lesson` — e2e/claims.spec.ts:905
    - :907 `toContainText` expected `'diffusion/format diagnostics only'` _(literal)_
- `a fresh Peel sample preserves the tags recorded in Replay` — e2e/claims.spec.ts:910
    - :914 `toContainText` expected `'remembering 1 shared-secret tag'` _(literal)_
    - :922 `toContainText` expected `'remembering 1 shared-secret tag'` _(literal)_
    - :924 `toContainText` expected `'remembering 2 shared-secret tags'` _(literal)_
- `a separate timing run preserves the Replay panel cache` — e2e/claims.spec.ts:927
    - :930 `toBeEnabled` expected _no expected value_ _(none)_
    - :938 `toContainText` expected `'remembering ${startingCount + 3} shared-secret tags'` _(expression)_
    - :945 `toBeVisible` expected _no expected value_ _(none)_
    - :949 `toContainText` expected `'remembering ${startingCount + 3} shared-secret tags'` _(expression)_
    - :951 `toContainText` expected `'remembering ${startingCount + 4} shared-secret tags'` _(expression)_
- `the exit recognises its role and the length panel identifies what a rebuild changes` — e2e/claims.spec.ts:954
    - :963 `toContainText` expected `'An exit sees END and the delivery identifier'` _(literal)_
    - :964 `toContainText` expected `'checks each relay’s replay cache without recording new tags'` _(literal)_
    - :967 `toHaveAttribute` expected `'role', 'status'` _(expression)_
    - :968 `toHaveAttribute` expected `'role', 'status'` _(expression)_
    - :971 `toHaveText` expected `/^[0-9a-f]{32}$/, { timeout: 3000 }` _(expression)_
    - :973 `toHaveText` expected `'meet at the docks'` _(literal)_
    - :975 `toContainText` expected `'END — this mix is the exit'` _(literal)_
    - :976 `toContainText` expected `'Routing completed at the exit'` _(literal)_
    - :977 `toContainText` expected `'meet at the docks'` _(literal)_
    - :978 `toHaveText` expected `firstId` _(expression)_
    - :979 `toBeVisible` expected _no expected value_ _(none)_
    - :980 `toHaveText` expected `'Hop 3 / 3: Mix C delivered the sample. The identifier and 17 message bytes match.'` _(literal)_
    - :981 `toContainText` expected `'END is a routing instruction.'` _(literal)_
    - :982 `toContainText` expected `'1024 bytes, a 16-byte zero prefix, and a declared message length of at most 1006 bytes'` _(literal)_
    - :983 `toContainText` expected `'They do not authenticate the message.'` _(literal)_
    - :986 `toEqual` expected `[]` _(expression)_
    - :988 `toHaveText` expected `'At the sender — no hop taken yet'` _(literal)_
    - :989 `toContainText` expected `'Recovered message'` _(literal)_
    - :990 `toContainText` expected `'message bytes match this sample'` _(literal)_
    - :991 `toHaveText` expected `firstId` _(expression)_
    - :993 `expect` expected _no expected value_ _(none)_
    - :994 `toContainText` expected `'keeps the relay keys for this page session'` _(literal)_
- `timing actions retain keyboard focus while a run is busy` — e2e/claims.spec.ts:997
    - :1005 `toBeEnabled` expected _no expected value_ _(none)_
    - :1012 `toContainText` expected `'Building real Sphinx packets'` _(literal)_
    - :1013 `expect` expected _no expected value_ _(none)_
    - :1014 `toBeDisabled` expected _no expected value_ _(none)_
    - :1018 `expect` expected _no expected value_ _(none)_
    - :1019 `toBeDisabled` expected _no expected value_ _(none)_
    - :1021 `toHaveValue` expected `'1'` _(literal)_
    - :1022 `toHaveValue` expected `'2'` _(literal)_
    - :1023 `toHaveValue` expected `'8'` _(literal)_
    - :1024 `toHaveCount` expected `0` _(literal)_
    - :1026 `toBeVisible` expected _no expected value_ _(none)_
    - :1027 `expect` expected _no expected value_ _(none)_
    - :1028 `toBeEnabled` expected _no expected value_ _(none)_
    - :1029 `toBeEnabled` expected _no expected value_ _(none)_
    - :1032 `toEqual` expected `[]` _(expression)_
- `timing results retire on edit and empty delivery has no entropy verdict` — e2e/claims.spec.ts:1035
    - :1041 `toBeVisible` expected _no expected value_ _(none)_
    - :1042 `toContainText` expected `'SENDER CERTAIN FOR EVERY DELIVERY'` _(literal)_
    - :1044 `toContainText` expected `'2 of 2 packets'` _(literal)_
    - :1048 `toHaveCount` expected `0` _(literal)_
    - :1049 `toContainText` expected `'Settings changed'` _(literal)_
    - :1051 `toContainText` expected `'No packets delivered'` _(literal)_
    - :1052 `toContainText` expected `'0 of 2 packets'` _(literal)_
    - :1053 `toContainText` expected `'No delivered packet was available for an entropy calculation'` _(literal)_
    - :1054 `toHaveCount` expected `0` _(literal)_
    - :1057 `toEqual` expected `[]` _(expression)_
    - :1061 `toBeVisible` expected _no expected value_ _(none)_
    - :1062 `toContainText` expected `'2 of 2 packets'` _(literal)_
    - :1063 `toContainText` expected `'Effective size (2^H)'` _(literal)_
- `timing evidence separates simulator labels from modeled uncertainty and missing deliveries` — e2e/claims.spec.ts:1066
    - :1072 `toBeVisible` expected _no expected value_ _(none)_
    - :1073 `toHaveText` expected _no expected value_ _(none)_
    - :1076 `toContainText` expected `'simulator annotation'` _(literal)_
    - :1077 `toContainText` expected `'summarize the modeled observer’s uncertainty'` _(literal)_
    - :1079 `toBe` expected `2` _(literal)_
    - :1080 `toHaveCount` expected `packets` _(expression)_
    - :1083 `toBe` expected `0` _(literal)_
    - :1084 `toBe` expected `1` _(literal)_
    - :1088 `toEqual` expected `[]` _(expression)_
    - :1091 `toHaveCount` expected `0` _(literal)_
    - :1093 `toBeVisible` expected _no expected value_ _(none)_
    - :1094 `toContainText` expected `'0 of 2 packets'` _(literal)_
    - :1095 `toHaveText` expected _no expected value_ _(none)_
    - :1098 `toHaveCount` expected `0` _(literal)_
    - :1103 `toContainText` expected `'6 of 6 packets'` _(literal)_
    - :1104 `toHaveCount` expected `4` _(literal)_
    - :1105 `toContainText` expected `'SENDER CERTAIN FOR EVERY DELIVERY'` _(literal)_
    - :1106 `toContainText` expected `'leaves open which of that person’s messages'` _(literal)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (1936 bytes)
- `scripts/challenge-mutations.mjs` (1567 bytes)
- `scripts/check-challenge-mutations.mjs` (7353 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 33791 bytes):

```markdown
**Mix-network packet format · Danezis & Goldberg, IEEE S&P 2009**

Peel a real Sphinx packet across three mixes — per-hop ristretto255 blinding, a header
that never changes length, a LIONESS-protected payload — then watch one sender on a quiet
network leave zero uncertainty about the sender while every performed packet check passes.

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-sphinx-mix/blob/HEAD/README.md

---

## Privacy Pass

- **slug**: `crypto-lab-privacy-pass`
- **repo**: https://github.com/systemslibrarian/crypto-lab-privacy-pass
- **live**: https://systemslibrarian.github.io/crypto-lab-privacy-pass/
- **commit_sha**: `efe25c41b9f55e36d9ddf07b6ab7e065c3affed7` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PRIVACY | PROTOCOLS  ·  **level**: advanced  ·  **--accent**: #F2C14E
- **MISSING FIELDS**: verification

**Name (H1)**: Privacy Pass  — _read from src/main.ts_

**Subtitle**: Anonymous tokens · VOPRF · RFC 9578  — _read from src/main.ts_

**Description**: Blind a token request, have the issuer evaluate it under a key it must prove it used, redeem it elsewhere, then ask both services to pool their ledgers and try to match a request.  — _read from src/main.ts_

**Why it matters**: This is the token behind CAPTCHA-free anti-bot and rate-limit checks that need a signal without needing an identity. Remove the blinding and the wire format stays familiar, but the privacy guarantee disappears.  — _read from src/main.ts_

**Card copy**: With a shared issuer key, blinding stops the issuer matching the point it signed to the token you later redeem. Remove the blind and those points match, while the wire format stays the same.

**Chips**: VOPRF P-384 · DLEQ Proof · RFC 9578 · Hash-to-Curve

**Implements**: Hash-to-curve `src/oprf/voprf.ts:47`, OPRF `src/main.ts:3`, P-384 `src/oprf/voprf.ts:1`, Privacy Pass `src/main.ts:4`, SHA-256 `src/oprf/voprf.ts:25`, SHA-384 `src/oprf/voprf.ts:64`

**Attacks shown**: _none derived_

**References**: EC point arithmetic, OPAQUE, RSA

**Standards body**: IETF, NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1109/eurosp53844.2022.00045` — first seen README.md:169 (2×)
- `10.1145/3719027.3765172` — first seen README.md:168 (2×)
- `10.1515/popets-2018-0026` — first seen README.md:165 (2×)
- `10.17487/RFC9380` — first seen README.md:170 (2×)
- `10.17487/RFC9497` — first seen README.md:167 (2×)
- `10.17487/RFC9578` — first seen README.md:166 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:171 (2×)
- `doi.org/10.1109/eurosp53844.2022.00045` — first seen README.md:169 (2×)
- `doi.org/10.1145/3719027.3765172` — first seen README.md:168 (2×)
- `doi.org/10.1515/popets-2018-0026` — first seen README.md:165 (2×)
- `doi.org/10.17487/RFC9380` — first seen README.md:170 (2×)
- `doi.org/10.17487/RFC9497` — first seen README.md:167 (4×)
- `doi.org/10.17487/RFC9578` — first seen README.md:166 (3×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:171 (2×)
- `ePrint 2026/2131` — first seen README.md:55 (3×)
- `eprint.iacr.org/2026/2131` — first seen README.md:55 (4×)
- `FIPS 180-4` — first seen README.md:171 (2×)
- `RFC 9380` — first seen README.md:5 (4×)
- `RFC 9474` — first seen README.md:57 (2×)
- `RFC 9497` — first seen README.md:80 (14×)
- `RFC 9576` — first seen README.md:49 (1×)
- `RFC 9577` — first seen README.md:49 (1×)
- `RFC 9578` — first seen README.md:5 (20×)
- `rfc9380` — first seen README.md:80 (1×)
- `rfc9474` — first seen README.md:49 (3×)
- `rfc9497` — first seen README.md:80 (10×)
- `rfc9578` — first seen README.md:80 (11×)

**README — What Can Go Wrong**:

```text
Removing the blind makes an issuer's input point directly comparable with a redemption. Skipping DLEQ verification lets an issuer evaluate under a different key than the one it published. A valid DLEQ proof for one client does not prove the issuer used that same key for every client; key consistency is deliberately not implemented here.
```

**Claims tested** (e2e/claims.spec.ts, 9 test(s)):

- `private blind issuance redeems but gives the colluding ledgers no match` — e2e/claims.spec.ts:52
    - :65 `toHaveLength` expected `bytes * 2` _(expression)_
    - :83 `toHaveCount` expected `0` _(literal)_
- `Blind RSA panel renders every manifest claim and source boundary` — e2e/claims.spec.ts:86
    - :88 `toBeVisible` expected _no expected value_ _(none)_
    - :90 `toContainText` expected `claim.text` _(expression)_
    - :92 `toContainText` expected `'290'` _(literal)_
    - :100 `toContainText` expected `'about 17 million years for one device'` _(literal)_
    - :101 `toContainText` expected `'the paper then gives 2.3 days'` _(literal)_
    - :102 `toContainText` expected `'Both figures are quoted as published'` _(literal)_
    - :103 `toContainText` expected `'nearer 2.7 days'` _(literal)_
    - :104 `toContainText` expected `'VOPRF path is not an RSA oracle'` _(literal)_
    - :105 `toHaveAttribute` expected `'href', 'https://systemslibrarian.github.io/crypto-lab-rsa-forge/#oracle-without-factoring'` _(expression)_
- `removing blinding produces an explicit link alarm` — e2e/claims.spec.ts:108
    - :110 `toBeVisible` expected _no expected value_ _(none)_
    - :116 `toBeDisabled` expected _no expected value_ _(none)_
    - :123 `toHaveCount` expected `1` _(literal)_
    - :124 `toBe` expected `''` _(literal)_
- `valid proofs under client-specific keys redeem and reveal partitioning` — e2e/claims.spec.ts:127
    - :146 `toBe` expected `clients` _(expression)_
    - :151 `toHaveCount` expected `buckets` _(expression)_
- `an unpublished issuer key aborts issuance, and the token a careless client keeps is refused` — e2e/claims.spec.ts:155
    - :159 `toContainText` expected `'BROKEN unpublished-key mode'` _(literal)_
    - :162 `toHaveLength` expected `2` _(literal)_
    - :163 `toBe` expected `ledgerKeys[1].replace(/^answered under: /, '')` _(expression)_
    - :165 `toContainText` expected `'Token key id does not match the issuer public key'` _(literal)_
    - :166 `toBeDisabled` expected _no expected value_ _(none)_
- `a redeemed token cannot be replayed` — e2e/claims.spec.ts:169
    - :178 `toBeVisible` expected _no expected value_ _(none)_
- `mode changes retire stale results while selecting the same mode is a no-op` — e2e/claims.spec.ts:182
    - :188 `toContainText` expected `'No issuance yet'` _(literal)_
    - :190 `toBeDisabled` expected _no expected value_ _(none)_
- `[hidden] negative claim does not paint outside its fixture` — e2e/claims.spec.ts:193
    - :195 `toBeHidden` expected _no expected value_ _(none)_
    - :196 `toBe` expected `'none'` _(literal)_
- `new issuance, mode and roster changes retire every dependent result` — e2e/claims.spec.ts:199
    - :203 `toBeDisabled` expected _no expected value_ _(none)_
    - :204 `toBeDisabled` expected _no expected value_ _(none)_
    - :208 `toContainText` expected `'REFUSED'` _(literal)_
    - :209 `toHaveAttribute` expected `'data-result', 'good'` _(expression)_
    - :210 `toContainText` expected `'Replay refused'` _(literal)_
    - :212 `toHaveAttribute` expected `'data-result', 'neutral'` _(expression)_
    - :213 `toHaveAttribute` expected `'data-result', 'neutral'` _(expression)_
    - :214 `toContainText` expected `'No redemption yet'` _(literal)_
    - :217 `toHaveAttribute` expected `'data-result', 'neutral'` _(expression)_
    - :219 `toHaveAttribute` expected `'data-value', ''` _(expression)_

**Mutation records** (5 file(s)):

- `e2e/verdict-mutations.json` (29158 bytes)
- `mutation-evidence-challenge.json` (13646 bytes)
- `scripts/challenge-mutations.mjs` (9343 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `scripts/mutation.mjs` (13810 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 21124 bytes):

```markdown
## What It Is

An in-browser teaching demo of RFC 9578 token type `0x0001`: VOPRF(P-384, SHA-384). It performs real P-384 group arithmetic and RFC 9380 hash-to-curve through `@noble/curves`, while the blind, evaluation, DLEQ proof, finalization, token construction, and private redemption checks are visible in this repository. It is not production crypto: it has no HTTP transport, attester, rate-limit deployment model, key-consistency protocol, batching, or server-side protection.

A Challenge at the end of the page lets you write your own Python program that reads the pooled ledgers of the issuer and the origin and says which client redeemed a token.
```

Full README: https://github.com/systemslibrarian/crypto-lab-privacy-pass/blob/HEAD/README.md

---

## Order Leak

- **slug**: `crypto-lab-order-leak`
- **repo**: https://github.com/systemslibrarian/crypto-lab-order-leak
- **live**: https://systemslibrarian.github.io/crypto-lab-order-leak/
- **commit_sha**: `319fa924769eda5f013beb3c9272d4b02169ae60` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PRIVACY | ATTACKS  ·  **level**: intermediate  ·  **--accent**: #A06CD5
- **MISSING FIELDS**: verification

**Name (H1)**: Order Leak  — _read from src/app.ts_

**Subtitle**: Property-preserving encryption · OPE · ORE  — _read from src/app.ts_

**Description**: Sort an encrypted column, run WHERE on it, then hand the same ciphertexts to an attacker with a census table and watch the column return without the key.  — _read from src/app.ts_

**Why it matters**: Encryption at rest is not the end of the conversation. Schemes that preserve equality or order for a database also publish the shape an inference attack needs.  — _read from src/app.ts_

**Card copy**: A column you can still sort or match on has already published the shape of its answers. Equality, order and a public distribution hand back the plaintext cell by cell — the key is never touched.

**Chips**: AES-GCM-SIV · BCLO OPE · CLWW ORE · Inference Attacks

**Implements**: AES `src/ppe/dte.ts:28`, AES-GCM `src/ppe/dte.ts:28`, AES-SIV `src/ppe/dte.ts:28`, HMAC `src/ppe/ope-bclo.ts:31`, SHA-256 `src/ppe/ope-bclo.ts:2`

**Attacks shown**: Frequency analysis `src/app.ts:294`

**References**: FF1

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-642-01001-9_13` — first seen README.md:173 (2×)
- `10.1007/978-3-662-52993-5_24` — first seen README.md:174 (2×)
- `10.1109/SP.2017.44` — first seen README.md:176 (2×)
- `10.1145/2043556.2043566` — first seen README.md:171 (2×)
- `10.1145/2810103.2813651` — first seen README.md:172 (2×)
- `10.1145/2976749.2978379` — first seen README.md:175 (2×)
- `10.17487/RFC8452` — first seen README.md:177 (2×)
- `doi.org/10.1007/978-3-642-01001-9_13` — first seen README.md:65 (3×)
- `doi.org/10.1007/978-3-662-52993-5_24` — first seen README.md:65 (4×)
- `doi.org/10.1109/SP.2017.44` — first seen README.md:65 (3×)
- `doi.org/10.1145/2043556.2043566` — first seen README.md:65 (3×)
- `doi.org/10.1145/2810103.2813651` — first seen README.md:65 (4×)
- `doi.org/10.1145/2976749.2978379` — first seen README.md:65 (3×)
- `doi.org/10.17487/RFC8452` — first seen README.md:177 (3×)
- `EUROCRYPT 2009` — first seen README.md:173 (2×)
- `RFC 8452` — first seen README.md:61 (6×)
- `rfc8452` — first seen README.md:65 (1×)

**README — What Can Go Wrong**:

```text
Frequency ties are labelled ambiguous rather than guessed. Sorting is complete only for a dense column whose auxiliary distribution matches. Values outside the 8-bit OPE teaching domain are rejected. The randomized AES-GCM control uses a fresh 96-bit nonce for every row. It is not exempted from the attacks: the query and the recovery both run against it, and the verdict is computed from the bucket sizes they measure rather than asserted from the scheme name.

Row-count changes seal a replacement table transactionally: query controls pause while sealing, only the newest requested table may commit, and a delayed randomized query cannot overwrite a newer experiment's status.
```

**Claims tested** (e2e/claims.spec.ts, 17 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:58
    - :58 `toContainText` expected `'Synthetic dataset resized and resealed to ${rows} rows'` _(expression)_
- `OPE sorting recovers dense age but fails explicitly on sparse salary` — e2e/claims.spec.ts:61
    - :73 `toHaveAttribute` expected `'data-score', '${rows}/${rows}'` _(expression)_
    - :78 `toHaveAttribute` expected `'data-score', '${rows}/${rows}'` _(expression)_
    - :88 `toBeDisabled` expected _no expected value_ _(none)_
- `changing auxiliary data retires recovery while a no-op scheme selection does not` — e2e/claims.spec.ts:91
    - :95 `toBeEnabled` expected _no expected value_ _(none)_
    - :102 `toBeDisabled` expected _no expected value_ _(none)_
- `a delayed randomized query cannot overwrite a newer experiment` — e2e/claims.spec.ts:105
- `overlapping row-count changes commit only the newest sealed table` — e2e/claims.spec.ts:127
    - :147 `toHaveValue` expected `'24'` _(literal)_
- `tiny datasets warn, the warning names the sample it judges, and hidden content stays unpainted` — e2e/claims.spec.ts:158
    - :160 `toHaveCount` expected `0` _(literal)_
    - :172 `toHaveCount` expected `0` _(literal)_
    - :180 `toBeHidden` expected _no expected value_ _(none)_
- `the randomized control survives a query and a recovery that both really run` — e2e/claims.spec.ts:183
    - :238 `toHaveAttribute` expected `'data-score', '0/${rows}'` _(expression)_
- `authenticated deterministic ciphertexts can still be recovered` — e2e/claims.spec.ts:248
    - :251 `toBeVisible` expected _no expected value_ _(none)_
    - :253 `toBeVisible` expected _no expected value_ _(none)_
    - :254 `toBeVisible` expected _no expected value_ _(none)_
    - :258 `toHaveAttribute` expected `'data-score', '0/${rows}'` _(expression)_
- `the sealed column shows the equality leak under DTE and the two panels stay aligned` — e2e/claims.spec.ts:261
    - :278 `expect` expected _no expected value_ _(none)_
- `the public histogram is the attacker's auxiliary table and it totals the sealed rows` — e2e/claims.spec.ts:292
- `the CDF-boundary heuristic and separate MSDB tree recover salary but shifted statistics degrade it` — e2e/claims.spec.ts:302
    - :320 `toHaveAttribute` expected `'data-score', '${rows}/${rows}'` _(expression)_
    - :332 `toHaveAttribute` expected `'data-score', '240/240'` _(expression)_
- `mismatched auxiliary support is named and recovery fails closed` — e2e/claims.spec.ts:335
    - :346 `toBeDisabled` expected _no expected value_ _(none)_
- `every column is interactive under DTE, OPE, ORE, and randomized control` — e2e/claims.spec.ts:349
    - :362 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :364 `toContainText` expected `scheme.status` _(expression)_
- `the live tradeoff explains that the database feature is also the attacker signal` — e2e/claims.spec.ts:369
    - :372 `toContainText` expected `'Find rows equal to a search value'` _(literal)_
    - :373 `toContainText` expected `'Equal values always produce equal ciphertexts'` _(literal)_
    - :374 `toContainText` expected `'Count repeated ciphertexts'` _(literal)_
    - :377 `toContainText` expected `'No stable pattern remains for a count or a rank to match'` _(literal)_
- `rerendering controls preserves keyboard focus and its next logical stop` — e2e/claims.spec.ts:380
    - :388 `expect` expected _no expected value_ _(none)_
    - :393 `expect` expected _no expected value_ _(none)_
    - :398 `expect` expected _no expected value_ _(none)_
    - :400 `expect` expected _no expected value_ _(none)_
- `per-row verdicts follow the guess against the sealed truth` — e2e/claims.spec.ts:404
    - :421 `toHaveAttribute` expected `'data-score', '${rows}/${rows}'` _(expression)_
    - :429 `toHaveAttribute` expected `'data-score', '0/${rows}'` _(expression)_
- `a rogue population option cannot reach the status line as markup` — e2e/claims.spec.ts:443
    - :460 `toHaveCount` expected `0` _(literal)_

**Mutation records** (5 file(s)):

- `e2e/verdict-mutations.ts` (22138 bytes)
- `mutation-evidence-challenge.json` (13547 bytes)
- `scripts/challenge-mutations.mjs` (8728 bytes)
- `scripts/check-challenge-mutations.mjs` (7161 bytes)
- `scripts/mutation.mjs` (18057 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 19265 bytes):

```markdown
## What It Is

Order Leak is a browser-only teaching demo of deterministic AES-GCM-SIV, an exact-hypergeometric BCLO teaching profile, and binary CLWW order-revealing encryption over an 8-bit domain. It demonstrates that ciphertext equality and order are useful database features and also inference signals. It is not production crypto: the domains are deliberately small, and the concrete HMAC-SHA-256 PRF encoding is a documented lab profile rather than a standardized wire format.

The page ends with a **Challenge**: students write the recovery attack themselves in Python, run it in the page against fresh sealed columns, and measure how often it wins.
```

Full README: https://github.com/systemslibrarian/crypto-lab-order-leak/blob/HEAD/README.md

---

## DC-net

- **slug**: `crypto-lab-dc-net`
- **repo**: https://github.com/systemslibrarian/crypto-lab-dc-net
- **live**: https://systemslibrarian.github.io/crypto-lab-dc-net/
- **commit_sha**: `b950d665c76f688f10557ad2aaf70c7e86e0b6e2` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PRIVACY | PROTOCOLS  ·  **level**: intermediate  ·  **--accent**: #65d9c5
- **MISSING FIELDS**: verification

**Name (H1)**: DC-net  — _read from src/ui/app.ts_

**Subtitle**: Dining cryptographers · anonymous broadcast · XOR masks  — _read from src/ui/app.ts_

**Description**: Give every neighboring pair one fresh shared mask, XOR each participant’s masks into one public contribution, and watch every mask cancel without naming the sender.  — _read from src/ui/app.ts_

**Why it matters**: A DC-net can hide who sent a bit without hiding the bit itself. The same algebra also makes collisions ambiguous, disruption cheap, and mask reuse catastrophic.  — _read from src/ui/app.ts_

**Card copy**: Five participants' pairwise XOR masks cancel to reveal one anonymous public message. Compare what an observer and a coalition see, then run collisions, jamming, dropout, commitment, reuse and later-disclosure failures.

**Chips**: DC-net · Pairwise XOR · Coalition Views · Disruption

**Implements**: DC-net `src/dcnet/round.ts:171`, SHA-256 `src/dcnet/commitment.ts:148`

**Attacks shown**: Known-plaintext attack `src/ui/app.ts:166`

**References**: Shamir secret sharing

**Standards body**: NIST

**Implementation**: WebCrypto SHA-256 and random generation / local TypeScript DC-net and exhaustive finite observer models

**Spec citations, exactly as written**:

- `10.1007/3-540-46885-4_33` — first seen README.md:146 (2×)
- `10.1007/978-3-540-24676-3_27` — first seen README.md:147 (2×)
- `10.1007/978-3-662-54970-4_23` — first seen README.md:151 (2×)
- `10.1007/BF00206326` — first seen README.md:80 (4×)
- `10.1145/1866307.1866346` — first seen README.md:148 (2×)
- `10.1145/2629621` — first seen README.md:150 (2×)
- `doi.org/10.1007/3-540-46885-4_33` — first seen README.md:146 (2×)
- `doi.org/10.1007/978-3-540-24676-3_27` — first seen README.md:147 (2×)
- `doi.org/10.1007/978-3-662-54970-4_23` — first seen README.md:151 (2×)
- `doi.org/10.1007/BF00206326` — first seen README.md:80 (4×)
- `doi.org/10.1145/1866307.1866346` — first seen README.md:148 (2×)
- `doi.org/10.1145/2629621` — first seen README.md:150 (2×)
- `FIPS 180-4` — first seen README.md:83 (2×)

**README — What Can Go Wrong**:

```text
- A one-sender round reveals the message to everyone. DC-net protects compatible sender identity under its assumptions; it is not message encryption or receiver anonymity.
- An even number of `1` inputs aggregates to `0`, and an odd number aggregates to `1`. For longer messages, concurrent payloads XOR and can cancel, look corrupted, or accidentally look valid. Basic DC-net does not count senders or reliably detect collisions.
- A contribution with an unknown or duplicate participant label or the wrong length is malformed and is rejected by this lesson. A malicious participant can instead publish arbitrary bytes of the correct shape and jam the result without being identified by the basic protocol.
- Under SHA-256 collision and second-preimage resistance, the modeled commitment binds a participant label to the contribution and context encoded here. A fresh unpredictable 32-byte nonce raises the cost of enumerating the one-byte contribution before reveal; this lesson does not claim a formal hiding theorem. With all commitments collected before any reveal, it blocks one adaptive last-speaker strategy. It does not prove that the contribution follows the DC-net equation, stop a precommitted jammer, force a reveal, authenticate a participant, or provide Dissent/Verdict-style accountability.
- A missing participant makes incident masks appear only once, so the current round must abort. To continue without that participant, reform the membership and key graph and draw new masks; treating the absent contribution as zero corrupts the algebra.
- Reusing every mask incident to a participant exposes that participant's input XOR across the two transcripts. If one input is known to be empty, the other input is recovered directly.
- Recorded broadcasts can become more revealing if supposedly erased masks are disclosed later. JavaScript cannot prove erasure or prevent a participant from retaining key material.
- Coalition knowledge is graph-dependent. A cut set can split honest participants into smaller components, and a singleton component has no sender anonymity from that observer.
- All participants, observers, randomness, commitments, and attacks execute in one browser origin. The roles are views over one model, not process, hardware, transport, or trust isolation.
- The model supplies no production membership, Sybil defense, source authentication, transport privacy, availability, collision resolution, disruption accountability, durable state, or side-channel resistance.

See [SECURITY.md](SECURITY.md) and [docs/a-d-04-brief.md](docs/a-d-04-brief.md) for the precise model and acceptance mapping.
```

**Claims tested** (e2e/claims.spec.ts, 30 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:47
    - :47 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:52
    - :52 `toHaveTitle` expected `"DC-net — crypto-lab"` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:53
    - :53 `toHaveText` expected `"DC-net"` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:54
    - :54 `toHaveAttribute` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:63
    - :63 `toHaveAttribute` expected `"aria-selected", "true"` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:64
    - :64 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:77
    - :77 `toHaveLength` expected `1` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:99
    - :99 `toMatch` expected `/^[0-9a-f]{2}$/` _(regex)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:108
    - :108 `toHaveLength` expected `1` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:149
    - :149 `toBe` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:173
    - :173 `toEqual` expected `EDGES.map(([id]) => id)` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:174
    - :174 `toEqual` expected `PARTICIPANTS` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:175
    - :175 `toEqual` expected `PARTICIPANTS` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:182
    - :182 `toBe` expected `expected` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:183
    - :183 `toBe` expected `expected` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:185
    - :185 `toBe` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:188
    - :188 `toBe` expected _no expected value_ _(none)_
- `DC-net learner-visible claims` — e2e/claims.spec.ts:193
- `fixed transcript derives every mask, broadcast, and aggregate` — e2e/claims.spec.ts:194
    - :200 `toEqual` expected `FIXTURE_MASKS` _(expression)_
    - :201 `toEqual` expected `{ A: 0, B: 0, C: 0, D: 0x48, E: 0 }` _(expression)_
    - :202 `toEqual` expected `FIXTURE_BROADCASTS` _(expression)_
    - :203 `toEqual` expected `FIXTURE_BROADCASTS` _(expression)_
    - :204 `toBe` expected `0x48` _(expression)_
    - :207 `expect` expected _no expected value_ _(none)_
    - :210 `toHaveAttribute` expected _no expected value_ _(none)_
- `public transcripts expose contributions but not simulator secrets` — e2e/claims.spec.ts:216
    - :221 `toHaveCount` expected `1` _(literal)_
    - :222 `toHaveCount` expected `0` _(literal)_
    - :223 `expect` expected _no expected value_ _(none)_
    - :238 `toContainText` expected _no expected value_ _(none)_
    - :244 `toHaveCount` expected `0` _(literal)_
    - :245 `expect` expected _no expected value_ _(none)_
    - :253 `toHaveCount` expected `0` _(literal)_
    - :254 `expect` expected _no expected value_ _(none)_
- `fresh browser rounds still satisfy independently recomputed equations` — e2e/claims.spec.ts:259
    - :266 `toHaveAttribute` expected _no expected value_ _(none)_
    - :272 `toEqual` expected `{ A: 0, B: 0xa7, C: 0, D: 0, E: 0 }` _(expression)_
    - :273 `toBe` expected `0xa7` _(expression)_
    - :275 `toHaveAttribute` expected _no expected value_ _(none)_
    - :279 `toContainText` expected _no expected value_ _(none)_
- `a zero byte does not imply a nonzero sender` — e2e/claims.spec.ts:284
    - :288 `toContainText` expected _no expected value_ _(none)_
    - :291 `expect` expected _no expected value_ _(none)_
- `input freshness distinguishes changes, no-ops, restoration, and rejection` — e2e/claims.spec.ts:296
    - :305 `toHaveAttribute` expected `"data-stale", "false"` _(expression)_
    - :306 `toContainText` expected _no expected value_ _(none)_
    - :311 `toHaveAttribute` expected `"data-stale", "true"` _(expression)_
    - :312 `toContainText` expected _no expected value_ _(none)_
    - :317 `toHaveAttribute` expected `"data-stale", "false"` _(expression)_
    - :321 `toHaveAttribute` expected `"data-stale", "true"` _(expression)_
    - :322 `toContainText` expected _no expected value_ _(none)_
    - :325 `toBe` expected `originalAggregate` _(expression)_
    - :329 `toHaveAttribute` expected `"data-stale", "false"` _(expression)_
    - :330 `toBe` expected `originalAggregate` _(expression)_
    - :335 `toHaveAttribute` expected `"data-stale", "false"` _(expression)_
    - :337 `toHaveAttribute` expected `"data-stale", "true"` _(expression)_
    - :339 `toHaveAttribute` expected `"data-stale", "false"` _(expression)_
    - :346 `toHaveAttribute` expected `"data-stale", "false"` _(expression)_
    - :348 `toHaveAttribute` expected `"data-stale", "true"` _(expression)_
    - :350 `toHaveAttribute` expected `"data-stale", "false"` _(expression)_
- `observer components, candidates, and priors match the five-cycle algebra` — e2e/claims.spec.ts:353
    - :399 `toHaveAttribute` expected `"data-stale", "false"` _(expression)_
    - :400 `toBe` expected _no expected value_ _(none)_
    - :403 `toBe` expected _no expected value_ _(none)_
    - :412 `expect` expected _no expected value_ _(none)_
    - :427 `toBe` expected _no expected value_ _(none)_
    - :431 `expect` expected _no expected value_ _(none)_
    - :434 `toBe` expected _no expected value_ _(none)_
    - :438 `toBe` expected `"32"` _(literal)_
    - :439 `expect` expected _no expected value_ _(none)_
    - :446 `toHaveAttribute` expected `"data-stale", "true"` _(expression)_
    - :453 `expect` expected _no expected value_ _(none)_
    - :465 `toEqual` expected `[` _(expression)_
- `the exhaustive one-bit marker agrees with an independent 32-world oracle` — e2e/claims.spec.ts:473
    - :510 `toBe` expected `32` _(literal)_
    - :511 `toEqual` expected `d` _(expression)_
    - :512 `toEqual` expected `d` _(expression)_
    - :513 `expect` expected _no expected value_ _(none)_
    - :519 `expect` expected _no expected value_ _(none)_
- `zero through three senders reveal parity, not a sender count` — e2e/claims.spec.ts:524
    - :557 `toHaveLength` expected `count` _(expression)_
    - :558 `toBe` expected `count % 2` _(expression)_
    - :559 `toBe` expected `parity` _(expression)_
    - :560 `toBe` expected `parity` _(expression)_
    - :561 `toBe` expected _no expected value_ _(none)_
    - :564 `toBe` expected _no expected value_ _(none)_
    - :568 `toContainText` expected _no expected value_ _(none)_
    - :573 `toContainText` expected _no expected value_ _(none)_
    - :583 `toHaveLength` expected `2` _(literal)_
    - :595 `toBe` expected `byteEvidence[0]!.right` _(expression)_
    - :596 `toBe` expected `0` _(literal)_
    - :597 `expect` expected _no expected value_ _(none)_
    - :603 `toBe` expected `row.left ^ row.right` _(expression)_
    - :604 `toBe` expected `"match"` _(literal)_
- `malformation, shaped jamming, dropout, and reformation stay distinct` — e2e/claims.spec.ts:608
    - :616 `toBe` expected `"48"` _(literal)_
    - :617 `toBe` expected _no expected value_ _(none)_
    - :620 `expect` expected _no expected value_ _(none)_
    - :624 `toBe` expected `"ok"` _(literal)_
    - :625 `toBe` expected `"B"` _(literal)_
    - :626 `toBe` expected `"true"` _(literal)_
    - :628 `toBe` expected `0x48 ^ FIXTURE_BROADCASTS.B! ^ 0xff` _(expression)_
    - :629 `expect` expected _no expected value_ _(none)_
    - :633 `toBe` expected `"missing"` _(literal)_
    - :634 `toBe` expected `"C"` _(literal)_
    - :635 `toBe` expected `"false"` _(literal)_
    - :648 `toBe` expected `"BC,CD"` _(literal)_
    - :649 `toBe` expected _no expected value_ _(none)_
    - :656 `toBe` expected `0x48` _(expression)_
    - :657 `toBe` expected `FIXTURE_MASKS.BC! ^ FIXTURE_MASKS.CD!` _(expression)_
    - :658 `toBe` expected `presentInputXor ^ boundaryMaskXor` _(expression)_
    - :659 `toBe` expected `expectedPartial` _(expression)_
    - :660 `toBe` expected _no expected value_ _(none)_
    - :663 `expect` expected _no expected value_ _(none)_
    - :667 `toBe` expected _no expected value_ _(none)_
    - :670 `toBe` expected `"A,B,D,E"` _(literal)_
    - :671 `toBe` expected `"48"` _(literal)_
    - :690 `toEqual` expected `[` _(expression)_
    - :711 `toBe` expected `row.previous` _(expression)_
    - :713 `toBe` expected `"true"` _(literal)_
    - :714 `toContainText` expected _no expected value_ _(none)_
    - :717 `toContainText` expected _no expected value_ _(none)_
    - :720 `expect` expected _no expected value_ _(none)_
- `commitments bind the complete stated context but not honest behavior` — e2e/claims.spec.ts:725
    - :732 `toHaveAttribute` expected `"data-stale", "false"` _(expression)_
    - :735 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :736 `toBe` expected _no expected value_ _(none)_
    - :748 `toBe` expected _no expected value_ _(none)_
    - :766 `toBe` expected `"true"` _(literal)_
    - :768 `toContainText` expected `"does not authenticate labels"` _(literal)_
    - :769 `toContainText` expected `"Dissent/Verdict-style blame"` _(literal)_
    - :770 `toContainText` expected _no expected value_ _(none)_
    - :773 `toContainText` expected `"no formal hiding theorem is claimed"` _(literal)_
    - :776 `toHaveAttribute` expected `"data-stale", "false"` _(expression)_
    - :778 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :779 `toBe` expected `firstDigest` _(expression)_
- `mask reuse and later disclosure independently recover the displayed inputs` — e2e/claims.spec.ts:782
    - :794 `expect` expected _no expected value_ _(none)_
    - :819 `toEqual` expected `PARTICIPANTS` _(expression)_
    - :839 `expect` expected _no expected value_ _(none)_
    - :842 `expect` expected _no expected value_ _(none)_
    - :845 `toBe` expected `first ^ second` _(expression)_
    - :846 `toBe` expected `broadcastXor` _(expression)_
    - :847 `toBe` expected `inputXor` _(expression)_
    - :848 `toBe` expected `expectedInputs[index]` _(expression)_
    - :849 `toBe` expected _no expected value_ _(none)_
    - :858 `toEqual` expected `PARTICIPANTS` _(expression)_
    - :890 `toBe` expected `0` _(literal)_
    - :891 `toBe` expected `expectedInputs[index]` _(expression)_
    - :892 `toBe` expected _no expected value_ _(none)_
    - :900 `toBe` expected `firstBroadcast ^ nextBroadcast` _(expression)_
    - :901 `toBe` expected `firstInput ^ nextInput` _(expression)_
    - :902 `toBe` expected `inputXor` _(expression)_
    - :903 `expect` expected _no expected value_ _(none)_
    - :910 `toHaveAttribute` expected _no expected value_ _(none)_
    - :914 `expect` expected _no expected value_ _(none)_
    - :917 `toContainText` expected _no expected value_ _(none)_
    - :920 `toContainText` expected _no expected value_ _(none)_
    - :924 `toBe` expected `"D"` _(literal)_
    - :926 `toBe` expected `FIXTURE_BROADCASTS.D` _(expression)_
    - :927 `toBe` expected `"CD,DE"` _(literal)_
    - :933 `expect` expected _no expected value_ _(none)_
    - :947 `toBe` expected `recorded ^ FIXTURE_MASKS.CD! ^ FIXTURE_MASKS.DE!` _(expression)_
    - :948 `toBe` expected `0x48` _(expression)_
    - :949 `expect` expected _no expected value_ _(none)_
    - :952 `toContainText` expected _no expected value_ _(none)_
    - :955 `toContainText` expected _no expected value_ _(none)_
- `visible limits and primary comparisons do not overstate the model` — e2e/claims.spec.ts:960
    - :975 `expect` expected _no expected value_ _(none)_
    - :994 `toHaveAttribute` expected _no expected value_ _(none)_
    - :999 `toContainText` expected _no expected value_ _(none)_
    - :1002 `toContainText` expected _no expected value_ _(none)_
    - :1005 `toContainText` expected _no expected value_ _(none)_

**Mutation records** (2 file(s)):

- `docs/evidence/student-challenge-mutations.json` (31377 bytes)
- `scripts/claim-mutations.mjs` (21254 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 19382 bytes):

```markdown
## What It Is

DC-net is an executable lesson about the dining-cryptographers anonymous-broadcast protocol. Five participants share pairwise masks along a declared ring, publish one masked contribution each, and recover the XOR of their input messages without revealing which compatible participant supplied a lone nonzero message. The page computes every mask, contribution, aggregate, observer view, coalition view, collision, disruption, and mask-reuse result from the TypeScript implementation. Its Challenge lets students write a Python sender-tracing attack and measure the result against the same oracle. An optional SHA-256 commit/reveal exercise is a separately labeled teaching adaptation for one narrow last-speaker problem; it is not a disruption-accountability protocol. This is a bounded browser model, not an anonymous messaging service.

### One DC-net round

For participant `v`, input bit vector `x_v`, and every pairwise mask `k_e` on an edge incident to `v`, the broadcast is:

`​``text
b_v = x_v XOR XOR(k_e for every edge e incident to v)
`​``

Every edge mask appears at both endpoints. XORing all broadcasts therefore cancels every mask twice:

`​``text
XOR(b_v for every v) = XOR(x_v for every v)
`​``

The honest path requires each edge mask to be independent, fresh, uniformly distributed in the ideal model, the same length as the message, and used for one round only. The browser obtains concrete masks from Web Crypto's cryptographically strong random source. That is a practical CSPRNG-backed execution, not experimental proof of the information-theoretic theorem. Unit tests separately enumerate every mask assignment in small fixtures and compare complete transcript distributions.

The output hides the sender under the stated graph and observer knowledge; it does not hide the message. With exactly one sender, the aggregate is that sender's message. With multiple simultaneous senders, the aggregate is their bitwise XOR.

### What an observer can infer

The key-sharing graph is public and is not the transport topology. To model an observer or coalition, remove the edges whose masks that observer knows. Each remaining connected component is an anonymity set, and the transcript reveals the XOR parity of the inputs in that component. Participants also know their own inputs, while coalition members pool their inputs and incident masks.

The default five-participant ring makes those distinctions executable:

- an outside observer that knows no masks sees one connected component containing all five participants;
- a single non-sender knows their own input and incident masks but cannot distinguish the other four connected participants; and
- coalition `{A, C}` removes its incident edges, isolates `B`, and leaves `D` connected to `E`; when `D` is the one sender, the compatible set is exactly `{D, E}`.

A “possible sender” result always depends on the declared exactly-one-sender assumption. With multiple senders, component parity is not a sender list. Equal transcript likelihoods also do not manufacture equal prior probabilities: the posterior renormalizes the priors supplied to the model and is uniform only when those priors were uniform.
```

Full README: https://github.com/systemslibrarian/crypto-lab-dc-net/blob/HEAD/README.md

---

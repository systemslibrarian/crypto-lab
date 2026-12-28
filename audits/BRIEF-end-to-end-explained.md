# Build brief — `crypto-lab-end-to-end-explained`

**Revised 2026-12-28, replacing the 2026-10-04 brief of the same name.** Self-contained: copy this file into the
new repository as `brief.md`, beside a copy of `audits/_MASTER-TEMPLATE.md`, which is binding.

```
NEW DEMO BRIEF
- Repo name:         crypto-lab-end-to-end-explained
- Short name (H1):   Who Can Read This
- Subtitle:          End-to-end encryption · X25519 · AES-256-GCM
- One-liner:         Sends one message three ways and lets you try to open it as each person along the
                     route.
- Concept to teach:  "Encrypted" does not tell you who can read it. Ask who holds the key.
- Primitives/spec:   X25519 (RFC 7748), HKDF-SHA-256 (RFC 5869), AES-256-GCM (NIST SP 800-38D)
- Accent (--accent): #35d6bb
- Favicon emoji:     ✉️
- Category:          ENCRYPTION | PRIVACY
- Section:           key-exchange
- Level:             beginner
- In scope:          one message, three ways of sending it, four people who try to open it, and what the
                     message company still knows
- Non-goals:         how two devices agree on a key, ratchets, forward secrecy, group chats, backups,
                     verifying a contact, naming or rating any real app
```

The accent and favicon are assigned here for the three-lab batch so that they do not collide with each other.
Before carding, check the accent against its neighbours in the live grid and change the **card's** accent if two
touch.

## What changed from the October brief, and why

- **The three ways are now easier to tell apart.** The old brief compared "server-readable" with "encrypted in transit".
  A newcomer cannot see the difference, because in both of them the company can read the message. This version uses:
  not locked, locked for the company, locked for Maya.
- **The last two use the same lock.** The only thing that changes is whose key it is made for, which is the whole
  lesson. The old brief used different machinery for each.
- **The reader does the trying.** Four people each press "Try to read it", and the result is a real decryption.
- The old brief said "WebCrypto throughout" and also named another library for X25519. This one names each part once.

## The page

**Start here (the opening text of Step 1):** "You send Maya a message. It passes through other people's equipment on the way. Your app says it is
encrypted. Who can read it?"

**Word list for G3:** encrypted ("scrambled, so that only someone with the right key can read it"); key ("the secret that
unscrambles it"); message company ("the business that runs the app and passes messages along"); end-to-end encrypted
("locked on your device, and unlocked only on Maya's").
**Banned until a disclosure is opened:** server, client, transit, TLS, public key, private key, cipher, plaintext,
ciphertext, metadata, protocol, X25519, AES.

The same picture stays on screen throughout: **You → the café Wi-Fi → the message company → Maya**. A small key appears
beside everyone who holds one that opens this message, so the reader can count keys.

### Step 1 — Send it with no lock *(two presses)*
- The message is already written: "The surprise party is Friday at six." **Send it**.
- **Let everyone try to read it.** All of them can: the Wi-Fi owner, the company and Maya.

### Step 2 — Lock it for the company
- "Now your app scrambles the message with a key that the message company also holds." **Send it**.
- Each person has a **Try to read it** button. The Wi-Fi owner gets scrambled characters. **The company can read it.** It
  then locks the message again for Maya, who can read it too.
- The sentence that matters: "Your app was telling the truth. It was encrypted. The company could still read it."

### Step 3 — Lock it for Maya
- "Same message, same kind of lock. This time only Maya's device holds the key." **Send it**.
- Ask first: "Who can read it now?" (optional, no score)
- The Wi-Fi owner fails. **The company fails.** Maya succeeds. Name it: "This is what *end-to-end encrypted* means."

### Step 4 — What the company still knows
- Show the company's record for all three sends, side by side: who sent it, who received it, when, and how long it was.
  The message line reads "The surprise party is Friday at six." for the first two and "cannot read" for the third.
  **The other lines are filled in all three times.**
- "End-to-end encryption hides what you said. It does not hide that you were talking."

### What this does not promise *(always visible)*
- If someone has Maya's unlocked phone, they can read it there.
- Your app has to have **Maya's** real key. If the company handed it a false one, the company could read the message. That
  is a different problem, and Key Mirror is about it.
- This page is a model running in your browser. It does not test any real app.

### Three questions
1. An app says "your messages are encrypted". What should you ask next? *(who holds the key?)*
2. In Step 3, could the company tell that you wrote to Maya on Friday? *(yes)*
3. What changed between Step 2 and Step 3? *(who the message was locked for, not the kind of lock)*

### Show the working *(closed)*
Real names for the parts, the scrambled bytes, and the fact that Steps 2 and 3 call the same function with a different
recipient. This is the only place where the banned words may appear.

## How it really works
- `lockFor(recipientPublicKey, message)` is one function used by **both** Steps 2 and 3: make a one-time X25519 key pair,
  derive a 32-byte key with HKDF-SHA-256 over the shared secret, binding both public keys, then encrypt with AES-256-GCM
  under a fresh 12-byte nonce.
- X25519 comes from `@noble/curves`, pinned to an exact version. HKDF and AES-GCM come from WebCrypto.
- Step 2: `lockFor(company)`, then the company opens it and calls `lockFor(maya)`. Step 3: `lockFor(maya)`.
- **"Try to read it" always attempts a real decryption** with every key that person holds. The Wi-Fi owner holds none; use
  a freshly made key pair of their own, so that the attempt genuinely runs and genuinely fails.
- The record in Step 4 is built from what the company's part of the code actually received. The length is computed from
  the bytes that arrived, not typed in.

## Rules the code must keep
1. The company's code never receives Maya's private key, the reader's one-time private key or, in Step 3, the message.
   Give each person their own object holding only what they would have.
2. A failed decryption shows nothing from the attempt except that it failed.
3. No verdict is decided by the step number or the person's name. It comes from whether decryption worked.
4. Fresh keys on every page load; nothing stored; no network request after load.
5. Reject an all-zero X25519 shared secret.

## Colour and state
Colour shows **who can read it**, not good and bad. Step 2 is not a failure; it is a different promise, and painting it red
would teach a slogan. Step 4 is neutral and complete, not an alarm. Say every state in words and with an icon too.

## Beginner gate — every line is a required test

This lab exists to be a true Beginner lab. The catalog's rule since 2026-12-28 is: **no background needed,
no maths beyond arithmetic, and a newcomer can finish the first activity using only what the page has
explained.** Put these in `e2e/beginner.spec.ts`. The expected values come from this brief, never from the
running page.

- **G1 One idea.** The page has exactly the numbered steps listed here and no others. Anything extra is cut
  or goes in "Show the working".
- **G2 The first activity needs no typing.** From a fresh load, Step 1 is finished by pressing buttons only,
  in the number of presses this brief states.
- **G3 No undefined word.** Every term in this brief's word list is explained in the page's visible text
  before, or in the same sentence as, its first use. The test walks visible text in reading order and fails
  on a term that appears before its explanation. The hero subtitle is the one exception: it is a spec label.
- **G4 No symbols on arrival.** With every disclosure closed, the exhibits show no hexadecimal, no formula,
  no Greek letter, no RFC number and none of the banned words listed above.
- **G5 Short.** At most 60 words of prose before Step 1's first button, and at most 45 words of instruction
  in any step. Count them in the test.
- **G6 Reachable.** Step 1's button is fully visible without scrolling at 1280x900. At 390x844 nothing
  scrolls sideways and every control is at least 44 px tall.
- **G7 Every result says what happened** in one plain sentence, in a `role="status"` region, before any
  detail is offered.
- **G8 Three questions at the end**, each answered by something the reader just did. No score is stored.

**Page order.** The template's section 3.1a fixes it: top bar, hero, exhibit strip, exhibits, Further reading,
Related demos, footer, with nothing in between. The four steps are the four exhibits. The "Start here" text and
the first button both sit inside Step 1. G3 to G5 cover the exhibits, not the hero or the strip, but the strip's
labels must also avoid the banned words.

**No Challenge panel.** Writing Python is not a beginner step, and the standard has a tier for this (section 2.1,
Tier C). Leave out the callout, the panel and the Python runtime. When the lab is carded, its coverage-map row is
`NONE`, Tier C, with that reason. Every other part of `audits/_MASTER-TEMPLATE.md` applies unchanged.

## Acceptance — how the tests must be written

These rules exist because earlier labs passed their own tests while being wrong.

1. **Expected outcomes come from this brief or the cited specification**, typed in as literals. A test that
   gets its expected value from the code it is testing does not count.
2. **A mutation breaks the mechanism, not the label.** Each one listed below changes the code that decides
   the outcome. Flipping the displayed pass/fail flag is not a mutation.
3. For each mutation, first confirm that the clean run passes, the source diff is not empty and the built
   bundle hash moved. Then the **named** test must go red. Restore it before the next one.
4. **Every fail-closed path listed has its own named test.**
5. A green run counts only if its output shows how many tests ran. Quote that line in the handoff.

### Named tests
- `x25519 kat`: RFC 7748 section 6.1. Alice's private key `77076d0a…b92c2a` with Bob's public key `de9edb7d…882b4f` gives
  shared secret `4a5d9d5ba4ce2de1728e3bf480350f25e07e21c947d19e3376f09b3c1e161742`. Copy the full inputs from the RFC.
- `hkdf kat`: RFC 5869 Appendix A, a SHA-256 case whose output is **longer than 32 bytes**.
- `aes-gcm kat`: a published 256-bit-key vector whose plaintext is **longer than one 16-byte block** and which has
  associated data. Record where it came from. A one-block vector alone would not catch a broken counter.
- `who can read`: these twelve outcomes, typed in from this table:

| | Wi-Fi owner | Company | Maya | You |
|---|---|---|---|---|
| Step 1 | reads | reads | reads | wrote it |
| Step 2 | fails | reads | reads | wrote it |
| Step 3 | fails | **fails** | reads | wrote it |

- `company never holds it`: in Step 3, search everything the company object holds, as text and as bytes, for the message
  and for Maya's private key. Neither is there.
- `same lock`: Steps 2 and 3 call the same `lockFor`, and only the recipient differs.
- **Negative claim (§4.1d):** *"end-to-end encrypted means nobody knows I was talking to her."* Assert that sender, receiver,
  time and length are all filled in for Step 3 and equal to those in Step 2, apart from the time.

### Fail-closed paths
- One changed byte in the scrambled message: Maya's attempt fails, and no part of the message is shown.
- One changed byte in the one-time public key: the same.
- X25519 or WebCrypto unavailable: the steps are disabled with a plain message. The page never pretends.

### Mutations
| Break this | Test that must go red |
|---|---|
| Step 3 locks for the company instead of Maya | `who can read` |
| the company object is also given Maya's private key | `company never holds it` |
| a failed decryption returns the original message | `who can read` |
| the key derivation ignores the recipient's public key | `hkdf binding` (add: changing either public key changes the key) |
| the record drops the receiver in Step 3 | the negative-claim test |
| the tag check is skipped | the changed-byte tests |

## Further reading candidates
| Paper ID | Work | Link | Use for |
|---|---|---|---|
| CL21249 | *When Is a Tree Really a Truck? Exploring Mental Models of Encryption* | find the official page | how newcomers picture encryption |
| CL30232 | Bai et al., *Improving Non-Experts' Understanding of End-to-End Encryption*, EuroS&PW 2020 | doi:10.1109/EuroSPW51379.2020.00036 | the wording of Steps 2-3 |
| CL30229 | Abu-Salma et al., *Obstacles to the Adoption of Secure Communication Tools*, IEEE S&P 2017 | doi:10.1109/SP.2017.65 | common misunderstandings |
| CL30242 | Krombholz et al., *"If HTTPS Were Secure, I Wouldn't Need 2FA"*, IEEE S&P 2019 | doi:10.1109/SP.2019.00060 | Step 2 |
| CL38562 | Alatawi and Saxena, *SoK: An Analysis of End-to-End Encryption and Authentication Ceremonies*, ACM WiSec 2023 | doi:10.1145/3558482.3581773 | the "Maya's real key" limit |
| — | RFC 7748; RFC 5869; NIST SP 800-38D | official pages | the working |

Read CL21249 and CL30232 **before writing the page text**. They study how non-experts understand this very subject, so they
should shape the wording, not only appear in the list.

**These are candidates, not finished citations.** Their titles and, where given, DOIs were confirmed on
2026-12-28; the papers were **not** read for this brief. Read the relevant sections of the library copy before
citing one, correct this brief if a paper disagrees with it, and drop any that the lab does not actually use.
Quote no paper beyond a short phrase. A figure's idea may be redrawn from the lab's own computed data in the
lab's own design; never trace or copy a layout. Standards go on the same list, with their official links.

## Where it sits
Related demos: `https-padlock`, `agreeing-in-public`, `key-mirror`, `x3dh-wire`, `encrochat`. The **Start Here** blurb already
says a lab on who can read your messages is planned. When it is carded: add it straight after HTTPS Padlock, remove the "One
more is planned" sentence, and update the step count and the `start-here` test in `tests/path-level.test.cjs` in the same
commit.

## Handoff

Use `audits/kickoff.md`'s catalog handoff block. Also quote: the test-count lines, the mutation table (mutation,
named test, red yes/no), the served-bytes check on the live page, and the word counts from G5. Do not edit the
catalog from the lab session.

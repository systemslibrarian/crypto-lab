# Build brief — `crypto-lab-authenticator-app`

**Revised 2026-12-28, replacing the 2026-10-04 brief of the same name.** Self-contained: copy this file into the
new repository as `brief.md`, beside a copy of `audits/_MASTER-TEMPLATE.md`, which is binding.

```
NEW DEMO BRIEF
- Repo name:         crypto-lab-authenticator-app
- Short name (H1):   Your Authenticator App
- Subtitle:          Time-based codes · TOTP · RFC 6238
- One-liner:         Makes the same six digits on a phone and a website, lets you watch them expire, then
                     gives one to a fake page.
- Concept to teach:  The code proves you have the phone right now. It cannot tell who you are giving it to.
- Primitives/spec:   TOTP (RFC 6238), HOTP (RFC 4226), HMAC-SHA-1 via WebCrypto
- Accent (--accent): #ff6b7f
- Favicon emoji:     📱
- Category:          PROTOCOLS | ATTACKS
- Section:           key-exchange
- Level:             beginner
- In scope:          one shared secret, the clock, one use per code, and one fake sign-in page
- Non-goals:         scanning real QR codes, text-message codes, push approvals, counter-based codes,
                     backup codes, how passkeys work
```

The accent and favicon are assigned here for the three-lab batch so that they do not collide with each other.
Before carding, check the accent against its neighbours in the live grid and change the **card's** accent if two
touch.

## What changed from the October brief, and why

- **An expiry rule was wrong.** The old brief had the website reject a code from the previous half-minute. RFC 6238
  section 5.2 recommends allowing at most one step for delay, so real sites often accept it. This version accepts the
  previous code and rejects anything older, and says so.
- **The test values are now six digits.** RFC 6238 Appendix B prints eight-digit values, and this lab shows six. RFC 4226
  Appendix D prints six-digit ones. Both are used, with the relationship stated.
- **The invented names changed while building.** An earlier version of this brief used a bank name and a library name
  without checking them, and the bank turned out to have been a real one. The lab uses "Pretend Bank" and "Pretend
  Library", which nobody can take for a real sign-in page.
- **The clock is a control.** Nobody should have to wait 30 seconds to see the lesson.
- "Different site" and "used twice" are now one step called *Try to cheat*, so the page has four steps.

## The page

**Start here (the opening text of Step 1):** "A site asks for the six digits on your phone. Your phone may have no signal, so how can the site know what
they are? And do they really prove it is you?"

**Word list for G3:** authenticator app ("the app that shows the six digits"); shared secret ("a random value that your phone
and the site both saved on the day you set this up"); code ("the six digits"); fake page ("a copy of a site, run by someone
else").
**Banned until a disclosure is opened:** TOTP, HOTP, HMAC, SHA-1, hash, counter, token, second factor, 2FA, MFA, relay,
phishing, verifier, epoch.

Two panels stay on screen: **Your phone** and **Pretend Bank** (invented), with one clock between them. The clock starts at the
real time and moves only when the reader presses a clock button, so nothing changes while they are reading.

### Step 1 — Two screens, one code *(two presses)*
- **Set it up**: the bank makes a random secret and the phone saves a copy. Show the same small coloured pattern on both, to
  say "same secret" without showing characters.
- **Show the code**: both panels work it out separately and show the same six digits. "Nothing was sent just now. Both used
  the same secret and the same time."

### Step 2 — It expires
- **Move the clock 30 seconds**: both sides change to a new code.
- The bank accepts the newest code, and also the one just before it, because people type slowly. **Move the clock again** and
  the first code is refused. Explain it in that order.

### Step 3 — Try to cheat
Three buttons, each a real check by the bank:
- **Use an old code** → refused, too old.
- **Use a code from another site** → refused, different secret. (Pretend Library, also invented, has its own.)
- **Use the same code twice** → accepted once, refused the second time.
- "So far, so good. Every trick failed."

### Step 4 — Now the trick that works
- A page appears that looks like the Pretend Bank panel but is labelled, for the reader, **"Fake page, run by someone else"**.
  The reader presses **Type my code here**.
- The person running it sends the code straight to the real bank. **The bank accepts it, and the wrong person is signed in.**
- "The bank did nothing wrong. The code was right. It cannot tell who typed it."
- What to do, in two sentences: "Codes still stop someone who has only your password, so keep using them. Only type one after
  opening the site yourself, not from a link." Then name what fixes it: "A passkey checks which site is asking. WebAuthn
  shows how, and it is a harder lab."

### What this does not promise *(always visible)*
- A code does not prove that the page in front of you is the real one. A fake page can look and work exactly like it.
- Anyone who copies the secret, from your phone or from the site, can make your codes.
- These are invented sites with a secret made in your browser. **Never enter a real setup key or code here.** There is
  nowhere on the page to do so.

### Three questions
1. Your phone is in airplane mode. Does the app still work? *(yes, it needs only the secret and the time)*
2. A caller from "your bank" asks you to read out your code. What can they do with it? *(sign in as you, right now)*
3. Why did the Pretend Library code fail at Pretend Bank? *(each site has its own secret)*

### Show the working *(closed)*
The real names; the half-minute number; the 20-byte keyed-hash result with the four chosen bytes marked; the number they make;
and the last six digits of it. State that RFC 6238 also allows other hash functions and other settings.

## How it really works
- The code is RFC 4226's HOTP with RFC 6238's time step: number of whole 30-second steps since 1970, as an 8-byte big-endian
  value, through HMAC-SHA-1 with the secret, then RFC 4226 section 5.3's truncation, and the last six digits **with leading
  zeros kept**.
- The secret is 20 random bytes from `crypto.getRandomValues`: RFC 4226 requires at least 128 bits and recommends 160.
- The bank tries the current step and the one before it. It remembers the newest step it has accepted and refuses that step
  and every earlier one. RFC 6238 section 5.2 says a second use must not be accepted.
- The phone, the bank, the library and the fake page are separate objects. The fake page holds **only** what the reader gave
  it, and it calls the same `bank.signIn(code)` as everyone else.

## Rules the code must keep
1. Phone and bank compute the code separately. Neither reads the other's answer.
2. The fake page never holds the secret and has no special way in.
3. The bank's check does not know who is calling. That is the point of Step 4.
4. No input accepts text. No QR code is shown or read. No real company is named, and the fake page copies only this lab's own
   invented bank.
5. No network request after load; nothing stored.
6. The clock is a value passed in. `Date.now()` is read once, at load.

## Colour and state
**Step 4 ends in the alarm state even though every check passed.** Showing that acceptance in green would teach the opposite
of the lesson. In Step 3, "refused" is the system working. Say every state in words and with an icon as well.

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
- `rfc 4226 appendix d`: secret `12345678901234567890` as ASCII, counts 0 to 9: 755224, 287082, 359152, 969429, 338314,
  254676, 287922, 162583, 399871, 520489.
- `rfc 6238 appendix b`: the same secret, SHA-1, eight digits, 30-second steps. Seconds 59, 1111111109, 1111111111,
  1234567890, 2000000000, 20000000000 give 94287082, 07081804, 14050471, 89005924, 69279037, 65353130.
- `six digits are the last six of eight`: the same times give 287082, 081804, 050471, 005924, 279037, 353130. Three of these
  start with zero, so this also catches a dropped leading zero.
- `boundary`: seconds 29 and 30 fall in different steps; 30 and 59 fall in the same one.
- `accepts current and previous only`: current yes, previous yes, two steps old no, **next** step no.
- `one use`: the same code is refused the second time. After the current code is accepted, the previous one is refused too.
- `other site`: with two **fixed** secrets whose codes differ at a fixed time, the library's code is refused. Do not use random
  secrets here: about once in 500,000 runs the code would match by chance.
- `fake page holds only the code`: after Step 4, that object contains the six digits and nothing else.
- **Negative claim (§4.1d):** *"the six digits mean only I can get in."* Assert that the real, unmodified `bank.signIn`
  **accepts** the code when the fake page submits it, and that the page then shows the alarm state.

### Fail-closed paths
- WebCrypto unavailable: the steps are disabled with a plain message.
- The clock moves backwards: codes already used stay refused.
- A code that is not exactly six digits is refused before any calculation.

### Mutations
| Break this | Test that must go red |
|---|---|
| the bank accepts any six digits | `other site` |
| the bank accepts codes two steps old | `accepts current and previous only` |
| the bank also accepts the next step | `accepts current and previous only` |
| the bank forgets which step was used | `one use` |
| leading zeros are dropped | `six digits are the last six of eight` |
| the truncation always uses the first four bytes | `rfc 4226 appendix d` |
| the bank refuses a code because the fake page sent it | the negative-claim test |

## Further reading candidates
| Paper ID | Work | Link | Use for |
|---|---|---|---|
| CL37884 | RFC 4226, *HOTP: An HMAC-Based One-Time Password Algorithm* | https://www.rfc-editor.org/rfc/rfc4226 | Steps 1-2 |
| — | RFC 6238, *TOTP: Time-Based One-Time Password Algorithm* | https://www.rfc-editor.org/rfc/rfc6238 | Steps 1-3 |
| CL28135 | Dmitrienko et al., *On the (In)Security of Mobile Two-Factor Authentication*, 2014 | doi:10.1007/978-3-662-45472-5_24 | the limits |
| CL18477 | Bonneau et al., *The Quest to Replace Passwords*, IEEE S&P 2012 | doi:10.1109/SP.2012.44 | how schemes compare |
| supplied 2026-12-28 | Kondracki et al., *Catching Transparent Phish*, ACM CCS 2021, pp. 36-50 | doi:10.1145/3460120.3484765 | **Step 4: this attack in the wild** |
| — | NIST SP 800-63B-4, sections on one-time passwords and phishing resistance | https://pages.nist.gov/800-63-4/sp800-63b.html | Step 4 |

### One paper read for this brief
*Catching Transparent Phish* is the paper Step 4 rests on. The owner supplied the PDF on 2026-12-28. Its full text was read,
but not its figures. It has no Paper ID until it goes through the normal intake.

- It describes this exact attack: the fake site passes the victim's code on to the real one while the sign-in is happening
  (section 2.2). Over a year the authors confirmed 1,220 such sites (section 4.2).
- **What Step 4 simplifies, and "Show the working" must say:** the real tools sit between the victim and the real site the
  whole time and keep the signed-in session, not just the code. The victim may carry on browsing and notice nothing.
- **Passkeys:** the paper says keys made with U2F, an earlier security-key standard, are tied to the site's address and so fail
  on a fake one (section 6.1). It does not discuss passkeys by name. Cite the WebAuthn specification for that sentence.
- *Limits:* the count covers 22 monitored brands and one collection method, from March 2020 to March 2021. It is not the
  number of such sites in the world, and it is not current.

NIST's current text states that one-time-password authentication is not phishing-resistant, and that a verifier must accept a
given code only once while it is valid. Re-read both on the day of building.

**The other rows are candidates, not finished citations.** Their titles and, where given, DOIs were confirmed on
2026-12-28; those papers were **not** read for this brief. Read the relevant sections of the library copy before
citing one, correct this brief if a paper disagrees with it, and drop any that the lab does not actually use.
Quote no paper beyond a short phrase. A figure's idea may be redrawn from the lab's own computed data in the
lab's own design; never trace or copy a layout. Standards go on the same list, with their official links.

## Where it sits
Related demos: `webauthn`, `time-trust`, `https-padlock`, `password-strength` (once it is live). When it is carded: add it to
**Start Here** straight after How Strong Is a Password, and update the blurb's step count and the `start-here` test in
`tests/path-level.test.cjs` in the same commit.

## Handoff

Use `audits/kickoff.md`'s catalog handoff block. Also quote: the test-count lines, the mutation table (mutation,
named test, red yes/no), the served-bytes check on the live page, and the word counts from G5. Do not edit the
catalog from the lab session.

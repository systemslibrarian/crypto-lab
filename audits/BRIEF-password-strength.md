# Build brief — `crypto-lab-password-strength`

**Revised 2026-12-28, replacing the 2026-10-04 brief of the same name.** Self-contained: copy this file into the
new repository as `brief.md`, beside a copy of `audits/_MASTER-TEMPLATE.md`, which is binding.

```
NEW DEMO BRIEF
- Repo name:         crypto-lab-password-strength
- Short name (H1):   How Strong Is a Password
- Subtitle:          Guessing cost · dice passphrases · NIST SP 800-63B-4
- One-liner:         Guesses a PIN and a clever-looking password for real, then builds one from dice
                     that there are too many of to try.
- Concept to teach:  A password is as strong as the number of guesses its RECIPE allows. How
                     complicated the result looks does not matter.
- Primitives/spec:   crypto.getRandomValues; the EFF large wordlist (7,776 words); NIST SP 800-63B-4
- Accent (--accent): #9f88ff
- Favicon emoji:     🎲
- Category:          FOUNDATIONS_TITLES, plus data-category HASHING & KDFS | RANDOMNESS
- Section:           foundations
- Level:             beginner
- In scope:          counting guesses by multiplying; two real searches; one dice passphrase; what the
                     count leaves out
- Non-goals:         typing in your own password, strength meters, password storage and hashing, breach
                     lookups, password managers, any network request
```

The accent and favicon are assigned here for the three-lab batch so that they do not collide with each other.
Before carding, check the accent against its neighbours in the live grid and change the **card's** accent if two
touch.

## What changed from the October brief, and why

- **There is no password box.** The old brief let readers type a password and reported "how many guesses it costs
  an attacker who knows exactly how you built it". That cannot be worked out from the finished password:
  `Sunshine7!` might be a word plus a digit and a symbol, or ten random characters, and the two differ enormously.
  This version starts from the **recipe**, so every number is exact. It also means nobody is ever asked to type a
  real password into a teaching page.
- **The first two answers are found, not calculated.** The page really runs the search.
- **The title changed** from "How Strong Is My Password", which promises a check this page should not offer.
- It is one idea in four steps. The composition-rules discussion became one sentence.

## The page

**Start here (the opening text of Step 1, about this long):** "Someone who wants your password does not stare at it. They have a
computer try one guess after another. So the question is: how many guesses would it take?"

**Word list for G3:** guess; recipe ("the steps you followed to make the password"); random ("picked by chance, not
by you"); passphrase ("a password made of several words").
**Banned until a disclosure is opened:** entropy, bits, brute force, dictionary attack, keyspace, hash, offline.

### Step 1 — Guess a PIN *(two presses)*
- **Pick a PIN for me** draws four random digits and hides them.
- **Guess it** tries 0000, 0001, 0002 and so on, for real, until it matches. Show the running count and then:
  "Found it on guess 4,218. There are only 10,000 PINs, so it was never going to take more than that."
- Show why with one line of arithmetic: 10 × 10 × 10 × 10 = 10,000.

### Step 2 — Guess a password that looks clever *(two presses)*
- The recipe is on screen as three tiles: **an everyday word** (capital first letter) + **one digit** + **one
  symbol**. **Make one** produces something like `Sunshine7!`.
- Ask first: "Will this take more guesses than the PIN, or fewer?" (optional, no score)
- **Guess it** runs the real search over the same recipe and finds it.
- Arithmetic: 1,000 words × 10 digits × 10 symbols = 100,000. "It looks far harder than a PIN. It is ten times
  harder." The capital letter adds nothing, because it is always first; say so.
- The 1,000-word list is this lab's own, written for it and vendored. Say on the page that a real attacker's lists
  are longer and tried in a better order, so the real situation is worse than this one.

### Step 3 — Roll one instead
- **Roll five dice** picks one word from the 7,776-word list: five dice name exactly one word. Show the dice, the
  number they make (for example 4-3-1-6-2) and the word.
- The reader rolls four words. After each, the count multiplies by 7,776:

| Words | Passphrases the recipe allows |
|---|---|
| 1 | 7,776 |
| 2 | 60,466,176 |
| 3 | 470,184,984,576 |
| 4 | 3,656,158,440,062,976 |
| 5 | 28,430,288,029,929,701,376 |
| 6 | 221,073,919,720,733,357,899,776 |

- Offer **Add a word** up to six. Do **not** offer "Guess it" here. Say: "This page will not search these. There are
  too many, and that is the point."

### Step 4 — Put them side by side
- One table: PIN, clever-looking, your dice words. The columns are the recipe, the number of possible passwords, and
  "longest it could take at one billion guesses every second".
- That speed is a **stated assumption**, shown beside the table with a control for one thousand, one million or one
  billion a second. Never call it a measurement of any real attacker.
- At one billion: a PIN takes far less than a second, and so does the clever-looking one; four words take at most 42
  days; five about 901 years; six about 7 million years.
- The lesson, in one sentence: "Each extra dice word multiplies the work by 7,776; swapping a letter for a symbol
  multiplies it by a handful."

### What this number does not cover *(end of `<main>`, always visible)*
- It holds only if **the dice** chose the words. Words you pick because you like them are a different, shorter list.
- It does not help if you use the same password on two sites and one leaks, or if you type it into a fake page.
- It says nothing about remembering it. In one study, most people given random words wrote them down or saved them.
- If a password is already on a leaked list, it falls almost at once, whatever its recipe.

### Three questions
1. Which is harder to guess, `Sunshine7!` made by the Step 2 recipe or four words picked by dice? *(four dice words)*
2. You swap one dice word for your pet's name. Does the count from Step 3 still apply? *(no, you chose it)*
3. Why could the page find the Step 2 password so quickly? *(it knew the recipe, and the recipe allows only 100,000)*

### Show the working *(closed)*
The multiplication for each recipe; the same figures as powers of two for readers who know them; how a random word is
drawn without favouring any; the word list's name, source, licence and checksum.

## Rules the code must keep
1. **Nothing typed.** The page has no text, password or search input at all.
2. **No network request after load**, whatever the reader does.
3. Every random choice uses `crypto.getRandomValues` with **rejection sampling**. `Math.random` appears nowhere.
4. Search and generator use **one** recipe definition, so they cannot disagree about what is possible. The tests
   check the totals against the literals in this brief, not against that definition.
5. Counts are exact: use `BigInt`. (Corrected while building: up to six words an ordinary number happens to be exact too,
   because 7,776 is made of 2s and 3s only. The test therefore also checks seven words, where it is not.)
6. The search runs in a worker or in slices, so the page never freezes, and it stops when the reader leaves the step.

## Word list
Use the EFF large wordlist, `https://www.eff.org/files/2016/07/18/eff_large_wordlist.txt`. Fetched on 2026-12-28 it has
7,776 lines and SHA-256 `addd35536511597a02fa0a9ff1e5284677b8883b83e986e43f15a3db996b903e`. Vendor it; do not fetch it
at run time. Before shipping, confirm the licence on EFF's site and put the attribution in the README and in "Show the
working".

## Colour and state
There is no strength meter, no stars, and no green "Strong!". Steps 1 and 2 end in the **alarm** state, because a
password was found. Step 3 is neutral. Say every state in words and with an icon as well as in colour.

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
- `recipe totals`: 10,000; 100,000; all six dice rows above; and seven words, 1,719,070,799,748,422,591,028,658,176, as
  literal strings.
- `time table`: at one billion a second, four words is 42 days, five is 901 years and six is about 7 million years, each
  within 1%, worked out separately in the test.
- `pin search finds every pin`: all 10,000, each found on guess (value + 1).
- `word search finds first, last and middle`, and reports the right guess number for each.
- `everyday list`: exactly 1,000 entries, all unique, lower case, none also produced by another entry once capitalised.
- `eff list`: 7,776 entries, all unique, matching the SHA-256 above; the dice numbers 11111 and 66666 map to the first
  and last words.
- `no bias`: feed the generator chosen random values, including one in the rejected range, and assert that it is thrown
  away. Do not rely on a statistical test alone.
- `no input exists` and `no request after load`: use every control, then assert zero inputs and zero requests.
- **Negative claim (§4.1d):** *"it looks complicated, so it is strong."* Assert that the Step 2 password is found by the
  real search and that its total is smaller than one single dice word multiplied by 13. (7,776 × 13 = 101,088.)

### Fail-closed paths
- Word list missing or its checksum wrong: Step 3 is disabled with a plain message. It never falls back to a short list.
- `crypto.getRandomValues` unavailable: every generating button is disabled with a plain message.
- Search ends without a match: say "Not found — this is a bug in the page", never "strong".

### Mutations
| Break this | Test that must go red |
|---|---|
| the generator picks from only the first 1,000 dice words | `no bias` (add an upper-range case) |
| rejection sampling removed | `no bias` |
| the search skips the last digit | `word search finds first, last and middle` |
| the search compares only the word, ignoring digit and symbol | `word search finds first, last and middle` |
| the recipe drops one symbol | `recipe totals` |
| totals use ordinary numbers instead of `BigInt` | `recipe totals` (seven words) |

## Further reading candidates
| Paper ID | Work | Link | Use for |
|---|---|---|---|
| CL18470 | Bonneau, *The Science of Guessing*, IEEE S&P 2012 | doi:10.1109/SP.2012.49 | Steps 1-2 |
| CL23662 | Kelley et al., *Guess Again (and Again and Again)*, IEEE S&P 2012 | doi:10.1109/SP.2012.38 | Step 2 |
| CL12528 | Golla and Dürmuth, *On the Accuracy of Password Strength Meters*, ACM CCS 2018 | doi:10.1145/3243734.3243769 | why there is no meter |
| CL14346 | *zxcvbn: Low-Budget Password Strength Estimation* | find the official USENIX page | what a meter estimates |
| supplied 2026-12-28 | Bonneau and Shutova, *Linguistic Properties of Multi-word Passphrases*, FC 2012 workshops, pp. 1-12 | doi:10.1007/978-3-642-34638-5_1 | **Step 3: why dice must choose the words** |
| supplied 2026-12-28 | Shay et al., *Correct Horse Battery Staple*, SOUPS 2012, pp. 1-20 | doi:10.1145/2335356.2335366 | the limit on remembering |
| EP2016-0246 | *Linguistic Cracking of Passphrases Using Markov Chains* | ePrint 2016/246 | why dice must choose the words |
| — | NIST SP 800-63B-4, section on password verifiers | https://pages.nist.gov/800-63-4/sp800-63b.html | the rule below |

NIST's current text says verifiers must not impose composition rules such as mixtures of character types, must not
require periodic changes, and must compare a new password against a blocklist. If the page mentions this, use one
plain sentence, linked. Re-read it on the day of building.

### Two papers read for this brief
The owner supplied both PDFs on 2026-12-28. Their full text was read, but not their figures. They have no Paper ID until
they go through the normal intake.

- **Bonneau and Shutova** tested phrases against Amazon's PayPhrase sign-up page, where people chose their own. A list of
  20,656 phrases (films, books, places, idioms) covered an estimated 1.13% of users (section 3.1). People leaned towards
  ordinary two-word phrases (section 4), and the authors suggest random multi-word phrases as worth exploring (section 5).
  *Limits:* one shopping site, mostly two-word phrases, and a system that also asked for a PIN. Do **not** use it to say
  self-chosen phrases are worse than ordinary passwords: against a small list it found them stronger (section 3.1).
- **Shay et al.** gave 1,476 people random passwords or random word phrases. 72% stored theirs (section 4.7), and they found no
  significant difference in recall between the two kinds (section 4.6). *Limits:* its word lists had 181 to 1,024 words, not
  this lab's 7,776, and the passwords were random too. Do **not** say dice words are easier to remember.

**The other rows are candidates, not finished citations.** Their titles and, where given, DOIs were confirmed on
2026-12-28; those papers were **not** read for this brief. Read the relevant sections of the library copy before
citing one, correct this brief if a paper disagrees with it, and drop any that the lab does not actually use.
Quote no paper beyond a short phrase. A figure's idea may be redrawn from the lab's own computed data in the
lab's own design; never trace or copy a layout. Standards go on the same list, with their official links.

## Where it sits
Related demos: `good-randomness`, `bcrypt-forge`, `hash-zoo`, `locks-and-keys`. When it is carded: add it to **Start Here**
after Who Can Read This (or after HTTPS Padlock if that lab is not live yet), and update the blurb's step count and the
`start-here` test in `tests/path-level.test.cjs` in the same commit.

## Handoff

Use `audits/kickoff.md`'s catalog handoff block. Also quote: the test-count lines, the mutation table (mutation,
named test, red yes/no), the served-bytes check on the live page, and the word counts from G5. Do not edit the
catalog from the lab session.

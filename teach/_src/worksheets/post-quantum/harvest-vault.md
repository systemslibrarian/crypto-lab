---
exhibit: harvest-vault
module: post-quantum
minutes: 21
outcomes: [2]
source_commit: 1c8241953291
checked: 2026-09-22
anchors:
  - "#progress-nav"
  - "#capture"
  - "#capture-message"
  - "#send-session"
  - "#deploy-pqc"
  - "#run-qday"
  - "#reset-capture"
  - "#capture-status"
  - "#capture-body"
  - "#mosca"
  - "#x-slider"
  - "#y-slider"
  - "#z-slider"
  - "#x-value"
  - "#y-value"
  - "#z-value"
  - "#z-year"
  - "#scenario-strip"
  - "label:Library"
  - "#whatbreaks"
  - "#mitigations"
  - "#matrix-grid"
  - "#matrix-info"
  - "#brief"
  - "#brief-pre"
  - "#copy-brief"
---

## Predict

This is an extension worksheet: you work it on your own, and nothing here needs an instructor standing over it. Answer these before you open the exhibit. There are no penalties for wrong predictions; the point is to compare them with what you see.

The capture exercise uses small finite-field Diffie–Hellman and a teaching Ring-LWE construction to illustrate what a migration changes for traffic sent before and after an upgrade. Use the [Hybrid Wire worksheet](https://crypto-lab.systemslibrarian.dev/teach/post-quantum/hybrid-wire/) for the module outcome that verifies an X25519 + ML-KEM-768 session.

1. In **What this store records**, identify the public Diffie–Hellman values, AES-GCM nonce and tagged ciphertext copied for each session. Hybrid copies also include the public KEM key and KEM ciphertext. The copy excludes the plaintext. A real recording can also expose packet lengths and timing. The verdict reports how many stored records still match their original fingerprint. Predict whether a record captured *before* you press **Deploy the PQC upgrade** keeps its fingerprint after the upgrade, and say why.
2. You will send one message before deploying the upgrade and one after it. Predict which of the two the attack recovers. For the one you expect it to miss, predict whether the reason is that the attacker failed at the same hard problem it solved for the other message, or something else — and say what that something else would be.
3. The classical handshake is Diffie-Hellman in a small group, and the attacker searches every candidate private exponent in turn. The panel reports how many exponents it tried and how many were possible. Predict roughly what fraction of the possible exponents the search will get through before it stops, and predict whether two captured sessions will cost the same amount of work.
4. The calculator on the same page asks whether X + Y > Z, where X is the number of years the data must stay secret, Y is the number of years migration takes and Z is the assumed number of years until Q-Day. Fault tolerance helps a quantum computer control errors. Q-Day here also requires the capacity and speed to compromise a deployed key exchange in practice. Could a vendor’s launch date alone tell you Z? Predict whether a profile whose data must stay secret for decades can be moved out of "at risk" by changing Z alone, and say which of the three numbers an organization actually controls.

## Do

Work straight down the page. Everything in this section is in two panels.

1. Open the exhibit. In the step nav that follows you down the page, press **4 · Prove it** to reach the panel headed **PROVE IT: CAPTURE A HANDSHAKE, THEN UPGRADE**. Read the note that begins **Toy scale, stated plainly.** and keep it in view: the rest of this worksheet leans on it.
2. In **Message to send**, enter a fictional message such as **The reading room opens at ten.** Press **Send over the classical handshake** and wait for the line under the buttons to say the session was captured. Record the new row's **Captured** time, its **Handshake** value, and the start of its **Stored bytes** cell (the hex run and the SHA-256 that follows it) in the first table.
3. Press **Deploy the PQC upgrade**. Read the line under the buttons and record what it says about the records that are already in the store. Notice that the first button has changed its wording.
4. In **Message to send**, type a second, different line. Press **Send over the hybrid handshake** — the same button as before, now relabelled. Record row two in the first table the same way.
5. Press **Run Q-Day** and wait until the line under the buttons says Q-Day is complete. For each row, record the **At Q-Day** cell in the second table: the verdict, the recovered text or the failure line, whether it is byte-identical to what was sent, what it says about the stored bytes since capture, and the exponents-tried figure with its timing.
6. Read the block headed **What this run showed** below the table and fill in the third table from it.
7. Press **5 · Your risk** in the step nav to reach the panel headed **MOSCA’S PLANNING INEQUALITY: X + Y > Z**. Without touching the sliders, record the sector name shown as selected, the three slider values, the year printed next to Z, and the verdict line, in the fourth table. Then press the **Public Library** sector button and record the same row again.
8. Scroll to the block headed **Across three illustrative Q-Day scenarios** in the same panel and record its three chips in the fifth table.

> If you lose your place, **Reset exhibit** empties the store and re-arms the upgrade, and you can start again from step 2.

## Record

Every value in these tables comes from your own run.

| Session | Captured | Handshake | Stored bytes: hex run and SHA-256 |
|---|---|---|---|
| One, sent before the upgrade | | | |
| Two, sent after the upgrade | | | |

| Session | Verdict | Recovered text, or the failure line | Byte-identical to what was sent? | Stored bytes since capture | Exponents tried, and how long |
|---|---|---|---|---|---|
| One | | | | | |
| Two | | | | | |

| What this run showed | The sentence, in your own words, with its numbers |
|---|---|
| Sessions captured before the upgrade, and how many were recovered | |
| Sessions captured after the upgrade, and how many were recovered | |
| Stored records hashing to what they hashed at capture time | |
| Attacker effort: exponents, time, and out of how many possible | |

| Sector shown as selected | X | Y | Z | Year next to Z | Verdict line as printed |
|---|---|---|---|---|---|
| As the page loaded | | | | | |
| Library | | | | | |

| Chip | Verdict | The X+Y and Z comparison as printed |
|---|---|---|
| Early (2028) | | |
| Middle (2030) | | |
| Late (2035) | | |

## Explain

1. Row one came back as readable text and row two did not. Both rows use HKDF-SHA-256 to derive the traffic key and AES-256-GCM to protect the message. The key-establishment inputs differ, as the lab's [README](https://github.com/systemslibrarian/crypto-lab-harvest-vault) explains. Using your two rows, identify which shared secret the classroom observer recovers and which additional input is unavailable in row two. What does the AES-GCM authentication result tell you about that decryption attempt?
2. Compare the exponents-tried figures in your two rows with each other, and with the "out of" figure in the **What this run showed** block. Why did the two rows cost different amounts of work, and why will a classmate's figures differ from yours? Using the **Toy scale, stated plainly.** note, say why this same search would not be the attack at a real Diffie-Hellman size, and what the note says breaks those instead.
3. Write down the count of stored records that hash to what they hashed at capture time, and the sentence the panel prints after it. Using only that, explain why pressing **Deploy the PQC upgrade** could not change the outcome for your first message. What would have had to be different about the order of your presses for that message to have survived?
4. For each of your two rows in the fourth table, write out the X + Y > Z comparison the page printed. Which of the three numbers could an organization in that sector actually change, and which is not theirs to change? Hold X and Y fixed and explain why the scenarios can show different planning verdicts. Which value of Z would give a zero-year buffer? The three dates are classroom inputs. They carry no probability or forecast.

## Fix / Extend

1. **Fix.** Your service runs TLS 1.3 with ECDHE today, and a hybrid key exchange is on the roadmap three years out. Using your two Q-Day rows, write two sentences for a manager: one saying what the upgrade will do for traffic sent after it lands, and one saying what it will not do for traffic sent before. Then name the recorded values you would put in front of them as evidence — and, using the **Toy scale, stated plainly.** note, say why the exponent count is not one of them.
2. **Fix.** The **Public Library** profile you recorded printed a verdict at the Z the page had loaded. Using the three numbers in that row, find the changes to X or Y that would give a zero-year buffer at that same Z. If the slider limits prevent equality, explain why. Say which of those levers a library could actually pull, and what the page's context block for that profile — headed **LIBRARY PATRON PRIVACY CONTEXT** at the foot of the same panel — says about how quickly it could pull it.
3. **Extend.** Press **2 · What breaks** in the step nav to reach the panel headed **WHAT QUANTUM BREAKS — AND WHAT IT DOESN'T**. Read both columns, the note underneath them, and the collapsed check below that note. Write down which primitives the page puts in each column, and what it says Grover's algorithm does to AES-256. Then reconcile that with your row one, where a message protected with AES-256-GCM came back in plaintext: name the thing that was broken, and say why the page argues that "we use AES-256" is not an answer to this threat.
4. **Extend.** Press **6 · Mitigate** to reach the panel headed **SECTOR RISK MATRIX + MITIGATIONS**. In the matrix, compare **Z = 4 yr** with **Z = 12 yr**. At each setting, focus the Personal sector without activating it. Record its verdict and its X and Y values from the box below the matrix, then add them. On a narrow screen the sector buttons also show X, Y and the verdict. At **Z = 12 yr**, find another sector with a different verdict. Which values stay fixed for Personal as Z changes, and why does its verdict change?
5. **Extend.** A library starts planning in 2026. In the calculator, set the confidentiality lifetime (X) to 5 years, migration time (Y) to 6 years and the assumed time to Q-Day (Z) to 8 years. Work out when a notice issued in 2026 expires. When would a notice issued just before migration finishes expire? Compare both years with the assumed Q-Day. Now work out two latest start years: the year that allows six years to finish migration, and the year that also allows the last notice its full five years of confidentiality. Find both dates in **YOUR RISK BRIEF** and match each date to its planning purpose. Use the [worked planning example](https://crypto-lab.systemslibrarian.dev/learn/student-corrections/#harvest-vault) to check your dates.

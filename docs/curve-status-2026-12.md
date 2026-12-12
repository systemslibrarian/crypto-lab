# Curve status · Dec 2026

Reviewed **12 December 2026**. These entries record policy and advisory status. They do not disclose an attack.

## OFFICIAL ACTION

- **NSA · 2 December:** National Security Systems must accelerate their move to post-quantum cryptography. The advisory's inventory step flags elliptic curves other than **P-384 and P-521** for ECDH or ECDSA, and separately flags EdDSA and pairing-based cryptography. Those two exceptions apply to that inventory wording; they are not post-quantum protection. **RSA-3072 or P-384** are named as interim classical roots. [NSA press release][nsa] · [advisory, §§1–3][nsa-pdf]
- **Chrome · 3 December, clarified 11 December:** From **15 March 2027**, Chrome intends to reject chains to a **Chrome Root Store** root if **any CA key**, including an intermediate, uses **ECDSA P-256 (secp256r1)**. Affected sites will show a full-page certificate warning. Replacement chains must have no P-256 CA key; CNSA 1.0 compliance is preferred. **Leaf P-256 keys are encouraged to migrate but are not blocked by this rule. Locally trusted private PKIs are excluded.** Chrome recommends hybrid **X25519MLKEM768** and plans Merkle Tree Certificate support in early 2027. It identifies no specific finding behind this policy. [Chrome announcement][chrome] · [Root Program scope][chrome-scope]
- **Ethereum Foundation · 6 December:** “BN254 should now be treated as insecure, including against classical, non-quantum attackers.” The warning publishes no attack, cost, or security level. It states that Ethereum L1 and ordinary wallets are unaffected. [EF warning][ef]

## REPORTED

The **New York Times** reported on 7 December that an unnamed source described a weakness in a weaker form of elliptic-curve cryptography. The curve was not named. Neither AI lab has confirmed that detail. [Original report][nyt] · [NYT reporting republished by the Inquirer, 8 December][nyt-copy]

## NOT NAMED

**Anthropic and OpenAI's 5 December joint statement** says tests of unreleased models found weaknesses in some internet cryptography. It names no affected curve or algorithm. **secp256k1 and BLS12-381 are not named as affected curves in that statement or the EF warning.** “Not named” is not a security guarantee. [Joint statement][joint]

<!-- END STANDARD NOTICE -->

## Approved plain-language notice for What Is PQC?

### Curve status · Dec 2026

Reviewed **12 December 2026**. This is news about rules and warnings. No attack method has been published in these announcements.

**OFFICIAL ACTION**

- **NSA · 2 December:** The U.S. government wants its National Security Systems to move to post-quantum protection sooner. Its checklist flags curves other than **P-384 and P-521** when used to agree on keys or sign messages. It also flags other methods. The two exceptions do not make those curves post-quantum. It names **RSA-3072 or P-384** for temporary use at the top of a trust chain. [NSA][nsa] · [checklist][nsa-pdf]
- **Chrome · 3 December, clarified 11 December:** A certificate authority, or **CA**, helps a browser check who runs a website. From **15 March 2027**, Chrome plans to reject a website's trust chain if any CA in it uses **P-256**. This includes middle links in the chain. The rule applies to chains ending in Chrome's own root list. Affected sites will show a full-page warning. A website's own P-256 key is not blocked by this rule, though Chrome asks sites to change it. Private trust lists are excluded. A replacement chain must use other CA keys. Chrome prefers keys that meet the government's CNSA 1.0 rules. It recommends a **hybrid: old and new methods together** (X25519MLKEM768). It plans a new kind of certificate, called MTC, for early 2027. It names no specific finding behind this rule. [Chrome][chrome] · [scope][chrome-scope]
- **Ethereum Foundation · 6 December:** It warns that **BN254**, a curve used by some privacy tools, should be treated as insecure even without quantum computers. It gives no attack method, cost, or security level. It says Ethereum's main network and ordinary wallets are unaffected. [Warning][ef]

**REPORTED**

The **New York Times** reported a weakness in a weaker form of curve cryptography on 7 December. It did not name the curve. The AI labs have not confirmed that detail. [Report][nyt] · [NYT article republished on 8 December][nyt-copy]

**NOT NAMED**

On **5 December**, **Anthropic and OpenAI** said tests of unreleased models found weaknesses in some internet cryptography. They did not name an affected curve or method. **secp256k1 and BLS12-381 are not named as affected curves in that statement or the Ethereum warning.** Not named does not mean proven protection. [Joint statement][joint]

<!-- END PLAIN-LANGUAGE NOTICE -->

## Reuse and source verification

Use the standard notice verbatim in technical labs covered by this update and later fleet propagation; use the approved plain-language rendering in What Is PQC?. Each notice is dated and dismissible, with a permanent Further reading link to this file. Keep the labels **OFFICIAL ACTION**, **REPORTED**, and **NOT NAMED** unchanged. Dismissal hides the notice for the current page view; its sources remain in Further reading. Reassess on a new dated update.

The NSA press release and Chrome post both link the same advisory. The defense.gov PDF endpoint denied access during this review. The advisory itself was read as a seven-page PDF facsimile in [OMB.report's archive][nsa-copy], including the inventory on page 1 and roots on page 2. The original NYT endpoint was inaccessible; the reporters' own syndicated article, explicitly credited to the New York Times, was read at the Inquirer. These are copies of primary documents/reporting, not commentary used to infer missing facts. No connection among the unnamed findings, Chrome policy, and EF warning is inferred.

[nsa]: https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/
[nsa-pdf]: https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF
[nsa-copy]: https://omb.report/downloads/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-national-security-systems-national-security-agency-central-security-service-press-relea/pdf
[chrome]: https://blog.google/security/keeping-https-connections-safe-in-chrome/
[chrome-scope]: https://groups.google.com/a/ccadb.org/g/public/c/E4M_IG6VT_o
[ef]: https://blog.ethereum.org/2026/12/06/bn254-security-warning
[nyt]: https://www.nytimes.com/2026/12/07/us/politics/nsa-encryption-ai.html
[nyt-copy]: https://www.inquirer.com/news/nation-world/ai-national-security-break-encryption-elliptic-curve-cryptography-anthropic-openai-china-20261208.html
[joint]: https://www.anthropic.com/news/joint-statement-cryptography

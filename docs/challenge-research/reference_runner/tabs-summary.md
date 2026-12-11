# MAC tab integration summary

Proposed only, reviewed against MAC `4007cb2acdf951bfba677b649f1ef6d48cad4886`. The source references for `src/ui.ts`, `index.html`, `styles/main.css`, `e2e/gate.ts` and the Challenge fixtures are in `source-references.json`. No tab implementation or browser verification is claimed.

Use the existing guided-tour order for the nine exhibits, followed by Challenge:

| Position | Tab | Preserved exhibit anchor |
| --- | --- | --- |
| 1 | Checksum vs MAC | `p0` |
| 2 | HMAC | `p1` |
| 3 | Length extension | `p5` |
| 4 | CBC-MAC | `p7` |
| 5 | CMAC | `p2` |
| 6 | PMAC | `p8` |
| 7 | Poly1305 | `p3` |
| 8 | GHASH | `p4` |
| 9 | Compare & timing | `p6` |
| 10 | Challenge | `challenge`, with functional `attack-challenge` alias |

One actual `hidden` pane and one selected tab should be visible at a time. Keep the existing hidden CSS, roving focus, wrapping ArrowLeft/Right and Home/End navigation, accurate tab/panel associations, no document overflow and a full-width active pane. Initialize existing demos once; changing tabs must preserve their inputs, keys and displayed state.

Use one activation function for tabs, direct/descendant hashes and the existing guided tour. Preserve every `p0`–`p8` hash, the old Challenge hash and source-share fragments. A `#share=...` visit selects Challenge without replacing the fragment before the workspace reads it, and without running code. Unknown/malformed hashes leave the default pane usable. Keep the tour controls outside panes; its End copy must name its actual first lesson, Checksum vs MAC.

Keep the unchanged hero and its directly following Challenge callout. Further reading stays visible outside `main`, after the exhibits/Challenge and before the footer; it is not a tab. There is no existing Demo/Full toggle in this source. Keep Playwright port 4664 and production asset identity checks.

Every old interaction and accessibility state needs explicit pane activation. The old boot helper assumes HMAC is initially visible even though the proposed first lesson is CRC; update that truthful visibility assertion without deleting any panel or scan. Preserve the existing eighteen non-text baseline entries until their actual states are scanned, all original CRC/CBC/PMAC verdict assertions, both themes, reduced-motion emulation, settling, real hidden behavior, overflow/name/contrast checks and the ratchet. A hidden-control timeout is infrastructure/navigation failure, not an owned mutant kill.

Required navigation checks are one visible/selected pane, keyboard/focus behavior, legacy/direct/descendant hashes, source share without execution, tour synchronization, state preservation across a tab round trip, and Further reading visible on first paint and after switching. This summary adds no new product scope beyond the already reviewed tab proposal.

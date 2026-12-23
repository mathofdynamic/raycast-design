# Verification

How we know this skill reproduces the design direction of Raycast's marketing site. Made with `design-system-extractor` on 2026-12-23.

## 1. What was captured
- 7,043 public URLs were discovered; about 5,300 URL groups are user profiles and store extensions, so only three of those were sampled. 55 URLs were attempted. 54 were captured at 1440px and 390px; the last was the 404 page, already captured under another address. Three guessed addresses (login, signup, contact) turned out to be a 404 page or a user profile, so no real signup or contact page is covered.
- The homepage and one product page run live 3D graphics and needed a throttled capture.
- Dashboard: none. This skill covers marketing pages only.
- Fonts on the reference: Inter, Geist Mono, JetBrains Mono. All are open source, so the skill uses the same families and no substitution test was needed.

## 2. Method
- **Generators:** fresh agents with only the skill and a short brief for an invented brand, new brands each round.
- **Judges:** separate fresh agents shown unlabeled screenshots of a real page and a candidate at the same scale, told to ignore brand, wording, hue and specific imagery. Typography (T), Colour and surfaces (C), Layout (L), Components (Comp), Decorative details (D), Gestalt (G). Weighted = 0.15T + 0.15C + 0.20L + 0.20Comp + 0.10D + 0.20G.
- **Reference pages:** homepage, enterprise page, pricing page. **Calibration pair:** two real product feature pages.
- **Controls:** calibration (at least 85), a generic page (at most 60) and a real homepage of a different developer-tool site (at most 75).
- **Pass rule:** raw mean at least 90, or calibrated at least 95 with raw at least 85; every page at least 82; every dimension at least 80; controls in range.

## 3. Rounds
| round | pages x judges | raw mean | calibrated | lowest page | lowest dimension | calibration | negative | other site | result, and main fixes after it |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 3 x 2 | 88.3 | 93.2 | 87.2 | D 81.5 | 94.7 | 7.2 | 11.3 | Not yet. Light art rebuilt, stacked section gaps, story cards, pricing table, enterprise panel, blueprint rules |
| 2 | 3 x 2 | 90.7 | 95.9 | 88.2 | D 84.8 | 94.6 | 7.1 | 13.1 | Pass. Light varied per brand, own line figures, local-service recipe, tinted cards |
| 3 | 3 x 2 | 92.0 | 97.3 | 90.1 | D 85.2 | 94.5 | 6.8 | 13.0 | Pass |

Round 3 was run although round 2 had passed, because the light art and recipes changed after it. Small stacking, clipping and small-screen fixes and a few wording changes were made after round 3 and were checked by screenshot, not scored again.

## 4. Final round detail
| page | judges | T | C | L | Comp | D | G | weighted |
|---|---|---|---|---|---|---|---|---|
| A | 2 | 95 | 88 | 91 | 90 | 83 | 90 | **90.1** |
| B | 2 | 94 | 94 | 92 | 93 | 86 | 92 | **92.2** |
| C | 2 | 96 | 95 | 94 | 94 | 87 | 94 | **93.7** |
| alt | 2 | 12 | 8 | 22 | 14 | 12 | 8 | **13.0** |
| calib | 2 | 98 | 93 | 93 | 94 | 92 | 96 | **94.5** |
| neg | 2 | 9 | 3 | 13 | 8 | 2 | 4 | **6.8** |

A = homepage, B = enterprise page, C = pricing page.

## 5. Generalisation test
| example | domain / accent | style score (2 judges, against the real homepage) | leaks of reference terms | clearly its own brand? |
|---|---|---|---|---|
| Marlow Dental | dental clinic, teal | 89.5 | 0 | yes |
| Pocketwise | budgeting app, violet | 89.1 | 0 | yes |
| Ember & Oak | coffee roaster, amber | 89.4 | 0 | yes |

The first dental example scored about 79, below the target of 85. The skill's recipe for local businesses was too thin; it was rewritten and all three examples were rebuilt by new agents.

## 6. Known gaps
- Judge noise is about 3 points, so read 92.0 as "about 90 to 95". Judges here are AI agents, not people.
- The different-site control was a light-themed site, which is easy to tell apart. No dark competitor site was tested.
- All three originality judges said "own brand" but also that the diagonal grainy light is the closest thing to Raycast's own artwork, followed by the closing tile wall and the blueprint grid. For more distance, use another seed, `data-flip`, or drop those sections.
- Judges still find the light flatter and more regular than the original renders, and the line figures simpler.
- The hero note crosses the light in some arrangements; check its contrast.
- No photo carousel, phone frame or sign-up form pattern is included.

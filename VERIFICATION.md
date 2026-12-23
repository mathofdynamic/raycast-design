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
| 4 | 3 x 2 | **90.9** | **95.7** | 88.4 | D 81.5 | 95.0 | 7.9 | 12.1 | **Pass. This is the published version** |

Rounds 1 to 3 used slanted light bars close to Raycast's own hero artwork. A review rejected that as too near a copy. Before round 4 the slanted light was removed everywhere (hero, inner pages, cards, footer) and replaced by five other forms chosen from the brand's subject; three section orders replaced one; the keyboard-like tile wall became optional. The raw score fell from 92.0 to 90.9, mostly in Decorative details, because judges compare with the original artwork. That cost was accepted and nothing was changed back. It clears the raw target by 0.9 points, which is inside judge noise.

After the round 4 pages were made, one phone-only spacing rule for inner-page heroes was added. It does not affect the 1440px pages that were scored.

## 4. Final round detail
| page | judges | T | C | L | Comp | D | G | weighted |
|---|---|---|---|---|---|---|---|---|
| A | 2 | 92 | 88 | 89 | 88 | 82 | 88 | **88.4** |
| B | 2 | 95 | 93 | 92 | 92 | 78 | 92 | **91.2** |
| C | 2 | 96 | 94 | 94 | 94 | 84 | 94 | **93.1** |
| alt | 2 | 12 | 7 | 20 | 12 | 14 | 7 | **12.1** |
| calib | 2 | 98 | 94 | 94 | 96 | 92 | 96 | **95.0** |
| neg | 2 | 12 | 4 | 14 | 8 | 2 | 4 | **7.9** |

A = homepage (`aperture`), B = enterprise page (`ribbons`), C = pricing page (`columns`).

## 5. Generalisation test
Built and judged on the published version. All pages pass `render_check.mjs` at 1440 and 390px.
| example | domain / accent | light form | style score (2 judges, against the real homepage) | leaks of reference terms | clearly its own brand? |
|---|---|---|---|---|---|
| Marlow Dental | dental clinic, teal | `arcs` | 87.2 | 0 | yes |
| Pocketwise | budgeting app, violet | `ribbons` | 89.2 | 0 | yes |
| Ember & Oak | coffee roaster, amber | `bloom` | 87.6 | 0 | yes |

The dental and budgeting agents chose their light form themselves. The first coffee agent also chose `arcs`; so that the examples show different forms, a second fresh agent built the coffee page with `bloom` fixed in its brief. The first coffee page was not judged.

## 6. Known gaps
- Judge noise is about 3 points, so read 90.9 as "about 88 to 94". Judges here are AI agents, not people.
- The different-site control was a light-themed site, which is easy to tell apart. No dark competitor site was tested.
- Originality judges no longer name a copied artwork. They still find the hero stack (headline, button, mono note, chip), the testimonial layout and the blueprint grid close to Raycast's arrangement.
- `bloom` seeds look alike; the other forms vary more.
- In the bezel and in wide cards the light can be hidden behind a large panel; move the panel or the mask. With `aperture`, mid-page light can reach behind a heading.
- The homepage template's own section gaps vary (about 220 to 620px) around the stated 450px.
- `--tone-3` can look out of place with some accents (gold beside teal, magenta beside amber).
- No ready-made phone frame, photo carousel, sign-up form or quote-only testimonial. Dim grey notes are low in contrast.
- `render_check.mjs` does not detect overlapping text or wrapped labels; look at the screenshots.

# raycast-design

A design-direction skill for AI coding agents (Claude Code and others that read `SKILL.md`). It makes landing pages in a style modeled on **Raycast**'s marketing site for **any brand and product**: near-black canvas, floating glass navigation, one burst of grainy diagonal light derived from your accent colour, light keycap buttons, two-tone headings, framed app windows and large quiet gaps. It does not copy Raycast's content or brand.

## Examples
Built by fresh agents that had only this skill and a one-paragraph brief, for three unrelated invented brands:

| Dental clinic | Budgeting app | Coffee roaster |
|---|---|---|
| ![Dental clinic](examples/dental-clinic.jpg) | ![Budgeting app](examples/budgeting-app.jpg) | ![Coffee roaster](examples/coffee-roaster.jpg) |

The HTML of each example is in [`examples/`](examples/).

## How well does it match?
Blind visual judges compared pages built with this skill against Raycast's real pages, ignoring brand and wording.
Final score: **92.0 / 100 raw, 97.3 calibrated** (two real Raycast pages score 94.5 against each other; target 90 raw or 95 calibrated). Method, controls, every round and known gaps: [VERIFICATION.md](VERIFICATION.md).

## Install
```bash
git clone https://github.com/mathofdynamic/raycast-design ~/.claude/skills/raycast-design
```
Then ask for a page, for example: "Build a landing page for a dental clinic called Brightsmile, teal accent, using raycast-design."

## What adapts and what stays
| Changes per brand | Stays (the direction) |
|---|---|
| Accent colour and every glow, tint and light derived from it | Near-black page, one light per view |
| Arrangement and lean of the hero light (`data-seed`, `data-flip`) | Crisp edge, grain and fade of the light |
| Name, mark, words, nav, plans, footer | Floating glass nav, light keycap and glass buttons |
| Object field, window contents, line figures, photos | Hairlines with inner top highlights, bento, blueprint grid |
| Which sections appear | Type scale, two-tone heads, 168 to 224px section padding |

## Scope
Marketing and landing pages only. There is no dashboard mode yet.

## Contents
- `SKILL.md`: brand brief, workflow, page recipes, rules, checklist
- `assets/`: CSS foundation, JS runtime (procedural light and line figures), homepage template
- `references/`: measured design rules, section patterns
- `scripts/build.py`: inlines the assets into a page
- Fonts load from Google Fonts: Inter, Geist Mono, JetBrains Mono (all open source)

## Disclaimer
Not affiliated with or endorsed by Raycast. This skill describes a visual direction in original code; it contains no Raycast logos, copy, images or font files. Use it to make your own brand look great, not to imitate Raycast.

License: MIT.

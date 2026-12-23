# raycast-design

A design-direction skill for AI coding agents (Claude Code and others that read `SKILL.md`). It makes landing pages in a style modeled on **Raycast**'s marketing site for **any brand and product**: near-black canvas, floating glass navigation, one grainy, directional light in a form chosen for your brand and coloured from its accent, light keycap buttons, two-tone headings, framed app windows and large quiet gaps. It does not copy Raycast's content or brand.

## Examples
Built by fresh agents that had only this skill and a one-paragraph brief, for three unrelated invented brands. Each uses a different light form (`arcs`, `ribbons`, `bloom`):

| Dental clinic | Budgeting app | Coffee roaster |
|---|---|---|
| ![Dental clinic](examples/dental-clinic.jpg) | ![Budgeting app](examples/budgeting-app.jpg) | ![Coffee roaster](examples/coffee-roaster.jpg) |

The HTML of each example is in [`examples/`](examples/).

## How well does it match?
Blind visual judges compared pages built with this skill against Raycast's real pages, ignoring brand and wording.
Final score: **90.9 / 100 raw, 95.7 calibrated** (two real Raycast pages score 95.0 against each other; target 90 raw or 95 calibrated). An earlier version with slanted light closer to Raycast's own artwork scored 92.0; it was replaced on purpose, because the goal is a direction and not a copy. Method, controls, every round and known gaps: [VERIFICATION.md](VERIFICATION.md).

## Install
```bash
git clone https://github.com/mathofdynamic/raycast-design ~/.claude/skills/raycast-design
```
Then ask for a page, for example: "Build a landing page for a dental clinic called Brightsmile, teal accent, using raycast-design."

## What adapts and what stays
| Changes per brand | Stays (the direction) |
|---|---|
| Accent colour and every glow, tint and light derived from it | Near-black page, one light per view |
| Light form, chosen from the subject: `arcs`, `bloom`, `ribbons`, `aperture`, `columns` | The light's material: one crisp edge, grain, fade to black |
| Section order, chosen by reader (daily users, local customers, buyers to convince) | One main light per view |
| Name, mark, words, nav, plans, footer | Floating glass nav, light keycap and glass buttons |
| Window contents, line figures, photos, optional tile wall | Hairlines with inner top highlights, bento, blueprint grid |
| Which sections appear | Type scale, two-tone heads, 168 to 224px section padding |

## Scope
Marketing and landing pages only. There is no dashboard mode yet.

## Contents
- `SKILL.md`: brand brief, workflow, page recipes, rules, checklist
- `assets/`: CSS foundation, JS runtime (procedural light and line figures), homepage template
- `references/`: measured design rules, section patterns
- `scripts/build.py`: inlines the assets into a page
- `scripts/render_check.mjs`: opens a page at 1440 and 390px and fails on overflow, script errors, missing fonts or empty light (needs Playwright)
- Fonts load from Google Fonts: Inter, Geist Mono, JetBrains Mono (all open source)

## Disclaimer
Not affiliated with or endorsed by Raycast. This skill describes a visual direction in original code; it contains no Raycast logos, copy, images or font files. Use it to make your own brand look great, not to imitate Raycast.

License: MIT.

# Measured design rules (1440px reference)
"The accent" means the user's brand colour. Values come from computed styles and were checked against enlarged pixels.

**Essence:** near-black page; one floating glass bar; one directional grainy light at the top, echoed small at the footer; very small, light-grey keycap buttons; quiet type with two-tone headings; huge empty gaps between sections.

## Tokens
| Role | Value |
|---|---|
| Page / well / card / raised / strong line | `#07080a` / `#0c0d0f` / `#111214` / `#1b1c1e` / `#2f3031` |
| Text: primary, secondary, muted, faint | `#fff`, `#9c9c9d`, `#6a6b6c`, `#434345` |
| Hairline | white 6% (cards), 10 to 14% (windows), `#2f3031` (pricing) |
| Radii | 6 tag, 8 button and input, 12 card, 16 nav, plan and small panel, 20 panel, 26 to 30 window and bento, 99 segmented |
| Widths | 1204 page, 1110 plans, 1068 blueprint, 1020 windows and bento, 700 text and FAQ |
| Derived | `--cool` (a blue near hue 247 with the accent's chroma range; the second light in every page), `--tone-3` (accent hue + 270), `--accent-soft` (15%) |

## Type
Inter for everything; Geist Mono for prices, dates, notes and blueprint copy; JetBrains Mono for accent eyebrows.
| Role | Size / line | Weight | Tracking | Class |
|---|---|---|---|---|
| Home headline | 64/64 | 600 | -0.02em | `ng-h1 ng-h1--home` |
| Page headline | 48/58 | 600 | 0 | `ng-h1` (horizontal 80%-100%-80% white sheen) |
| Product headline | 48/50 | 500 | -0.04em | `ng-h1 ng-h1--tight` |
| Statement headline | 72/84 | 700 | 0 | `ng-h1 ng-h1--xl` |
| Section, with eyebrow | 32/38 | 500 | -0.025em | `ng-h2` |
| Closing panel | 36/40 | 600 to 700 | 0 | `ng-h2 ng-h2--bold` |
| Two-tone section head | 24/29 | 500 | 0.2px | `ng-duo` |
| Two-tone small head | 20/24 | 500 | 0.2px | `ng-lead` |
| Sub copy | 18/27 | 400 | 0.2px | `ng-sub`, white 50% |
| Body / small | 16/25.6, 14/21 | 500 | 0.2px | `ng-body`, `ng-small` |
| Eyebrow | 12/16 | 500 | 0.12em, caps | `ng-eyebrow` |

Two-tone heads: line one white, line two `#9c9c9d` (24px) or `#6a6b6c` (20px, add `ng-lead--dim`), same size and weight. Sentence case, full stop allowed.

## Components (fine detail)
- **Nav:** fixed, 16px from top, 76px high, 137deg translucent gradient, 20px blur, 1px 6% border, a 15% white inner line at the top, soft black shadow. Links 14/500 `#9c9c9d`, 32px apart. Art shows through it, blurred.
- **Light keycap button:** 36px high, `#e6e6e6`, text `#2f3031`, r8, padding 8x12. Pure white 1px line at the top, 20% black line at the bottom, a 2px dark moat around it, then a 14px faint white halo. Never filled with the accent.
- **Glass button:** transparent, 3% to 10% white vertical gradient, 1px 25% white ring, darker bottom line.
- **Feature tag:** 26px, r6, `#1b1c1e`, 16px coloured icon square and 14/500 white label.
- **Segmented control:** 62px pill; selected item has a radial light from its top edge (`#5a5a5a` to `#1a1a1a`). Small version inside plans: 40px, flat 9% white.
- **Card:** 137deg `#111214` to `#0c0d0f`, 6% border, 10% white inner top line, r12, padding 30x32, 24px gaps.
- **Panel:** 138deg `#1a1a1b` 70% to black 70%, r20, very faint grey outer haze; 36px icon tile and 16/600 title.
- **Bento cell:** 2% white fill, 8% ring, r30, 24px padding, 30px gaps. Title 16/500, text 15/22 at 40% white. Visual fades out at its bottom.
- **App window:** r26, 12% inner ring, traffic lights, 280px sidebar tinted by the accent, selected row 10% white.
- **Bezel:** two nested hairline frames 8px apart (r20 and r13), menu bar, dim light behind one floating window, dock below.
- **Pricing:** three joined columns in one r16 frame; the middle plan is lighter (`#222326` to `#151619`) and 16px taller at both ends. Price 64/600, unit and billing line in mono 14. One light button (middle), the others glass.
- **Compare table:** hairline cells in `#1b1c1e`, 70px rows, centred values, bare white tick or 6px grey dot; 8px solid band between groups.
- **FAQ:** 700px wide, 102px rows, 16/600 questions, dividers fading at both ends, chevron at right.
- **Tinted card:** 360px wide, r20, whole card washed in one derived tone, one visual.
- **Blueprint:** 3 x 356px hairline grid whose lines run past the frame and fade, 17px dot field in figure cells, `FIG_01` labels, isometric line art with one lit part in `--cool`, mono copy.
- **Footer:** 200px above it empty; the page's light form stands on its top hairline and bleeds faintly below it; six 14px columns, 37px row step; newsletter row.

## Light art (`canvas.ng-art`)
**Material, the same in every form:** light on near-black with one razor-sharp lit edge; a hot core just behind it; a stippled grain falloff to black on the other side; a thin cool fringe where the light dies; uneven brightness along its length.
**Form, different per brand:** `arcs`, `bloom`, `ribbons`, `aperture`, `columns`, set on `<html data-light data-seed>` and chosen with the table in SKILL.md.
**Place:** `data-art="hero"` (homepage, 853px tall, leaves the headline area dark), `top` (inner pages, under the nav, gone by 325px), `foot` (stands on the footer line), `fill` (inside cards and windows). Mid-page light uses `ng-art--mid` with `fill`; the bezel uses `ng-art--low`. A single canvas may set its own `data-seed`, never another form. `data-tone="mono|cool"` changes the light colour. Text never sits on a hard art edge.
The reference uses slanted parallel bars. This skill leaves them out on purpose.

## Rhythm
Homepage heads 20px, inner pages 24px. Section padding 168px top and bottom on inner pages, 224px on the homepage; paddings stack, giving about 336 and 450px of black. Head to content 64 to 90px. Nothing separates sections except space.

## Motion
150ms colour fades on hover; one slow orbiting light on the announcement chip; tabs swap instantly. No scroll reveals that hide content.

## At 390px
Nav 60px with logo and button only; headlines 40 to 48px; one column; section padding 96px; windows lose their sidebar; tables scroll inside `ng-scroll`; footer two columns.

# Design

## Direction

- **Product.** Booking, records and reporting software for small clinics in Egypt, built and operated by one person.
- **Character.** Calm, exact, a little warm.
- **World.** Paper and ink: clinic files, printed prescriptions, the reception desk at nine in the morning.
- **Moments.** The reception screen in the hero, a coded Arabic queue with one row being examined right now.
- **Signature.** A small dot and a mono status line, `running daily · El-Manashi branch`, used in the hero eyebrow, the section note and every project card. It is the same line the reception screen uses for its live row.

Richness goes into the screen. Everything else stays quiet.

## Tokens

Light is warm paper. Dark is the same ramp inverted: warm ink surfaces, paper text, the same teal.

| Role | Light | Dark |
| --- | --- | --- |
| Page | `#f7f4ee` | `#161513` |
| Card | `#fdfbf7` | `#1c1a18` |
| Raised | `#efe9df` | `#262421` |
| Panel behind the screen | `#e8ede8` | `#1f2523` |
| Text | `#1f1b16` | `#efe9de` |
| Secondary text | `#5e554a` | `#aaa398` |
| Muted text | `#6e6559` | `#8a847a` |
| Accent | `#0b5f57` | `#6fc7ba` |
| Primary button | `#0b5f57` with `#f8f6f1` | `#12796e` with `#f7f4ee` |
| Hairline | ink at 10% | paper at 10% |

Measured contrast: accent on paper 6.9, button text 7.0, dark accent on the page 9.2, dark button text 4.8, muted text above 4.9 in both themes. Do not ship a pair below 4.5.

## Type

- Interface: IBM Plex Sans, weights 400, 500, 600.
- Figures, dates and status lines: IBM Plex Mono, `tabular-nums`.
- Inside the Arabic screen: IBM Plex Sans Arabic.
- Sizes: hero 56 desktop / 44 tablet / 36 phone, section titles 34 / 28, body 15 to 16, meta 12 to 13.
- Sentence case everywhere. No uppercase tracked labels, no italic, no negative tracking below 40px, no weight above 600.

## Spacing, radius, motion

- 4px grid. Sections 96 top and bottom on desktop, 64 tablet, 48 phone. Cards 24 padding, 16 gap.
- Radii: controls 8 to 9, cards 12, panel 20 with a 12 inner. Never a pill.
- One easing curve, `cubic-bezier(0.22, 1, 0.36, 1)`, 150ms for colour and border, one 480ms entrance on the hero. No loops, no bounce, no animated layout properties. `prefers-reduced-motion` turns all of it off.

## Rules

- No hue gradients, gradient text, glows, coloured shadows or blobs. Depth comes from surface steps and hairlines.
- One accent, used on the primary button, the live dots, links and the row being examined. Nowhere else.
- Icons: line only, 16px, 1.5 stroke, one set. No emoji anywhere.
- The hero is an asymmetric split: text left, product panel right. One primary action and one secondary.
- The Arabic screen is a real RTL component: `dir="rtl"`, `lang="ar"`, logical properties, one digit system, `<bdi>` around times, zero letter spacing on Arabic, line height 1.7.
- Sections keep their order: hero, About, Experience, Projects, Contact.

## Breakpoints

| Width | Layout |
| --- | --- |
| 1100 and below | Hero stacks, About goes single column, tools in two columns. |
| 860 and below | Project cards go single column, experience rows stack. |
| 720 and below | Nav becomes a second row of links, buttons full width, panel padding 12. |

Every change must be checked at 390, 768 and 1600 in both themes before it ships.

## Link preview

`og-image.jpg` is a 1200x630 render of the live hero. If the hero changes, re-render it: screenshot the page at 1600x840, scale to 1200x630, save as JPEG at quality 88.

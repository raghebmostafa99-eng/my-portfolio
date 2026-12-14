# Working in this repository

Rules for any agent or assistant making changes here.

## Before changing anything

1. Read `docs/DESIGN.md` and `docs/CONTENT.md`. They are the source of truth for how the page looks and what it says.
2. Read `docs/SECURITY.md` before adding a link, an image, a script or a section.
3. Open the live page and look at it. Judge what people see, not only the code.

## One change at a time

- Ragheb works one track at a time. Make the change he asked for, show it, and stop. Do not bundle a redesign into a bug fix.
- Anything visual gets a render before it goes live: 390, 768 and 1600, in both themes, as images he can look at.
- Never deploy a mockup. A mockup lives outside the repository until he says go.

## Content rules

- Never invent a fact, a number, a client, a metric or a testimonial.
- No doctor names, no patient names, no clinic staff names. The reception screen is a mock and stays a mock.
- No repository links or live URLs for the two clinic systems: their front ends carry Supabase keys.
- The experience dates match his CV. Do not change one without the other.
- English copy is plain and specific. No hype words, no exclamation marks, no greeting headlines.

## Code rules

- Two files carry the site: `index.html` and `style.css`. Keep it that way unless he asks for something that needs more.
- Style through the tokens at the top of `style.css`. No inline colours, no new hues, no second accent.
- The two dark blocks, the `prefers-color-scheme` media query and the `[data-theme="dark"]` attribute block, must stay identical.
- Keep the theme script small and in place: it applies a stored choice before paint, and the toggle updates `aria-label` and `aria-pressed`.
- Respect `prefers-reduced-motion`. Transition colour, background, border, opacity and transform only.
- Arabic stays real RTL: `dir="rtl"`, `lang="ar"`, logical properties, `<bdi>` around times and numbers.

## Checking a change

- Render the page at 390, 768 and 1600, light and dark, and look at the images before reporting.
- For the dark theme, check the automatic path, not only the toggle.
- After deploying, fetch the live HTML and CSS and compare them with the committed files. Report the commit hash with the live URL.
- Say what is placeholder and what is real. If a card has no screenshot, say so.

## Where the open questions live

- No real project screenshots yet. The cards are text-only until Ragheb sends them.
- No CV file in the repository, so the hero's second action is "Email me" rather than "Download CV".
- Doctor names are excluded by his instruction and stay excluded.

## Attribution

The design method follows unslop by Damir Sokolovsky (https://x.com/heydamir), CC BY 4.0. Keep the credit in `README.md` if the method is reused.

# ragheb-mostafa-portfolio

The one-page portfolio of Ragheb Mostafa, a single static HTML file and a single stylesheet, served by Vercel from `main`.

Live: https://my-portfolio-lake-five-42.vercel.app/

## What is on the page

1. Hero. One sentence about what he builds, two actions, and a coded Arabic reception screen that shows a real clinic queue.
2. About. What he builds and runs, the call-center years, the stack, and a short tools list.
3. Experience. Three roles with dates, newest first.
4. Projects. Six systems, in a fixed order, each with one quiet status line.
5. Contact. WhatsApp, email, phone, LinkedIn, location.

## Files

| File | What it is |
| --- | --- |
| `index.html` | All markup and copy. The only file to edit for content. |
| `style.css` | Every style, both themes, all breakpoints. Tokens at the top. |
| `profile.jpg` | Portrait, kept for reuse. Not currently on the page. |
| `og-image.jpg` | 1200x630 link preview, rendered from the live hero. |
| `favicon.svg`, `apple-touch-icon.png` | Icons. |
| `docs/` | Design, content, security and agent rules. |

## Editing

- Content lives in `index.html`. Styling lives in `style.css`. There is no build step, no framework and no dependency to install.
- Colours, type, spacing and radii are CSS custom properties at the top of `style.css`. Change them there, never inline.
- Read `docs/DESIGN.md` before changing anything visual and `docs/CONTENT.md` before changing any words.
- Read `docs/SECURITY.md` before adding a link, an image, or a new section.

## Themes

Two designed themes. Light is warm paper, dark is the same ramp inverted.

- Automatic: `@media (prefers-color-scheme: dark)`.
- Manual: the toggle in the header sets `data-theme` on `<html>` and stores the choice in `localStorage` under `theme`.
- The inline script in `<head>` applies a stored choice before paint, so there is no flash of the wrong theme.
- Both dark blocks, the media query and the `[data-theme="dark"]` attribute, must stay identical. If you change one, change the other.

## Local preview

```
python3 -m http.server 8000
```

Then open http://localhost:8000/. Opening `index.html` directly also works.

## Deploy

Push to `main`. Vercel serves the files as they are; nothing is built.

After every push, check the live page, not only the repository: fetch the live HTML and compare it with the file you committed, then look at 390, 768 and 1600 in both themes. A push is not a deploy until the live bytes match.

## Attribution

The design method follows unslop by Damir Sokolovsky (https://x.com/heydamir), CC BY 4.0. The palette, type and layout here are this site's own; the pass structure and the direction format come from that work.

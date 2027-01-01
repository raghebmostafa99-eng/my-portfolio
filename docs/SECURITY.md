# Security

This repository is public and serves a static site backed by Supabase (`ragheb-portfolio`). The only key in the site is the Supabase publishable (anon) key, which is designed to be public; Row Level Security allows public reads and owner-only writes. There is no service-role key, password or other secret in this repository.

## Secrets

- Never commit a key, token, password, connection string or `.env` file. Nothing here needs one.
- The two clinic systems are not linked from this site because their front ends carry Supabase keys. Keep it that way: no repository links, no deployed clinic URLs, no screenshots showing the browser bar.
- GitHub access is protected with two-factor authentication. Credentials live in the password manager, never in a note, a commit or a file in this repository.

## Data

- Project showcase images in `assets/projects/` are designed mock screens. Every name in them is invented, and the counts are plausible, not real.
- No real patient data, appointment list, phone number or medical note may appear in this repository, in a screenshot, or in an image used for the link preview.
- If a real screenshot is added later, patient names, phone numbers and notes are replaced or blurred before it is committed.

## The page itself

- No analytics, no tracking pixels, no advertising scripts, and no third-party JavaScript. Icons are plain text glyphs; there is no icon-font or Font Awesome dependency.
- The browser stores display choices (`portfolio-theme`, `portfolio-lang`) and, after admin sign-in, the Supabase Auth session (`portfolio-admin-session-v1`) in `localStorage`. The site itself sets no cookies.
- Admin (`?admin=1`) requires Supabase Auth email/password sign-in; sign-ups are disabled and RLS/storage policies only allow writes from the owner account. Knowing the link or the publishable key only allows reading public content. Never add a service-role key to the frontend.
- External requests the page itself makes: Google Fonts, YouTube thumbnails/players on click, and Supabase (`xkqzabasatsuqprlowli.supabase.co`) for content, auth and image storage. The CSP allows `connect-src` to that Supabase origin only.
- Project videos are YouTube lite embeds. A project with videos loads only the thumbnail image from `i.ytimg.com` up front; the player itself loads from `www.youtube-nocookie.com` only after the visitor clicks Play, and plays inside the page. Video IDs are validated (exactly 11 characters) before any URL is built. See `docs/README.md` for how to add a video.
- Owner-mode drafts can additionally reference external image/video URLs or a Vimeo embed that Ragheb pastes in; those load only in that browser's draft. That is why the CSP allows `img-src`/`media-src` over `https:` and frames from `player.vimeo.com`, while scripts stay locked to this site.
- All outbound links that open a new tab use `rel="noopener noreferrer"` with `target="_blank"`. That includes LinkedIn, WhatsApp, the YouTube channel (Ragheb Systems, https://www.youtube.com/@RaghebSystems) and project links.
- Contact details on the page are deliberately public. Do not add a home address, a national ID, a date of birth or a family member's number.

## Response headers

- `vercel.json` sets a Content-Security-Policy plus `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN` and a restrictive `Permissions-Policy` (camera/microphone/geolocation/payment/USB off; autoplay/fullscreen/picture-in-picture allowed only for the YouTube/Vimeo players).
- The CSP allows scripts only from this site, plus the small inline theme/language script in `index.html` by its SHA-256 hash. If that inline script ever changes, recompute the hash in `vercel.json` or the theme will flash before paint.
- Before adding any new external origin (font, image host, embed), add it to the CSP deliberately and test both languages and both themes; do not widen `script-src`.

## Deploying

- Changes go on a branch and open a pull request; Vercel builds a preview deployment for the PR. Ragheb approves the preview before anything merges to `main`, and Vercel serves `main` as production.
- After a merge, fetch the live HTML/CSS/JS and compare them with the committed files, and check the live response headers. A push that has not propagated is not a deploy.
- Never paste a credential, a verification code or a private URL into a commit message, an issue or a screenshot.

## Reporting a problem

Anything that looks wrong, exposed or unexpected: tell Ragheb directly, by WhatsApp or email from the contact section. Do not open a public issue with details of a live vulnerability.

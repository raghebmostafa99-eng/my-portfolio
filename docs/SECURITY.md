# Security

This repository is public and serves a static site. There is no server, no database, no form endpoint and no secret of any kind in it.

## Secrets

- Never commit a key, token, password, connection string or `.env` file. Nothing here needs one.
- The two clinic systems are not linked from this site because their front ends carry Supabase keys. Keep it that way: no repository links, no deployed clinic URLs, no screenshots showing the browser bar.
- GitHub access is protected with two-factor authentication. Credentials live in the password manager, never in a note, a commit or a file in this repository.

## Data

- The reception screen in the hero is a mock. Every name in it is invented, and the counts are plausible, not real.
- No real patient data, appointment list, phone number or medical note may appear in this repository, in a screenshot, or in an image used for the link preview.
- If a real screenshot is added later, patient names, phone numbers and notes are replaced or blurred before it is committed.

## The page itself

- No analytics, no tracking pixels, no advertising scripts.
- The only thing stored in the browser is the theme choice, in `localStorage` under `theme`. No cookies are set.
- The only external requests are Google Fonts, for IBM Plex Sans, IBM Plex Sans Arabic and IBM Plex Mono.
- All outbound links use `rel="noopener"` with `target="_blank"` where they open a new tab.
- Contact details on the page are deliberately public. Do not add a home address, a national ID, a date of birth or a family member's number.

## Deploying

- Changes go to `main`, and Vercel serves them directly. There is no staging branch, so the live page is the only environment: check the renders before pushing.
- After a push, fetch the live HTML and CSS and compare them byte for byte with the committed files. A push that has not propagated is not a deploy.
- Never paste a credential, a verification code or a private URL into a commit message, an issue or a screenshot.

## Reporting a problem

Anything that looks wrong, exposed or unexpected: tell Ragheb directly, by WhatsApp or email from the contact section. Do not open a public issue with details of a live vulnerability.

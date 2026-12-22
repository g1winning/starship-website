# Starship — launch runbook

Hosting: GitHub Pages from the `main` branch of `g1winning/starship-website`.
Draft address: https://g1winning.github.io/starship-website/
Live address after launch: https://www.starship.com.au/

## Branches

| Branch | What it holds |
|---|---|
| `main` | The draft currently served on the github.io address |
| `launch-prep` | Everything in `main` plus the launch preparation (22 Dec 2026). Still marked not-for-search-engines. Safe to merge to `main` at any time |
| `go-live` | `launch-prep` plus the three go-live switches below. Merge to `main` only at the moment of launch |

## What `go-live` changes

1. Removes the `noindex` tag from every page.
2. Replaces `robots.txt` so search engines and AI crawlers are allowed, and points them at `sitemap.xml`.
3. Adds `CNAME` containing `www.starship.com.au`, which tells GitHub Pages to serve the site on that domain.
   From that moment the github.io draft address redirects to www.starship.com.au.

## Go-live order

1. Geoffrey approves the draft.
2. Back up the WordPress site (full export + uploads). Once DNS moves, WordPress is no longer reachable on the domain.
3. Merge `go-live` into `main`.
4. At the domain registrar / DNS host for starship.com.au set:
   - `www`  CNAME  `g1winning.github.io`
   - apex `starship.com.au`  A  `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Leave all MX and TXT (email) records untouched.
5. In the GitHub repo: Settings → Pages → confirm custom domain `www.starship.com.au`, wait for the certificate, tick "Enforce HTTPS".
6. Submit the contact form once from the live domain and click the FormSubmit activation email sent to info@starship.com.au.
7. In Google Search Console submit https://www.starship.com.au/sitemap.xml. The old site verified by meta tag; re-verify by DNS record.

## Still open

- Google Calendar appointment URL (contact page shows call / enquiry buttons until supplied; the swap is marked in `contact.html`).
- The old site has about 1,930 blog posts (`/we-love/…`, `/our-articles/…`). They are not migrated. `/we-love/` and `/our-articles/` index addresses redirect; individual posts will show the 404 page.
- 13 scan-only articles, "Never Meet the Brief" chapters, Geoffrey's approval of dated-reference edits, sub-headings and dates (see `CHANGES-DEC-2026.md`).
- Work-card one-liners were corrected against the case studies on 22 Dec 2026 and need a read by Geoffrey.

# Starship — website rebuild

Static rebuild of starship.com.au. Plain HTML, CSS and vanilla JS. No build step, no dependencies.

**Status: review only. Not deployed anywhere.**

## Pages

| File | Live equivalent |
|---|---|
| `index.html` | `/` |
| `our-work.html` | `/our-work/` |
| `team.html` | `/team/` |
| `services.html` | `/services/` |
| `contact.html` | `/contact/` |
| `articles.html` + `articles/` | new — see `CHANGES-DEC-2026.md` |

## Run it locally

```
cd starship-website && python3 -m http.server 8000
```

Then open http://localhost:8000

## Before go-live

1. Delete every `.review-note` block (currently in `team.html` and `our-work.html`).
2. Paste the real Google Calendar appointment URL into the commented-out iframe in `contact.html`.
3. Submit the contact form once and click the FormSubmit confirmation email sent to info@starship.com.au.
4. Read `CHANGES-APPLIED.md` and answer the open questions.

## Structure

```
assets/
  css/style.css     design tokens + all styling
  js/main.js        hero carousel, work filters, scroll reveal, contact form
  img/hero/         the three hero mocks
  img/work/         26 portfolio images
  img/brand/        logo, wordmark, book cover
```

Brand red: `#e11e26`. Headings: Archivo. Body: Space Grotesk.

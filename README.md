# Starship — website rebuild

Static rebuild of starship.com.au. Plain HTML, CSS and vanilla JS. No build step, no dependencies.

**Status: launch-ready draft. See `LAUNCH.md` for the go-live steps.**

## Pages

| File | Live equivalent |
|---|---|
| `index.html` | `/` |
| `our-work.html` | `/our-work/` |
| `team.html` | `/team/` |
| `services.html` | `/services/` |
| `contact.html` | `/contact/` |
| `articles.html` + `articles/` | new — see `CHANGES-DEC-2026.md` |
| `portfolio/<client>/` | `/portfolio/<client>/` — 26 case studies, same addresses as the old site |
| `our-work/`, `team/`, `services/`, `contact/` and others | redirects from old WordPress addresses |

## Run it locally

```
cd starship-website && python3 -m http.server 8000
```

Then open http://localhost:8000

## Before go-live

See `LAUNCH.md`.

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

# Starship — Changes Applied

Source of instructions: `Starship Website Changes.docx`
Source of content: the live WordPress site at https://www.starship.com.au/ (scraped 11 Aug 2026)
Build: static HTML/CSS/JS, no framework, no build step.

**Nothing here is deployed.** The repo is private and there is no GitHub Pages, no DNS change, no
WordPress edit. Review first, then decide on go-live.

---

## Instruction-by-instruction

| # | Instruction (from the doc) | Status | Where |
|---|---|---|---|
| 1 | Spaceman / dog-with-unicorn / floating-pig images get a transition — pan or zoom | ✅ Done | `index.html` hero; three separate Ken Burns keyframe sets in `style.css` (`kenburns`, `kenburns-pan`, `kenburns-out`) plus a 1.2s cross-fade. Slide 1 zooms in, slide 2 pans sideways, slide 3 zooms out. |
| 2 | Work images must have NO transitions — the bouncing looks tacky | ✅ Done | `.work-card` and `.case-card` carry no `transform`, no `transition`, and are excluded from the `.reveal` scroll animation. Explicit comment in the CSS so it doesn't get re-added. |
| 3 | "we like user-first approaches to problem solving" → "We believe strongly in first principles – never stick your toes in when you can ride a pig…" | ✅ Done | `index.html`, Big Ideas section. Used as the H2. |
| 4 | Move "Get our latest book" below "Big Ideas that connect emotionally", above "Your brands need less cookie-cutter…" | ✅ Done | `index.html` section order: Hero → Big Ideas → **Book** → Manifesto → Work → Clients → Let's talk. |
| 5 | Halve the size of the red type on the left — hard to read | ✅ Done | `.statement-red` now `clamp(1.1rem, 1.7vw, 1.35rem)`, roughly half the live display size. |
| 6 | Restructure the "Your brands" block into separate statements | ✅ Done | `index.html` manifesto, three separate blocks: (a) "Every market we enter, we change. It's as non-negotiable as breathing." (b) "Your brands need less cookie-cutter & more bespoke — or you're wasting your life and pissing away your budgets." + "In most Insta and FB ads all look the same." (c) "Dumber copies dumb. Don't be dumb in the first place. Be very different. Scare yourself. It works." |
| 7 | Replace the bad "Our Work" opening image | ⚠️ Partial | The offending banner has been **removed entirely** rather than swapped — no replacement asset was supplied. `our-work.html` now opens with a typographic page head. See open question 3. |
| 8 | Remove half the Peerick ads/branding; remove "Two Nurses" and "The Mang" | ✅ Done | `our-work.html`: Peerick reduced to a single entry; Two Nurses and The Mang deleted from the grid. |
| 9 | Halve the Team copy; add the supplied replacement paragraph | ✅ Done | `team.html`. Intro cut from ~450 words to ~120. Creative Teams and Media Teams sections roughly halved. The supplied paragraph is reproduced **verbatim** and carries an on-page review note. |
| 10 | Add Luca Brew as "AI Wrangler and Digital Head" | ✅ Done (bio drafted) | `team.html`. Two-paragraph bio written from scratch — needs Luca's sign-off. See open question 5. |
| 11 | Services: "this must be the place" → "We're not in Kansas any more Toto" | ✅ Done | `services.html` page eyebrow. See open question 2 — the original phrase doesn't appear in the live page HTML. |
| 12 | Services: add AI-driven search emphasis to the media paragraph | ✅ Done | `services.html` item 05. "From the traditional bigs of TV, search, print and radio, through to **AI-driven search and AI-driven campaigns**…" plus a supporting paragraph. |
| 13 | Contact: remove "We're working from home today. Stay safe out there" | ✅ Done | `contact.html`. Gone. |
| 14 | Home: remove the whole "Stalk Us" / Twitter feed / "Follow on Instagram" section | ✅ Done | `index.html`. Section deleted; social links live in the footer only. |
| 15 | "Let's talk – please book a free 20 minute session here" + Google Calendar link + Name / Company / Title / Phone / Email / Subject questions | ⚠️ Placeholder | `contact.html#book`. Section, copy and form are built. Enquiry form is live via FormSubmit to info@starship.com.au. Calendar iframe is commented out pending the real URL. See open question 1. |

---

## Open questions — need your answer

1. **Google Calendar booking URL.** The booking block is built and clearly flagged, but the iframe is
   commented out. Send the appointment-schedule URL (the `https://calendar.google.com/calendar/appointments/schedules/...`
   one) and it's a two-line change.

2. **"This must be the place".** That phrase does not appear anywhere in the live `services` page HTML —
   nor does "user-first approaches to problem solving" appear on the live home page. Both may be baked
   into an image, or live in a page-builder block that isn't rendering, or belong to an older version of
   the site. The Toto line has been placed as the Services page kicker, which is where it reads best. Tell
   me if it belongs somewhere else.

3. **"Our Work" opening image.** Removed, not replaced — I'm not guessing at a replacement. Options:
   (a) send the crew-filming shot you have in mind, (b) let me promote one of the existing portfolio
   images to hero, or (c) leave it typographic as it is now, which is honestly cleaner.

4. **Peerick — "half".** The live grid shows one Peerick entry. Your note implies there were two, or that
   the Peerick work appears elsewhere too. I've kept exactly one. Confirm that's the intended halving.

5. **Luca Brew's bio.** Written from scratch — role title is exactly as specified. Needs his approval, and
   a headshot if you want one. Note that Geoffrey and Prue currently have no photos either; the live site
   doesn't expose usable portraits.

6. **Portfolio case-study pages.** The 26 work cards currently deep-link to the live WordPress portfolio
   URLs. If the static site replaces WordPress, those 26 pages need migrating — that's a separate,
   substantial piece of work. Flag if you want it scoped.

7. **Articles + News.** The live nav has an "Articles+News" item. It's been dropped from the static nav
   because there's no content strategy attached to it. Say the word and it comes back, either as a static
   listing or pointed at the existing WordPress blog.

8. **FormSubmit activation.** The enquiry form sends to `info@starship.com.au`. The **first** submission
   triggers a one-time confirmation email to that address — someone has to click the link in it (check
   spam) before any submission is delivered. Confirm `info@starship.com.au` is the right destination, or
   give me a different one.

9. **Hosting and go-live.** Nothing is deployed. Decide: GitHub Pages on a staging subdomain for review,
   Netlify, or straight replacement of the WordPress site at starship.com.au. Each has different DNS and
   rollback implications. No action taken without your explicit approval.

10. **The Team paragraph.** Used verbatim as instructed, with an on-page review note. That note is styled
    to be obvious and must be deleted before go-live — it's in `team.html` and `our-work.html`, class
    `.review-note`.

---

## Also worth knowing

- **Brand red is `#e11e26`**, sampled directly from the live site CSS. All accents use it.
- **Typography changed** to Archivo (headings) + Space Grotesk (body). The live site's fonts aren't
  licensable from a static host in the same way. Easy to swap if you have a preference.
- **26 portfolio images and the 3 hero mocks are stored locally** in `assets/img/`, not hotlinked to
  WordPress — so the site survives the WordPress instance being switched off.
- **Accessibility:** skip link, visible focus rings, 44×44px minimum touch targets, `prefers-reduced-motion`
  honoured (the hero pan/zoom stops entirely), alt text on every image, keyboard-operable nav and filters.
- The uploaded `Starship_Redesign_Prototype.html` was **not** used. It's a different site with different
  content, and none of the doc's instructions map onto it.

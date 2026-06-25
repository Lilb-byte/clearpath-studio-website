# Polish Pass — Change Log

All changes are **local only**. Nothing has been committed or pushed. Review, then deploy when ready.

---

## 1. Contact info (site-wide)

| Was | Now |
|---|---|
| `lloydbharding@gmail.com` | `clearpathsstudios@gmail.com` |
| `(555) 000-0000` | `066 235 0133` |
| `tel:5550000000` | `tel:+27662350133` |
| `Your City, ST` | `Sandton, Johannesburg` |

- Updated in the footer contact block, the contact-form placeholder, and both JS form-error messages.
- Added an HTML reminder comment above the contact form:
  `Update form notification email in Netlify dashboard: Site configuration → Forms → Notifications`.

## 2. Pricing converted USD → ZAR

| Was | Now |
|---|---|
| `$1,497 one-time` | `R1,499 once-off + R150/mo` (Starter) |
| `$99 /month` | `R299 /month` (Care Plan — pricing card + FAQ answer) |
| `$0 Hidden Fees` | `R0 Hidden Fees` (hero stat) |

> Final pricing per your latest instruction: Starter = **R1,499 once-off + R150/month**, Monthly Care Plan = **R299/month**.

No pricing existed in meta tags or JSON-LD (there is no JSON-LD block in the file), so nothing else needed changing.

## 3. Hero stats block

Replaced the awkward "0+ Sites Launched" with honest, pre-launch-appropriate figures:

| Was | Now |
|---|---|
| `0+` Sites Launched | `7` Day Turnaround |
| `7` Days to Live | `1` Fixed Price, No Surprises |
| `$0` Hidden Fees | `R0` Hidden Fees |
| `100%` Fixed Pricing | `100%` Site Ownership — Yours |

The animated counter (which ramped to 47) was removed from the first stat so it now reads a static "7".

## 4. Portfolio — localized + disclaimer

Renamed the four example projects to SA businesses:

| Was | Now |
|---|---|
| Martinez Roofing Co. | **Bongani Roofing & Waterproofing** — Contractor · Local Sandton service |
| Kingston Barbershop | **The Cutting Room Sandton** — Barber · Online booking + price list |
| Clean Sweep Cleaning | **Sparkle Home Cleaning JHB** — Cleaning service · Quote requests in one click |
| Rivera Auto Repair | **Mzansi Auto Care** — Auto shop · Service booking & gallery |

Added an italic disclaimer above the grid:
*"\*Example projects illustrating the style and result we deliver.\*"*

## 5. Testimonials — realistic SA names + disclaimer

| Avatar | Name | Title |
|---|---|---|
| SM | Sipho Mokoena | Owner, Mokoena Plumbing — Sandton |
| AN | Anika Naidoo | Owner, The Cutting Room Sandton |
| JV | Johan van der Merwe | Owner, JVDM Auto Repairs — Edenvale |

Quote copy was left unchanged. Avatar initials updated to match. Added disclaimer above the grid:
*"\*Illustrative quotes representing the value our service delivers.\*"*

## 6. Portfolio screenshots (the highlight)

Instead of AI-generated mock images, four **real, fully-styled mockup websites** were built and screenshotted at retina resolution.

- New `mockups/` directory with one complete single-page site per business, each with a distinct visual identity:
  - `bongani-roofing.html` — navy + safety-orange, trades-trustworthy, "Get a Free Quote"
  - `cutting-room.html` — moody dark + gold, premium barbershop, "Book Online"
  - `sparkle-cleaning.html` — bright teal + white, friendly, "Book a Clean" pricing tiers
  - `mzansi-auto.html` — charcoal + red, masculine, service grid, "Book a Service"
- `mockups/screenshot.js` — Playwright (headless Chromium) renders each at 1440×900 @2× device-scale, captures a full-page screenshot, and `sharp` encodes it to WebP.
- Output: `images/portfolio-1.webp` … `portfolio-4.webp` (82–124 KB each).
- The portfolio grid in `index.html` now uses real `<img>` tags (`loading="lazy"`, descriptive `alt`, `width`/`height` set) inside a **browser-chrome frame** (traffic-light dots + URL pill, rounded card, shadow, hover-lift, and a subtle hover "scroll" that pans the screenshot top→bottom).

To regenerate the screenshots after editing a mockup:
```bash
cd mockups
npm install            # first time only
npm run shoot
```

## 7. Footer cleanup

- Removed the three placeholder social links; left `<!-- Add social links when accounts are live -->`.
- Dynamic copyright year confirmed working (JS sets it from `new Date().getFullYear()`).
- Footer email / phone / location reflect the Task 1 values.

---

## QA results

Verified in a live local preview (`python3 -m http.server 3000`):

- ✅ No `$` prices remain — all show `R`.
- ✅ No `lloydbharding`, `555`, or `Your City` strings anywhere.
- ✅ All 4 portfolio WebP images load (served as `image/webp`, decode at 1600px wide).
- ✅ Hero stats read `7 / 1 / R0 / 100%` — no "Sites Launched".
- ✅ Disclaimers present above both the portfolio and testimonials grids.
- ✅ Netlify form intact: `data-netlify="true"`, hidden `form-name`, honeypot `bot-field`, and field `name` attributes all present and unchanged.
- ✅ Zero browser-console errors.

**Note on the form name:** the form is named `contact` (not `website-audit`). This is consistent across the `<form>`, the hidden `form-name` input, and the JS `fetch()` body — all three agree, so Netlify will capture submissions correctly. It was left as `contact` deliberately to avoid breaking the already-working integration.

**Note on `npx html-validate`:** the validator's strict default preset reports ~49 issues, but they are overwhelmingly the project's **existing** authoring style (self-closing void elements like `<meta/>` / `<br/>` / `<img/>`, inline `style=` attributes, and `role="list"`) that pre-date this pass and are valid HTML5. The new markup follows the same house style and introduces no new error category; the page renders cleanly.

---

## New / changed files

- `index.html` — all text, pricing, contact, stats, portfolio and testimonial changes.
- `mockups/bongani-roofing.html`, `mockups/cutting-room.html`, `mockups/sparkle-cleaning.html`, `mockups/mzansi-auto.html` — source mockup sites.
- `mockups/screenshot.js`, `mockups/package.json` — screenshot tooling.
- `images/portfolio-1.webp` … `portfolio-4.webp` — generated screenshots.
- `.gitignore` — added `node_modules/` (the Playwright/sharp install is large).
- `CHANGES.md` — this file.

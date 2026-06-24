# Clearpath Studio — Marketing Website

Single-file HTML marketing site for **Clearpath Studio**, a web design business serving local small businesses. No build step required — drag the file into Netlify and it's live.

---

## Stack

- **HTML/CSS/JS** — single `index.html`, no framework, no bundler
- **Tailwind CSS** — via CDN
- **Alpine.js** — via CDN (mobile menu, step stepper, FAQ accordion, contact form)
- **Google Fonts** — Outfit 900 (headings) + Inter (body)

---

## Sections

1. **Hero** — dark navy (`#060B18`) with animated CSS gradient blobs, Outfit 900 headline, orange CTA
2. **How It Works** — interactive 4-step stepper (Alpine.js)
3. **Packages** — Starter ($1,497) + Care Plan ($97/mo) pricing cards
4. **Why Us** — icon grid + Wix vs Clearpath comparison table
5. **Proof** — portfolio placeholders + glassmorphism testimonial cards
6. **FAQ** — accordion (Alpine.js), 7 questions
7. **Contact** — validated form with Alpine.js (name, business, email/phone, problem)
8. **Footer** — links, social placeholders, contact info

---

## Deploy to Netlify (drag & drop)

1. Go to [netlify.com](https://netlify.com) and log in
2. Drag `index.html` onto the **"Deploy manually"** drop zone
3. Done — Netlify gives you a live URL instantly

To use a custom domain, go to **Site settings → Domain management** and add yours.

---

## Netlify Forms (contact form)

The contact form is wired for Netlify Forms. Once deployed, Netlify automatically detects and processes submissions.

To receive email notifications:
1. Go to **Netlify → your site → Forms**
2. Click on the `contact` form
3. Go to **Form notifications → Add notification → Email**
4. Enter your email address

Fields submitted:
- `name` — visitor's name
- `business` — business name
- `contact` — email or phone
- `problem` — optional description of their challenge

---

## Local Preview

Requires Python 3.

```bash
python3 -m http.server 3000
```

Then open [http://localhost:3000](http://localhost:3000).

---

## Customization Checklist

Replace all placeholder content before going live:

- [ ] Headline and subheadline copy in the hero
- [ ] Package prices (`$1,497` / `$97/mo`)
- [ ] Portfolio images in the Proof section
- [ ] Testimonial names, photos, and quotes
- [ ] Phone number and email address in the footer
- [ ] Social media links in the footer
- [ ] FAQ answers to match your actual process

---

## Design System

| Token | Value |
|---|---|
| Primary orange | `#F97316` |
| Dark hero bg | `#060B18` |
| Light section bg | `#F8FAFC` |
| Heading font | Outfit 900 |
| Body font | Inter |
| Card radius | `20px` |

---

## File Structure

```
clearpath-studio-website/
├── index.html          # Entire website — edit this
├── .gitignore
└── .claude/
    └── launch.json     # Local preview server config
```

# Rebuilt Pixel

**Marketing site for Rebuilt Pixel, an AI and technology services company: AI solutions, web and app development, data and machine learning, and cloud and DevOps.**

**Live:** https://ronitjaiswal1.github.io/rebuilt-pixel/

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Hosting](https://img.shields.io/badge/hosting-GitHub%20Pages-222222?logo=github)
![License](https://img.shields.io/badge/license-MIT-blue)

| Home (desktop) | Work | Home (mobile) |
|---|---|---|
| <img src="docs/images/home.png" width="380" alt="Home page hero with an AI assistant illustration"> | <img src="docs/images/work.png" width="380" alt="Work page with case studies"> | <img src="docs/images/home-mobile.png" width="150" alt="Home page on a phone"> |

The site sells four service lines and backs them with real proof of work: projects built by the
founder (image forensics, multilingual entity resolution, traffic computer vision, document
translation, a production university website and an Android app). Each case study keeps the
qualifier its numbers were measured under, and none is presented as client work.

---

## Features

- **Four service lines from one content file:** AI solutions, web and app development, data and ML, cloud and DevOps (`src/content/services.ts`), each with deliverables, pricing basis and links to related work.
- **Honest case studies:** `src/content/case-studies.ts` holds results *with* their caveats (synthetic benchmark, held-out data, team project), rendered on Home, Work and in Pitch mode.
- **Pricing that fits both kinds of work:** three fixed-price website plans, plus a scoping-call → fixed-quote → monthly-care model for AI, data and cloud work.
- **Contact that works with or without details:** one switch in `src/content/site.ts`. With a WhatsApp number, every call to action opens WhatsApp with a prefilled message; with only an email, it opens the visitor's email app; with neither, it goes to the contact page.
- **Serverless enquiry form:** validates in the browser and composes a message for WhatsApp or email, so the site can be fully static. Nothing is sent until the visitor presses send.
- **Pitch mode (`/pitch/?client=Name`):** a keyboard- and swipe-driven slide deck personalised with the prospect's name, with QR codes and a generated PDF of the website plans. A service worker caches it for offline meetings.
- **Website concept demo (`/demo/studio/`):** a complete small-business site in a phone or laptop frame.
- **SEO and sharing:** sitemap, canonical URLs, a social card, and JSON-LD for the organisation, services, website plans and FAQ.
- **Accessible by design:** WCAG AA colour contrast checked in code, 44 px touch targets, keyboard support and reduced-motion handling.

## Tech stack

| Area | Choice |
|---|---|
| Framework | Next.js 16 (App Router, static export) |
| UI | React 19, TypeScript, Tailwind CSS 4, design tokens in `src/styles/tokens/` |
| Motion | GSAP, Lenis smooth scrolling (disabled under reduced motion) |
| Documents | pdf-lib (plan PDF), qrcode (QR codes) |
| Quality | ESLint, TypeScript, custom contrast checker, Playwright QA scripts, Lighthouse, axe-core |
| CI and hosting | GitHub Actions → GitHub Pages |

## How it works

1. **Content is data.** All copy, services, case studies, plans, industries, FAQs and Pitch slides live in `src/content/`. Components only render it.
2. **Fully static.** `next.config.ts` sets `output: "export"` with `basePath: "/rebuilt-pixel"`; every page is prerendered to `out/`. `src/lib/base-path.ts` adds the sub-path wherever Next.js doesn't (plain links, iframes, the service worker, the manifest and PDF font fetches).
3. **Contact channel.** `src/lib/contact.ts` picks WhatsApp, email or the contact page from `site.ts`. `WhatsAppButton` (alias `ContactButton`), the enquiry form, QR codes and the PDF all follow it.
4. **Offline Pitch mode.** `public/sw.js` works out its base path from its own scope and pre-caches Pitch mode, the work page and the demo.
5. **Deploy.** `.github/workflows/deploy-pages.yml` runs lint, type-check and the contrast check, builds the static export and publishes `out/` to GitHub Pages on every push to `main`.

## Project structure

```
src/
  app/            routes: (site) for the marketing site, (bare) for /pitch and /demo
  components/     layout, sections, ui, forms, pitch, demo, motion
  content/        all copy, services, case studies and prices (edit these, not the components)
  lib/            contact channel, base path, metadata, structured data, PDF, QR, validation
  styles/tokens/  colour, type, space and motion tokens
public/sw.js      service worker (offline Pitch mode)
public/og/        social card
scripts/          contrast check, Playwright QA, screenshots, Lighthouse, icon and social-card sources
docs/             research, design system, decisions, launch guide, to-do list
```

## Installation

Requires Node.js 20.9 or newer (tested with Node.js 22).

```bash
git clone https://github.com/Ronitjaiswal1/rebuilt-pixel.git
cd rebuilt-pixel
npm install
npm run dev                    # http://localhost:3000/rebuilt-pixel
```

Static build (output in `out/`):

```bash
npm run build
```

To host at a domain root instead (for example a custom domain), build with `NEXT_PUBLIC_BASE_PATH=` (empty)
and `NEXT_PUBLIC_SITE_URL=https://your-domain`.

## Usage

- **Set contact details:** fill in `whatsappNumber` and/or `email` in `src/content/site.ts`. The buttons, form, QR codes and PDF switch over automatically.
- **Change services, prices or copy:** edit the files in `src/content/`.
- **Add a case study:** add an entry to `src/content/case-studies.ts`, including its caveat.
- **Run a sales meeting:** open `/pitch/?client=Kesar Foods`. Arrow keys, Space, Home and End move; F toggles full screen.
- **See the design system:** open `/styleguide/` (hidden from search engines).

## Quality checks

```bash
npm run check            # ESLint + TypeScript + WCAG colour-contrast check
npm run build            # static export
```

Both run in GitHub Actions on every push. The Playwright and Lighthouse scripts in `scripts/` predate the
move to a static, AI-services site and need updating before their numbers are quoted again.

## Future work

- Add a WhatsApp number or email, a LinkedIn link and a founder photo (tracked in [docs/TODO.md](docs/TODO.md)).
- Replace founder projects with client case studies as they launch, with permission.
- Point a custom domain at GitHub Pages.
- Update the Playwright QA suite for the static enquiry flow and re-run Lighthouse.

## Author

**Ronit Jaiswal**

## License

The source code is released under the [MIT License](LICENSE). The Rebuilt Pixel name and logo are not
covered by the license. Photographs are used under the terms listed on the `/credits` page.

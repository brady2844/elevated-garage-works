# Elevated Garage Works

Frame build for the Elevated Garage Works marketing site — auto detailing, ceramic coatings, paint correction, PPF, window tinting, vinyl wraps, and boat detailing in Elberta, AL.

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- Google Fonts: **Anton** (display) + **Inter** (body)

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Build

```bash
npm run build
npm start
```

## Structure

```
app/
  page.tsx            Home (hero video, services, PPF, benefits, before/after, CTA)
  about/              About page
  services/           Long-form services page (anchored by slug)
  gallery/            Recent-work grid
  reviews/            Testimonials
  blog/               Blog index (placeholder posts)
  contact/            Booking form
components/
  Nav, Footer, HeroVideo, ServicesGrid, PPFShowcase,
  BenefitsGrid, BeforeAfter, CTA, PageHeader
lib/
  site.ts             Brand, contact, hours, services, benefits — single source of truth
public/
  hero.mov            Corvette detailing screen recording
  logo.jpg            Brand mark
  corvette.jpg        Hero / service tile
  boat-before.jpg     Before/after slider input
  boat-after.jpg      Before/after slider input
  ppf.jpg             PPF showcase diagram
  worker.jpg          About / paint correction tile
```

## Brand tokens

Defined in `tailwind.config.ts`:

| Token | Hex | Use |
|---|---|---|
| `ink` | `#0a0a0a` | Page background |
| `ink-deep` | `#000000` | Section background |
| `ink-soft` | `#141414` | Card background |
| `ink-line` | `#1f1f1f` | Borders |
| `bone` | `#f5f5f5` | Body text |
| `bone-dim` | `#a8a8a8` | Muted text |
| `neon` | `#9EFF00` | Primary accent |
| `skyline` | `#1f6feb` | Secondary accent |

## Notable bits to polish in Claude Design

- **Hero video** — autoplays muted/looped from `/public/hero.mov`. Add an `.mp4` encode for broader browser support.
- **Service cards** — hover lift + shine sweep + image zoom. Tweakable in `components/ServicesGrid.tsx` and `app/globals.css`.
- **PPF showcase** — uses `animate-ppf-reveal` (a clip-path sweep) on first paint plus a hover shine. Drop a real PPF demo image (or per-layer PNGs) over `/public/ppf.jpg` to layer up.
- **Before/After slider** — interactive gel-coat restoration on `BeforeAfter.tsx`. Drag the handle.
- **Skyline stripe** — neon→blue gradient pulled from the logo's city silhouette (`.skyline-stripe`).

## TODO before launch

- [ ] Real photography for each service card (placeholders use existing assets).
- [ ] Re-encode `hero.mov` to `hero.mp4` (H.264) and add the `<source>` tag (already wired).
- [ ] Wire Calendly into `/contact`.
- [ ] Connect form action (Resend / Formspree / etc.).
- [ ] Real Google reviews + embed.
- [ ] First three blog posts.
- [ ] Update social hrefs in `lib/site.ts`.
- [ ] Verify business phone number (Mississippi area code on Google listing — may need updating).

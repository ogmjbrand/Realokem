# Realokem

Marketing and onboarding website for **Realokem**, an investment platform.

Built mobile-first with Next.js (App Router), React, TypeScript, Tailwind CSS v4
and Framer Motion.

---

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script | Does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint (`next/core-web-vitals` + TypeScript rules) |
| `npm run typecheck` | `tsc --noEmit` |

---

## The one rule that shaped this build

Realokem is a financial platform, so **nothing that only Realokem can verify has
been invented** — no licence numbers, assets under management, investor counts,
countries served, profit percentages, client testimonials, banking partners,
awards or security certifications.

Where a fact is missing, the site renders a visibly marked empty slot instead of
a plausible-sounding number. Those slots are typed as `Placeholder<T>` (i.e.
`null`) in `src/content/site.ts`, and every one of them is catalogued in
[`PLACEHOLDERS.md`](./PLACEHOLDERS.md) for the client to fill in.

Illustrative interface data (the dashboard preview, the analytics charts) lives
in `src/content/demo.ts` and every surface that renders it is labelled
*"Demonstration interface — sample data"*.

---

## Structure

```
src/
  app/
    layout.tsx              root layout, fonts, metadata, skip link
    page.tsx                home — composes the 13 sections + JSON-LD
    about/  contact/  get-started/  login/
    legal/[slug]/           terms · privacy · risk disclosure · compliance
    not-found.tsx  sitemap.ts  robots.ts  icon.svg  opengraph-image.tsx
    globals.css             the design system (tokens + utilities)
  components/
    brand/                  wordmark and mark
    sections/               Navbar, Hero, TrustBar, About,
                            InvestmentOpportunities, WhyRealokem, HowItWorks,
                            InvestmentPlans, DashboardPreview, Performance,
                            Security, Testimonials, FAQ, FinalCTA, Footer
    forms/                  FormShell + register / login / contact forms
    ui/                     Button, Field, Reveal, Placeholder, PageHero,
                            SectionHeading, MarketIcon, charts
  content/
    site.ts                 all copy and commercial terms
    demo.ts                 demonstration data only
    legal.ts                legal document drafts
  lib/                      cx, formatters, motion variants
```

## Design system

Defined once in `src/app/globals.css` under `@theme`, and deliberately narrow:
one ink scale, one paper scale, one emerald, one brass accent.

- **Palette** — the four colours of the Realokem logo: near-black ink (the
  ground the mark sits on), teal, orange and gold. Teal carries interaction —
  buttons, links, active states, the "up" signal. Gold carries brand
  identity — the wordmark, the hero accent word, the featured plan badge.
  Orange is the third band, used in the brand rule and market accents.
  Keeping those roles apart is what stops a multi-accent palette reading as
  accidental.
- **The palette is sampled from the logo file**, not estimated: ground
  `#080808`, teal `#14635d`, orange `#f96505`, gold `#eabc44` / `#cc8b2b`.
  All 40 text pairs validate against those values.
- **The mark is the real artwork** with its neutral black ground keyed to
  alpha, so it sits on any dark field without a visible plate. The keying
  tests luminance *and* saturation, because the monogram's own navy segments
  are dark but coloured and must survive. The wordmark beside it stays as
  type so it holds up at every size and carries the tagline.
- **Brand device** — `BrandRule` / `BrandSeam` reduce the mark's four-band
  banding to a rule. It sits under every section eyebrow and along the seams
  between fields, so the page keeps referring to the logo without repeating
  it.
- **Type** — Inter for UI and data, Instrument Serif for display. Display sizes
  are fluid `clamp()` values that never overflow a 320px viewport.
- **Geometry** — radii top out at 12px. No pill cards.
- **Two muted greys.** `ink-350` is for dark grounds, `ink-400` for light ones.
  No single grey clears 4.5:1 against both near-black and near-white, so using
  the wrong one fails contrast. Same reason for `signal-up-ink` /
  `signal-down-ink`, which are the light-ground siblings of the signal colours.
- **Motion** — short distances, sub-500ms, `once: true` scroll reveals.
  `Reveal` renders a plain element when the visitor prefers reduced motion, and
  `globals.css` neutralises transitions as a second line of defence.

Charts are hand-built SVG (`components/ui/charts.tsx`) rather than a charting
dependency: smaller bundle, marks consistent with the rest of the system, and
exact responsive behaviour. Each carries a text alternative.

## Media

`public/media/` holds the hero background video and one section still.

The hero video is decorative: `BackgroundVideo` renders the poster first,
fetches the file at low priority, pauses it when the hero scrolls out of
view, and skips playback entirely for `prefers-reduced-motion` or
`navigator.connection.saveData` — those visitors keep the poster, which is a
graded frame of the same footage.

The source clip was 720x1280 H.264 with an audio track. It ships as 540x960,
audio stripped, colour-graded toward the brand palette, and mirrored into a
palindrome so the 6s push-in loops back out without a cut: 754 KB for 12s.
VP9/WebM was tried and came out larger at equal quality, so the mp4 is the
only source.

Two scrims sit over the video. They are not decoration — the footage has
bright highlights and hero text must clear its contrast target over every
frame. Measured worst case across the loop is 14.7:1 against the 4.5:1
requirement, at both 390px and 1440px. If the video or the scrim opacities
change, re-measure rather than eyeballing it.

## Imagery

`public/media/` holds the market card headers, the About visual, the
testimonial stand-ins and a set of section textures, all graded through the
same pass so they read as one set rather than assorted stock.

The textures (`tex-*.jpg`, `cta-backdrop.jpg`) sit behind dark sections at
4–10% opacity via `SectionTexture`. At that level a photograph reads as grain
and depth rather than as a picture, which is the only way stock imagery
belongs under body copy without competing with it. All of it is decorative:
empty alt, aria-hidden, never load-bearing.

Card and About images are real content and carry descriptive alt text.

See PLACEHOLDERS.md — this imagery needs a licence check before launch.

## Interaction patterns

Two patterns carry the page beyond a static scroll, both taken from motion
references and rebuilt in the site's own visual language rather than copied:

**Pinned sequence** (`HowItWorks`). On `lg` and up a sticky plate holds the
current step while the four steps scroll past and take focus in turn. Nothing
is scroll-jacked — the pin is plain `position: sticky` and the active index
comes from an IntersectionObserver, so the page scrolls at its normal speed,
keyboard and find-in-page still work, and it degrades to an ordinary ordered
list on small screens and under reduced motion.

**Snap carousel** (`SnapCarousel`, used by `InvestmentOpportunities`). Below
`sm` the markets become one-per-swipe cards. Scrolling is native CSS
scroll-snap, and the dots are real buttons, so the carousel is operable
without a touchscreen. From `sm` up the same cards lay out as the grid.

## Responsive behaviour

Built mobile-first and verified at 320 / 360 / 375 / 390 / 414 px, tablet,
laptop and large desktop.

- `body` uses `overflow-x: clip` (not `hidden`) — `hidden` makes the body a
  scroll container and silently breaks `position: sticky` in descendants.
- Wide data blocks scroll inside their own container via `.scroll-x-contained`,
  never the page. Their grid ancestors carry `min-w-0`, because grid items
  default to `min-width: auto` and would otherwise be stretched to the table's
  min-content width — which inflates the layout viewport on phones.

## Accessibility

Semantic landmarks, a skip link, one `h1` per page with no heading-level skips,
labelled form controls with inline errors and an `aria-live` summary, an
accordion wired with `aria-expanded` / `aria-controls`, visible focus rings,
touch targets at 44px or larger, and no text below 11px.

All foreground/background pairs used for text meet WCAG AA (4.5:1; 3:1 for
non-text). The palette is small and fixed, so the pairs are verifiable directly
from the tokens in `globals.css`.

## SEO

Per-page titles and descriptions, Open Graph and Twitter cards, a generated OG
image (`opengraph-image.tsx`, built from the live brand tokens), `sitemap.ts`,
`robots.ts` (which excludes `/login`), and JSON-LD limited to what the site
actually states — Organization, WebSite and the published FAQ. No ratings,
founding date or address are emitted, because none have been verified.

## Forms

`/get-started`, `/login` and `/contact` validate on the client and then say
plainly that nothing has been sent, because no submission endpoint exists yet.
To connect them, replace the `onSubmit` handler in
`src/components/forms/FormShell.tsx` and remove the pending notice.

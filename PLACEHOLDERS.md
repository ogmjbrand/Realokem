# Placeholders — what Realokem still needs to supply

## 0a. Funding & introductions

`src/content/deals.ts` → `funding.processing` and `referral.rate` are `null`
and render as marked slots. Both are commercial terms only Realokem can set:
the processing window for funding and withdrawals, and the rate and eligibility
of the introduction programme.

## 0. BLOCKING — figures and assets in the new investment content

`src/content/deals.ts` carries the numbers from the brief: ₦48.2B capital
deployed, 126 assets, 18 markets, 14.8% average target yield, and the per-deal
economics (asset value, target IRR, equity multiple, hold, funded %).

**None of these have been verified by this build.** They are rendered as
supplied, with every projection labelled a target and carrying its
disclaimer. Before launch each must be checked against the underlying deal
documents and the SPV records, because they are the figures an investor will
rely on.

Also outstanding for this content:

- **Property photography.** The deal records currently reuse the generic
  stock images from the Pinterest set — a smart-home composite is standing in
  for a Lekki waterfront development. Real photography or renders per asset
  are needed; this is the most visible content gap on the page.
- **A vector logo.** The supplied artwork is a 1254px raster, now used for
  the mark, the favicon and the sign-in field. A vector (SVG/AI) would render
  sharper at every size and cut ~170KB from the mark. Worth requesting from
  whoever produced the logo.


This site was built under a strict rule: **nothing that only Realokem can verify
has been invented.** No licence numbers, no assets under management, no investor
counts, no countries served, no profit percentages, no client testimonials, no
banking partners, no awards, no security certifications.

Where a fact is missing, the site shows a visibly marked empty slot rather than a
plausible-sounding number. Every one of those slots is listed below.

Almost all of them are filled in by editing two files:

- `src/content/site.ts` — copy, contact details, plans, testimonials
- `src/content/legal.ts` — the four legal documents

---

## 1. Company identity

| Field | File | Current value |
|---|---|---|
| Registered entity name | `site.ts` → `site.legalName` | `null` — shown as a placeholder chip in the footer copyright line |
| Canonical domain | `site.ts` → `site.url` | `https://www.realokem.com` — change if the live domain differs, it drives canonical URLs, the sitemap and OG tags |
| Founded / company facts | `src/app/about/page.tsx` → "Company details" panel | "To be supplied by Realokem" |

## 2. Contact details

All in `site.ts` → `contact`. Each is `null` and renders as a dashed placeholder
in the footer and on `/contact`.

- `email` — support email address
- `phone` — support phone number (used for the `tel:` link)
- `address` — array of address lines
- `hours` — support hours
- `social[]` — LinkedIn, X and Instagram URLs. Delete any network Realokem does
  not use rather than leaving it empty.

## 3. Investment plans

`site.ts` → `plans`. Three structures are defined (Foundation, Core, Private).
For each, the following are `null` and render as marked "to be confirmed" slots:

- `minimum` — minimum investment
- `maximum` — maximum investment, if one applies
- `duration` — term
- `expectedReturn` — **only** populate this with a return figure Realokem can
  legally document. Leave it `null` otherwise.
- `fees` — fee schedule

`conditions[]` is already filled with structural terms; adjust to match the real
products.

> The plan section carries a permanent risk notice
> (`plansMeta.riskNotice`). Do not remove it. Do not replace any of these fields
> with language such as "guaranteed profit", "risk-free", "guaranteed daily
> income" or "guaranteed returns" unless Realokem holds legal verification
> supporting the claim.

## 4. Regulatory status

`site.ts` → `security.regulatory` is `null`. The security section and the
compliance page both state explicitly that no registration is displayed because
none has been supplied.

Once Realokem holds a verifiable authorisation, set:

```ts
regulatory: { authority: "…", reference: "…" }
```

It will then render in the security section, and `src/content/legal.ts` →
`compliance` should be updated to match.

## 5a. Supplied imagery — licence check required

Every image in `public/media/` (except the hero video frames) came from the
supplied Pinterest set. Provenance and licensing are unknown, so each one
needs clearing — or replacing — before launch:

- `market-*.jpg` — the seven market card headers
- `about-growth.jpg` — the About visual
- `tex-*.jpg`, `cta-backdrop.jpg` — low-opacity section textures
- `avatar-1..3.jpg` — testimonial stand-in portraits

The stand-in portraits carry a second problem beyond licensing: they are
photographs of real-looking people presented beside testimonial slots. Each
card states "Stand-in portrait — not a Realokem client" for exactly that
reason. Replace them together with the quotes, or drop them.

One supplied image was excluded outright: it showed a competitor's branding
and an account balance. The avatar cropped from it (`avatar-3.jpg`) is framed
to keep that screen out of shot — do not re-crop it wider.

## 5. Testimonials

`site.ts` → `testimonials`. Three slots, all `null`, each rendered with an
"Awaiting client quote" badge and an explanation that Realokem does not write
testimonials on clients' behalf.

Fill `quote`, `name` and `location` only with material a real client has
consented in writing to have published.

## 6. Legal documents

`src/content/legal.ts` holds structural drafts of the terms & conditions,
privacy policy, risk disclosure and compliance pages. Each page renders a
"Draft for legal review" banner at the top.

Realokem's legal counsel must complete these before launch — in particular:

- governing law, jurisdiction and dispute resolution (terms §10)
- limitations of liability (terms §8)
- data controller identity, lawful bases, processors, transfers and retention
  periods (privacy §1, §3, §4, §5)
- the applicable AML/sanctions framework (compliance §3)
- conflicts-of-interest policy (compliance §4)
- the complaints procedure and escalation route (compliance §6)

Remove the review banner by deleting the `legalNoteForCounsel` block in
`src/app/legal/[slug]/page.tsx` once the documents are approved.

## 7. Forms

`/get-started`, `/login` and `/contact` validate on the client and then state
plainly that no data has been sent, because no submission endpoint exists yet.

To connect them, replace the `onSubmit` handler in
`src/components/forms/FormShell.tsx` with a real submission, and remove the
"Details captured on this device only" notice.

## 8. Demonstration data

`src/content/demo.ts` powers the dashboard preview and the analytics section.
It is synthetic, and every surface that renders it is labelled
*"Demonstration interface — sample data"*.

**If it is replaced with real figures, the labels must stay accurate.** Never
present sample numbers as a Realokem performance record.

## 9. Markets offered

`site.ts` → `opportunities` lists seven markets. The section states that market
availability is confirmed by Realokem at account opening. Remove any market
Realokem does not actually offer — the grid closes up automatically, and the
last card widens to fill the row.

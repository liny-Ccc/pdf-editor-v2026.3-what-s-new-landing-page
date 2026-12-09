# Foxit IDP landing page: developer handoff

Production URL: **https://www.foxit.com/intelligent-document-processing/**
Route in this repo: `/intelligent-document-processing` (`src/routes/intelligent-document-processing.tsx`)

## Run locally

```sh
bun install        # or npm i
bun run dev        # http://localhost:8080/intelligent-document-processing
bun test src/components   # unit tests for animation timing, form schema, content
bun run build
```

Stack: React 19, TanStack Start/Router, Vite, Tailwind v4 (global tokens in `src/styles.css`). The page itself is plain CSS scoped under `.idp-page` / `.idp-v2`, so it can be ported to another stack without Tailwind.

## Where things live

| Path | Purpose |
| --- | --- |
| `src/routes/intelligent-document-processing.tsx` | SEO head (title, description, OG, canonical), stylesheet order, FAQPage JSON-LD |
| `src/components/idp-poc-v2/Page.tsx` | Page composition: hero, benefits, demo steps, process, use cases, FAQ, form, closing CTA |
| `src/components/idp-poc-v2/content-v2.ts` | Most page copy for the v2 sections |
| `src/components/idp-poc/content.ts` | FAQ rows (also feed the JSON-LD) and process steps |
| `src/components/idp-poc/ui.tsx` | Shared Heading / Eyebrow / RequestCta primitives |
| `src/components/idp-poc/VideoOverview.tsx` | Video modal (Radix Dialog, YouTube ID `7k4Ud7jD6IM`, nocookie embed) |
| `src/components/idp-poc/form-schema.ts` + `idp-poc-v2/DemoForm.tsx` | Request form fields and Zod validation |
| `src/components/idp-poc-v2/Hero*.tsx`, `hero-*.ts` | Code-native hero animation (desktop + compact scenes, timeline, pause toggle) |
| `src/components/idp-poc-v2/Process*.tsx`, `process-*.ts` | "From Demo to Proof of Concept" animation; steps are clickable to jump |
| `src/components/idp-poc-v2/UseCase*.tsx`, `use-case-*.ts` | "Your use case, in focus" scenes |
| `src/components/idp-poc-v2/assets/` | Logos and images used by the page |
| CSS load order | `idp-poc.css`, `video-overview.css`, `typography.css`, `idp-poc-v2.css` (+ section CSS imported by components) |

## Before go-live (web team)

1. **Form submission is not connected.** The form validates in the browser only and sends nothing. Wire it to the Foxit lead system (Marketo/Salesforce etc.) and remove the preview notice from `form-schema.ts`.
2. **Canonical** is set to the production URL with trailing slash. Make sure the server serves that exact URL (redirect the non-slash version).
3. **Sitemap**: `/intelligent-document-processing/` is listed in `src/routes/sitemap[.]xml.ts`; add it to foxit.com's real sitemap if this app isn't serving it.
4. **Accessibility**: all animations respect `prefers-reduced-motion` and have a visible pause control; keep both.
5. `/` in this repo is an internal review index (noindex) and is not part of the production page.

Copy rules: no "beta", no em dashes, no invented statistics, do not split features into "available now / later".

# HEIC Converter — Project Plan

**Project:** A focused HEIC-to-anything image converter website, modeled after FreeConvert's HEIC tool but covering every useful output format.

**Status:** Draft — awaiting approval before design phase.

---

## 1. Product Definition

### What it is
A single-purpose web tool that converts HEIC/HEIF files into other image formats. Clean, fast, privacy-respecting. No account required. All conversion happens client-side (or server-side with immediate deletion).

### Target formats (one dedicated page per conversion)

| Route | Conversion |
|---|---|
| `/heic-to-jpg` | HEIC → JPG (primary, highest traffic) |
| `/heic-to-png` | HEIC → PNG |
| `/heic-to-webp` | HEIC → WebP |
| `/heic-to-pdf` | HEIC → PDF |
| `/heic-to-gif` | HEIC → GIF |
| `/heic-to-bmp` | HEIC → BMP |
| `/heic-to-tiff` | HEIC → TIFF |
| `/heic-to-svg` | HEIC → SVG (traced/vectorized) |
| `/heic-to-avif` | HEIC → AVIF |
| `/heic-to-ico` | HEIC → ICO |

Each page is a standalone converter with its own SEO metadata, structured data, and educational content — not a single page with a dropdown.

### Core user flow
1. Land on a conversion page (e.g. `/heic-to-jpg`)
2. Drag-and-drop or click to upload one or more HEIC files
3. (Optional) Adjust quality/size settings
4. Click "Convert"
5. Download individual files or a ZIP for batch

### Key differentiators vs. FreeConvert
- **HEIC-only focus** — deeper content, better SEO for this niche
- **Client-side conversion** when possible (privacy selling point, lower server costs)
- **No account walls or upload limits** on reasonable usage
- **Faster** — no queue, no waiting for server round-trips on small files
- **Clean, modern UI** — no ad clutter

---

## 2. Tech Stack

Aligned with the Tool Project Checklist:

| Layer | Choice | Rationale |
|---|---|---|
| Framework | **Next.js 15** (App Router, TypeScript) | SSR/SSG, great SEO, per-page metadata |
| Styling | **Tailwind CSS v4** + dark mode | Fast iteration, consistent design |
| Hosting | **Vercel Pro** ($20/mo) | Auto-deploy from GitHub, edge functions, SSL |
| DNS/CDN | **Cloudflare** (DNS-only initially) | DDoS protection, fast DNS, future CDN option |
| Conversion engine | **libheif-js / heic2any** (client-side) | WASM-based, runs in browser, no server needed for most formats |
| Server fallback | **Next.js API routes + Sharp** | For formats that can't be done client-side (e.g. TIFF, PDF) |
| i18n | **next-intl** | Locale routing, hreflang, SEO alternates |
| Analytics | **GA4 + Microsoft Clarity** | Traffic + heatmaps/session recordings |
| Monitoring | **UptimeRobot** (free) | Uptime alerts |

### Client-side vs. Server-side conversion decision

| Format | Client-side? | Notes |
|---|---|---|
| JPG, PNG, WebP, BMP, GIF, AVIF | Yes | heic2any + Canvas API |
| PDF | Hybrid | Client-side with jsPDF for single images; server for multi-page |
| TIFF | Server | Limited browser support for TIFF encoding |
| SVG | Server | Requires image tracing (potrace or similar) |
| ICO | Server | Requires specific multi-resolution encoding |

---

## 3. Information Architecture

```
/                           → Homepage (hub page linking all converters)
/heic-to-jpg                → Converter page (one per format)
/heic-to-png
/heic-to-[format]           → ... (all 10 formats)
/about                      → About / privacy / how it works
/blog                       → Optional: SEO content hub
/blog/what-is-heic          → Educational articles
/sitemap.xml                → Auto-generated
/robots.txt                 → Auto-generated
/llms.txt                   → AI crawler summary
```

### Homepage structure
- Hero with a "universal" converter (upload HEIC, pick output format)
- Grid of all conversion tools as cards (link to dedicated pages)
- Brief explainer: what is HEIC, why convert
- Trust signals (privacy, no signup, free)

### Converter page structure (each format page)
- H1: "HEIC to [FORMAT] Converter — Free & Online"
- Upload/convert widget (above the fold)
- Quality/settings controls
- Feature highlights (3 cards: Easy, High Quality, Secure)
- "How to convert HEIC to [FORMAT]" — step-by-step with visuals
- FAQ section (4–6 questions, JSON-LD FAQPage schema)
- Related converters (internal links to other format pages)
- ~300+ words of unique body content per page

---

## 4. SEO Strategy

Derived from the SEO Checklist — baked into the codebase, not bolted on.

### Per-page metadata (via `generateMetadata`)
- `<title>`: "HEIC to JPG Converter — Free Online | [Brand]" (50–60 chars)
- `<meta description>`: Unique, 140–160 chars, keyword-forward
- `<link rel="canonical">`: Self-referential on every page
- Open Graph + Twitter Card tags
- `<html lang>` matching page language

### Structured data (JSON-LD)
- `WebSite` + `SearchAction` on homepage
- `BreadcrumbList` on every page
- `FAQPage` on every converter page
- `Organization` sitewide

### Sitemap & indexing
- `src/app/sitemap.ts` — iterates all locales × all pages
- `src/app/robots.ts` — allows `/`, disallows `/api/`, `/_next/`, references sitemap
- Transient routes (`/api/*`, download endpoints) are `noindex, nofollow`
- Submit to Google Search Console + Bing Webmaster Tools on launch day

### Content strategy
- Each converter page: 300+ words of unique educational content
- One H1, semantic H2/H3 hierarchy, keyword in H1 + first paragraph + at least one H2
- Internal linking between all converter pages (related tools section)
- No orphaned pages — every page reachable from homepage and cross-linked
- Descriptive anchor text (never "click here")
- All images have meaningful `alt` attributes

### Internationalization (Phase 2)
- Target languages: EN, ES, FR, DE, PT, JA, ZH, KO (8 initially)
- hreflang tags on every page including `x-default`
- Localized metadata, H1s, and body content (not machine-translated placeholders)

---

## 5. Infrastructure & Security

### TLS & redirects
- Apex domain resolves with valid cert (SAN includes both apex and www)
- One canonical host (e.g. `www.heicconverter.com` or `heicconvert.to`) — other 308-redirects
- HTTP → HTTPS via 308
- HSTS header on primary host
- No mixed content

### Privacy & file handling
- Client-side conversion: files never leave the browser
- Server-side fallback: files processed in memory, deleted immediately after response
- No file storage, no logging of file contents
- Privacy policy page explaining this clearly

### Cloudflare
- DNS-only mode initially (grey cloud)
- Switch to proxied after verifying no Vercel conflicts
- Scrape Shield email obfuscation disabled (causes phantom 404s)

---

## 6. Performance Targets

From both checklists — aim for 90+ PageSpeed mobile:

- **LCP** < 2.5s mobile, < 1.2s desktop
- **CLS** < 0.1
- **INP** < 200ms
- Images served as AVIF/WebP with explicit dimensions
- Route-level code splitting (WASM converter loaded only on converter pages)
- Fonts with `font-display: swap`, preloaded if above fold
- `Cache-Control`: immutable for hashed assets, short TTL for HTML
- Third-party scripts (`afterInteractive` or `lazyOnload`)
- Server components by default; client components only for interactive widget

---

## 7. Conversion Widget — UX Spec

### Upload
- Drag-and-drop zone (large, prominent)
- Click-to-browse fallback
- Accept `.heic`, `.heif` only
- Multi-file support (batch conversion)
- File size indicator + thumbnail preview after upload
- Max file size: 50MB per file, 200MB total per batch (client-side can be generous)

### Settings panel
- **JPG**: Quality slider (1–100, default 92)
- **PNG**: Compression level
- **WebP**: Quality slider + lossless toggle
- **PDF**: Page size (A4, Letter, fit-to-image)
- **Resize**: Optional width/height with aspect-ratio lock
- All settings have sensible defaults — user can convert with zero configuration

### Conversion & download
- Progress bar per file
- "Convert All" button for batch
- Individual download buttons per file
- "Download All as ZIP" for batch (using JSZip client-side)
- Files available for re-download until page is closed (no server persistence)

### Error handling
- Invalid file type → clear message + accept only HEIC/HEIF
- Corrupt file → specific error, not generic failure
- Browser doesn't support WASM → fall back to server-side with notice
- Network error on server fallback → retry with exponential backoff

---

## 8. Design Direction

To be handed to the design agent in the next phase:

- **Clean and modern** — generous whitespace, no clutter
- **Trust-forward** — privacy and security messaging prominent
- **Conversion-first** — upload widget above the fold, no scroll needed to start
- **Dark mode** from day one (class-based toggle, persisted)
- **Mobile-first** responsive layout
- **Color palette**: Cool blues/purples (tech/trust) with a warm accent for CTAs
- **Typography**: System font stack or a single variable font (Inter, Geist)
- **No ads** in v1 — monetization comes later if at all
- **Inspiration**: FreeConvert's simplicity but without the visual noise of cross-promotion

---

## 9. Development Phases

### Phase 1 — MVP (Week 1–2)
- [ ] Project scaffold (Next.js 15, Tailwind v4, TypeScript)
- [ ] Homepage with hero + converter grid
- [ ] HEIC-to-JPG converter page (fully functional, client-side)
- [ ] HEIC-to-PNG converter page
- [ ] Core upload/convert/download widget component
- [ ] SEO foundation: robots.ts, sitemap.ts, generateMetadata on all pages
- [ ] Dark mode
- [ ] Deploy to Vercel, custom domain, Cloudflare DNS
- [ ] GA4 + Clarity installed
- [ ] Google Search Console + Bing Webmaster verified, sitemap submitted

### Phase 2 — Full format coverage (Week 3)
- [ ] Remaining client-side converters: WebP, BMP, GIF, AVIF
- [ ] Server-side API routes for: TIFF, SVG, ICO, multi-page PDF
- [ ] Batch conversion + ZIP download
- [ ] Settings panels per format
- [ ] FAQ content + JSON-LD FAQPage schema on all pages
- [ ] 300+ words unique content per converter page
- [ ] llms.txt

### Phase 3 — Polish & internationalization (Week 4)
- [ ] next-intl setup + 8 language translations
- [ ] hreflang tags on all pages
- [ ] Localized metadata and content
- [ ] Performance audit (PageSpeed 90+ mobile)
- [ ] Accessibility audit (WCAG 2.1 AA)
- [ ] Cross-browser testing (Chrome, Safari, Firefox, Edge)
- [ ] Mobile device testing

### Phase 4 — Launch & monitor (Week 5)
- [ ] Pre-launch smoke test (from SEO checklist §9)
- [ ] Submit top pages for indexing in GSC
- [ ] Monitor Search Console for indexing issues
- [ ] Monitor Vercel bandwidth + function invocations
- [ ] Set up UptimeRobot
- [ ] Review Core Web Vitals after 2 weeks
- [ ] Monthly crawler audit until stable

---

## 10. File & Folder Structure

```
src/
├── app/
│   ├── layout.tsx                 # Root layout (html lang, fonts, analytics)
│   ├── page.tsx                   # Homepage
│   ├── robots.ts                  # Dynamic robots.txt
│   ├── sitemap.ts                 # Dynamic sitemap
│   ├── globals.css                # Tailwind + dark mode custom variant
│   ├── heic-to-jpg/
│   │   └── page.tsx               # JPG converter page
│   ├── heic-to-png/
│   │   └── page.tsx               # PNG converter page
│   ├── heic-to-[format]/          # ... one per format
│   │   └── page.tsx
│   ├── about/
│   │   └── page.tsx
│   └── api/
│       └── convert/
│           └── route.ts           # Server-side conversion fallback
├── components/
│   ├── ConverterWidget.tsx        # Shared upload/convert/download component
│   ├── SettingsPanel.tsx          # Per-format settings
│   ├── FilePreview.tsx            # Thumbnail + status per file
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── FormatCard.tsx             # Homepage grid cards
│   ├── FAQ.tsx                    # Expandable FAQ with JSON-LD
│   ├── RelatedTools.tsx           # Cross-links to other converters
│   └── ThemeToggle.tsx            # Dark mode switch
├── lib/
│   ├── converter.ts               # Client-side conversion logic (heic2any wrapper)
│   ├── formats.ts                 # Format definitions, settings schemas, metadata
│   └── zip.ts                     # JSZip batch download helper
├── public/
│   ├── llms.txt
│   └── og-image.png               # Default social share image
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 11. Domain Considerations

Potential domains to evaluate (check availability):

- `heicconvert.com` / `heicconverter.com`
- `heicto.com` / `heic.to`
- `convertmyheic.com`
- `heicfree.com`

Criteria: short, memorable, keyword-rich, `.com` preferred, reasonable acquisition cost.

---

## 12. Key Dependencies & Risks

| Risk | Mitigation |
|---|---|
| heic2any WASM doesn't support all HEIC variants (e.g. HEIF sequences) | Server-side fallback for edge cases |
| Apple changes HEIC encoding in future iOS | Monitor + update libheif-js dependency |
| Large files crash browser tab | Enforce file size limits, show clear messaging |
| SEO competition from FreeConvert, CloudConvert, etc. | Niche focus + deeper content + faster UX |
| Vercel bandwidth costs on popular tool | Client-side conversion keeps bandwidth minimal |
| WASM not supported in older browsers | Feature detection → server fallback with notice |

---

## 13. Success Metrics

- **Organic traffic**: 10K monthly visitors within 3 months
- **Conversion completion rate**: >80% of users who upload complete a download
- **PageSpeed score**: 90+ mobile on all pages
- **Indexing**: All pages indexed within 2 weeks of launch
- **Core Web Vitals**: All green in Search Console
- **Bounce rate**: <50% on converter pages

---

## Next Steps

Once this plan is approved:
1. **Design phase** — Hand the plan to a design agent to create wireframes and visual design for homepage + converter page template
2. **Development** — Follow Phase 1–4 timeline above
3. **Launch** — Execute pre-launch checklist, go live, monitor

---

*This plan incorporates requirements from both the SEO Checklist and the Tool Website Project Checklist provided as project references.*

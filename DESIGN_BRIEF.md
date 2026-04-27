# HEIC Converter — Design & Build Brief

**For:** New agent tasked with designing and building the website
**Reference:** `HEIC_CONVERTER_PROJECT_PLAN.md` (approved), `SEO_CHECKLIST.md`, `TOOL_PROJECT_CHECKLIST.md`
**Reference site:** https://www.freeconvert.com/heic-to-jpg

---

## What You're Building

A single-purpose website that converts HEIC/HEIF images into other formats (JPG, PNG, WebP, PDF, GIF, BMP, TIFF, SVG, AVIF, ICO). Think FreeConvert's HEIC converter, but cleaner, faster, and laser-focused on HEIC only — no other conversion types.

The site runs on **Next.js 15** (App Router, TypeScript) with **Tailwind CSS v4**, hosted on **Vercel Pro**. Most conversions happen **client-side** via heic2any/libheif-js WASM — files never leave the browser. A server-side fallback (Next.js API routes + Sharp) handles formats that can't be done in-browser (TIFF, SVG, ICO).

---

## Brand & Visual Identity

**Brand name:** TBD (domain not yet chosen — use a placeholder like "HEICConvert" throughout; make it trivially swappable via a single config constant).

**Tone:** Trustworthy, minimal, fast. This is a utility — the UI should get out of the way and let the tool do its job.

**Color palette:**
- Primary: A deep blue or indigo (trust, tech) — something like `#4F46E5` (indigo-600) or similar
- Accent/CTA: A warm contrasting color for action buttons — coral, amber, or bright green
- Neutrals: Slate grays for text and backgrounds
- Dark mode: True dark (`#0F172A` slate-900 range), not just inverted
- Keep the palette tight — 1 primary, 1 accent, 3–4 neutrals. No gradients except optionally on the hero

**Typography:**
- Use **Geist** (Vercel's font) or **Inter** as the primary typeface — both are variable fonts, load one weight file
- System font stack as fallback
- `font-display: swap` and preload the font if used above the fold
- Type scale: use Tailwind's default — don't over-customize

**Logo:** A simple wordmark is fine for v1. The brand name in the primary font, optionally with a small HEIC-related icon (e.g., a stylized image/arrow). SVG format, works on both light and dark backgrounds.

---

## Pages to Build

### Page 1: Homepage (`/`)

**Purpose:** Hub page. Lets users start a conversion immediately or navigate to a specific format page.

**Layout (top to bottom):**

1. **Header** — Logo (left), nav links (Converters dropdown, About), dark mode toggle (right). Sticky on scroll. Compact — don't waste vertical space.

2. **Hero section** — The main event. Contains:
   - H1: "Convert HEIC to Any Format — Free & Instant"
   - Subheading (1 line): "Drop your HEIC files and convert to JPG, PNG, WebP, PDF, and more. No upload — everything happens in your browser."
   - A **universal converter widget**: drag-and-drop upload zone + a format selector dropdown (defaults to JPG). This should feel like the primary reason the page exists.
   - Trust badges below the widget: "No upload to servers" · "100% free" · "No signup required" — small, understated, icon + text

3. **Format grid** — Section titled "All HEIC Converters". A responsive grid (2 cols mobile, 3 cols tablet, 5 cols desktop) of cards, one per format:
   - Each card: format icon/badge, "HEIC to JPG", short one-liner ("Best quality JPEG conversion"), link to `/heic-to-jpg`
   - Cards should feel clickable — subtle hover lift/shadow

4. **"Why Convert HEIC?" section** — 2–3 short paragraphs explaining what HEIC is, why people need to convert, and why this tool is the best option. This is SEO body text — minimum 200 words, written naturally, not keyword-stuffed.

5. **How it works** — 3-step horizontal strip: "1. Upload" → "2. Choose format" → "3. Download". Simple icons + short descriptions. This builds confidence for first-time users.

6. **Footer** — Logo, links (All Converters, About, Privacy Policy), copyright, "Built with privacy in mind" tagline. Minimal.

### Page 2: Converter page template (`/heic-to-[format]`)

Every format gets its own page using this template. The page must be built as a **reusable component** that takes a format config object — do NOT copy-paste 10 separate pages.

**Layout (top to bottom):**

1. **Header** (same as homepage)

2. **Breadcrumb** — Home > HEIC to JPG (structured data: BreadcrumbList)

3. **Converter section** (above the fold — this is critical):
   - H1: "HEIC to [FORMAT] Converter" (left-aligned, above the widget)
   - Short description paragraph (1–2 sentences, unique per format)
   - **The upload/convert widget** (full details below in Widget Spec section)
   - The widget must be visible without scrolling on a 768px viewport

4. **Feature cards** — 3 cards in a row (stack on mobile):
   - "Effortless" — Drag, drop, done. One-click conversion with no settings needed.
   - "Best Quality" — Preserves color profiles and metadata. Supports multi-image HEIC (Live Photos).
   - "Private & Secure" — Your files stay in your browser. Nothing is uploaded to any server.
   - Each card: icon, title, 2-sentence description

5. **"How to Convert HEIC to [FORMAT]"** — H2 section with 3 numbered steps:
   - Step 1: Upload your HEIC file(s) using drag-and-drop or the file browser
   - Step 2: Adjust quality settings if needed (default settings work great)
   - Step 3: Click "Convert" and download your [FORMAT] file(s)
   - Include a small visual/illustration per step if possible

6. **FAQ section** — H2 "Frequently Asked Questions", 4–6 Q&As in an accordion:
   - "How do I convert HEIC to [FORMAT]?"
   - "What is a HEIC file?"
   - "Is this converter free?"
   - "Are my files safe?"
   - "Can I convert multiple HEIC files at once?"
   - "What is [FORMAT]?"
   - Content must be unique per format (not the same FAQ on every page)
   - Emit `FAQPage` JSON-LD structured data

7. **Related converters** — H2 "Other HEIC Converters", horizontal scroll or grid of cards linking to the other format pages. This is critical for internal linking / SEO.

8. **Footer** (same as homepage)

### Page 3: About (`/about`)

Simple content page. Explain what the tool does, the privacy model (client-side conversion), that it's free, and link to all converters. No complex design needed — just clean typography.

---

## Converter Widget — Detailed Spec

This is the core component. It has 3 states:

### State 1: Empty (waiting for upload)
- Large dashed-border drop zone, minimum 300px tall on desktop, 200px on mobile
- Centered content: upload icon (cloud-arrow-up or similar), "Drag & drop HEIC files here" text, "or" divider, "Browse Files" button (secondary style)
- Accepted formats: `.heic`, `.heif` only — show this as a subtle note
- On drag-over: border becomes solid primary color, background tints slightly

### State 2: Files loaded (ready to convert)
- The drop zone shrinks or transforms into a file list
- Each file shows: thumbnail preview (decoded from HEIC), filename, file size, a remove (×) button
- **Settings panel** appears below or beside the file list:
  - JPG: quality slider (1–100, default 92) with live percentage label
  - PNG: compression toggle (default on)
  - WebP: quality slider (1–100, default 80) + lossless checkbox
  - PDF: page size dropdown (Fit to Image, A4, Letter)
  - Other formats: no settings needed (or minimal)
  - Optional resize section: width × height inputs with aspect-ratio lock toggle
  - All settings collapsed by default behind a "Settings" disclosure — zero-config conversion should be the default path
- **"Convert to [FORMAT]"** button — large, accent color, impossible to miss
- "Add more files" link/button to append to the batch

### State 3: Converting / Done
- Per-file progress bar (or spinner if progress isn't available from WASM)
- Status per file: "Converting…" → "Done ✓" → "Failed ✗" (with error message)
- Once done, each file gets a **"Download"** button (primary style)
- If batch (2+ files): a **"Download All as ZIP"** button appears prominently
- "Convert more files" link to reset back to State 1
- Files stay available for re-download until the user navigates away

### Error states
- Wrong file type dropped: toast or inline message "Only HEIC and HEIF files are supported"
- File too large (>50MB): "File exceeds the 50MB limit"
- Conversion failure: per-file error with "Try again" option
- Browser doesn't support WASM: banner at top of widget "Your browser doesn't support in-browser conversion. Files will be processed on our server and deleted immediately."

---

## Dark Mode

- Class-based toggle (`dark` class on `<html>`)
- Persisted via `localStorage`
- Respects `prefers-color-scheme` as default on first visit
- Toggle in the header: sun/moon icon, no label needed
- All components must look intentionally designed in both modes — not just "inverted"
- Tailwind's `@custom-variant dark (&:where(.dark, .dark *));` in `globals.css`

---

## Responsive Breakpoints

Follow Tailwind defaults:
- **Mobile** (<640px): Single column, full-width widget, stacked cards
- **Tablet** (640–1024px): 2-column grids, widget with side settings panel
- **Desktop** (>1024px): Max-width container (1280px), 3–5 column grids, spacious layout

The converter widget must be fully functional and comfortable to use on mobile. This is a high-mobile-traffic tool (people take HEIC photos on iPhones and need to convert them).

---

## SEO Requirements (Non-Negotiable)

These must be built into the codebase from the start, not added later. Reference `SEO_CHECKLIST.md` for the full list.

### Per page:
- `generateMetadata` in every `page.tsx` — unique `title` (50–60 chars), unique `description` (140–160 chars), canonical URL, OG/Twitter tags
- Exactly one `<h1>` per page — audit shared components to prevent doubling
- Semantic heading hierarchy (no skipping levels)
- `<html lang="en">` in root layout

### Site-wide:
- `src/app/robots.ts` — allow `/`, disallow `/api/` and `/_next/`, reference sitemap
- `src/app/sitemap.ts` — all pages with stable `lastModified` (not `new Date()` on every build)
- JSON-LD structured data: `WebSite` + `SearchAction` on homepage, `BreadcrumbList` on all pages, `FAQPage` on converter pages, `Organization` sitewide
- No trailing-slash inconsistency — pick one style and enforce it
- `public/llms.txt` for AI crawlers
- Every image: meaningful `alt` text; decorative images `alt=""`
- Internal links use descriptive anchor text
- No orphaned pages

### Performance (SEO-adjacent):
- `next/image` for all images
- Server components by default; `"use client"` only on the converter widget and theme toggle
- Route-level code splitting — WASM loaded only on converter pages
- Target 90+ mobile PageSpeed score

---

## Technical Implementation Notes

### Project scaffold
```bash
npx create-next-app@latest heic-converter -- --ts --tailwind --eslint --app --src-dir
```

### Key dependencies
```json
{
  "heic2any": "^0.0.4",
  "jszip": "^3.10.1",
  "jspdf": "^2.5.1",
  "sharp": "^0.33.0"
}
```

### File structure
```
src/
├── app/
│   ├── layout.tsx                 # Root layout: html lang, fonts, analytics, theme script
│   ├── page.tsx                   # Homepage
│   ├── robots.ts
│   ├── sitemap.ts
│   ├── globals.css
│   ├── heic-to-jpg/page.tsx       # One per format — each imports ConverterPage
│   ├── heic-to-png/page.tsx
│   ├── heic-to-webp/page.tsx
│   ├── heic-to-pdf/page.tsx
│   ├── heic-to-gif/page.tsx
│   ├── heic-to-bmp/page.tsx
│   ├── heic-to-tiff/page.tsx
│   ├── heic-to-svg/page.tsx
│   ├── heic-to-avif/page.tsx
│   ├── heic-to-ico/page.tsx
│   ├── about/page.tsx
│   └── api/convert/route.ts      # Server-side fallback
├── components/
│   ├── Header.tsx                 # Server component
│   ├── Footer.tsx                 # Server component
│   ├── ThemeToggle.tsx            # Client component
│   ├── ConverterWidget.tsx        # Client component — the main widget
│   ├── ConverterPage.tsx          # Shared template for all converter pages
│   ├── FilePreview.tsx            # Client component — per-file thumbnail + status
│   ├── SettingsPanel.tsx          # Client component — format-specific settings
│   ├── FormatCard.tsx             # Server component — homepage grid card
│   ├── FAQ.tsx                    # Server component — accordion + JSON-LD
│   ├── RelatedTools.tsx           # Server component — cross-links
│   └── HowItWorks.tsx            # Server component — 3-step strip
├── lib/
│   ├── converter.ts               # heic2any wrapper + Canvas API logic
│   ├── formats.ts                 # Format config: name, slug, description, settings schema, metadata
│   ├── zip.ts                     # JSZip helper
│   ├── seo.ts                     # Shared metadata generation helpers
│   └── constants.ts               # Brand name, domain, limits — single source of truth
└── public/
    ├── llms.txt
    └── og/                        # Per-format OG images (generate or design)
```

### Format config pattern (`lib/formats.ts`)

Every format-specific page should be driven by a single config object. Example shape:

```typescript
export interface FormatConfig {
  slug: string;             // "jpg"
  name: string;             // "JPG"
  fullName: string;         // "JPEG (Joint Photographic Experts Group)"
  mimeType: string;         // "image/jpeg"
  extension: string;        // ".jpg"
  clientSide: boolean;      // true
  description: string;      // Short description for the page
  metaTitle: string;        // SEO title
  metaDescription: string;  // SEO description
  settings: SettingDef[];   // Format-specific settings (quality slider, etc.)
  faqs: FAQ[];              // Unique FAQs for this format
  relatedFormats: string[]; // Slugs of related formats to cross-link
}
```

Each converter page (`heic-to-jpg/page.tsx`) should be ~10 lines: import the config, import the ConverterPage template, pass config as props, export generateMetadata.

### Analytics setup
- GA4 measurement ID and Clarity project ID in environment variables
- Injected in root `layout.tsx` via `<Script strategy="afterInteractive">`
- Never in `next.config.ts` or committed to code

### Dark mode initialization
To prevent flash of wrong theme, inject a tiny blocking `<script>` in `<head>` (before any rendering) that reads `localStorage` and sets the `dark` class on `<html>`. This is the one exception to "no blocking scripts."

---

## Content to Write

Each converter page needs unique content. Here's the content plan per format:

| Page | H1 | Key content angle |
|---|---|---|
| `/heic-to-jpg` | Convert HEIC to JPG — Free Online Converter | Most common conversion. Emphasize compatibility (JPG works everywhere), quality preservation, Live Photo support. |
| `/heic-to-png` | Convert HEIC to PNG — Free Online Converter | Lossless quality, transparency support, best for graphics/screenshots. |
| `/heic-to-webp` | Convert HEIC to WebP — Free Online Converter | Modern format, smaller files, web-optimized, supported by all modern browsers. |
| `/heic-to-pdf` | Convert HEIC to PDF — Free Online Converter | Great for documents, sharing, printing. Batch HEIC → multi-page PDF. |
| `/heic-to-gif` | Convert HEIC to GIF — Free Online Converter | Animated GIF from Live Photos, legacy format compatibility. |
| `/heic-to-bmp` | Convert HEIC to BMP — Free Online Converter | Uncompressed format, legacy Windows compatibility, specific software requirements. |
| `/heic-to-tiff` | Convert HEIC to TIFF — Free Online Converter | Professional/print use, lossless, wide color space support. |
| `/heic-to-svg` | Convert HEIC to SVG — Free Online Converter | Vectorized output via tracing, scalable graphics, design workflows. |
| `/heic-to-avif` | Convert HEIC to AVIF — Free Online Converter | Next-gen format, even smaller than WebP, growing browser support. |
| `/heic-to-ico` | Convert HEIC to ICO — Free Online Converter | Favicons, Windows icons, multi-resolution output. |

Each page must include 300+ words of unique body content spread across the description paragraph, feature cards, how-to steps, and FAQ answers. Do not duplicate content across pages.

---

## What NOT to Build (v1 Scope)

- No user accounts or login
- No server-side file storage
- No ads or monetization
- No i18n (English only for v1 — architecture should support it later)
- No blog section (v1 — structure should allow adding it)
- No image editing features (crop, rotate, filter) — pure conversion only
- No API for third-party developers

---

## Quality Checklist Before Delivery

Run through these before considering the build complete:

- [ ] Every page has exactly one `<h1>` and unique `<title>` + `<meta description>`
- [ ] `robots.txt` and `sitemap.xml` render correctly at their URLs
- [ ] JSON-LD validates in Google's Rich Results Test
- [ ] Dark mode works on every page with no flash
- [ ] Converter widget works end-to-end: upload HEIC → convert → download (at minimum JPG and PNG)
- [ ] Mobile layout is fully functional (test at 375px width)
- [ ] No console errors on any page
- [ ] PageSpeed Insights: 90+ performance score on mobile
- [ ] All internal links work (no 404s)
- [ ] View source on 3 pages: confirm canonical, OG tags, structured data present

---

*This brief should give you everything you need to design and build the site. When in doubt, prioritize: (1) the converter widget working perfectly, (2) SEO correctness, (3) visual polish. The tool's usefulness is what brings people — the design keeps them.*

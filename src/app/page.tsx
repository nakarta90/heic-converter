import Link from "next/link";
import { formatList } from "@/lib/formats";
import { SITE_NAME } from "@/lib/constants";

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Hero */}
      <section className="mb-16 text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Convert HEIC to Any Format
          <span className="block text-[var(--color-primary)]">Free & Instant</span>
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-[var(--muted)]">
          Drop your HEIC files and convert to JPG, PNG, WebP, PDF, and more.
          Fast, private, and no signup required. Your files are processed securely and never stored.
        </p>
        <Link
          href="/heic-to-jpg"
          className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary)] px-8 py-3.5 text-base font-medium text-white hover:bg-[var(--color-primary-hover)] transition-colors"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
          Start Converting
        </Link>
      </section>

      {/* Trust signals */}
      <section className="mb-16 flex flex-wrap items-center justify-center gap-6 text-sm text-[var(--muted)]">
        <span className="flex items-center gap-2">
          <svg className="h-4 w-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          No upload to servers
        </span>
        <span className="flex items-center gap-2">
          <svg className="h-4 w-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          100% free
        </span>
        <span className="flex items-center gap-2">
          <svg className="h-4 w-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          No signup required
        </span>
      </section>

      {/* Converter grid */}
      <section id="converters" className="mb-16">
        <h2 className="mb-8 text-center text-2xl font-bold">All HEIC Converters</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {formatList.map((format) => (
            <Link
              key={format.slug}
              href={`/heic-to-${format.slug}`}
              className="group rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-5 transition-all hover:border-[var(--color-primary)]/50 hover:shadow-md"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-bold">
                {format.name}
              </div>
              <h3 className="font-semibold group-hover:text-[var(--color-primary)] transition-colors">
                HEIC to {format.name}
              </h3>
              <p className="mt-1 text-xs text-[var(--muted)] line-clamp-2">
                {format.heroDescription}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Why convert HEIC */}
      <section className="mb-16 mx-auto max-w-3xl">
        <h2 className="mb-4 text-2xl font-bold text-center">Why Convert HEIC?</h2>
        <p className="text-[var(--muted)] leading-relaxed mb-4">
          HEIC (High Efficiency Image Container) is Apple&apos;s default photo format since iOS 11.
          While it offers excellent compression — roughly half the file size of JPEG at equivalent quality —
          it&apos;s not universally supported. Windows PCs, older Android devices, many web platforms, and
          popular applications like WordPress or Canva don&apos;t natively handle HEIC files.
        </p>
        <p className="text-[var(--muted)] leading-relaxed mb-4">
          {SITE_NAME} solves this by providing instant, free conversion from HEIC to any format you need.
          Whether you&apos;re sharing photos with family, uploading to a website, preparing images for print,
          or simply need a format that works everywhere — we&apos;ve got you covered.
        </p>
        <p className="text-[var(--muted)] leading-relaxed">
          Our converter processes your files securely and deletes them immediately after conversion.
          No account needed, no hidden limits, no watermarks. Just drag, drop, and download.
        </p>
      </section>

      {/* How it works */}
      <section className="mb-16">
        <h2 className="mb-8 text-center text-2xl font-bold">How It Works</h2>
        <div className="grid gap-8 sm:grid-cols-3">
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <h3 className="mb-2 font-semibold">1. Upload</h3>
            <p className="text-sm text-[var(--muted)]">
              Drag and drop your HEIC files or click to browse. Supports batch uploads.
            </p>
          </div>
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="mb-2 font-semibold">2. Choose Format</h3>
            <p className="text-sm text-[var(--muted)]">
              Select your target format and optionally adjust quality settings.
            </p>
          </div>
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </div>
            <h3 className="mb-2 font-semibold">3. Download</h3>
            <p className="text-sm text-[var(--muted)]">
              Click convert and download your files instantly. Batch download as ZIP available.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

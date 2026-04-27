import { FormatConfig } from "@/lib/formats";
import { SITE_URL } from "@/lib/constants";
import { generateFAQSchema, generateBreadcrumbSchema } from "@/lib/seo";
import ConverterWidget from "./ConverterWidget";
import FAQ from "./FAQ";
import RelatedTools from "./RelatedTools";

interface ConverterPageProps {
  format: FormatConfig;
}

export default function ConverterPage({ format }: ConverterPageProps) {
  const faqSchema = generateFAQSchema(format.faqs);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: `HEIC to ${format.name}`, url: `${SITE_URL}/heic-to-${format.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm text-[var(--muted)]">
          <a href="/" className="hover:text-[var(--foreground)] transition-colors">Home</a>
          <span className="mx-2">/</span>
          <span className="text-[var(--foreground)]">HEIC to {format.name}</span>
        </nav>

        {/* Hero + Widget */}
        <section className="mb-12">
          <h1 className="mb-3 text-3xl font-bold sm:text-4xl">
            HEIC to {format.name} Converter
          </h1>
          <p className="mb-6 text-[var(--muted)] max-w-2xl">{format.heroDescription}</p>
          <ConverterWidget format={format.slug} formatName={format.name} />
        </section>

        {/* Feature cards */}
        <section className="mb-12 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-5">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="mb-1 font-semibold">Effortless</h3>
            <p className="text-sm text-[var(--muted)]">
              Drag, drop, and convert. One-click conversion with sensible defaults — no configuration needed.
            </p>
          </div>
          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-5">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="mb-1 font-semibold">Best Quality</h3>
            <p className="text-sm text-[var(--muted)]">
              Preserves color profiles and metadata. Supports multi-image HEIC files including Live Photos.
            </p>
          </div>
          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-5">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="mb-1 font-semibold">Private & Secure</h3>
            <p className="text-sm text-[var(--muted)]">
              Your files are processed securely and deleted immediately after conversion. No data is stored.
            </p>
          </div>
        </section>

        {/* How to convert */}
        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold">How to Convert HEIC to {format.name}</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-sm font-bold text-white">
                1
              </span>
              <div>
                <h3 className="font-medium">Upload</h3>
                <p className="text-sm text-[var(--muted)]">
                  Drag and drop your HEIC file(s) onto the upload area, or click to browse.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-sm font-bold text-white">
                2
              </span>
              <div>
                <h3 className="font-medium">Adjust Settings</h3>
                <p className="text-sm text-[var(--muted)]">
                  Optionally tweak quality settings. The defaults work great for most use cases.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-sm font-bold text-white">
                3
              </span>
              <div>
                <h3 className="font-medium">Download</h3>
                <p className="text-sm text-[var(--muted)]">
                  Click &ldquo;Convert&rdquo; and download your {format.name} file(s) instantly.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Description / SEO content */}
        <section className="mb-12 mx-auto max-w-3xl">
          <h2 className="mb-4 text-2xl font-bold">About HEIC to {format.name} Conversion</h2>
          <p className="text-[var(--muted)] leading-relaxed">{format.description}</p>
          <p className="mt-4 text-[var(--muted)] leading-relaxed">
            HEIC (High Efficiency Image Container) is the default photo format on Apple devices since iOS 11.
            While HEIC offers excellent compression, it&apos;s not universally supported across all platforms and applications.
            Our converter makes it simple to transform your HEIC files into {format.name} ({format.fullName}) format,
            ensuring compatibility wherever you need to use your images.
          </p>
        </section>

        {/* FAQ */}
        <div className="mb-12">
          <FAQ faqs={format.faqs} />
        </div>

        {/* Related tools */}
        <RelatedTools currentSlug={format.slug} relatedSlugs={format.relatedFormats} />
      </div>
    </>
  );
}

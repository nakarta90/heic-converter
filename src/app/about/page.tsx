import { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: `About — ${SITE_NAME}`,
  description:
    "Learn how HEICConvert works, our privacy commitment, and why we built a free HEIC converter.",
  alternates: { canonical: `${SITE_URL}/about` },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="mb-6 text-3xl font-bold sm:text-4xl">About {SITE_NAME}</h1>

      <div className="space-y-6 text-[var(--muted)] leading-relaxed">
        <p>
          {SITE_NAME} is a free, fast, and privacy-respecting online tool for converting HEIC and HEIF
          image files to any common format. We built it because converting HEIC files shouldn&apos;t require
          installing software, creating accounts, or worrying about what happens to your photos.
        </p>

        <h2 className="text-xl font-semibold text-[var(--foreground)]">How It Works</h2>
        <p>
          When you upload a HEIC file, it&apos;s sent to our conversion service, processed immediately, and
          the result is returned to your browser. The original file and converted output are deleted from our
          servers the moment the conversion is complete — we never store your images.
        </p>

        <h2 className="text-xl font-semibold text-[var(--foreground)]">Privacy First</h2>
        <p>
          We take your privacy seriously. Your files are processed in isolated memory and deleted immediately
          after conversion. We don&apos;t log file contents, don&apos;t use your images for training or any other
          purpose, and don&apos;t require you to create an account. There&apos;s no tracking of what you convert.
        </p>

        <h2 className="text-xl font-semibold text-[var(--foreground)]">Supported Formats</h2>
        <p>
          We support conversion from HEIC/HEIF to: JPG, PNG, WebP, PDF, GIF, BMP, TIFF, SVG, AVIF, and ICO.
          Each format has its own dedicated converter page with format-specific settings and educational content
          to help you choose the right output for your needs.
        </p>

        <h2 className="text-xl font-semibold text-[var(--foreground)]">No Limits, No Catches</h2>
        <p>
          {SITE_NAME} is completely free to use. There are no daily conversion limits, no watermarks on your
          output files, no mandatory signups, and no premium tiers. We support files up to 50MB each and
          batch conversion of multiple files at once.
        </p>

        <h2 className="text-xl font-semibold text-[var(--foreground)]">Contact</h2>
        <p>
          Questions, feedback, or issues? Reach out at{" "}
          <a href="mailto:info@nakarta.com" className="text-[var(--color-primary)] hover:underline">
            info@nakarta.com
          </a>
        </p>
      </div>
    </div>
  );
}

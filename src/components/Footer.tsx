import Link from "next/link";
import { SITE_NAME } from "@/lib/constants";
import { formatList } from "@/lib/formats";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--card-border)] bg-[var(--card-bg)] mt-auto">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--foreground)]">
              {SITE_NAME}
            </h3>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Free online HEIC converter. Fast, private, no signup required.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--foreground)]">
              Converters
            </h3>
            <ul className="mt-2 space-y-1">
              {formatList.slice(0, 5).map((f) => (
                <li key={f.slug}>
                  <Link
                    href={`/heic-to-${f.slug}`}
                    className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
                  >
                    HEIC to {f.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--foreground)]">
              More Formats
            </h3>
            <ul className="mt-2 space-y-1">
              {formatList.slice(5).map((f) => (
                <li key={f.slug}>
                  <Link
                    href={`/heic-to-${f.slug}`}
                    className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
                  >
                    HEIC to {f.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--foreground)]">
              Links
            </h3>
            <ul className="mt-2 space-y-1">
              <li>
                <Link href="/about" className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-[var(--card-border)] pt-6 text-center text-sm text-[var(--muted)]">
          &copy; {new Date().getFullYear()} {SITE_NAME}. Built with privacy in mind.
        </div>
      </div>
    </footer>
  );
}

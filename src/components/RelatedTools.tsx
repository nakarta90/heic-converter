import Link from "next/link";
import { formats } from "@/lib/formats";

interface RelatedToolsProps {
  currentSlug: string;
  relatedSlugs: string[];
}

export default function RelatedTools({ currentSlug, relatedSlugs }: RelatedToolsProps) {
  const related = relatedSlugs
    .filter((s) => s !== currentSlug)
    .map((s) => formats[s])
    .filter(Boolean);

  return (
    <section>
      <h2 className="mb-6 text-2xl font-bold">Other HEIC Converters</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {related.map((f) => (
          <Link
            key={f.slug}
            href={`/heic-to-${f.slug}`}
            className="group rounded-xl border border-[var(--card-border)] bg-[var(--widget-bg)] p-4 transition-all hover:border-[var(--color-primary)]/50 hover:shadow-sm"
          >
            <p className="font-medium group-hover:text-[var(--color-primary)] transition-colors">
              HEIC to {f.name}
            </p>
            <p className="mt-1 text-xs text-[var(--muted)] line-clamp-2">{f.heroDescription}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

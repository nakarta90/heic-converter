import { SITE_NAME, SITE_URL } from "./constants";
import { FormatConfig } from "./formats";

export function generateConverterMetadata(format: FormatConfig) {
  const url = `${SITE_URL}/heic-to-${format.slug}`;
  return {
    title: format.metaTitle,
    description: format.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: format.metaTitle,
      description: format.metaDescription,
      url,
      siteName: SITE_NAME,
      type: "website",
    },
    twitter: {
      card: "summary_large_image" as const,
      title: format.metaTitle,
      description: format.metaDescription,
    },
  };
}

export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function generateWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "Free online HEIC converter. Convert HEIC files to JPG, PNG, WebP, PDF and more.",
  };
}

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
  };
}

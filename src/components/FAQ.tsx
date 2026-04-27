"use client";

import { useState } from "react";
import type { FAQ as FAQType } from "@/lib/formats";

interface FAQProps {
  faqs: FAQType[];
}

function FAQItem({ question, answer }: FAQType) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-[var(--card-border)] last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-4 text-left text-sm font-medium sm:text-base"
      >
        <span>{question}</span>
        <svg
          className={`ml-2 h-5 w-5 shrink-0 text-[var(--muted)] transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <p className="pb-4 text-sm leading-relaxed text-[var(--muted)]">{answer}</p>
      )}
    </div>
  );
}

export default function FAQ({ faqs }: FAQProps) {
  return (
    <section className="mx-auto max-w-3xl">
      <h2 className="mb-6 text-2xl font-bold">Frequently Asked Questions</h2>
      <div className="rounded-xl border border-[var(--card-border)] bg-[var(--widget-bg)] px-6">
        {faqs.map((faq, i) => (
          <FAQItem key={i} {...faq} />
        ))}
      </div>
    </section>
  );
}

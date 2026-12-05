import type { Metadata } from "next";
import { generalAgencyFAQs } from "@/lib/data/faq";
import { siteConfig } from "@/lib/site-config";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Logicward project scoping, pricing, ownership, delivery, security, AI automation, and support.",
  alternates: {
    canonical: `${siteConfig.url}/faq`,
  },
};

export default function FAQPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: generalAgencyFAQs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="bg-brand-surface text-brand-text">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <BreadcrumbJsonLd items={[
        { name: "Home", url: siteConfig.url },
        { name: "FAQ", url: `${siteConfig.url}/faq` },
      ]} />
      <section className="border-b border-brand-border py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex rounded-md border border-brand-border bg-brand-card px-3 py-1 text-xs font-mono uppercase tracking-wider text-brand-accent">
              Project & Agency Questions
            </span>
            <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">Frequently Asked Questions</h1>
            <p className="text-base leading-relaxed text-brand-secondary sm:text-lg">
              Clear information about engagements, technical decisions, ownership, and support.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="divide-y divide-brand-border border-y border-brand-border">
          {generalAgencyFAQs.map((faq) => (
            <details key={faq.id} className="group py-2">
              <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-4 text-left text-base font-semibold text-brand-text">
                <span>
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-brand-accent">{faq.category}</span>
                  <span className="mt-1 block">{faq.question}</span>
                </span>
              </summary>
              <p className="max-w-3xl pb-5 text-sm leading-7 text-brand-secondary">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}

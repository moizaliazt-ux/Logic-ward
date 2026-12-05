import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText, Repeat2, Wrench } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Pricing & Project Engagement Models",
  description:
    "Explore transparent custom project, managed service, and consulting engagement models from Logicward. Request a tailored quote for your requirements.",
  alternates: {
    canonical: `${siteConfig.url}/pricing`,
  },
};

export default function PricingPage() {
  const models = [
    {
      icon: <FileText className="h-5 w-5 text-brand-accent" />,
      title: "Fixed-Scope Project",
      description: "Suitable when requirements, deliverables, and acceptance criteria can be defined before implementation.",
      includes: ["Discovery and requirements review", "Written scope and proposal", "Milestone-based delivery", "Defined handover activities"],
    },
    {
      icon: <Repeat2 className="h-5 w-5 text-brand-accent" />,
      title: "Monthly Retainer",
      description: "Suitable for ongoing marketing, content, maintenance, optimization, support, or iterative product work.",
      includes: ["Agreed monthly priorities", "Capacity and reporting plan", "Prioritized service backlog", "Separate scope for major additions"],
    },
    {
      icon: <Wrench className="h-5 w-5 text-brand-accent" />,
      title: "Dedicated or Custom Engagement",
      description: "Suitable for complex software, infrastructure, transformation, or multi-disciplinary programs.",
      includes: ["Technical discovery", "Architecture and delivery planning", "Named responsibilities", "Commercial and ownership terms"],
    },
  ];

  const areas = [
    ["Custom software & ERP", "Requirements, integrations, architecture, team size, security, and support scope"],
    ["Websites & e-commerce", "Design, content, platform, integrations, commerce features, hosting, and migration needs"],
    ["Mobile applications", "Platforms, product scope, UX, APIs, device support, release, and maintenance requirements"],
    ["Digital marketing & SEO", "Channel scope, campaign volume, content needs, tracking, reporting, and engagement duration"],
    ["Graphic design & video", "Format count, revision scope, source materials, production needs, and licensing requirements"],
    ["IT support & infrastructure", "Systems count, locations, devices, support channels, monitoring, and access boundaries"],
  ];

  const faqs = [
    ["Do you publish fixed package prices?", "No. Pricing depends on requirements and scope. Logicward provides a written proposal after relevant discovery."],
    ["What should I provide for a quote?", "Share goals, current systems, target users, required integrations, deadlines, and any known technical or compliance constraints."],
    ["Can you start with an audit or consultation?", "Yes. A focused assessment or discovery engagement can help define the best next step and estimate the work required."],
  ];

  return (
    <div className="bg-brand-surface text-brand-text">
      <BreadcrumbJsonLd items={[
        { name: "Home", url: siteConfig.url },
        { name: "Pricing", url: `${siteConfig.url}/pricing` },
      ]} />

      <section className="border-b border-brand-border py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex rounded-md border border-brand-border bg-brand-card px-3 py-1 text-xs font-mono uppercase tracking-wider text-brand-accent">
              Transparent Engagement Planning
            </span>
            <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">Pricing & Project Engagement Models</h1>
            <p className="text-base leading-relaxed text-brand-secondary sm:text-lg">
              Because requirements vary by discipline and complexity, Logicward uses written scopes and tailored proposals rather than misleading standardized prices.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {models.map((model) => (
            <article key={model.title} className="rounded-2xl border border-brand-border bg-brand-card p-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-border bg-brand-surface">{model.icon}</div>
              <h2 className="mt-5 text-xl font-bold">{model.title}</h2>
              <p className="mt-3 text-sm leading-6 text-brand-secondary">{model.description}</p>
              <ul className="mt-5 space-y-3">
                {model.includes.map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-brand-secondary">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-brand-border bg-brand-background py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-wider text-brand-accent">Quote factors</p>
            <h2 className="mt-2 text-3xl font-bold">What determines project pricing</h2>
          </div>
          <div className="mt-8 divide-y divide-brand-border border-y border-brand-border">
            {areas.map(([area, factors]) => (
              <div key={area} className="grid gap-3 py-5 sm:grid-cols-[16rem_1fr] sm:gap-8">
                <h3 className="font-semibold text-brand-text">{area}</h3>
                <p className="text-sm leading-6 text-brand-secondary">{factors}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold">Pricing FAQs</h2>
        <div className="mt-6 space-y-3">
          {faqs.map(([question, answer]) => (
            <details key={question} className="rounded-xl border border-brand-border bg-brand-card px-5 py-4">
              <summary className="cursor-pointer text-sm font-semibold text-brand-text">{question}</summary>
              <p className="mt-3 text-sm leading-6 text-brand-secondary">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="border-t border-brand-border bg-brand-card py-14">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold">Request a custom quotation</h2>
            <p className="mt-2 text-sm leading-6 text-brand-secondary">Tell us what you need so we can identify the right discovery, scope, and proposal format.</p>
          </div>
          <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand-accent px-5 py-3 text-sm font-semibold text-brand-background hover:bg-brand-accent-hover">
            Discuss your project <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

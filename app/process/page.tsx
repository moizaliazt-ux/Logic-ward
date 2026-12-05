import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Our Process & Delivery Approach",
  description:
    "Understand Logicward's discovery, planning, design, implementation, quality assurance, launch, and post-launch support process.",
  alternates: {
    canonical: `${siteConfig.url}/process`,
  },
};

export default function ProcessPage() {
  const operations = [
    {
      title: "Project communication",
      text: "Stakeholders, communication channels, review cadence, meeting frequency, and escalation routes are agreed during scoping.",
    },
    {
      title: "Quality assurance",
      text: "Test plans and acceptance criteria reflect the agreed platform, integrations, risks, and operational environment.",
    },
    {
      title: "Security practices",
      text: "Access, secrets, source control, dependencies, privacy, and deployment requirements are handled according to the written project scope.",
    },
    {
      title: "Launch and deployment",
      text: "Release steps, migrations, rollback considerations, monitoring, and ownership are documented before an agreed launch.",
    },
    {
      title: "Maintenance options",
      text: "Updates, monitoring, backups, incident handling, and enhancement work can be scoped as ongoing services when required.",
    },
  ];

  return (
    <div className="bg-brand-surface text-brand-text">
      <BreadcrumbJsonLd items={[
        { name: "Home", url: siteConfig.url },
        { name: "Process", url: `${siteConfig.url}/process` },
      ]} />
      <section className="border-b border-brand-border py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex rounded-md border border-brand-border bg-brand-card px-3 py-1 text-xs font-mono uppercase tracking-wider text-brand-accent">
              Discovery to Handover
            </span>
            <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">How We Work</h1>
            <p className="text-base leading-relaxed text-brand-secondary sm:text-lg">
              A structured delivery framework keeps decisions, responsibilities, requirements, and acceptance criteria visible throughout an engagement.
            </p>
          </div>
        </div>
      </section>

      <ProcessTimeline />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-mono uppercase tracking-wider text-brand-accent">Operating standards</p>
            <h2 className="mt-2 text-3xl font-bold">Communication, quality and ownership</h2>
          </div>
          <div className="divide-y divide-brand-border border-y border-brand-border lg:col-span-8">
            {operations.map((item, index) => (
              <article key={item.title} className="grid gap-3 py-5 sm:grid-cols-[3rem_12rem_1fr] sm:gap-5">
                <span className="font-mono text-sm text-brand-accent">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="font-semibold text-brand-text">{item.title}</h3>
                <p className="text-sm leading-6 text-brand-secondary">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-brand-border bg-brand-card py-14">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold">Start with a requirements conversation</h2>
            <p className="mt-2 text-sm leading-6 text-brand-secondary">Share the current workflow, constraints, and desired outcome. We can discuss a suitable discovery and proposal process.</p>
          </div>
          <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand-accent px-5 py-3 text-sm font-semibold text-brand-background hover:bg-brand-accent-hover">
            Discuss a project <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

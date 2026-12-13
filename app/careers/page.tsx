import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, GraduationCap, Mail } from "lucide-react";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Careers & Internships",
  description:
    "Learn how to share an application or internship inquiry with Logicward. Active roles are published only when recruitment is open.",
  alternates: {
    canonical: `${siteConfig.url}/careers`,
  },
};

export default function CareersPage() {
  return (
    <div className="bg-brand-surface text-brand-text">
      <BreadcrumbJsonLd items={[
        { name: "Home", url: siteConfig.url },
        { name: "Careers", url: `${siteConfig.url}/careers` },
      ]} />

      <section className="border-b border-brand-border py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex rounded-md border border-brand-border bg-brand-card px-3 py-1 text-xs font-mono uppercase tracking-wider text-brand-accent">
              Careers & Internships
            </span>
            <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              Build practical technology with the team
            </h1>
            <p className="text-base leading-relaxed text-brand-secondary sm:text-lg">
              We do not publish active vacancies unless recruitment is confirmed. You can review our opportunities and send an unsolicited application or internship inquiry through the published contact channel.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-brand-border bg-brand-card p-7">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-border bg-brand-surface">
              <BriefcaseBusiness className="h-5 w-5 text-brand-accent" />
            </div>
            <h2 className="mt-5 text-xl font-bold">Professional opportunities</h2>
            <p className="mt-3 text-sm leading-6 text-brand-secondary">
              Applications may be considered for software engineering, design, digital marketing, infrastructure, content, and operations roles when recruitment is active.
            </p>
            <p className="mt-4 text-sm font-semibold text-brand-text">No active vacancies are currently confirmed.</p>
          </article>

          <article className="rounded-2xl border border-brand-border bg-brand-card p-7">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-border bg-brand-surface">
              <GraduationCap className="h-5 w-5 text-brand-accent" />
            </div>
            <h2 className="mt-5 text-xl font-bold">Internships</h2>
            <p className="mt-3 text-sm leading-6 text-brand-secondary">
              Internship inquiries should describe your area of interest, available duration, portfolio or GitHub profile, and the work you are seeking to learn.
            </p>
            <p className="mt-4 text-sm text-brand-secondary">
              An inquiry is not an offer or confirmation of placement.
            </p>
          </article>
        </div>
      </section>

      <section className="border-y border-brand-border bg-brand-background py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold">Application instructions</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {[
              ["1", "Introduce yourself", "Include your role preference, location, availability, and relevant experience."],
              ["2", "Share appropriate proof", "Provide a portfolio, CV, work samples, or public technical profile; do not send passwords or sensitive documents."],
              ["3", "State the opportunity", "Specify whether the inquiry is for a vacancy, internship, or general future contact."],
            ].map(([number, title, text]) => (
              <article key={number} className="rounded-xl border border-brand-border bg-brand-card p-5">
                <span className="font-mono text-sm text-brand-accent">{number}</span>
                <h3 className="mt-3 font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-brand-secondary">{text}</p>
              </article>
            ))}
          </div>
          {siteConfig.contact.email ? (
            <a
              href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent("Careers or internship inquiry")}`}
              className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand-accent px-5 py-3 text-sm font-semibold text-brand-background hover:bg-brand-accent-hover"
            >
              <Mail className="h-4 w-4" />
              Send an application inquiry
            </a>
          ) : (
            <Link
              href="/contact"
              className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand-accent px-5 py-3 text-sm font-semibold text-brand-background hover:bg-brand-accent-hover"
            >
              Open the contact page <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}

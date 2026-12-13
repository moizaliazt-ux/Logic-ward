import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import { serviceCategories } from "@/lib/data/services";
import { siteConfig } from "@/lib/site-config";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { ServiceCategoryImage } from "@/components/services/ServiceCategoryImage";

export function generateStaticParams() {
  return serviceCategories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = serviceCategories.find((item) => item.slug === slug);
  if (!category) return { title: "Service Category Not Found" };

  return {
    title: `${category.title} — Logicward Services`,
    description: category.description,
    alternates: {
      canonical: `${siteConfig.url}/services/category/${category.slug}`,
    },
  };
}

export default async function ServiceCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = serviceCategories.find((item) => item.slug === slug);
  if (!category) notFound();

  const breadcrumbs = [
    { name: "Home", url: siteConfig.url },
    { name: "Services", url: `${siteConfig.url}/services` },
    { name: category.title, url: `${siteConfig.url}/services/category/${category.slug}` },
  ];

  return (
    <div className="min-h-screen bg-brand-surface text-brand-text">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <section className="border-b border-brand-border py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-brand-muted">
            <Link href="/" className="hover:text-brand-text">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/services" className="hover:text-brand-text">Services</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-brand-text">{category.title}</span>
          </nav>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="max-w-3xl space-y-4 lg:col-span-7">
              <span className="inline-flex rounded-md border border-brand-border bg-brand-card px-3 py-1 text-xs font-mono uppercase tracking-wider text-brand-accent">
                {category.badge}
              </span>
              <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">{category.title}</h1>
              <p className="text-base leading-relaxed text-brand-secondary sm:text-lg">{category.description}</p>
            </div>
            <ServiceCategoryImage
              categoryId={category.id}
              priority
              className="aspect-video rounded-2xl border border-brand-border lg:col-span-5"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between border-b border-brand-border pb-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-brand-accent">Service directory</p>
            <h2 className="mt-1 text-2xl font-bold">{category.services.length} service areas</h2>
          </div>
          <Link href="/contact" className="hidden min-h-11 items-center rounded-lg bg-brand-accent px-4 py-2 text-sm font-semibold text-brand-background sm:inline-flex">
            Discuss a project
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
          {category.services.map((service, index) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group grid min-h-28 grid-cols-[2.5rem_1fr_auto] items-start gap-4 border-t border-brand-border py-5 transition-colors hover:bg-brand-card/60 sm:gap-5 sm:px-3"
            >
              <span className="pt-1 font-mono text-xs text-brand-muted">{String(index + 1).padStart(2, "0")}</span>
              <span>
                <span className="block text-base font-semibold leading-snug text-brand-text group-hover:text-brand-accent">{service.title}</span>
                <span className="mt-2 block text-sm leading-relaxed text-brand-secondary">{service.description}</span>
              </span>
              <ArrowRight className="mt-1 h-4 w-4 text-brand-muted transition-transform group-hover:translate-x-1 group-hover:text-brand-accent" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

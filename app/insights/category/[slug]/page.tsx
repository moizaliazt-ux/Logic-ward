import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import { articlesData, slugifyInsightLabel } from "@/lib/data/insights";
import { siteConfig } from "@/lib/site-config";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export function generateStaticParams() {
  return Array.from(new Set(articlesData.map((article) => slugifyInsightLabel(article.category))))
    .map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = articlesData.find((item) => slugifyInsightLabel(item.category) === slug);
  if (!article) return { title: "Insight Category Not Found" };
  return {
    title: `${article.category} Insights`,
    description: `Browse Logicward articles about ${article.category.toLowerCase()}.`,
    alternates: { canonical: `${siteConfig.url}/insights/category/${slug}` },
  };
}

export default async function InsightCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const categoryArticles = articlesData.filter((article) => slugifyInsightLabel(article.category) === slug);
  if (categoryArticles.length === 0) notFound();
  const category = categoryArticles[0].category;
  return (
    <div className="bg-brand-surface text-brand-text">
      <BreadcrumbJsonLd items={[
        { name: "Home", url: siteConfig.url },
        { name: "Insights", url: `${siteConfig.url}/insights` },
        { name: category, url: `${siteConfig.url}/insights/category/${slug}` },
      ]} />
      <section className="border-b border-brand-border py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-brand-muted">
            <Link href="/insights">Insights</Link><ChevronRight className="h-3 w-3" /><span>{category}</span>
          </nav>
          <h1 className="text-3xl font-bold sm:text-5xl">{category} Insights</h1>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="divide-y divide-brand-border border-y border-brand-border">
          {categoryArticles.map((article) => (
            <article key={article.slug} className="py-6">
              <Link href={`/insights/${article.slug}`} className="group block">
                <h2 className="text-xl font-semibold group-hover:text-brand-accent">{article.title}</h2>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-brand-secondary">{article.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-brand-accent">Read article <ArrowRight className="h-3.5 w-3.5" /></span>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

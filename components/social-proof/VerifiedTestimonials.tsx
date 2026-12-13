import { testimonials } from "@/lib/data/testimonials";

export function VerifiedTestimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section className="border-b border-brand-border bg-brand-surface py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-mono uppercase tracking-wider text-brand-accent">Verified feedback</p>
        <h2 className="mt-2 text-3xl font-bold text-brand-text">What clients have shared</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <blockquote key={`${testimonial.name}-${testimonial.organization}`} className="rounded-2xl border border-brand-border bg-brand-card p-6">
              <p className="text-sm leading-7 text-brand-secondary">&ldquo;{testimonial.quote}&rdquo;</p>
              <footer className="mt-5 text-xs text-brand-muted">
                <span className="block font-semibold text-brand-text">{testimonial.name}</span>
                <span>{testimonial.role}, {testimonial.organization}</span>
              </footer>
              {testimonial.sourceUrl && (
                <a href={testimonial.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-xs text-brand-accent hover:underline">
                  View source
                </a>
              )}
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

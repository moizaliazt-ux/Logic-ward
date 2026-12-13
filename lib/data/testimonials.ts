export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  organization: string;
  sourceUrl?: string;
}

// Intentionally empty until verified, attributable reviews are supplied.
export const testimonials: Testimonial[] = [];

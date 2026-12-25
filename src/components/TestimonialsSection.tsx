import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/doctorContent';

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl reveal">
          <p className="text-sm font-medium text-teal-700">
            Patient Testimonials
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
            Kind words from patients
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-body">
            Sample placeholder cards illustrating how verified patient reviews
            will appear once published.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 reveal">
          {TESTIMONIALS.map((review) => (
            <figure
              key={review.id}
              className="flex h-full flex-col justify-between rounded-2xl border border-ice-200 bg-white p-7 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div
                    className="flex items-center gap-1"
                    aria-label="Placeholder 5 out of 5 rating display"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-teal-600 text-teal-600"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote
                    className="h-5 w-5 text-ice-200"
                    aria-hidden="true"
                  />
                </div>

                <blockquote className="mt-5 text-sm leading-relaxed text-slate-body sm:text-[0.95rem]">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-7 border-t border-ice-200/80 pt-4">
                <p className="text-sm font-semibold text-navy-900">
                  {review.author}
                </p>
                <p className="mt-0.5 text-xs text-slate-muted">
                  {review.visitType}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

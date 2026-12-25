import { useState } from 'react';
import { ArrowRight, Stethoscope } from 'lucide-react';
import { DOCTOR_PROFILE } from '../data/doctorContent';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="home" className="bg-white pt-10 pb-14 lg:pt-16 lg:pb-20">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium text-teal-700 tracking-wide">
              {DOCTOR_PROFILE.shortTitle}
            </p>

            <h1 className="mt-3 font-display text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.08] tracking-tight text-navy-900">
              {DOCTOR_PROFILE.name}
            </h1>

            <p className="mt-4 font-display text-xl italic text-sky-accent sm:text-2xl">
              &ldquo;{DOCTOR_PROFILE.tagline}&rdquo;
            </p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-body sm:text-lg">
              {DOCTOR_PROFILE.welcome}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href="#appointment"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-800 hover:shadow-md"
              >
                <span>Book an Appointment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-xl border border-navy-900/20 bg-white px-6 py-3.5 text-sm font-semibold text-navy-900 whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:border-navy-900/40 hover:bg-ice-50"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* Right Portrait Column */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full overflow-hidden rounded-2xl border border-ice-200 bg-ice-50 shadow-sm aspect-[3/4] lg:aspect-auto lg:min-h-[460px]">
              {!imgError ? (
                <img
                  src={DOCTOR_PROFILE.heroImage}
                  alt={`Professional portrait of ${DOCTOR_PROFILE.name}`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-ice-100 via-white to-teal-50 p-8 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                    <Stethoscope className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-display text-lg font-semibold text-navy-900">
                    {DOCTOR_PROFILE.name}
                  </p>
                  <p className="mt-1 text-sm text-slate-muted">
                    {DOCTOR_PROFILE.shortTitle}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-width practice highlights row below split */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-ice-200 pt-8 sm:mt-14 lg:grid-cols-4">
          {DOCTOR_PROFILE.highlights.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="font-display text-2xl font-semibold text-navy-900 tabular-nums sm:text-[1.75rem]">
                {item.value}
              </p>
              <p className="text-xs font-medium text-slate-muted sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

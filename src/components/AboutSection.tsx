import { useState } from 'react';
import { Building2 } from 'lucide-react';
import { DOCTOR_PROFILE } from '../data/doctorContent';

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="bg-ice-50 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-14 reveal">
          {/* Left Photograph */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full overflow-hidden rounded-2xl border border-ice-200 bg-white shadow-sm aspect-[4/3] lg:aspect-auto lg:h-full">
              {!imgError ? (
                <img
                  src={DOCTOR_PROFILE.clinicImage}
                  alt="Calm modern medical clinic reception and waiting lounge"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-white via-ice-50 to-teal-50 p-8 text-center">
                  <Building2 className="h-10 w-10 text-teal-700" aria-hidden="true" />
                  <p className="mt-3 text-sm font-medium text-navy-900">
                    Modern Consultation Environment
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Bio & Structured Hairline Details */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium text-teal-700">About Me</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
              Thoughtful care rooted in listening and clarity
            </h2>

            <p className="mt-5 text-base leading-relaxed text-slate-body">
              {DOCTOR_PROFILE.aboutIntro}
            </p>

            <dl className="mt-8 divide-y divide-ice-200 border-t border-b border-ice-200">
              {DOCTOR_PROFILE.aboutDetails.map((detail) => (
                <div
                  key={detail.heading}
                  className="py-4 sm:grid sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="text-sm font-semibold text-navy-900 sm:col-span-5">
                    {detail.heading}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-slate-body sm:col-span-7 sm:mt-0">
                    {detail.content}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Award, Building2, GraduationCap, Stethoscope } from 'lucide-react';
import { TIMELINE } from '../data/doctorContent';

function MilestoneIcon({ id }: { id: string }) {
  const cls = 'h-4 w-4 text-teal-700';
  switch (id) {
    case 'degree':
      return <GraduationCap className={cls} aria-hidden="true" />;
    case 'specialization':
      return <Stethoscope className={cls} aria-hidden="true" />;
    case 'hospital':
      return <Building2 className={cls} aria-hidden="true" />;
    default:
      return <Award className={cls} aria-hidden="true" />;
  }
}

export function ExperienceSection() {
  return (
    <section id="experience" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl reveal">
          <p className="text-sm font-medium text-teal-700">
            Experience &amp; Qualifications
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
            Education, training, and clinical milestones
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-body">
            Structured placeholder timeline ready to be updated with verified
            degrees, residency programs, hospital positions, and certifications.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative mt-14 max-w-3xl reveal">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-5 w-px bg-ice-200 sm:left-6"
          />

          <ol className="space-y-8">
            {TIMELINE.map((item) => (
              <li key={item.id} className="relative pl-14 sm:pl-16">
                <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-ice-200 bg-teal-50 shadow-xs sm:h-12 sm:w-12">
                  <MilestoneIcon id={item.id} />
                </div>

                <div className="rounded-2xl border border-ice-200 bg-white p-6 shadow-xs transition-all duration-200 hover:border-teal-600/30 hover:shadow-md">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-muted">
                    <span className="text-teal-700">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{item.period}</span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-semibold text-navy-900">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-sm font-medium text-sky-accent">
                    {item.institution}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-body">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

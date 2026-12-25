import {
  ArrowUpRight,
  Baby,
  Bone,
  HeartPulse,
  ShieldPlus,
  Stethoscope,
} from 'lucide-react';
import { SPECIALIZATIONS, type Specialization } from '../data/doctorContent';

interface SpecializationsSectionProps {
  onSelectConsultation: (type: string) => void;
}

function SpecializationIcon({ icon }: { icon: Specialization['icon'] }) {
  const iconClass = 'h-6 w-6 text-teal-700';
  switch (icon) {
    case 'heart':
      return <HeartPulse className={iconClass} aria-hidden="true" />;
    case 'shield':
      return <ShieldPlus className={iconClass} aria-hidden="true" />;
    case 'baby':
      return <Baby className={iconClass} aria-hidden="true" />;
    case 'bone':
      return <Bone className={iconClass} aria-hidden="true" />;
    default:
      return <Stethoscope className={iconClass} aria-hidden="true" />;
  }
}

export function SpecializationsSection({
  onSelectConsultation,
}: SpecializationsSectionProps) {
  const handleBookSpecialization = (title: string) => {
    onSelectConsultation(title);
    const target = document.getElementById('appointment');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="specializations" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl reveal">
          <p className="text-sm font-medium text-teal-700">Specializations</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
            Areas of clinical focus
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-body">
            From everyday primary care to specialized screening and referrals,
            select an area below to pre-fill an appointment request.
          </p>
        </div>

        {/* 3 + 2 balanced desktop grid for 5 specializations */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6 reveal">
          {SPECIALIZATIONS.map((item, idx) => {
            const colSpan = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            return (
              <article
                key={item.id}
                className={`group flex flex-col justify-between rounded-2xl border border-ice-200 bg-white p-7 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-600/35 hover:shadow-md ${colSpan}`}
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 transition-colors duration-200 group-hover:bg-teal-100">
                    <SpecializationIcon icon={item.icon} />
                  </div>

                  <h3 className="mt-6 font-display text-xl font-semibold text-navy-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-body">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-ice-200/80 pt-4">
                  <span className="text-xs text-slate-muted">
                    {item.focusAreas}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleBookSpecialization(item.title)}
                    aria-label={`Request ${item.title} consultation`}
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-teal-700 whitespace-nowrap transition-colors hover:text-navy-900"
                  >
                    <span>Book</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

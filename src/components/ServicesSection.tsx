import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/doctorContent';

interface ServicesSectionProps {
  onSelectConsultation: (type: string) => void;
}

export function ServicesSection({ onSelectConsultation }: ServicesSectionProps) {
  const handleBookService = (serviceTitle: string) => {
    if (serviceTitle === 'General Health Checkups') {
      onSelectConsultation('General Health Checkup');
    } else if (serviceTitle === 'Preventive Healthcare') {
      onSelectConsultation('Preventive Healthcare');
    } else {
      onSelectConsultation('General Medicine');
    }
    document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="bg-ice-50 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Summary */}
          <div className="lg:col-span-4 reveal">
            <div className="lg:sticky lg:top-24">
              <p className="text-sm font-medium text-teal-700">Services</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
                Patient-centered care for every stage
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-body">
                Every appointment prioritizes unhurried conversation, clear
                diagnostic reasoning, and practical guidance you can follow with
                confidence at home.
              </p>

              <a
                href="#appointment"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-800"
              >
                <span>Schedule a Visit</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Editorial Numbered Service List */}
          <div className="lg:col-span-8 reveal">
            <ol className="divide-y divide-ice-200 border-t border-b border-ice-200">
              {SERVICES.map((service) => (
                <li
                  key={service.number}
                  className="group py-7 transition-colors duration-200"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                    <div className="flex items-start gap-5">
                      <span className="font-display text-xl font-semibold text-teal-700 tabular-nums sm:text-2xl">
                        {service.number}.
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-semibold text-navy-900 sm:text-2xl">
                          {service.title}
                        </h3>
                        <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-body sm:text-base">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-row items-center justify-between gap-4 pl-10 sm:flex-col sm:items-end sm:pl-0">
                      <span className="text-xs text-slate-muted whitespace-nowrap">
                        {service.duration}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleBookService(service.title)}
                        className="text-xs font-semibold text-teal-700 whitespace-nowrap transition-colors hover:text-navy-900"
                      >
                        Request visit →
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

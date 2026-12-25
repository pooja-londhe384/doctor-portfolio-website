import { useState } from 'react';
import {
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
} from 'lucide-react';
import { CONTACT_INFO, DOCTOR_PROFILE } from '../data/doctorContent';

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: '#contact', icon: Linkedin },
  { label: 'Instagram', href: '#contact', icon: Instagram },
  { label: 'Facebook', href: '#contact', icon: Facebook },
  { label: 'Email', href: `mailto:${CONTACT_INFO.email}`, icon: Mail },
];

export function ContactSection() {
  const [mapZoom, setMapZoom] = useState(1);

  return (
    <section id="contact" className="bg-ice-50 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl reveal">
          <p className="text-sm font-medium text-teal-700">Contact</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
            Clinic details and visiting hours
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-body">
            Sample address and contact details are displayed below. Replace with
            your verified clinic information before publishing.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch reveal">
          {/* Left Contact Information Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-ice-200 bg-white p-8 shadow-xs lg:col-span-5">
            <dl className="divide-y divide-ice-200">
              <div className="flex items-start gap-4 pb-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-muted">
                    Clinic Address
                  </dt>
                  <dd className="mt-1 text-sm font-medium leading-relaxed text-navy-900">
                    {CONTACT_INFO.address}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-muted">
                    Phone Number
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-navy-900 tabular-nums">
                    {CONTACT_INFO.phone}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-muted">
                    Email Address
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-navy-900">
                    {CONTACT_INFO.email}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="w-full">
                  <dt className="text-xs font-medium text-slate-muted">
                    Working Hours
                  </dt>
                  <dd className="mt-2 space-y-1.5 text-sm">
                    {CONTACT_INFO.hours.map((entry) => (
                      <div
                        key={entry.day}
                        className="flex flex-wrap items-baseline justify-between gap-2"
                      >
                        <span className="font-medium text-navy-900">
                          {entry.day}
                        </span>
                        <span className="text-slate-body tabular-nums">
                          {entry.time}
                        </span>
                      </div>
                    ))}
                  </dd>
                </div>
              </div>
            </dl>

            {/* Social Media Links */}
            <div className="mt-8 border-t border-ice-200 pt-6">
              <p className="text-xs font-medium text-slate-muted">
                Connect Online (Placeholder Links)
              </p>
              <div className="mt-3 flex items-center gap-3">
                {SOCIAL_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      aria-label={item.label}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-ice-200 bg-ice-50 text-navy-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-600/40 hover:bg-teal-50 hover:text-teal-700"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Google Maps Location Placeholder */}
          <div className="relative overflow-hidden rounded-2xl border border-ice-200 bg-white shadow-xs min-h-[340px] lg:col-span-7">
            <div
              className="absolute inset-0 transition-transform duration-300 ease-out"
              style={{ transform: `scale(${mapZoom})` }}
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 800 540"
                className="h-full w-full object-cover"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="800" height="540" fill="#EDF4FA" />
                {/* Soft park/campus patches */}
                <rect x="60" y="70" width="180" height="120" rx="18" fill="#DCEFE9" />
                <rect x="520" y="310" width="210" height="150" rx="20" fill="#DCEFE9" />
                <path
                  d="M0 430 Q 200 370, 390 420 T 800 390 L 800 540 L 0 540 Z"
                  fill="#DDEBF7"
                />
                {/* Minor street grid */}
                <g stroke="#FFFFFF" strokeWidth="8">
                  <line x1="0" y1="140" x2="800" y2="140" />
                  <line x1="0" y1="270" x2="800" y2="270" />
                  <line x1="0" y1="390" x2="800" y2="390" />
                  <line x1="160" y1="0" x2="160" y2="540" />
                  <line x1="395" y1="0" x2="395" y2="540" />
                  <line x1="610" y1="0" x2="610" y2="540" />
                </g>
                {/* Main avenue */}
                <path
                  d="M-20 340 L 820 185"
                  stroke="#FFFFFF"
                  strokeWidth="18"
                />
                <path
                  d="M-20 340 L 820 185"
                  stroke="#C9DFEE"
                  strokeWidth="2"
                  strokeDasharray="10 10"
                />
                {/* Block outlines */}
                <g fill="#E2ECF5">
                  <rect x="190" y="40" width="170" height="72" rx="8" />
                  <rect x="425" y="40" width="150" height="72" rx="8" />
                  <rect x="190" y="165" width="170" height="75" rx="8" />
                  <rect x="425" y="165" width="150" height="75" rx="8" />
                  <rect x="190" y="295" width="170" height="65" rx="8" />
                  <rect x="640" y="165" width="130" height="75" rx="8" />
                </g>
              </svg>
            </div>

            {/* Centered Clinic Pin Marker */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pb-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-900 text-white shadow-lg ring-4 ring-white">
                <MapPin className="h-6 w-6 text-teal-500" aria-hidden="true" />
              </div>
              <div className="mt-2 rounded-lg border border-ice-200 bg-white/95 px-3 py-1.5 text-center shadow-sm backdrop-blur-xs">
                <p className="text-xs font-semibold text-navy-900">
                  {DOCTOR_PROFILE.name} Clinic
                </p>
                <p className="text-[11px] text-slate-muted">
                  Google Maps Location Placeholder
                </p>
              </div>
            </div>

            {/* Zoom Controls */}
            <div className="absolute top-4 right-4 flex flex-col overflow-hidden rounded-xl border border-ice-200 bg-white shadow-xs">
              <button
                type="button"
                onClick={() => setMapZoom((z) => Math.min(1.4, Number((z + 0.15).toFixed(2))))}
                aria-label="Zoom in map preview"
                className="flex h-9 w-9 items-center justify-center text-navy-900 transition-colors hover:bg-ice-50"
              >
                <Plus className="h-4 w-4" />
              </button>
              <div className="h-px bg-ice-200" />
              <button
                type="button"
                onClick={() => setMapZoom((z) => Math.max(1, Number((z - 0.15).toFixed(2))))}
                aria-label="Zoom out map preview"
                className="flex h-9 w-9 items-center justify-center text-navy-900 transition-colors hover:bg-ice-50"
              >
                <Minus className="h-4 w-4" />
              </button>
            </div>

            {/* Bottom Address Overlay */}
            <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-ice-200 bg-white/95 px-4 py-3 shadow-xs backdrop-blur-xs">
              <p className="text-xs font-medium text-navy-900">
                {CONTACT_INFO.address}
              </p>
              <span className="text-xs text-slate-muted">
                Map Embed Placeholder
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

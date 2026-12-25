import { DOCTOR_PROFILE, NAV_LINKS } from '../data/doctorContent';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-900 text-white">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
        <div className="flex flex-col gap-8 border-b border-white/15 pb-8 md:flex-row md:items-center md:justify-between">
          <div>
            <a
              href="#home"
              className="font-display text-2xl font-semibold tracking-tight text-white"
            >
              {DOCTOR_PROFILE.name}
            </a>
            <p className="mt-1.5 text-sm italic text-teal-500">
              &ldquo;{DOCTOR_PROFILE.tagline}&rdquo;
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/80"
          >
            <a href="#home" className="transition-colors hover:text-white">
              Home
            </a>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#appointment"
              className="transition-colors hover:text-white"
            >
              Appointment
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col gap-2 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {DOCTOR_PROFILE.name}. All rights reserved.
          </p>
          <p>
            Sample portfolio layout using placeholder credentials, contact
            details, and patient reviews.
          </p>
        </div>
      </div>
    </footer>
  );
}

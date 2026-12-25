import { useEffect, useState, type FormEvent } from 'react';
import { CalendarCheck2, Clock, Mail, Phone, RotateCcw } from 'lucide-react';
import { CONSULTATION_TYPES, CONTACT_INFO } from '../data/doctorContent';

interface AppointmentRecord {
  reference: string;
  patientName: string;
  email: string;
  phone: string;
  consultationType: string;
  preferredDate: string;
  message: string;
  submittedAt: string;
}

interface AppointmentSectionProps {
  selectedConsultationType: string;
  onChangeConsultationType: (value: string) => void;
}

const STORAGE_KEY = 'doctor_portfolio_demo_appointments';

function getTodayIsoDate() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function AppointmentSection({
  selectedConsultationType,
  onChangeConsultationType,
}: AppointmentSectionProps) {
  const [patientName, setPatientName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState<AppointmentRecord | null>(null);
  const [savedRequests, setSavedRequests] = useState<AppointmentRecord[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AppointmentRecord[];
        if (Array.isArray(parsed)) setSavedRequests(parsed.slice(0, 3));
      }
    } catch {
      // Ignore storage read errors in restricted environments
    }
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    const trimmedName = patientName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setError('Please enter the patient’s full name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    const digitCount = trimmedPhone.replace(/\D/g, '').length;
    if (digitCount < 7) {
      setError('Please enter a valid phone number with at least 7 digits.');
      return;
    }

    if (!preferredDate) {
      setError('Please choose a preferred appointment date.');
      return;
    }

    const record: AppointmentRecord = {
      reference: `APT-${Math.floor(100000 + Math.random() * 900000)}`,
      patientName: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      consultationType: selectedConsultationType,
      preferredDate,
      message: message.trim(),
      submittedAt: new Date().toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
    };

    const updated = [record, ...savedRequests].slice(0, 3);
    setSavedRequests(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage write errors
    }

    setConfirmation(record);
    setPatientName('');
    setEmail('');
    setPhone('');
    setPreferredDate('');
    setMessage('');
  };

  const handleClearSaved = () => {
    setSavedRequests([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section id="appointment" className="bg-ice-50 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-ice-200 bg-white shadow-sm reveal">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Deep Navy Info Panel */}
            <div className="flex flex-col justify-between bg-navy-900 p-8 text-white sm:p-10 lg:col-span-5">
              <div>
                <p className="text-sm font-medium text-teal-500">Appointment</p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white">
                  Request a consultation
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/80">
                  Complete the form to preview an appointment request. Choose
                  your preferred consultation type and date, and share any brief
                  context ahead of your visit.
                </p>

                <dl className="mt-8 space-y-5 border-t border-white/15 pt-7 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal-500" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-white/65">Phone</dt>
                      <dd className="mt-0.5 font-medium text-white tabular-nums">
                        {CONTACT_INFO.phone}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal-500" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-white/65">Email</dt>
                      <dd className="mt-0.5 font-medium text-white">
                        {CONTACT_INFO.email}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal-500" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-white/65">Clinic Hours</dt>
                      <dd className="mt-0.5 text-white/90">
                        Mon–Fri: 08:30 AM – 05:30 PM
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <p className="mt-8 border-t border-white/15 pt-5 text-xs leading-relaxed text-white/65">
                Demo form notice: submissions are saved only inside your browser
                for preview purposes and are not transmitted to a live clinic.
              </p>
            </div>

            {/* Right Form / Confirmation Panel */}
            <div className="p-8 sm:p-10 lg:col-span-7">
              {confirmation ? (
                <div className="flex h-full flex-col justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <CalendarCheck2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-navy-900">
                    Appointment request recorded
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-body">
                    Thank you, {confirmation.patientName}. Your sample request
                    details are summarized below.
                  </p>

                  <dl className="mt-6 divide-y divide-ice-200 border-t border-b border-ice-200 text-sm">
                    <div className="flex items-center justify-between py-3">
                      <dt className="text-slate-muted">Reference</dt>
                      <dd className="font-semibold text-navy-900 tabular-nums">
                        {confirmation.reference}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-3">
                      <dt className="text-slate-muted">Consultation Type</dt>
                      <dd className="font-medium text-navy-900">
                        {confirmation.consultationType}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-3">
                      <dt className="text-slate-muted">Preferred Date</dt>
                      <dd className="font-medium text-navy-900 tabular-nums">
                        {confirmation.preferredDate}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-3">
                      <dt className="text-slate-muted">Contact Email</dt>
                      <dd className="font-medium text-navy-900">
                        {confirmation.email}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => setConfirmation(null)}
                      className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>Submit Another Request</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="patientName"
                        className="block text-sm font-medium text-navy-900"
                      >
                        Patient Name
                      </label>
                      <input
                        id="patientName"
                        name="patientName"
                        type="text"
                        required
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        placeholder="Full name"
                        className="mt-1.5 w-full rounded-xl border border-ice-200 bg-white px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-muted/70 transition-colors focus:border-teal-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-navy-900"
                      >
                        Email Address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="mt-1.5 w-full rounded-xl border border-ice-200 bg-white px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-muted/70 transition-colors focus:border-teal-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-navy-900"
                      >
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (555) 000-0000"
                        className="mt-1.5 w-full rounded-xl border border-ice-200 bg-white px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-muted/70 transition-colors focus:border-teal-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="consultationType"
                        className="block text-sm font-medium text-navy-900"
                      >
                        Consultation Type
                      </label>
                      <select
                        id="consultationType"
                        name="consultationType"
                        value={selectedConsultationType}
                        onChange={(e) => onChangeConsultationType(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-ice-200 bg-white px-4 py-2.5 text-sm text-navy-900 transition-colors focus:border-teal-600 focus:outline-none"
                      >
                        {CONSULTATION_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="preferredDate"
                        className="block text-sm font-medium text-navy-900"
                      >
                        Preferred Appointment Date
                      </label>
                      <input
                        id="preferredDate"
                        name="preferredDate"
                        type="date"
                        required
                        min={getTodayIsoDate()}
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-ice-200 bg-white px-4 py-2.5 text-sm text-navy-900 transition-colors focus:border-teal-600 focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-navy-900"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Briefly describe the reason for your visit or any questions."
                        className="mt-1.5 w-full resize-none rounded-xl border border-ice-200 bg-white px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-muted/70 transition-colors focus:border-teal-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center rounded-xl bg-teal-700 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-600 hover:shadow-md sm:w-auto"
                  >
                    Submit Appointment
                  </button>

                  {savedRequests.length > 0 && (
                    <div className="border-t border-ice-200 pt-4">
                      <div className="flex items-center justify-between text-xs text-slate-muted">
                        <span>Recent demo requests ({savedRequests.length})</span>
                        <button
                          type="button"
                          onClick={handleClearSaved}
                          className="font-medium text-teal-700 hover:text-navy-900"
                        >
                          Clear
                        </button>
                      </div>
                      <ul className="mt-2 space-y-1.5 text-xs text-slate-body">
                        {savedRequests.map((req) => (
                          <li
                            key={req.reference}
                            className="flex flex-wrap items-center justify-between gap-2"
                          >
                            <span>
                              {req.patientName} · {req.consultationType}
                            </span>
                            <span className="text-slate-muted tabular-nums">
                              {req.preferredDate}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState, type FormEvent, type ReactNode } from 'react';
import Seo from '../components/Seo';
import Reveal from '../components/Reveal';
import SectionLabel from '../components/SectionLabel';

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  area: string;
  skills: string;
  availability: string;
  reason: string;
  consent: boolean;
};

const INITIAL: FormState = {
  fullName: '',
  email: '',
  phone: '',
  location: '',
  area: '',
  skills: '',
  availability: '',
  reason: '',
  consent: false,
};

const AREAS = [
  'Child Protection & Care',
  'Education & Mentorship',
  'Healthcare & Nutrition',
  'Family Support',
  'Administration & Fundraising',
  'Communications & Media',
];

function validate(s: FormState): Partial<Record<keyof FormState, string>> {
  const e: Partial<Record<keyof FormState, string>> = {};
  if (s.fullName.trim().length < 2) e.fullName = 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email)) e.email = 'Please enter a valid email address.';
  if (s.phone.trim().length < 6) e.phone = 'Please enter a contact phone number.';
  if (s.location.trim().length < 2) e.location = 'Please enter your location.';
  if (!s.area) e.area = 'Please select an area of interest.';
  if (s.skills.trim().length < 10) e.skills = 'Please describe your relevant skills.';
  if (!s.availability.trim()) e.availability = 'Please indicate your availability.';
  if (s.reason.trim().length < 20) e.reason = 'Please share a little more about your reason for volunteering.';
  if (!s.consent) e.consent = 'Please confirm consent to proceed.';
  return e;
}

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;

export default function Volunteer() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error' | 'unconfigured'>('idle');

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    if (!ENDPOINT) {
      setStatus('unconfigured');
      return;
    }
    setStatus('submitting');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('sent');
      setForm(INITIAL);
    } catch {
      setStatus('error');
    }
  }

  return (
    <>
      <Seo
        title="Volunteer"
        description="Be part of a future filled with hope. Volunteer with Mary's Haven of Hope International Foundation."
        path="/volunteer"
      />

      <section className="pt-32 md:pt-40">
        <div className="mx-auto max-w-8xl px-6 md:px-10">
          <Reveal>
            <SectionLabel>Volunteer</SectionLabel>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-8 max-w-4xl text-5xl leading-[1.05] md:text-7xl">
              Be Part of a Future Filled With Hope.
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-stone">
              Compassionate individuals can contribute their time, knowledge
              and skills to our work. Every application is reviewed with care.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <Reveal>
            <div className="border border-gold/40 bg-gold/5 p-6 md:p-8">
              <p className="text-[11px] uppercase tracking-ultra text-gold">
                Safeguarding Notice
              </p>
              <p className="mt-4 text-sm leading-relaxed text-charcoal">
                Because we work with vulnerable children, all volunteer
                applications are subject to screening and approval. Submitting
                this form does not grant automatic access to children. We
                reserve the right to decline any application.
              </p>
            </div>
          </Reveal>

          <form onSubmit={onSubmit} noValidate className="mt-12 space-y-8">
            <Field label="Full name" error={errors.fullName} id="fullName">
              <input
                id="fullName"
                type="text"
                autoComplete="name"
                value={form.fullName}
                onChange={(e) => update('fullName', e.target.value)}
                aria-invalid={!!errors.fullName}
                aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                className="w-full border-0 border-b border-charcoal/20 bg-transparent py-3 text-lg outline-hidden focus:border-forest"
              />
            </Field>

            <Field label="Email address" error={errors.email} id="email">
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className="w-full border-0 border-b border-charcoal/20 bg-transparent py-3 text-lg outline-hidden focus:border-forest"
              />
            </Field>

            <Field label="Phone number" error={errors.phone} id="phone">
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                value={form.phone}
                onChange={(e) => update('phone', e.target.value)}
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? 'phone-error' : undefined}
                className="w-full border-0 border-b border-charcoal/20 bg-transparent py-3 text-lg outline-hidden focus:border-forest"
              />
            </Field>

            <Field label="Location" error={errors.location} id="location">
              <input
                id="location"
                type="text"
                value={form.location}
                onChange={(e) => update('location', e.target.value)}
                aria-invalid={!!errors.location}
                aria-describedby={errors.location ? 'location-error' : undefined}
                className="w-full border-0 border-b border-charcoal/20 bg-transparent py-3 text-lg outline-hidden focus:border-forest"
              />
            </Field>

            <Field label="Area of interest" error={errors.area} id="area">
              <select
                id="area"
                value={form.area}
                onChange={(e) => update('area', e.target.value)}
                aria-invalid={!!errors.area}
                aria-describedby={errors.area ? 'area-error' : undefined}
                className="w-full border-0 border-b border-charcoal/20 bg-transparent py-3 text-lg outline-hidden focus:border-forest"
              >
                <option value="">Select…</option>
                {AREAS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Professional skills" error={errors.skills} id="skills">
              <textarea
                id="skills"
                rows={3}
                value={form.skills}
                onChange={(e) => update('skills', e.target.value)}
                aria-invalid={!!errors.skills}
                aria-describedby={errors.skills ? 'skills-error' : undefined}
                className="w-full border-0 border-b border-charcoal/20 bg-transparent py-3 text-lg outline-hidden focus:border-forest resize-none"
              />
            </Field>

            <Field label="Availability" error={errors.availability} id="availability">
              <input
                id="availability"
                type="text"
                placeholder="e.g. Weekends, 4 hours per week"
                value={form.availability}
                onChange={(e) => update('availability', e.target.value)}
                aria-invalid={!!errors.availability}
                aria-describedby={errors.availability ? 'availability-error' : undefined}
                className="w-full border-0 border-b border-charcoal/20 bg-transparent py-3 text-lg outline-hidden focus:border-forest"
              />
            </Field>

            <Field label="Reason for volunteering" error={errors.reason} id="reason">
              <textarea
                id="reason"
                rows={4}
                value={form.reason}
                onChange={(e) => update('reason', e.target.value)}
                aria-invalid={!!errors.reason}
                aria-describedby={errors.reason ? 'reason-error' : undefined}
                className="w-full border-0 border-b border-charcoal/20 bg-transparent py-3 text-lg outline-hidden focus:border-forest resize-none"
              />
            </Field>

            <div>
              <label className="flex items-start gap-3 text-sm leading-relaxed text-charcoal">
                <input
                  type="checkbox"
                  checked={form.consent}
                  onChange={(e) => update('consent', e.target.checked)}
                  aria-invalid={!!errors.consent}
                  aria-describedby={errors.consent ? 'consent-error' : undefined}
                  className="mt-1 h-4 w-4 shrink-0 accent-forest"
                />
                <span>
                  I consent to Mary's Haven of Hope International Foundation
                  storing and processing this application for volunteer
                  recruitment purposes.
                </span>
              </label>
              {errors.consent && (
                <p id="consent-error" className="mt-2 text-sm text-terra">
                  {errors.consent}
                </p>
              )}
            </div>

            <div>
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center gap-3 bg-forest px-8 py-4 text-[13px] uppercase tracking-widest text-ivory border border-forest transition-colors hover:bg-forest-700 disabled:opacity-60"
              >
                {status === 'submitting' ? 'Submitting…' : 'Submit Application'}
              </button>
            </div>

            {status === 'unconfigured' && (
              <p role="status" className="border-l-2 border-gold pl-4 text-sm leading-relaxed text-stone">
                Form delivery is not yet configured. Please contact the
                foundation directly to submit your application.
              </p>
            )}

            {status === 'sent' && (
              <p role="status" className="border-l-2 border-forest pl-4 text-sm leading-relaxed text-forest">
                Thank you — your application has been received. We will be in
                touch.
              </p>
            )}

            {status === 'error' && (
              <p role="alert" className="border-l-2 border-terra pl-4 text-sm leading-relaxed text-terra">
                Something went wrong while submitting. Please try again later
                or contact the foundation directly.
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  error,
  id,
  children,
}: {
  label: string;
  error?: string;
  id: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-[11px] uppercase tracking-ultra text-stone"
      >
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-terra">
          {error}
        </p>
      )}
    </div>
  );
}
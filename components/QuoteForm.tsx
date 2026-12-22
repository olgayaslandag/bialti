'use client';

import React, { useState } from 'react';
import { ChevronsRight, CheckCircle2, AlertCircle, ChevronDown } from 'lucide-react';

type QuoteFormProps = {
  id?: string;
  eyebrow: string;
  title: string;
  description: string;
  buttonLabel: string;
  surface?: 'white' | 'stone';
  variant?: 'compact' | 'spec' | 'sector' | 'corporate';
  defaultModel?: string;
  defaultSector?: string;
};

export function QuoteForm({
  id = 'quote',
  eyebrow,
  title,
  description,
  buttonLabel,
  surface = 'stone',
  variant = 'compact',
  defaultModel = '',
  defaultSector = '',
}: QuoteFormProps) {
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [sectorOverride, setSectorOverride] = useState<string | null>(null);
  const [modelOverride, setModelOverride] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const sector = sectorOverride ?? defaultSector;
  const modelNote = modelOverride ?? defaultModel;

  const isMultiField = variant === 'sector' || variant === 'corporate';
  const bgSection = surface === 'stone' ? 'bg-warm-stone' : 'bg-white';
  const bgCard = surface === 'stone' ? 'bg-white' : 'bg-warm-stone';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }

    if (isMultiField) {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
      if (!emailOk) {
        setError('Please enter a valid email address.');
        return;
      }
      if (phone.trim().length < 6) {
        setError('Please enter a valid phone number.');
        return;
      }
    } else {
      const trimmed = contact.trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
      const phoneOk = /^[+\d\s()\-]{6,}$/.test(trimmed);
      if (!emailOk && !phoneOk) {
        setError('Please enter a valid phone number or email address.');
        return;
      }
    }

    setSubmitted(true);
    setFullName('');
    setContact('');
    setPhone('');
    setEmail('');
    setNotes('');
  };

  return (
    <section
      id={id}
      className={`${bgSection} py-16 lg:py-20 border-t border-border-subtle scroll-mt-24`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start lg:items-center">
        <div className="lg:col-span-5 flex flex-col gap-3">
          <span className="font-label text-[12px] font-semibold text-brand-burgundy uppercase tracking-[0.06em]">
            {eyebrow}
          </span>
          <h2 className="font-headline text-[28px] lg:text-[32px] leading-[1.2] font-extrabold text-charcoal uppercase text-balance">
            {title}
          </h2>
          <p className="font-body text-[14px] lg:text-[15px] leading-[1.6] text-ink-muted max-w-prose">
            {description}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className={`lg:col-span-7 ${
            isMultiField ? '' : `${bgCard} rounded-md border border-border-subtle p-6`
          } flex flex-col gap-4`}
        >
          {isMultiField ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1">
                  <span className="sr-only">Full Name</span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="Full Name"
                    className="w-full h-[43px] rounded-[6px] border border-border-subtle bg-white px-3.5 py-2.5 font-body text-[14px] leading-[1.4] text-charcoal placeholder:text-ink-muted focus:outline-none focus:border-brand-burgundy focus:ring-1 focus:ring-brand-burgundy transition-colors"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="sr-only">Phone Number</span>
                  <input
                    type="tel"
                    inputMode="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="Phone Number"
                    className="w-full h-[43px] rounded-[6px] border border-border-subtle bg-white px-3.5 py-2.5 font-body text-[14px] leading-[1.4] text-charcoal placeholder:text-ink-muted focus:outline-none focus:border-brand-burgundy focus:ring-1 focus:ring-brand-burgundy transition-colors"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="sr-only">Email Address</span>
                  <input
                    type="email"
                    inputMode="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="Email Address"
                    className="w-full h-[43px] rounded-[6px] border border-border-subtle bg-white px-3.5 py-2.5 font-body text-[14px] leading-[1.4] text-charcoal placeholder:text-ink-muted focus:outline-none focus:border-brand-burgundy focus:ring-1 focus:ring-brand-burgundy transition-colors"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="sr-only">
                    {variant === 'corporate' ? 'Inquiry Type' : 'Project Sector'}
                  </span>
                  <div className="relative">
                    <select
                      value={sector}
                      onChange={(e) => setSectorOverride(e.target.value)}
                      className={`w-full h-[43px] appearance-none rounded-[6px] border border-border-subtle bg-white pl-3.5 pr-10 py-2.5 font-body text-[14px] leading-[1.4] focus:outline-none focus:border-brand-burgundy focus:ring-1 focus:ring-brand-burgundy transition-colors cursor-pointer ${
                        sector ? 'text-charcoal' : 'text-ink-muted'
                      }`}
                    >
                      {variant === 'corporate' ? (
                        <>
                          <option value="" className="text-ink-muted bg-white">
                            Inquiry Type (Select)
                          </option>
                          <option value="project" className="text-charcoal bg-white">
                            Project Quote &amp; Survey
                          </option>
                          <option value="architect" className="text-charcoal bg-white">
                            Architectural / BIM Collaboration
                          </option>
                          <option value="dealer" className="text-charcoal bg-white">
                            International Dealership
                          </option>
                          <option value="showroom" className="text-charcoal bg-white">
                            Showroom Appointment
                          </option>
                        </>
                      ) : (
                        <>
                          <option value="" className="text-ink-muted bg-white">
                            Project Sector (Select)
                          </option>
                          <option value="residential" className="text-charcoal bg-white">
                            Residential &amp; Villa
                          </option>
                          <option value="hospitality" className="text-charcoal bg-white">
                            Hotel &amp; Resort
                          </option>
                          <option value="dining" className="text-charcoal bg-white">
                            Restaurant &amp; Cafe
                          </option>
                          <option value="commercial" className="text-charcoal bg-white">
                            Commercial Space
                          </option>
                        </>
                      )}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted"
                      aria-hidden="true"
                    />
                  </div>
                </label>
              </div>
              <label className="flex flex-col gap-1">
                <span className="sr-only">Project Details / Notes</span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    variant === 'corporate'
                      ? 'Message / Project Details'
                      : 'Project Details / Notes'
                  }
                  className="w-full rounded-[6px] border border-border-subtle bg-white px-3.5 py-2.5 font-body text-[14px] text-charcoal placeholder:text-ink-muted focus:outline-none focus:border-brand-burgundy focus:ring-1 focus:ring-brand-burgundy transition-colors"
                />
              </label>
            </>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1">
                  <span className="sr-only">Full Name</span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="Full Name"
                    className="w-full rounded-[6px] border border-border-subtle bg-white px-3.5 py-2.5 font-body text-[14px] text-charcoal placeholder:text-ink-muted focus:outline-none focus:border-brand-burgundy focus:ring-1 focus:ring-brand-burgundy transition-colors"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="sr-only">Phone or Email</span>
                  <input
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => {
                      setContact(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="Phone or Email"
                    className="w-full rounded-[6px] border border-border-subtle bg-white px-3.5 py-2.5 font-body text-[14px] text-charcoal placeholder:text-ink-muted focus:outline-none focus:border-brand-burgundy focus:ring-1 focus:ring-brand-burgundy transition-colors"
                  />
                </label>
              </div>
              {variant === 'spec' && (
                <label className="flex flex-col gap-1">
                  <span className="sr-only">Preferred Model &amp; Dimensions</span>
                  <input
                    type="text"
                    value={modelNote}
                    onChange={(e) => setModelOverride(e.target.value)}
                    placeholder="Preferred Model (e.g. BIALTI-360) & Dimensions"
                    className="w-full rounded-[6px] border border-border-subtle bg-white px-3.5 py-2.5 font-body text-[14px] text-charcoal placeholder:text-ink-muted focus:outline-none focus:border-brand-burgundy focus:ring-1 focus:ring-brand-burgundy transition-colors"
                  />
                </label>
              )}
            </>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[6px] bg-brand-burgundy text-white font-label text-[13px] font-bold uppercase tracking-[0.06em] hover:bg-brand-burgundy-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-burgundy transition-colors duration-150 cursor-pointer whitespace-nowrap"
          >
            <span>{buttonLabel}</span>
            <ChevronsRight className="w-4 h-4" aria-hidden="true" />
          </button>

          {error && (
            <div
              role="alert"
              className="flex items-center gap-2 font-body text-[13px] text-brand-burgundy bg-white px-4 py-2.5 rounded-[6px] border border-brand-burgundy/40"
            >
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {submitted && (
            <div
              role="status"
              className="flex items-center gap-2 font-body text-[13px] text-tertiary bg-white px-4 py-2.5 rounded-[6px] border border-border-subtle"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                Your request has been received. Our engineering team will contact you shortly.
              </span>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

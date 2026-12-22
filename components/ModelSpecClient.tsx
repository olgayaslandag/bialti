'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  Sun,
  Wind,
  CloudRain,
} from 'lucide-react';
import { RAL_FINISHES, type ProductGroup, type ProductModel } from '@/lib/data';
import { ArchImage } from './ArchImage';
import { QuoteForm } from './QuoteForm';

type ModelSpecClientProps = {
  group: ProductGroup;
  model: ProductModel;
};

export function ModelSpecClient({ group, model }: ModelSpecClientProps) {
  const [selectedRal, setSelectedRal] = useState(RAL_FINISHES[0]);
  const [louverAngle, setLouverAngle] = useState(45);
  const [downloaded, setDownloaded] = useState(false);

  const isBioclimatic = group.slug === 'bioclimatic';

  const modeLabel =
    louverAngle <= 10
      ? 'Sealed Waterproof Roof'
      : louverAngle <= 55
        ? 'Diffused Shade & Airflow'
        : louverAngle <= 105
          ? 'Open Vertical Ventilation'
          : 'Maximum Winter Sunlight';

  const handleDownloadSpec = () => {
    const content = [
      `BIALTI OUTDOOR SOLUTIONS — TECHNICAL SPECIFICATION SHEET`,
      `========================================================`,
      `System Group: ${group.name}`,
      `Model Code:   ${model.code}`,
      `Model Name:   ${model.name}`,
      `Selected RAL: ${selectedRal.name} (${selectedRal.code})`,
      ``,
      `KEY PERFORMANCE METRICS`,
      `-----------------------`,
      ...model.specs.map((s) => `${s.label.padEnd(28)}: ${s.value}`),
      ``,
      `ARCHITECTURAL HIGHLIGHTS`,
      `------------------------`,
      ...model.highlights.map((h) => `- ${h}`),
      ``,
      `CONTACT`,
      `-------`,
      `Akçaburgaz Mah. 3022. Sok. No:12, Esenyurt / Istanbul, Turkey`,
      `Phone: +90 (212) 674 15 12 | Email: info@bialti.com`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${model.code}_${selectedRal.code.replace(/\s+/g, '_')}_SpecSheet.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <>
      {/* BREADCRUMB */}
      <div className="bg-warm-stone border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-3 flex flex-wrap items-center gap-2 font-label text-[12px] text-ink-muted">
          <Link href="/" className="hover:text-brand-burgundy transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href={`/products/${group.slug}`}
            className="hover:text-brand-burgundy transition-colors"
          >
            {group.name}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-brand-burgundy font-semibold">{model.code}</span>
        </div>
      </div>

      {/* HERO DETAIL */}
      <section className="py-12 lg:py-16 bg-white border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="relative aspect-[16/10] rounded-[12px] overflow-hidden border border-border-subtle bg-warm-stone">
              <ArchImage
                src={model.image}
                alt={model.imageAlt}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            {isBioclimatic && (
              <div className="bg-warm-stone rounded-[12px] border border-border-subtle p-5 flex flex-col gap-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span className="font-label text-[11px] font-bold uppercase tracking-[0.06em] text-brand-burgundy">
                      Louver Angle Cross-Section
                    </span>
                    <p className="font-title text-[14px] font-bold text-charcoal">
                      {modeLabel}
                    </p>
                  </div>
                  <span className="font-mono text-[16px] font-semibold text-charcoal tabular-nums">
                    {louverAngle}°
                  </span>
                </div>

                {/* Precision SVG Louver Diagram */}
                <div className="bg-white rounded-[6px] border border-border-subtle px-4 py-6 flex items-center justify-center overflow-hidden">
                  <svg
                    viewBox="0 0 420 90"
                    className="w-full max-w-md h-auto"
                    aria-label={`Bioclimatic louvers angled at ${louverAngle} degrees`}
                  >
                    {/* Left & Right structural beams */}
                    <rect x="8" y="28" width="14" height="34" rx="2" fill={selectedRal.hex} />
                    <rect x="398" y="28" width="14" height="34" rx="2" fill={selectedRal.hex} />
                    <line x1="22" y1="45" x2="398" y2="45" stroke="#E5E2DC" strokeWidth="1" strokeDasharray="4 4" />
                    {/* Rotating extruded louvers */}
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
                      const cx = 48 + i * 40;
                      const cy = 45;
                      return (
                        <g key={i} transform={`translate(${cx}, ${cy}) rotate(${-louverAngle})`}>
                          <rect
                            x="-19"
                            y="-4"
                            width="38"
                            height="8"
                            rx="2"
                            fill={selectedRal.hex}
                            stroke="#1C1E21"
                            strokeOpacity="0.25"
                            strokeWidth="1"
                          />
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <div className="flex flex-col gap-2">
                  <input
                    type="range"
                    min={0}
                    max={135}
                    step={5}
                    value={louverAngle}
                    onChange={(e) => setLouverAngle(Number(e.target.value))}
                    aria-label="Adjust louver rotation angle"
                    className="w-full accent-[#8B1E2B] cursor-pointer"
                  />
                  <div className="flex items-center justify-between font-label text-[11px] text-ink-muted">
                    <span className="inline-flex items-center gap-1">
                      <CloudRain className="w-3.5 h-3.5" aria-hidden="true" />
                      0° Closed
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Wind className="w-3.5 h-3.5" aria-hidden="true" />
                      45°–90° Breeze
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                      135° Sun
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5">
            <Link
              href={`/products/${group.slug}`}
              className="inline-flex items-center gap-1.5 font-label text-[12px] font-semibold text-ink-muted hover:text-brand-burgundy transition-colors self-start"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to {group.name}</span>
            </Link>

            <div className="flex items-center gap-3 font-mono text-[14px]">
              <span className="text-brand-burgundy font-medium">{model.code}</span>
              <span className="text-border-subtle" aria-hidden="true">·</span>
              <span className="font-label text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                {model.tag}
              </span>
            </div>

            <h1 className="font-headline text-[30px] lg:text-[38px] leading-[1.15] font-extrabold text-charcoal uppercase text-balance">
              {model.name}
            </h1>

            <p className="font-body text-[15px] leading-[1.65] text-ink-muted">
              {model.fullDescription}
            </p>

            {/* Quick Key Metrics */}
            <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-4 border-y border-border-subtle tabular-nums">
              <div>
                <dt className="font-label text-[11px] uppercase text-ink-muted">Max Module</dt>
                <dd className="font-title text-[15px] font-bold text-charcoal">{model.maxSpan}</dd>
              </div>
              <div>
                <dt className="font-label text-[11px] uppercase text-ink-muted">Wind Rating</dt>
                <dd className="font-title text-[15px] font-bold text-charcoal">{model.windRating}</dd>
              </div>
              <div>
                <dt className="font-label text-[11px] uppercase text-ink-muted">Snow Load</dt>
                <dd className="font-title text-[15px] font-bold text-charcoal">{model.snowLoad}</dd>
              </div>
            </dl>

            {/* Interactive RAL Finish Selector */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-label text-[12px] font-bold uppercase tracking-[0.05em] text-charcoal">
                  Qualicoat Seaside Finish
                </span>
                <span className="font-mono text-[12px] text-ink-muted">
                  {selectedRal.name} · {selectedRal.code}
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {RAL_FINISHES.map((finish) => {
                  const active = finish.code === selectedRal.code;
                  return (
                    <button
                      key={finish.code}
                      type="button"
                      onClick={() => setSelectedRal(finish)}
                      aria-pressed={active}
                      title={`${finish.name} (${finish.code})`}
                      className={`inline-flex items-center gap-2 px-3 py-2 rounded-[6px] border text-[12px] font-label transition-colors cursor-pointer ${
                        active
                          ? 'border-brand-burgundy bg-warm-stone text-charcoal font-bold'
                          : 'border-border-subtle bg-white text-ink-muted hover:border-charcoal'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: finish.hex }}
                        aria-hidden="true"
                      />
                      <span>{finish.code}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Key Highlights */}
            <ul className="flex flex-col gap-2.5 pt-2">
              {model.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 font-body text-[14px] text-charcoal"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-brand-burgundy mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-3">
              <a
                href="#quote"
                className="inline-flex items-center justify-center px-6 py-3 rounded-[6px] bg-brand-burgundy text-white font-label text-[13px] font-bold uppercase tracking-[0.05em] hover:bg-brand-burgundy-dark transition-colors whitespace-nowrap"
              >
                Request Custom Quote
              </a>
              <button
                type="button"
                onClick={handleDownloadSpec}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-outline-soft bg-white text-charcoal font-label text-[13px] font-bold uppercase tracking-[0.05em] hover:border-brand-burgundy hover:text-brand-burgundy transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{downloaded ? 'Spec Sheet Downloaded' : 'Download Spec Sheet'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNICAL SPECIFICATION TABLE */}
      <section
        id="specs"
        className="py-16 bg-warm-stone border-b border-border-subtle scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-6">
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-[12px] font-semibold text-brand-burgundy uppercase tracking-[0.06em]">
              Engineering Data Sheet
            </span>
            <h2 className="font-headline text-[24px] lg:text-[28px] font-extrabold text-charcoal uppercase">
              {model.code} Technical Specifications
            </h2>
          </div>

          <div className="bg-white rounded-[12px] border border-border-subtle overflow-hidden">
            <table className="w-full text-left border-collapse">
              <tbody className="divide-y divide-border-subtle font-body text-[14px] tabular-nums">
                {model.specs.map((spec) => (
                  <tr key={spec.label}>
                    <th className="py-4 px-6 w-1/3 sm:w-2/5 font-label text-[12px] font-bold uppercase text-ink-muted bg-warm-stone/40">
                      {spec.label}
                    </th>
                    <td className="py-4 px-6 font-body text-[14px] text-charcoal">
                      {spec.value}
                    </td>
                  </tr>
                ))}
                <tr>
                  <th className="py-4 px-6 w-1/3 sm:w-2/5 font-label text-[12px] font-bold uppercase text-ink-muted bg-warm-stone/40">
                    Selected Surface Finish
                  </th>
                  <td className="py-4 px-6 font-body text-[14px] text-charcoal">
                    {selectedRal.name} ({selectedRal.code})
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <QuoteForm
        eyebrow="Project Specification"
        title={`Configure ${model.code} for Your Space`}
        description="Submit your span dimensions and location. Our engineers prepare full CAD layouts and project pricing within 24 hours."
        buttonLabel="Send Specification Request"
        surface="white"
        variant="spec"
        defaultModel={`${model.code} · ${selectedRal.code}`}
      />
    </>
  );
}

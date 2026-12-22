import type { Metadata } from 'next';
import Link from 'next/link';
import { CatalogClient } from '@/components/CatalogClient';
import { QuoteForm } from '@/components/QuoteForm';

export const metadata: Metadata = {
  title: 'Catalog & Technical Brochures | BIALTI Outdoor Solutions',
  description:
    'Access BIALTI 2026 digital product catalogs, system brochures, and architectural technical specifications for bioclimatic pergolas, winter gardens, and motorized glazing.',
};

const HIGHLIGHTS = [
  { value: '8', label: 'System Groups' },
  { value: '2026', label: 'Latest Edition' },
  { value: 'EN 13561', label: 'Certified Specs' },
  { value: 'CAD / BIM', label: 'Available on Request' },
];

export default function CatalogPage() {
  return (
    <>
      {/* BREADCRUMB */}
      <div className="bg-warm-stone border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-3 flex items-center gap-2 font-label text-[12px] text-ink-muted">
          <Link href="/" className="hover:text-brand-burgundy transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-brand-burgundy font-semibold">Catalog</span>
        </div>
      </div>

      {/* HERO BAND */}
      <section className="bg-charcoal text-on-charcoal py-14 lg:py-20 border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="inline-flex items-center self-start px-3 py-1 rounded-[4px] bg-brand-burgundy text-white font-label text-[11px] font-semibold uppercase tracking-[0.06em]">
              E-Catalog &amp; Technical Library
            </span>
            <h1 className="font-display text-[32px] lg:text-[44px] leading-[1.14] font-extrabold text-white uppercase text-balance">
              Digital Catalogs &amp; Product Brochures
            </h1>
            <p className="font-body text-[15px] lg:text-[16px] leading-[1.6] text-charcoal-muted max-w-prose">
              Explore our complete lineup of extruded aluminum shading and insulated glazing brochures. Preview technical specs directly, download system datasheets, or open the official online BIALTI catalog viewer.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="bg-dark-surface rounded-[12px] border border-dark-outline-variant p-5 sm:p-6 flex flex-col gap-1.5"
              >
                <span className="w-8 h-1 bg-brand-burgundy rounded-full mb-1" aria-hidden="true" />
                <span className="font-display text-[24px] sm:text-[28px] font-extrabold text-white tabular-nums leading-tight">
                  {item.value}
                </span>
                <span className="font-label text-[11px] font-semibold text-charcoal-muted uppercase tracking-[0.05em]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CatalogClient />

      <QuoteForm
        eyebrow="Architect & Dealer Resources"
        title="Request Printed Catalog or CAD / BIM Files"
        description="Need full Revit BIM families, AutoCAD DWG cross-sections, or printed architectural sample kits? Leave your details and our engineering desk will dispatch them."
        buttonLabel="Request Technical Package"
        surface="white"
        variant="corporate"
        defaultSector="architect"
      />
    </>
  );
}

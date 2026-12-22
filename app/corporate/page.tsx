import { ArrowRight } from 'lucide-react';
import { MEDIA } from '@/lib/data';
import { ArchImage } from '@/components/ArchImage';
import { QuoteForm } from '@/components/QuoteForm';

const STATS = [
  { value: '15+', label: 'Years of Expertise' },
  { value: '10,000+ m²', label: 'Indoor CNC Facility' },
  { value: '500+', label: 'Delivered Projects' },
  { value: '8+', label: 'Export Countries' },
];

export default function CorporatePage() {
  return (
    <>
      {/* CORPORATE HERO BAND */}
      <section className="bg-charcoal text-on-charcoal py-16 lg:py-20 border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="inline-flex items-center self-start px-3 py-1 rounded-[4px] bg-brand-burgundy text-white font-label text-[11px] font-semibold uppercase tracking-[0.06em]">
              Corporate Profile
            </span>
            <h1 className="font-display text-[34px] lg:text-[44px] leading-[1.15] font-extrabold text-white uppercase text-balance">
              Architectural Engineering for Outdoor Living
            </h1>
            <p className="font-body text-[16px] leading-[1.6] text-charcoal-muted">
              Founded in Istanbul over 15 years ago, BIALTI designs, extrudes, and manufactures high-precision aluminum shading and motorized glazing systems for residential and hospitality landmarks across Europe and the Middle East.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-dark-surface rounded-[12px] border border-dark-outline-variant p-6 flex flex-col gap-1.5"
              >
                <span className="w-8 h-1 bg-brand-burgundy rounded-full mb-1" aria-hidden="true" />
                <span className="font-display text-[26px] sm:text-[32px] font-extrabold text-white tabular-nums leading-tight">
                  {stat.value}
                </span>
                <span className="font-label text-[11px] font-semibold text-charcoal-muted uppercase tracking-[0.05em]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section
        id="vision"
        className="bg-warm-stone py-16 lg:py-20 border-b border-border-subtle scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          <div className="flex flex-col gap-3">
            <span className="w-8 h-1 bg-brand-burgundy rounded-full" aria-hidden="true" />
            <h2 className="font-headline text-[24px] font-extrabold text-charcoal uppercase">
              Our Vision
            </h2>
            <p className="font-body text-[15px] leading-[1.65] text-ink-muted">
              To set the European benchmark in architectural outdoor living by uniting structural durability, quiet motorized automation, and timeless minimalist geometry across every climate.
            </p>
          </div>

          <div className="flex flex-col gap-3 md:border-l md:border-border-subtle md:pl-10 lg:pl-16">
            <span className="w-8 h-1 bg-brand-burgundy rounded-full" aria-hidden="true" />
            <h2 className="font-headline text-[24px] font-extrabold text-charcoal uppercase">
              Our Mission
            </h2>
            <p className="font-body text-[15px] leading-[1.65] text-ink-muted">
              To partner with architects, hospitality groups, and homeowners from initial 3D site survey through CNC fabrication and turnkey installation—delivering outdoor spaces usable 365 days a year.
            </p>
          </div>
        </div>
      </section>

      {/* MANUFACTURING & QUALITY CERTIFICATIONS */}
      <section
        id="quality"
        className="bg-white py-16 lg:py-20 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative rounded-[12px] overflow-hidden border border-border-subtle aspect-[4/3]">
              <ArchImage
                src={MEDIA.factoryCnc}
                alt="Robotic CNC aluminum machining center at Bialti"
                sizes="(max-width: 1024px) 100vw, 25vw"
              />
            </div>
            <div className="relative rounded-[12px] overflow-hidden border border-border-subtle aspect-[4/3]">
              <ArchImage
                src={MEDIA.factoryProfiles}
                alt="High-strength architectural aluminum profile stock"
                sizes="(max-width: 1024px) 100vw, 25vw"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-label text-[12px] font-semibold text-brand-burgundy uppercase tracking-[0.06em]">
              Production &amp; Quality Assurance
            </span>
            <h2 className="font-headline text-[28px] lg:text-[32px] leading-[1.2] font-extrabold text-charcoal uppercase text-balance">
              European Standards at Every Stage
            </h2>
            <p className="font-body text-[15px] leading-[1.65] text-ink-muted">
              Every Bialti profile is extruded from primary 6063-T6 aluminum billet, CNC-machined to sub-millimeter tolerances, and finished in Qualicoat Seaside certified electrostatic powder-coating lines.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-border-subtle">
              <div className="flex flex-col gap-0.5">
                <span className="font-title text-[16px] font-bold text-brand-burgundy">
                  CE &amp; EN 13561
                </span>
                <span className="font-body text-[13px] text-ink-muted">
                  Wind &amp; snow load certified
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-title text-[16px] font-bold text-brand-burgundy">
                  ISO 9001:2015
                </span>
                <span className="font-body text-[13px] text-ink-muted">
                  Audited quality management
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPORT NETWORK & SHOWROOM CTA */}
      <section
        id="export"
        className="bg-charcoal text-on-charcoal py-14 border-t border-dark-outline-variant scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-[12px] font-semibold text-charcoal-muted uppercase tracking-[0.06em]">
              Global Dealership &amp; Showroom
            </span>
            <h2 className="font-headline text-[24px] font-extrabold text-white uppercase">
              Visit Our Istanbul Showroom or Partner With Us
            </h2>
            <p className="font-body text-[14px] text-charcoal-muted">
              Experience full-scale operating Bioclimatic, Guillotine Glass, and Winter Garden systems at our Esenyurt architectural showroom.
            </p>
          </div>
          <a
            href="#quote"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[6px] bg-brand-burgundy text-white font-label text-[13px] font-bold uppercase tracking-[0.05em] hover:bg-brand-burgundy-dark transition-colors shrink-0 whitespace-nowrap"
          >
            <span>Book Showroom Visit</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <QuoteForm
        eyebrow="Corporate & Partnership"
        title="Connect With Our Engineering Team"
        description="Whether you are planning a private residence, commercial hospitality project, or international dealership, our team is ready to assist."
        buttonLabel="Send Corporate Inquiry"
        surface="stone"
        variant="corporate"
        defaultSector="showroom"
      />
    </>
  );
}

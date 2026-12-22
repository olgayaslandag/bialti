import Link from 'next/link';
import { ArrowRight, ArrowDown, ShieldCheck, Layers, Ruler } from 'lucide-react';
import { PRODUCT_GROUPS, PROJECTS, ARTICLES, MEDIA } from '@/lib/data';
import { ArchImage } from '@/components/ArchImage';
import { QuoteForm } from '@/components/QuoteForm';

export default function HomePage() {
  const featuredProject = PROJECTS.find((p) => p.featured) || PROJECTS[0];
  const secondaryProjects = PROJECTS.filter((p) => !p.featured).slice(0, 3);
  const latestArticles = ARTICLES.slice(0, 3);

  return (
    <>
      {/* ARCHITECTURAL HERO */}
      <section className="relative bg-charcoal text-on-charcoal overflow-hidden border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center gap-5">
            <span className="inline-flex items-center self-start px-3 py-1 rounded-[4px] bg-brand-burgundy text-white font-label text-[11px] font-semibold uppercase tracking-[0.06em]">
              Architectural Outdoor Living · Istanbul
            </span>
            <h1 className="font-display text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.12] font-extrabold text-white uppercase tracking-[-0.02em] text-balance">
              Engineered Aluminum Pergola &amp; Glazing Systems
            </h1>
            <p className="font-body text-[16px] leading-[1.6] text-charcoal-muted max-w-prose">
              BIALTI designs, extrudes, and manufactures bioclimatic louvered roofs, retractable fabric pergolas, winter gardens, and motorized guillotine glass enclosures for four-season residential and hospitality architecture.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/products/bioclimatic"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[6px] bg-brand-burgundy text-white font-label text-[13px] font-bold uppercase tracking-[0.05em] hover:bg-brand-burgundy-dark transition-colors whitespace-nowrap"
              >
                <span>Explore Bioclimatic</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-dark-outline text-on-charcoal font-label text-[13px] font-bold uppercase tracking-[0.05em] hover:border-white hover:text-white transition-colors whitespace-nowrap"
              >
                <span>All 8 Systems</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:min-h-[380px] rounded-[12px] overflow-hidden border border-dark-outline-variant">
              <ArchImage
                src={MEDIA.heroBioclimatic}
                alt="BIALTI bioclimatic aluminum louvered pergola terrace"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>

        {/* Full-Width Key Figures Row */}
        <div className="border-t border-dark-outline-variant bg-footer-bg/70">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex flex-col gap-1">
              <span className="font-display text-[26px] lg:text-[30px] font-extrabold text-white tabular-nums leading-none">
                15+
              </span>
              <span className="font-label text-[11px] font-semibold uppercase tracking-[0.05em] text-charcoal-muted">
                Years of Engineering
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-display text-[26px] lg:text-[30px] font-extrabold text-white tabular-nums leading-none">
                10,000+ m²
              </span>
              <span className="font-label text-[11px] font-semibold uppercase tracking-[0.05em] text-charcoal-muted">
                Indoor CNC Facility
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-display text-[26px] lg:text-[30px] font-extrabold text-white tabular-nums leading-none">
                500+
              </span>
              <span className="font-label text-[11px] font-semibold uppercase tracking-[0.05em] text-charcoal-muted">
                Delivered Projects
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-display text-[26px] lg:text-[30px] font-extrabold text-white tabular-nums leading-none">
                8+
              </span>
              <span className="font-label text-[11px] font-semibold uppercase tracking-[0.05em] text-charcoal-muted">
                Export Countries
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 8 ARCHITECTURAL PRODUCT GROUPS */}
      <section id="products" className="py-16 lg:py-20 bg-white border-b border-border-subtle scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border-subtle pb-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-[12px] font-semibold text-brand-burgundy uppercase tracking-[0.06em]">
                Architectural Product Portfolio
              </span>
              <h2 className="font-headline text-[28px] lg:text-[32px] leading-[1.2] font-extrabold text-charcoal uppercase">
                8 Outdoor Living Systems
              </h2>
            </div>
            <p className="font-body text-[14px] text-ink-muted max-w-md">
              Explore extruded aluminum shading and insulated glazing systems engineered to EN 13561 wind and snow standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {PRODUCT_GROUPS.map((group) => (
              <Link
                key={group.slug}
                href={`/products/${group.slug}`}
                className="group flex flex-col justify-between bg-white rounded-[12px] border border-border-subtle overflow-hidden hover:border-brand-burgundy transition-colors duration-150"
              >
                <div className="flex flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden border-b border-border-subtle bg-warm-stone">
                    <ArchImage
                      src={group.thumbnail}
                      alt={group.name}
                      className="group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                  </div>
                  <div className="p-5 flex flex-col gap-2">
                    <h3 className="font-title text-[16px] font-bold text-charcoal group-hover:text-brand-burgundy transition-colors leading-snug">
                      {group.name}
                    </h3>
                    <p className="font-body text-[13px] text-ink-muted leading-relaxed">
                      {group.megaSubtitle}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-1 inline-flex items-center gap-1.5 font-label text-[12px] font-bold uppercase tracking-[0.04em] text-brand-burgundy">
                  <span>View Models</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ENGINEERING & CNC PRODUCTION HIGHLIGHT */}
      <section className="py-16 lg:py-20 bg-warm-stone border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative aspect-[4/3] rounded-[12px] overflow-hidden border border-border-subtle">
              <ArchImage
                src={MEDIA.factoryCnc}
                alt="Automated CNC aluminum machining center"
                sizes="(max-width: 1024px) 100vw, 25vw"
              />
            </div>
            <div className="relative aspect-[4/3] rounded-[12px] overflow-hidden border border-border-subtle">
              <ArchImage
                src={MEDIA.factoryProfiles}
                alt="High-strength architectural aluminum profile stock"
                sizes="(max-width: 1024px) 100vw, 25vw"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-label text-[12px] font-semibold text-brand-burgundy uppercase tracking-[0.06em]">
              Corporate &amp; Manufacturing
            </span>
            <h2 className="font-headline text-[28px] lg:text-[32px] leading-[1.2] font-extrabold text-charcoal uppercase text-balance">
              European Standards at Every Stage
            </h2>
            <p className="font-body text-[15px] leading-[1.6] text-ink-muted">
              Every Bialti profile is extruded from primary 6063-T6 aluminum billet inside our 10,000+ m² Istanbul facility, CNC-machined to sub-millimeter tolerances, and finished in Qualicoat Seaside powder-coating lines.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4 border-t border-border-subtle">
              <div className="flex flex-col gap-1">
                <ShieldCheck className="w-4 h-4 text-brand-burgundy" aria-hidden="true" />
                <span className="font-title text-[14px] font-bold text-charcoal">CE &amp; EN 13561</span>
                <span className="font-body text-[12px] text-ink-muted">Wind &amp; snow certified</span>
              </div>
              <div className="flex flex-col gap-1">
                <Layers className="w-4 h-4 text-brand-burgundy" aria-hidden="true" />
                <span className="font-title text-[14px] font-bold text-charcoal">6063-T6 Billet</span>
                <span className="font-body text-[12px] text-ink-muted">Qualicoat Seaside finish</span>
              </div>
              <div className="flex flex-col gap-1">
                <Ruler className="w-4 h-4 text-brand-burgundy" aria-hidden="true" />
                <span className="font-title text-[14px] font-bold text-charcoal">CAD / BIM Ready</span>
                <span className="font-body text-[12px] text-ink-muted">Full architectural drawings</span>
              </div>
            </div>
            <div className="pt-2">
              <Link
                href="/corporate"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] bg-charcoal text-white font-label text-[12px] font-bold uppercase tracking-[0.05em] hover:bg-brand-burgundy transition-colors"
              >
                <span>About BIALTI</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED CASE STUDY & REFERENCES */}
      <section className="py-16 lg:py-20 bg-white border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="font-label text-[12px] font-semibold text-brand-burgundy uppercase tracking-[0.06em]">
                Architectural References
              </span>
              <h2 className="font-headline text-[28px] lg:text-[32px] leading-[1.2] font-extrabold text-charcoal uppercase">
                Selected Landmarks
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 font-label text-[13px] font-bold uppercase tracking-[0.05em] text-brand-burgundy hover:underline underline-offset-4"
            >
              <span>Explore All Projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <article className="bg-warm-stone rounded-[12px] border border-border-subtle overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[340px]">
              <ArchImage
                src={featuredProject.image}
                alt={featuredProject.imageAlt}
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>
            <div className="lg:col-span-5 p-8 flex flex-col justify-center gap-4">
              <div className="flex items-center gap-2 font-label text-[12px]">
                <span className="text-brand-burgundy font-semibold uppercase">Featured Case Study</span>
                <span className="text-ink-muted" aria-hidden="true">·</span>
                <span className="text-ink-muted uppercase">{featuredProject.location}</span>
              </div>
              <h3 className="font-headline text-[24px] font-extrabold text-charcoal uppercase">
                {featuredProject.title}
              </h3>
              <p className="font-body text-[14px] leading-relaxed text-ink-muted">
                {featuredProject.summary}
              </p>
              <div className="grid grid-cols-2 gap-4 py-4 border-y border-border-subtle">
                <div>
                  <span className="block font-label text-[11px] text-ink-muted uppercase">Total Area</span>
                  <span className="font-mono text-[14px] font-medium text-charcoal tabular-nums">
                    {featuredProject.area}
                  </span>
                </div>
                <div>
                  <span className="block font-label text-[11px] text-ink-muted uppercase">Systems</span>
                  <span className="font-mono text-[14px] font-medium text-charcoal">
                    {featuredProject.system}
                  </span>
                </div>
              </div>
              <Link
                href={featuredProject.systemHref}
                className="inline-flex items-center gap-1.5 font-label text-[12px] font-bold uppercase tracking-[0.04em] text-brand-burgundy hover:underline underline-offset-4"
              >
                <span>View System Used</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {secondaryProjects.map((project) => (
              <article
                key={project.slug}
                className="group bg-white rounded-[12px] border border-border-subtle overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-border-subtle">
                    <ArchImage
                      src={project.image}
                      alt={project.imageAlt}
                      className="group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-5 flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2 font-label text-[11px]">
                      <span className="text-brand-burgundy font-semibold uppercase">{project.location}</span>
                      <span className="text-ink-muted tabular-nums">{project.area}</span>
                    </div>
                    <h3 className="font-title text-[16px] font-bold text-charcoal">{project.title}</h3>
                    <p className="font-body text-[13px] text-ink-muted leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <Link
                    href={project.systemHref}
                    className="inline-flex items-center gap-1 font-label text-[12px] font-bold uppercase text-brand-burgundy hover:underline underline-offset-4"
                  >
                    <span>View System Used</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ARCHITECTURAL JOURNAL PREVIEW */}
      <section className="py-16 bg-warm-stone">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border-subtle pb-4">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-brand-burgundy uppercase tracking-[0.06em]">
                Architectural Journal
              </span>
              <h2 className="font-headline text-[24px] lg:text-[28px] font-extrabold text-charcoal uppercase">
                Latest Publications
              </h2>
            </div>
            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 font-label text-[13px] font-bold uppercase tracking-[0.05em] text-brand-burgundy hover:underline underline-offset-4"
            >
              <span>All Articles</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {latestArticles.map((art) => (
              <article
                key={art.slug}
                className="flex flex-col justify-between bg-white rounded-[12px] border border-border-subtle overflow-hidden"
              >
                <div>
                  <div className="relative aspect-[16/10] border-b border-border-subtle overflow-hidden">
                    <ArchImage
                      src={art.image}
                      alt={art.imageAlt}
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-3">
                    <span className="font-label text-[11px] font-semibold text-brand-burgundy uppercase tabular-nums">
                      {art.date} · {art.readTime}
                    </span>
                    <h3 className="font-headline text-[17px] font-bold text-charcoal leading-snug">
                      {art.title}
                    </h3>
                    <p className="font-body text-[13px] text-ink-muted leading-relaxed">
                      {art.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <Link
                    href={`/news/${art.slug}`}
                    className="inline-flex items-center gap-1.5 font-label text-[12px] font-bold uppercase tracking-[0.05em] text-brand-burgundy hover:underline underline-offset-4"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <QuoteForm
        eyebrow="Quote & Survey Form"
        title="Start Your Architectural Project"
        description="Our dedicated engineers and architects provide complimentary site surveys, 3D project modeling, and tailored proposals for your space."
        buttonLabel="Request Free Survey & Quote"
        surface="white"
        variant="sector"
      />
    </>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import {
  Download,
  ArrowRight,
  Eye,
  X,
  ExternalLink,
  BookOpen,
} from 'lucide-react';
import { PRODUCT_GROUPS, RAL_FINISHES, MEDIA, type ProductGroup } from '@/lib/data';
import { ArchImage } from './ArchImage';

type FilterCategory =
  | 'All'
  | 'Pergola Systems'
  | 'Glazing & Enclosure'
  | 'Shading & Protection';

const CATEGORIES: FilterCategory[] = [
  'All',
  'Pergola Systems',
  'Glazing & Enclosure',
  'Shading & Protection',
];

function getGroupCategory(slug: string): Exclude<FilterCategory, 'All'> {
  if (slug === 'bioclimatic' || slug === 'fabric-pergola') {
    return 'Pergola Systems';
  }
  if (
    slug === 'winter-garden' ||
    slug === 'guillotine-glass' ||
    slug === 'sliding-system'
  ) {
    return 'Glazing & Enclosure';
  }
  return 'Shading & Protection';
}

function downloadTextFile(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function buildMasterCatalogContent() {
  const lines = [
    'BIALTI OUTDOOR SOLUTIONS — 2026 MASTER E-CATALOG SUMMARY',
    '========================================================',
    'Headquarters: Akcaburgaz Mah. 3022. Sok. No:12, Esenyurt / Istanbul, Turkey',
    'Phone: +90 (212) 674 15 12 | Email: info@bialti.com',
    'Online Catalog: https://bialti.com/catalog/',
    '',
    'PRODUCT PORTFOLIO (8 ARCHITECTURAL SYSTEM GROUPS)',
    '-------------------------------------------------',
  ];

  PRODUCT_GROUPS.forEach((group) => {
    lines.push('');
    lines.push(`${group.number}. ${group.name.toUpperCase()}`);
    lines.push(group.heroDescription);
    group.models.forEach((model) => {
      lines.push(
        `   - ${model.code} (${model.name}) | Max Span: ${model.maxSpan} | Wind: ${model.windRating} | Drive: ${model.drive}`
      );
    });
  });

  lines.push('');
  lines.push('STANDARD RAL POWDER-COATING FINISHES (QUALICOAT SEASIDE)');
  lines.push('--------------------------------------------------------');
  RAL_FINISHES.forEach((r) => {
    lines.push(`   - ${r.code}: ${r.name}`);
  });

  return lines.join('\n');
}

function buildGroupBrochureContent(group: ProductGroup) {
  const lines = [
    `BIALTI OUTDOOR SOLUTIONS — ${group.name.toUpperCase()} BROCHURE`,
    '================================================================',
    `Product Group: ${group.number} · ${group.shortName}`,
    '',
    group.heroDescription,
    '',
    'MODELS & TECHNICAL SPECIFICATIONS',
    '---------------------------------',
  ];

  group.models.forEach((model) => {
    lines.push('');
    lines.push(`[${model.code}] ${model.name} (${model.tag})`);
    lines.push(model.fullDescription);
    model.specs.forEach((spec) => {
      lines.push(`  • ${spec.label}: ${spec.value}`);
    });
  });

  lines.push('');
  lines.push('Contact: info@bialti.com | +90 (212) 674 15 12');
  lines.push('Official Online Catalog: https://bialti.com/catalog/');
  return lines.join('\n');
}

export function CatalogClient() {
  const [filter, setFilter] = useState<FilterCategory>('All');
  const [previewGroup, setPreviewGroup] = useState<ProductGroup | null>(null);

  const visibleGroups =
    filter === 'All'
      ? PRODUCT_GROUPS
      : PRODUCT_GROUPS.filter((g) => getGroupCategory(g.slug) === filter);

  return (
    <>
      {/* FEATURED MASTER CATALOG */}
      <section className="py-12 lg:py-16 bg-white border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <article className="bg-warm-stone rounded-[12px] border border-border-subtle overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:min-h-[340px] border-b lg:border-b-0 lg:border-r border-border-subtle">
              <ArchImage
                src={MEDIA.heroBioclimatic}
                alt="BIALTI 2026 General Architectural E-Catalog"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center gap-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-brand-burgundy text-white font-label text-[11px] font-semibold uppercase tracking-[0.06em]">
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>2026 Edition</span>
                </span>
                <span className="font-mono text-[12px] text-ink-muted">
                  8 System Groups · Technical Overview
                </span>
              </div>

              <h2 className="font-headline text-[26px] sm:text-[30px] leading-[1.18] font-extrabold text-charcoal uppercase">
                BIALTI General Outdoor Solutions Catalog
              </h2>

              <p className="font-body text-[15px] leading-[1.65] text-ink-muted">
                Browse all architectural shading and motorized glazing systems in one place — covering Bioclimatic Pergolas, Fabric Pergolas, Winter Gardens, Guillotine Glass, Zip Screens, Sliding Systems, Wind Breakers, and Bespoke Engineering.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="https://bialti.com/catalog/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[6px] bg-brand-burgundy text-white font-label text-[12px] font-bold uppercase tracking-[0.05em] hover:bg-brand-burgundy-dark transition-colors whitespace-nowrap"
                >
                  <span>Open Online Catalog</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() =>
                    downloadTextFile(
                      'BIALTI-2026-General-Catalog.txt',
                      buildMasterCatalogContent()
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-outline-soft bg-white text-charcoal font-label text-[12px] font-bold uppercase tracking-[0.05em] hover:border-brand-burgundy hover:text-brand-burgundy transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Summary</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* FILTERABLE SYSTEM BROCHURES */}
      <section className="py-14 lg:py-20 bg-warm-stone border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-border-subtle pb-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-[12px] font-semibold text-brand-burgundy uppercase tracking-[0.06em]">
                System Brochures &amp; Spec Sheets
              </span>
              <h2 className="font-headline text-[26px] lg:text-[32px] font-extrabold text-charcoal uppercase">
                Product Group Catalogs
              </h2>
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter catalogs by category"
            >
              {CATEGORIES.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    aria-pressed={active}
                    className={`px-4 py-2 rounded-full font-label text-[12px] font-bold uppercase tracking-[0.04em] transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-brand-burgundy text-white border border-brand-burgundy'
                        : 'bg-white text-charcoal border border-border-subtle hover:border-brand-burgundy hover:text-brand-burgundy'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {visibleGroups.map((group) => (
              <article
                key={group.slug}
                className="group flex flex-col justify-between bg-white rounded-[12px] border border-border-subtle overflow-hidden hover:border-brand-burgundy transition-colors"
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
                  <div className="p-5 flex flex-col gap-2.5">
                    <span className="font-label text-[11px] font-semibold uppercase tracking-[0.05em] text-brand-burgundy">
                      {getGroupCategory(group.slug)}
                    </span>
                    <h3 className="font-title text-[16px] font-bold text-charcoal leading-snug">
                      {group.name}
                    </h3>
                    <p className="font-mono text-[11px] text-ink-muted leading-relaxed">
                      {group.models.map((m) => m.code).join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-1 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPreviewGroup(group)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-[6px] bg-warm-stone text-charcoal font-label text-[11px] font-bold uppercase tracking-[0.04em] hover:bg-charcoal hover:text-white transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Preview</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        downloadTextFile(
                          `BIALTI-${group.slug}-brochure.txt`,
                          buildGroupBrochureContent(group)
                        )
                      }
                      aria-label={`Download ${group.name} brochure`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-[6px] bg-brand-burgundy text-white font-label text-[11px] font-bold uppercase tracking-[0.04em] hover:bg-brand-burgundy-dark transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Spec Sheet</span>
                    </button>
                  </div>
                  <Link
                    href={`/products/${group.slug}`}
                    className="inline-flex items-center justify-center gap-1 pt-1 font-label text-[11px] font-bold uppercase tracking-[0.04em] text-brand-burgundy hover:underline underline-offset-4"
                  >
                    <span>Explore System Page</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* QUICK PREVIEW MODAL */}
      <AnimatePresence>
        {previewGroup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setPreviewGroup(null)}
            className="fixed inset-0 z-50 bg-charcoal/75 backdrop-blur-[2px] flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={`${previewGroup.name} catalog preview`}
              className="w-full max-w-3xl max-h-[85vh] overflow-y-auto bg-white rounded-[12px] border border-border-subtle shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white border-b border-border-subtle">
                <div className="flex flex-col">
                  <span className="font-label text-[11px] font-semibold text-brand-burgundy uppercase tracking-[0.05em]">
                    Catalog Quick Preview
                  </span>
                  <h3 className="font-headline text-[20px] font-extrabold text-charcoal uppercase">
                    {previewGroup.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewGroup(null)}
                  aria-label="Close preview"
                  className="w-9 h-9 rounded-full inline-flex items-center justify-center text-ink-muted hover:bg-warm-stone hover:text-charcoal cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="p-6 flex flex-col gap-6">
                <div className="relative aspect-[16/9] rounded-[8px] overflow-hidden border border-border-subtle">
                  <ArchImage
                    src={previewGroup.heroImage}
                    alt={previewGroup.heroImageAlt}
                    sizes="720px"
                  />
                </div>

                <p className="font-body text-[14px] leading-[1.65] text-ink-muted">
                  {previewGroup.heroDescription}
                </p>

                <div className="flex flex-col gap-4">
                  {previewGroup.models.map((model) => (
                    <div
                      key={model.slug}
                      className="rounded-[8px] border border-border-subtle bg-warm-stone/60 p-4 flex flex-col gap-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[14px] font-semibold text-brand-burgundy">
                          {model.code}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-[6px] bg-white border border-border-subtle font-label text-[11px] font-semibold uppercase text-charcoal">
                          {model.tag}
                        </span>
                      </div>
                      <h4 className="font-title text-[16px] font-bold text-charcoal">
                        {model.name}
                      </h4>
                      <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[12px] font-body">
                        <div>
                          <dt className="text-ink-muted">Max Span</dt>
                          <dd className="font-title font-bold text-charcoal tabular-nums">
                            {model.maxSpan}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-ink-muted">Wind Rating</dt>
                          <dd className="font-title font-bold text-charcoal tabular-nums">
                            {model.windRating}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-ink-muted">Snow Load</dt>
                          <dd className="font-title font-bold text-charcoal tabular-nums">
                            {model.snowLoad}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-ink-muted">Automation</dt>
                          <dd className="font-title font-bold text-charcoal">
                            {model.drive}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-border-subtle">
                  <button
                    type="button"
                    onClick={() =>
                      downloadTextFile(
                        `BIALTI-${previewGroup.slug}-brochure.txt`,
                        buildGroupBrochureContent(previewGroup)
                      )
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] bg-brand-burgundy text-white font-label text-[12px] font-bold uppercase tracking-[0.05em] hover:bg-brand-burgundy-dark transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download Spec Sheet</span>
                  </button>
                  <Link
                    href={`/products/${previewGroup.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-outline-soft text-charcoal font-label text-[12px] font-bold uppercase tracking-[0.05em] hover:border-brand-burgundy hover:text-brand-burgundy transition-colors"
                  >
                    <span>Open Full Page</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

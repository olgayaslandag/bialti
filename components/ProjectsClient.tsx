'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, X, MapPin, Ruler, Calendar } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROJECTS, type ProjectItem } from '@/lib/data';
import { ArchImage } from './ArchImage';
import { QuoteForm } from './QuoteForm';

const SECTORS = ['All', 'Residential', 'Hospitality', 'Fine Dining', 'Commercial'] as const;
type SectorFilter = (typeof SECTORS)[number];

export function ProjectsClient() {
  const [sector, setSector] = useState<SectorFilter>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const featured = PROJECTS.find((p) => p.featured) || PROJECTS[0];
  const galleryAll = PROJECTS.filter((p) => !p.featured);
  const filtered =
    sector === 'All' ? galleryAll : galleryAll.filter((p) => p.sector === sector);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      {/* PAGE HEADER & FEATURED CASE STUDY */}
      <section className="bg-warm-stone py-12 lg:py-16 border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col gap-2.5 max-w-2xl">
              <span className="inline-flex items-center self-start px-3 py-1 rounded-[4px] bg-brand-burgundy text-white font-label text-[11px] font-semibold uppercase tracking-[0.06em]">
                500+ Completed Projects · 8 Countries
              </span>
              <h1 className="font-display text-[34px] lg:text-[44px] leading-[1.15] font-extrabold text-charcoal uppercase text-balance">
                Architectural References
              </h1>
              <p className="font-body text-[16px] leading-[1.6] text-ink-muted">
                Signature residential villas, luxury hospitality terraces, and fine-dining venues engineered with Bialti bioclimatic and glazing systems.
              </p>
            </div>

            <a
              href="#quote"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-border-subtle bg-white text-charcoal font-label text-[12px] font-bold uppercase tracking-[0.05em] hover:border-brand-burgundy hover:text-brand-burgundy transition-colors shrink-0 whitespace-nowrap"
            >
              <span>Request Similar Project</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* FEATURED CASE STUDY */}
          <article className="bg-white rounded-[12px] border border-border-subtle overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[360px] bg-warm-stone">
              <ArchImage
                src={featured.image}
                alt={featured.imageAlt}
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>
            <div className="lg:col-span-5 p-8 flex flex-col justify-center gap-5">
              <div className="flex items-center gap-2 font-label text-[12px]">
                <span className="text-brand-burgundy font-semibold uppercase">
                  Featured Case Study
                </span>
                <span className="text-ink-muted" aria-hidden="true">
                  ·
                </span>
                <span className="text-ink-muted uppercase">{featured.location}</span>
              </div>
              <h2 className="font-headline text-[24px] font-extrabold text-charcoal uppercase">
                {featured.title}
              </h2>
              <p className="font-body text-[14px] leading-relaxed text-ink-muted">
                {featured.summary}
              </p>
              <div className="grid grid-cols-2 gap-4 py-4 border-y border-border-subtle">
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-[11px] text-ink-muted uppercase">
                    Total Area
                  </span>
                  <span className="font-mono text-[14px] font-medium text-charcoal tabular-nums">
                    {featured.area}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-[11px] text-ink-muted uppercase">
                    Systems Installed
                  </span>
                  <span className="font-mono text-[14px] font-medium text-charcoal">
                    {featured.system}
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => setActiveProject(featured)}
                  className="inline-flex items-center gap-1.5 font-label text-[12px] font-bold text-brand-burgundy hover:text-brand-burgundy-dark transition-colors cursor-pointer"
                >
                  <span>Read Case Brief</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <a
                  href="#quote"
                  className="inline-flex items-center gap-1.5 font-label text-[12px] font-semibold text-ink-muted hover:text-charcoal transition-colors"
                >
                  <span>Request Proposal</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* FILTER BAR & PROJECT GALLERY GRID */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border-subtle pb-4">
            <div
              className="flex flex-wrap items-center gap-1.5 p-1 bg-warm-stone rounded-[8px]"
              role="group"
              aria-label="Filter projects by sector"
            >
              {SECTORS.map((item) => {
                const active = sector === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSector(item)}
                    className={`px-3.5 py-1.5 rounded-[6px] font-label text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-white text-charcoal shadow-sm'
                        : 'text-ink-muted hover:text-charcoal'
                    }`}
                  >
                    {item === 'All' ? 'All Projects' : item}
                  </button>
                );
              })}
            </div>

            <span className="font-label text-[12px] font-semibold text-ink-muted uppercase tabular-nums">
              {filtered.length} {filtered.length === 1 ? 'Project' : 'Projects'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filtered.map((project) => (
              <article
                key={project.slug}
                className="group bg-white rounded-[12px] border border-border-subtle overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow duration-150"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="block w-full text-left cursor-pointer"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-warm-stone border-b border-border-subtle">
                      <ArchImage
                        src={project.image}
                        alt={project.imageAlt}
                        className="group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>
                  </button>
                  <div className="p-5 flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2 font-label text-[12px]">
                      <span className="text-brand-burgundy font-semibold uppercase">
                        {project.location}
                      </span>
                      <span className="text-ink-muted tabular-nums">{project.area}</span>
                    </div>
                    <h3 className="font-title text-[16px] font-bold text-charcoal">
                      {project.title}
                    </h3>
                    <p className="font-body text-[13px] leading-relaxed text-ink-muted">
                      {project.summary}
                    </p>
                  </div>
                </div>
                <footer className="px-5 pb-5 pt-1 flex items-center justify-between gap-4">
                  <Link
                    href={project.systemHref}
                    className="inline-flex items-center gap-1 font-label text-[12px] font-bold text-brand-burgundy hover:text-brand-burgundy-dark transition-colors"
                  >
                    <span>View System Used</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="font-label text-[11px] font-semibold uppercase text-ink-muted hover:text-charcoal cursor-pointer"
                  >
                    Details
                  </button>
                </footer>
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
        surface="stone"
        variant="sector"
      />

      {/* CASE STUDY MODAL */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 bg-charcoal/75 backdrop-blur-[2px] flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-white rounded-[12px] border border-border-subtle overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
              role="dialog"
              aria-modal="true"
              aria-label={activeProject.title}
            >
              <div className="relative aspect-[16/9] bg-warm-stone">
                <ArchImage
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  sizes="(max-width: 768px) 100vw, 672px"
                />
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close case study"
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-charcoal/80 text-white flex items-center justify-center hover:bg-brand-burgundy transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <div className="p-6 sm:p-8 flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-3 font-label text-[12px] text-ink-muted">
                  <span className="text-brand-burgundy font-semibold uppercase">
                    {activeProject.sector}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    {activeProject.location}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                    {activeProject.area}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    {activeProject.year}
                  </span>
                </div>
                <h2 className="font-headline text-[24px] font-extrabold text-charcoal uppercase">
                  {activeProject.title}
                </h2>
                <p className="font-body text-[14px] leading-relaxed text-ink-muted">
                  {activeProject.summary}
                </p>
                <div className="p-4 rounded-[6px] bg-warm-stone border border-border-subtle">
                  <span className="block font-label text-[11px] font-bold uppercase text-brand-burgundy mb-1">
                    Engineering Note
                  </span>
                  <p className="font-body text-[13px] leading-relaxed text-charcoal">
                    {activeProject.engineeringNote}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href={activeProject.systemHref}
                    onClick={() => setActiveProject(null)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] bg-brand-burgundy text-white font-label text-[12px] font-bold uppercase tracking-[0.05em] hover:bg-brand-burgundy-dark transition-colors"
                  >
                    <span>Explore System Specification</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    className="px-4 py-2.5 rounded-[6px] border border-border-subtle font-label text-[12px] font-semibold uppercase text-charcoal hover:bg-warm-stone transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

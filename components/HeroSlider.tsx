'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { MEDIA } from '@/lib/data';
import { ArchImage } from './ArchImage';

type Slide = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  image: string;
  imageAlt: string;
};

const SLIDES: Slide[] = [
  {
    id: 'bioclimatic',
    eyebrow: 'Architectural Outdoor Living · Istanbul',
    title: 'Engineered Aluminum Pergola & Glazing Systems',
    description:
      'BIALTI designs, extrudes, and manufactures bioclimatic louvered roofs, retractable fabric pergolas, winter gardens, and motorized guillotine glass enclosures for four-season residential and hospitality architecture.',
    ctaLabel: 'Explore Bioclimatic',
    ctaHref: '/products/bioclimatic',
    secondaryLabel: 'All 8 Systems',
    secondaryHref: '#products',
    image: MEDIA.heroBioclimatic,
    imageAlt: 'BIALTI bioclimatic aluminum louvered pergola terrace',
  },
  {
    id: 'guillotine',
    eyebrow: 'Vertical Motorized Glazing · VERTIGLASS-I28',
    title: 'Four-Season Guillotine Glass Enclosures',
    description:
      'Zero lateral stacking clearance and insulated 28 mm argon-filled safety glazing transform open balconies and fine-dining terraces into wind-protected acoustic spaces in seconds.',
    ctaLabel: 'Explore Guillotine Glass',
    ctaHref: '/products/guillotine-glass',
    secondaryLabel: 'View Projects',
    secondaryHref: '/projects',
    image: MEDIA.prodGuillotineGlass,
    imageAlt: 'Motorized guillotine glass terrace enclosure',
  },
  {
    id: 'fabric',
    eyebrow: 'Wide-Span Hospitality · PABRI-700',
    title: 'Retractable Blackout Fabric Pergolas',
    description:
      'Tensioned waterproof PVC membranes spanning up to 13 meters with concealed drainage gutters and dimmable perimeter LED lighting for waterfront restaurants and resort lounges.',
    ctaLabel: 'Explore Fabric Pergola',
    ctaHref: '/products/fabric-pergola',
    secondaryLabel: 'All 8 Systems',
    secondaryHref: '#products',
    image: MEDIA.projBosphorusRest,
    imageAlt: 'Bosphorus waterfront terrace with retractable fabric pergola',
  },
  {
    id: 'winter-garden',
    eyebrow: 'Thermal Architecture · LOWIN-400',
    title: 'Panoramic Winter Garden Systems',
    description:
      'Thermally broken aluminum rafters paired with solar-control insulated triple glazing bring natural daylight and condensation-free comfort through every winter climate.',
    ctaLabel: 'Explore Winter Garden',
    ctaHref: '/products/winter-garden',
    secondaryLabel: 'View Projects',
    secondaryHref: '/projects',
    image: MEDIA.prodWinterGarden,
    imageAlt: 'Thermally insulated panoramic winter garden enclosure',
  },
];

const STATS = [
  { value: '15+', label: 'Years of Engineering' },
  { value: '10,000+ m²', label: 'Indoor CNC Facility' },
  { value: '500+', label: 'Delivered Projects' },
  { value: '8+', label: 'Export Countries' },
];

const AUTO_ADVANCE_MS = 6500;

export function HeroSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  const goPrev = () =>
    setActive((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const goNext = () => setActive((prev) => (prev + 1) % SLIDES.length);

  const slide = SLIDES[active];

  return (
    <section
      className="relative w-full h-[100svh] min-h-[640px] max-h-[1080px] bg-charcoal text-white overflow-hidden flex flex-col justify-between"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Featured outdoor living systems"
    >
      {/* Fullscreen Background Slides — all mounted and eagerly loaded for zero-flash transitions */}
      <div className="absolute inset-0">
        {SLIDES.map((s, idx) => {
          const isActive = idx === active;
          return (
            <motion.div
              key={s.id}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: isActive ? 1 : 1.05,
              }}
              transition={{
                opacity: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
                scale: { duration: isActive ? 6.5 : 0.75, ease: 'easeOut' },
              }}
              aria-hidden={!isActive}
              className={`absolute inset-0 pointer-events-none ${
                isActive ? 'z-[1]' : 'z-0'
              }`}
            >
              <ArchImage
                src={s.image}
                alt={s.imageAlt}
                priority
                sizes="100vw"
              />
            </motion.div>
          );
        })}
      </div>

      {/* Architectural Readability Scrims (top protects overlay header, left protects headline) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/25 to-black/80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/40 to-transparent"
      />

      {/* Top Spacer matching overlay utility bar + navbar height */}
      <div className="h-16 sm:h-[116px] shrink-0" aria-hidden="true" />

      {/* Center Slide Copy */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 flex-1 flex flex-col justify-center py-6">
        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-5"
            >
              <span className="inline-flex items-center self-start px-3 py-1 rounded-[4px] bg-brand-burgundy text-white font-label text-[11px] font-semibold uppercase tracking-[0.06em]">
                {slide.eyebrow}
              </span>
              <h1 className="font-display text-[32px] sm:text-[44px] lg:text-[56px] leading-[1.08] font-extrabold text-white uppercase tracking-[-0.02em] text-balance drop-shadow-[0_2px_16px_rgba(0,0,0,0.35)]">
                {slide.title}
              </h1>
              <p className="font-body text-[15px] sm:text-[17px] leading-[1.6] text-white/85 max-w-[58ch]">
                {slide.description}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href={slide.ctaHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[6px] bg-brand-burgundy text-white font-label text-[13px] font-bold uppercase tracking-[0.05em] hover:bg-brand-burgundy-dark transition-colors whitespace-nowrap"
                >
                  <span>{slide.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                {slide.secondaryHref.startsWith('#') ? (
                  <a
                    href={slide.secondaryHref}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/45 text-white bg-black/15 backdrop-blur-[2px] font-label text-[13px] font-bold uppercase tracking-[0.05em] hover:bg-white hover:text-charcoal hover:border-white transition-colors whitespace-nowrap"
                  >
                    <span>{slide.secondaryLabel}</span>
                    <ArrowDown className="w-4 h-4" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href={slide.secondaryHref}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/45 text-white bg-black/15 backdrop-blur-[2px] font-label text-[13px] font-bold uppercase tracking-[0.05em] hover:bg-white hover:text-charcoal hover:border-white transition-colors whitespace-nowrap"
                  >
                    <span>{slide.secondaryLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Slider Controls Row — anchored directly above the stats strip */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pb-5 sm:pb-6 shrink-0 flex items-center justify-between gap-4">
        {/* Slide Progress Indicators */}
        <div className="flex items-center gap-3" role="tablist" aria-label="Slide selection">
          {SLIDES.map((s, idx) => {
            const isActive = idx === active;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Slide ${idx + 1}: ${s.title}`}
                onClick={() => setActive(idx)}
                className="group flex flex-col gap-1.5 cursor-pointer py-1"
              >
                <span
                  className={`font-mono text-[11px] leading-none tabular-nums transition-colors ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-white/55 group-hover:text-white/85'
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="relative w-10 sm:w-14 h-[2px] bg-white/25 overflow-hidden rounded-full block">
                  {isActive && (
                    <motion.span
                      key={`${s.id}-${active}-${paused ? 'p' : 'r'}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: paused ? 1 : 1 }}
                      transition={{
                        duration: paused ? 0.2 : AUTO_ADVANCE_MS / 1000,
                        ease: 'linear',
                      }}
                      className="absolute inset-0 bg-brand-burgundy origin-left"
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {/* Prev / Next Arrows */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="w-10 h-10 rounded-full border border-white/35 bg-black/25 backdrop-blur-[2px] text-white flex items-center justify-center hover:bg-brand-burgundy hover:border-brand-burgundy transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="w-10 h-10 rounded-full border border-white/35 bg-black/25 backdrop-blur-[2px] text-white flex items-center justify-center hover:bg-brand-burgundy hover:border-brand-burgundy transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Bottom Key Figures Strip */}
      <div className="relative z-10 border-t border-white/15 bg-footer-bg/55 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 sm:py-5 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-0.5">
              <span className="font-display text-[22px] sm:text-[26px] font-extrabold text-white tabular-nums leading-none">
                {stat.value}
              </span>
              <span className="font-label text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.05em] text-white/70">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

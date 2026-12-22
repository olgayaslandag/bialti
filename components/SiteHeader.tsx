'use client';

import React, { useState, useEffect, useRef, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import {
  Phone,
  Mail,
  ChevronDown,
  Search,
  X,
  ArrowRight,
  Building2,
  Flag,
  Users,
  BadgeCheck,
  Factory,
  Wrench,
  Award,
  Globe,
  BookOpen,
  Compass,
  MapPin,
  Handshake,
  CheckCircle2,
  Menu,
  ChevronsRight,
} from 'lucide-react';
import { BialtiLogo } from './BialtiLogo';
import { ArchImage } from './ArchImage';
import { useLanguage, LANGS, LANG_META, type LangCode } from './LanguageContext';
import { PRODUCT_GROUPS, PROJECTS, ARTICLES, MEDIA } from '@/lib/data';

function FlagIcon({
  code,
  className = '',
}: {
  code: LangCode;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const meta = LANG_META[code];

  if (failed) {
    return (
      <span className="font-label text-[11px] font-semibold leading-none">
        {code}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://flagcdn.com/w40/${meta.flag}.png`}
      srcSet={`https://flagcdn.com/w40/${meta.flag}.png 1x, https://flagcdn.com/w80/${meta.flag}.png 2x`}
      alt={meta.label}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`block object-cover rounded-[2px] ${className}`}
    />
  );
}

function subscribeScroll(cb: () => void) {
  window.addEventListener('scroll', cb, { passive: true });
  return () => window.removeEventListener('scroll', cb);
}

function getScrollSnapshot() {
  return window.scrollY > 36;
}

function getScrollServerSnapshot() {
  return false;
}

export function SiteHeader() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const [openMenu, setOpenMenu] = useState<'corporate' | 'products' | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [prevPath, setPrevPath] = useState(pathname);
  const headerRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const scrolled = useSyncExternalStore(
    subscribeScroll,
    getScrollSnapshot,
    getScrollServerSnapshot
  );

  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setOpenMenu(null);
    setMobileOpen(false);
    setSearchOpen(false);
  }

  const isHome = pathname === '/';
  const isOverlay = isHome && !scrolled && !openMenu && !mobileOpen;

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  const normalized = searchQuery.trim().toLowerCase();
  const matchingProducts = normalized
    ? PRODUCT_GROUPS.filter(
        (p) =>
          p.name.toLowerCase().includes(normalized) ||
          p.megaSubtitle.toLowerCase().includes(normalized) ||
          p.models.some(
            (m) =>
              m.code.toLowerCase().includes(normalized) ||
              m.name.toLowerCase().includes(normalized)
          )
      )
    : PRODUCT_GROUPS.slice(0, 4);

  const matchingProjects = normalized
    ? PROJECTS.filter(
        (p) =>
          p.title.toLowerCase().includes(normalized) ||
          p.location.toLowerCase().includes(normalized) ||
          p.system.toLowerCase().includes(normalized)
      )
    : PROJECTS.slice(0, 2);

  const matchingArticles = normalized
    ? ARTICLES.filter(
        (a) =>
          a.title.toLowerCase().includes(normalized) ||
          a.excerpt.toLowerCase().includes(normalized) ||
          a.category.toLowerCase().includes(normalized)
      )
    : ARTICLES.slice(0, 2);

  const isCorporateActive = pathname.startsWith('/corporate');
  const isProductsActive = pathname.startsWith('/products');
  const isProjectsActive = pathname.startsWith('/projects');
  const isNewsActive = pathname.startsWith('/news');

  return (
    <>
      {/* Top Utility Bar (scrolls away; overlays hero on homepage) */}
      <div
        className={`border-b hidden sm:block transition-colors duration-200 ${
          isHome
            ? 'absolute inset-x-0 top-0 z-40 bg-black/25 backdrop-blur-[2px] border-white/15 text-white'
            : 'bg-footer-bg text-on-footer border-dark-outline-variant'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <a
              href="tel:+902126741512"
              className={`inline-flex items-center gap-1.5 font-label text-[12px] hover:text-white transition-colors tabular-nums whitespace-nowrap shrink-0 ${
                isHome ? 'text-white/85' : 'text-charcoal-muted'
              }`}
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>+90 (212) 674 15 12</span>
            </a>
            <a
              href="mailto:info@bialti.com"
              className={`hidden md:inline-flex items-center gap-1.5 font-label text-[12px] hover:text-white transition-colors whitespace-nowrap shrink-0 ${
                isHome ? 'text-white/85' : 'text-charcoal-muted'
              }`}
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>info@bialti.com</span>
            </a>
          </div>

          <div
            className="flex items-center gap-1.5 shrink-0"
            role="group"
            aria-label="Language selection"
          >
            {LANGS.map((code) => {
              const isActive = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={isActive}
                  aria-label={LANG_META[code].label}
                  title={LANG_META[code].label}
                  className={`inline-flex items-center justify-center p-1 rounded-[3px] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white ${
                    isActive
                      ? 'opacity-100 ring-1 ring-white/80 bg-white/10'
                      : 'opacity-55 hover:opacity-100 hover:bg-white/5'
                  }`}
                >
                  <FlagIcon code={code} className="w-[18px] h-[12px]" />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <header
        ref={headerRef}
        className={`z-40 border-b transition-all duration-200 ${
          isHome
            ? `fixed inset-x-0 ${
                scrolled ? 'top-0' : 'top-0 sm:top-9'
              }`
            : 'sticky top-0'
        } ${
          isOverlay
            ? 'bg-transparent border-white/15 text-white'
            : 'bg-white/95 backdrop-blur-md border-border-subtle text-charcoal shadow-sm'
        }`}
      >
        {/* Main Navbar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-6">
          <BialtiLogo tone={isOverlay ? 'dark' : 'light'} />

          <nav
            aria-label="Main menu"
            className="hidden lg:flex items-center gap-3 xl:gap-5"
          >
            <button
              type="button"
              onClick={() =>
                setOpenMenu(openMenu === 'corporate' ? null : 'corporate')
              }
              aria-expanded={openMenu === 'corporate'}
              aria-controls="mega-menu-corporate"
              className={`inline-flex items-center gap-1 font-label text-[12px] font-semibold uppercase tracking-[0.04em] transition-colors cursor-pointer whitespace-nowrap shrink-0 py-2 ${
                isOverlay
                  ? 'text-white hover:text-white/80'
                  : isCorporateActive || openMenu === 'corporate'
                    ? 'text-brand-burgundy'
                    : 'text-charcoal hover:text-brand-burgundy'
              }`}
            >
              <span>{t.navCorporate}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openMenu === 'corporate' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <span
              className={`h-7 w-px ${isOverlay ? 'bg-white/25' : 'bg-border-subtle'}`}
              aria-hidden="true"
            />

            <button
              type="button"
              onClick={() =>
                setOpenMenu(openMenu === 'products' ? null : 'products')
              }
              aria-expanded={openMenu === 'products'}
              aria-controls="mega-menu-products"
              className={`inline-flex items-center gap-1 font-label text-[12px] font-semibold uppercase tracking-[0.04em] transition-colors cursor-pointer whitespace-nowrap shrink-0 py-2 ${
                isOverlay
                  ? 'text-white hover:text-white/80'
                  : isProductsActive || openMenu === 'products'
                    ? 'text-brand-burgundy'
                    : 'text-charcoal hover:text-brand-burgundy'
              }`}
            >
              <span>{t.navProducts}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openMenu === 'products' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <span
              className={`h-7 w-px ${isOverlay ? 'bg-white/25' : 'bg-border-subtle'}`}
              aria-hidden="true"
            />

            <Link
              href="/projects"
              className={`font-label text-[12px] font-semibold uppercase tracking-[0.04em] transition-colors whitespace-nowrap shrink-0 py-2 ${
                isOverlay
                  ? 'text-white hover:text-white/80'
                  : isProjectsActive
                    ? 'text-brand-burgundy'
                    : 'text-charcoal hover:text-brand-burgundy'
              }`}
            >
              {t.navProjects}
            </Link>
            <span
              className={`h-7 w-px ${isOverlay ? 'bg-white/25' : 'bg-border-subtle'}`}
              aria-hidden="true"
            />

            <Link
              href="/products/bioclimatic/bialti-360#specs"
              className={`font-label text-[12px] font-semibold uppercase tracking-[0.04em] transition-colors whitespace-nowrap shrink-0 py-2 ${
                isOverlay
                  ? 'text-white hover:text-white/80'
                  : 'text-charcoal hover:text-brand-burgundy'
              }`}
            >
              {t.navCatalog}
            </Link>
            <span
              className={`h-7 w-px ${isOverlay ? 'bg-white/25' : 'bg-border-subtle'}`}
              aria-hidden="true"
            />

            <Link
              href="/news"
              className={`font-label text-[12px] font-semibold uppercase tracking-[0.04em] transition-colors whitespace-nowrap shrink-0 py-2 ${
                isOverlay
                  ? 'text-white hover:text-white/80'
                  : isNewsActive
                    ? 'text-brand-burgundy'
                    : 'text-charcoal hover:text-brand-burgundy'
              }`}
            >
              {t.navNews}
            </Link>
            <span
              className={`h-7 w-px ${isOverlay ? 'bg-white/25' : 'bg-border-subtle'}`}
              aria-hidden="true"
            />

            <a
              href="#contact"
              className={`font-label text-[12px] font-semibold uppercase tracking-[0.04em] transition-colors whitespace-nowrap shrink-0 py-2 ${
                isOverlay
                  ? 'text-white hover:text-white/80'
                  : 'text-charcoal hover:text-brand-burgundy'
              }`}
            >
              {t.navContact}
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setOpenMenu(null);
                setSearchOpen(true);
              }}
              aria-label="Site search"
              className={`inline-flex items-center justify-center w-9 h-9 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-burgundy transition-colors cursor-pointer ${
                isOverlay
                  ? 'text-white hover:bg-white/15'
                  : 'text-charcoal hover:bg-warm-stone'
              }`}
            >
              <Search className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>

            <a
              href="#quote"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-[6px] bg-brand-burgundy text-white font-label text-[13px] font-bold uppercase tracking-[0.05em] hover:bg-brand-burgundy-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-burgundy transition-colors whitespace-nowrap shrink-0"
            >
              {t.getQuote}
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-[6px] transition-colors cursor-pointer ${
                isOverlay
                  ? 'text-white hover:bg-white/15'
                  : 'text-charcoal hover:bg-warm-stone'
              }`}
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* MEGA MENU: CORPORATE */}
        <AnimatePresence>
          {openMenu === 'corporate' && (
            <motion.div
              id="mega-menu-corporate"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:block absolute inset-x-0 top-full z-50 bg-white border-t-2 border-brand-burgundy border-b border-border-subtle shadow-xl"
            >
              <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 grid grid-cols-12 gap-8 items-stretch">
                {/* Column 1: Company Profile */}
                <div className="col-span-3 flex flex-col gap-4 border-r border-border-subtle pr-6">
                  <div className="flex items-center gap-2 pb-2 border-b border-border-subtle">
                    <span className="w-1.5 h-4 bg-brand-burgundy rounded-full" aria-hidden="true" />
                    <h3 className="font-label text-[12px] font-bold text-charcoal uppercase tracking-[0.06em]">
                      COMPANY PROFILE
                    </h3>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Link
                      href="/corporate"
                      onClick={() => setOpenMenu(null)}
                      className="group flex items-start gap-3 p-2.5 rounded-[6px] hover:bg-warm-stone transition-colors"
                    >
                      <Building2 className="w-4 h-4 text-brand-burgundy mt-0.5 shrink-0" aria-hidden="true" />
                      <div className="flex flex-col gap-0.5">
                        <span className="font-title text-[14px] font-bold text-charcoal group-hover:text-brand-burgundy transition-colors">
                          About Us
                        </span>
                        <span className="font-body text-[12px] text-ink-muted leading-snug">
                          15+ years of architectural &amp; engineering expertise
                        </span>
                      </div>
                    </Link>
                    <Link
                      href="/corporate#vision"
                      onClick={() => setOpenMenu(null)}
                      className="group flex items-start gap-3 p-2.5 rounded-[6px] hover:bg-warm-stone transition-colors"
                    >
                      <Flag className="w-4 h-4 text-brand-burgundy mt-0.5 shrink-0" aria-hidden="true" />
                      <div className="flex flex-col gap-0.5">
                        <span className="font-title text-[14px] font-bold text-charcoal group-hover:text-brand-burgundy transition-colors">
                          Vision &amp; Mission
                        </span>
                        <span className="font-body text-[12px] text-ink-muted leading-snug">
                          Four-season architectural outdoor living vision
                        </span>
                      </div>
                    </Link>
                    <Link
                      href="/corporate#quality"
                      onClick={() => setOpenMenu(null)}
                      className="group flex items-start gap-3 p-2.5 rounded-[6px] hover:bg-warm-stone transition-colors"
                    >
                      <Users className="w-4 h-4 text-brand-burgundy mt-0.5 shrink-0" aria-hidden="true" />
                      <div className="flex flex-col gap-0.5">
                        <span className="font-title text-[14px] font-bold text-charcoal group-hover:text-brand-burgundy transition-colors">
                          Leadership &amp; Team
                        </span>
                        <span className="font-body text-[12px] text-ink-muted leading-snug">
                          Dedicated architects and structural engineers
                        </span>
                      </div>
                    </Link>
                    <Link
                      href="/projects"
                      onClick={() => setOpenMenu(null)}
                      className="group flex items-start gap-3 p-2.5 rounded-[6px] hover:bg-warm-stone transition-colors"
                    >
                      <BadgeCheck className="w-4 h-4 text-brand-burgundy mt-0.5 shrink-0" aria-hidden="true" />
                      <div className="flex flex-col gap-0.5">
                        <span className="font-title text-[14px] font-bold text-charcoal group-hover:text-brand-burgundy transition-colors">
                          References
                        </span>
                        <span className="font-body text-[12px] text-ink-muted leading-snug">
                          500+ residential &amp; commercial landmarks
                        </span>
                      </div>
                    </Link>
                  </div>
                </div>

                {/* Column 2: Production & Quality */}
                <div className="col-span-3 flex flex-col gap-4 border-r border-border-subtle pr-6">
                  <div className="flex items-center gap-2 pb-2 border-b border-border-subtle">
                    <span className="w-1.5 h-4 bg-brand-burgundy rounded-full" aria-hidden="true" />
                    <h3 className="font-label text-[12px] font-bold text-charcoal uppercase tracking-[0.06em]">
                      PRODUCTION &amp; QUALITY
                    </h3>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Link
                      href="/corporate#quality"
                      onClick={() => setOpenMenu(null)}
                      className="group flex items-start gap-3 p-2.5 rounded-[6px] hover:bg-warm-stone transition-colors"
                    >
                      <Factory className="w-4 h-4 text-brand-burgundy mt-0.5 shrink-0" aria-hidden="true" />
                      <div className="flex flex-col gap-0.5">
                        <span className="font-title text-[14px] font-bold text-charcoal group-hover:text-brand-burgundy transition-colors">
                          Manufacturing &amp; CNC
                        </span>
                        <span className="font-body text-[12px] text-ink-muted leading-snug">
                          10,000 m² modern production facility
                        </span>
                      </div>
                    </Link>
                    <Link
                      href="/corporate#quality"
                      onClick={() => setOpenMenu(null)}
                      className="group flex items-start gap-3 p-2.5 rounded-[6px] hover:bg-warm-stone transition-colors"
                    >
                      <Wrench className="w-4 h-4 text-brand-burgundy mt-0.5 shrink-0" aria-hidden="true" />
                      <div className="flex flex-col gap-0.5">
                        <span className="font-title text-[14px] font-bold text-charcoal group-hover:text-brand-burgundy transition-colors">
                          R&amp;D &amp; Innovation
                        </span>
                        <span className="font-body text-[12px] text-ink-muted leading-snug">
                          Patented aluminum profile engineering
                        </span>
                      </div>
                    </Link>
                    <Link
                      href="/corporate#quality"
                      onClick={() => setOpenMenu(null)}
                      className="group flex items-start gap-3 p-2.5 rounded-[6px] hover:bg-warm-stone transition-colors"
                    >
                      <Award className="w-4 h-4 text-brand-burgundy mt-0.5 shrink-0" aria-hidden="true" />
                      <div className="flex flex-col gap-0.5">
                        <span className="font-title text-[14px] font-bold text-charcoal group-hover:text-brand-burgundy transition-colors">
                          Quality &amp; Certifications
                        </span>
                        <span className="font-body text-[12px] text-ink-muted leading-snug">
                          CE, ISO 9001 &amp; European compliance
                        </span>
                      </div>
                    </Link>
                    <Link
                      href="/corporate#export"
                      onClick={() => setOpenMenu(null)}
                      className="group flex items-start gap-3 p-2.5 rounded-[6px] hover:bg-warm-stone transition-colors"
                    >
                      <Globe className="w-4 h-4 text-brand-burgundy mt-0.5 shrink-0" aria-hidden="true" />
                      <div className="flex flex-col gap-0.5">
                        <span className="font-title text-[14px] font-bold text-charcoal group-hover:text-brand-burgundy transition-colors">
                          Export Network
                        </span>
                        <span className="font-body text-[12px] text-ink-muted leading-snug">
                          Active architectural exports to 8+ countries
                        </span>
                      </div>
                    </Link>
                  </div>
                </div>

                {/* Column 3: Docs & Contact */}
                <div className="col-span-3 flex flex-col gap-4 border-r border-border-subtle pr-6">
                  <div className="flex items-center gap-2 pb-2 border-b border-border-subtle">
                    <span className="w-1.5 h-4 bg-brand-burgundy rounded-full" aria-hidden="true" />
                    <h3 className="font-label text-[12px] font-bold text-charcoal uppercase tracking-[0.06em]">
                      DOCS &amp; CONTACT
                    </h3>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Link
                      href="/products/bioclimatic/bialti-360#specs"
                      onClick={() => setOpenMenu(null)}
                      className="group flex items-start gap-3 p-2.5 rounded-[6px] hover:bg-warm-stone transition-colors"
                    >
                      <BookOpen className="w-4 h-4 text-brand-burgundy mt-0.5 shrink-0" aria-hidden="true" />
                      <div className="flex flex-col gap-0.5">
                        <span className="font-title text-[14px] font-bold text-charcoal group-hover:text-brand-burgundy transition-colors">
                          E-Catalog &amp; Brochures
                        </span>
                        <span className="font-body text-[12px] text-ink-muted leading-snug">
                          2026 technical product catalogs
                        </span>
                      </div>
                    </Link>
                    <Link
                      href="/products/bioclimatic/bialti-360#specs"
                      onClick={() => setOpenMenu(null)}
                      className="group flex items-start gap-3 p-2.5 rounded-[6px] hover:bg-warm-stone transition-colors"
                    >
                      <Compass className="w-4 h-4 text-brand-burgundy mt-0.5 shrink-0" aria-hidden="true" />
                      <div className="flex flex-col gap-0.5">
                        <span className="font-title text-[14px] font-bold text-charcoal group-hover:text-brand-burgundy transition-colors">
                          Architectural CAD / BIM
                        </span>
                        <span className="font-body text-[12px] text-ink-muted leading-snug">
                          Technical drawings for professionals
                        </span>
                      </div>
                    </Link>
                    <Link
                      href="/corporate#export"
                      onClick={() => setOpenMenu(null)}
                      className="group flex items-start gap-3 p-2.5 rounded-[6px] hover:bg-warm-stone transition-colors"
                    >
                      <MapPin className="w-4 h-4 text-brand-burgundy mt-0.5 shrink-0" aria-hidden="true" />
                      <div className="flex flex-col gap-0.5">
                        <span className="font-title text-[14px] font-bold text-charcoal group-hover:text-brand-burgundy transition-colors">
                          Showroom &amp; Factory
                        </span>
                        <span className="font-body text-[12px] text-ink-muted leading-snug">
                          Esenyurt / Istanbul headquarters
                        </span>
                      </div>
                    </Link>
                    <Link
                      href="/corporate#quote"
                      onClick={() => setOpenMenu(null)}
                      className="group flex items-start gap-3 p-2.5 rounded-[6px] hover:bg-warm-stone transition-colors"
                    >
                      <Handshake className="w-4 h-4 text-brand-burgundy mt-0.5 shrink-0" aria-hidden="true" />
                      <div className="flex flex-col gap-0.5">
                        <span className="font-title text-[14px] font-bold text-charcoal group-hover:text-brand-burgundy transition-colors">
                          Careers &amp; Dealership
                        </span>
                        <span className="font-body text-[12px] text-ink-muted leading-snug">
                          Become a Bialti solution partner
                        </span>
                      </div>
                    </Link>
                  </div>
                </div>

                {/* Column 4: Featured Factory Spotlight */}
                <div className="col-span-3 flex flex-col justify-between bg-warm-stone rounded-[12px] border border-border-subtle p-4">
                  <div className="flex flex-col gap-3">
                    <div className="relative aspect-[16/10] rounded-[6px] overflow-hidden border border-border-subtle">
                      <ArchImage
                        src={MEDIA.factoryCnc}
                        alt="Bialti modern CNC manufacturing facility"
                        sizes="280px"
                      />
                    </div>
                    <span className="font-label text-[11px] font-semibold text-brand-burgundy uppercase tracking-[0.06em]">
                      10,000+ m² PRODUCTION AREA
                    </span>
                    <h4 className="font-title text-[17px] font-bold text-charcoal leading-snug">
                      European-Standard Engineering
                    </h4>
                    <p className="font-body text-[12px] text-ink-muted leading-relaxed">
                      With robotic CNC machining centers and high-strength aluminum profiles, we manufacture every project turnkey.
                    </p>
                  </div>
                  <Link
                    href="/corporate#quality"
                    onClick={() => setOpenMenu(null)}
                    className="mt-4 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[6px] bg-brand-burgundy text-white font-label text-[12px] font-bold uppercase tracking-[0.05em] hover:bg-brand-burgundy-dark transition-colors"
                  >
                    <span>{t.exploreProduction}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* MEGA MENU: PRODUCTS */}
        <AnimatePresence>
          {openMenu === 'products' && (
            <motion.div
              id="mega-menu-products"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:block absolute inset-x-0 top-full z-50 bg-white border-t-2 border-brand-burgundy border-b border-border-subtle shadow-xl"
            >
              <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 grid grid-cols-12 gap-8 items-stretch">
                <div className="col-span-9 flex flex-col gap-5">
                  <div className="flex items-center justify-between pb-2 border-b border-border-subtle">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-4 bg-brand-burgundy rounded-full" aria-hidden="true" />
                      <h3 className="font-label text-[12px] font-bold text-charcoal uppercase tracking-[0.06em]">
                        ARCHITECTURAL OUTDOOR SOLUTIONS
                      </h3>
                    </div>
                    <Link
                      href="/#products"
                      onClick={() => setOpenMenu(null)}
                      className="inline-flex items-center gap-1 font-label text-[12px] font-semibold text-brand-burgundy hover:underline underline-offset-4"
                    >
                      <span>{t.viewAllProducts}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
                    {PRODUCT_GROUPS.map((group) => {
                      const active = pathname === `/products/${group.slug}`;
                      return (
                        <Link
                          key={group.slug}
                          href={`/products/${group.slug}`}
                          onClick={() => setOpenMenu(null)}
                          className={`group flex items-center gap-4 p-2.5 rounded-[6px] border transition-colors ${
                            active
                              ? 'border-border-subtle bg-warm-stone'
                              : 'border-transparent hover:border-border-subtle hover:bg-warm-stone'
                          }`}
                        >
                          <div className="relative w-16 h-16 rounded-[6px] overflow-hidden shrink-0 border border-border-subtle">
                            <ArchImage
                              src={group.thumbnail}
                              alt={group.name}
                              sizes="64px"
                            />
                          </div>
                          <div className="flex flex-col gap-0.5 min-w-0">
                            <span
                              className={`font-title text-[14px] font-bold transition-colors truncate ${
                                active
                                  ? 'text-brand-burgundy'
                                  : 'text-charcoal group-hover:text-brand-burgundy'
                              }`}
                            >
                              {group.name}
                            </span>
                            <span className="font-body text-[12px] text-ink-muted line-clamp-2 leading-snug">
                              {group.megaSubtitle}
                            </span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>

                {/* Right 3 Columns: Free Project Design Dark Card */}
                <div className="col-span-3 flex flex-col justify-between bg-charcoal text-on-charcoal rounded-[12px] p-6">
                  <div className="flex flex-col gap-3">
                    <span className="inline-flex items-center self-start px-2.5 py-1 rounded-[4px] bg-brand-burgundy text-white font-label text-[11px] font-semibold uppercase tracking-[0.06em]">
                      {t.freeProjectDesign}
                    </span>
                    <h4 className="font-headline text-[18px] font-bold text-white uppercase leading-snug">
                      Custom 3D Survey &amp; Quote for Your Space
                    </h4>
                    <p className="font-body text-[12px] text-charcoal-muted leading-relaxed">
                      Select the ideal shading and glazing system for your terrace, garden, or commercial venue with our engineers.
                    </p>
                    <ul className="flex flex-col gap-2 pt-3 border-t border-dark-outline-variant font-body text-[12px] text-on-charcoal">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-burgundy shrink-0" aria-hidden="true" />
                        <span>Complimentary On-Site Survey</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-burgundy shrink-0" aria-hidden="true" />
                        <span>3D Architectural Modeling</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-burgundy shrink-0" aria-hidden="true" />
                        <span>CE &amp; ISO Certified Production</span>
                      </li>
                    </ul>
                  </div>
                  <a
                    href="#quote"
                    onClick={() => setOpenMenu(null)}
                    className="mt-5 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[6px] bg-brand-burgundy text-white font-label text-[12px] font-bold uppercase tracking-[0.05em] hover:bg-brand-burgundy-dark transition-colors"
                  >
                    <span>{t.requestFreeQuote}</span>
                    <ChevronsRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="lg:hidden absolute inset-x-0 top-full z-50 bg-white border-b border-border-subtle shadow-xl max-h-[80vh] overflow-y-auto"
            >
              <div className="px-6 py-5 flex flex-col gap-3">
                <Link
                  href="/corporate"
                  className="py-2 font-label text-[13px] font-bold uppercase tracking-wider text-charcoal hover:text-brand-burgundy border-b border-border-subtle"
                >
                  {t.navCorporate}
                </Link>
                <div className="py-2 border-b border-border-subtle">
                  <Link
                    href="/products/bioclimatic"
                    className="font-label text-[13px] font-bold uppercase tracking-wider text-brand-burgundy"
                  >
                    {t.navProducts}
                  </Link>
                  <div className="grid grid-cols-2 gap-2 mt-3">
                    {PRODUCT_GROUPS.map((g) => (
                      <Link
                        key={g.slug}
                        href={`/products/${g.slug}`}
                        className="font-body text-[13px] text-ink-muted hover:text-brand-burgundy py-1"
                      >
                        {g.shortName}
                      </Link>
                    ))}
                  </div>
                </div>
                <Link
                  href="/projects"
                  className="py-2 font-label text-[13px] font-bold uppercase tracking-wider text-charcoal hover:text-brand-burgundy border-b border-border-subtle"
                >
                  {t.navProjects}
                </Link>
                <Link
                  href="/products/bioclimatic/bialti-360#specs"
                  className="py-2 font-label text-[13px] font-bold uppercase tracking-wider text-charcoal hover:text-brand-burgundy border-b border-border-subtle"
                >
                  {t.navCatalog}
                </Link>
                <Link
                  href="/news"
                  className="py-2 font-label text-[13px] font-bold uppercase tracking-wider text-charcoal hover:text-brand-burgundy border-b border-border-subtle"
                >
                  {t.navNews}
                </Link>
                <a
                  href="#quote"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded-[6px] bg-brand-burgundy text-white font-label text-[13px] font-bold uppercase tracking-wider"
                >
                  {t.getQuote}
                </a>
                <div
                  className="flex flex-wrap items-center gap-2 pt-2"
                  role="group"
                  aria-label="Language selection"
                >
                  {LANGS.map((code) => {
                    const isActive = lang === code;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setLang(code)}
                        aria-pressed={isActive}
                        aria-label={LANG_META[code].label}
                        title={LANG_META[code].label}
                        className={`inline-flex items-center justify-center p-1 rounded-[3px] transition-all cursor-pointer ${
                          isActive
                            ? 'opacity-100 ring-2 ring-brand-burgundy bg-warm-stone'
                            : 'opacity-65 hover:opacity-100 hover:bg-warm-stone'
                        }`}
                      >
                        <FlagIcon
                          code={code}
                          className="w-6 h-4 border border-border-subtle"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* SITE SEARCH OVERLAY */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 bg-charcoal/70 backdrop-blur-[2px] flex items-start justify-center pt-16 sm:pt-24 px-4"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-white rounded-[12px] border border-border-subtle shadow-2xl overflow-hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Site search"
            >
              <div className="flex items-center gap-3 px-5 py-4 border-b border-border-subtle">
                <Search className="w-5 h-5 text-brand-burgundy shrink-0" aria-hidden="true" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full font-body text-[15px] text-charcoal placeholder:text-ink-muted focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="w-8 h-8 inline-flex items-center justify-center rounded-full text-ink-muted hover:bg-warm-stone hover:text-charcoal cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="max-h-[65vh] overflow-y-auto p-5 flex flex-col gap-6">
                <div>
                  <h3 className="font-label text-[11px] font-bold uppercase tracking-[0.08em] text-ink-muted mb-2.5">
                    Systems &amp; Models
                  </h3>
                  {matchingProducts.length === 0 ? (
                    <p className="font-body text-[13px] text-ink-muted">No matching product systems.</p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {matchingProducts.map((p) => (
                        <Link
                          key={p.slug}
                          href={`/products/${p.slug}`}
                          onClick={() => setSearchOpen(false)}
                          className="flex items-center justify-between gap-2 p-2.5 rounded-[6px] hover:bg-warm-stone border border-transparent hover:border-border-subtle transition-colors"
                        >
                          <div className="min-w-0">
                            <p className="font-title text-[13px] font-bold text-charcoal truncate">
                              {p.name}
                            </p>
                            <p className="font-body text-[11px] text-ink-muted truncate">
                              {p.models.map((m) => m.code).join(' · ')}
                            </p>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-brand-burgundy shrink-0" aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <div className="border-t border-border-subtle pt-4">
                  <h3 className="font-label text-[11px] font-bold uppercase tracking-[0.08em] text-ink-muted mb-2.5">
                    Architectural Projects
                  </h3>
                  {matchingProjects.length === 0 ? (
                    <p className="font-body text-[13px] text-ink-muted">No matching projects.</p>
                  ) : (
                    <div className="flex flex-col gap-1.5">
                      {matchingProjects.map((proj) => (
                        <Link
                          key={proj.slug}
                          href="/projects"
                          onClick={() => setSearchOpen(false)}
                          className="flex items-center justify-between p-2.5 rounded-[6px] hover:bg-warm-stone transition-colors"
                        >
                          <div>
                            <p className="font-title text-[13px] font-bold text-charcoal">
                              {proj.title}
                            </p>
                            <p className="font-body text-[12px] text-ink-muted">
                              {proj.location} · {proj.area}
                            </p>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-brand-burgundy shrink-0" aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <div className="border-t border-border-subtle pt-4">
                  <h3 className="font-label text-[11px] font-bold uppercase tracking-[0.08em] text-ink-muted mb-2.5">
                    News &amp; Guides
                  </h3>
                  {matchingArticles.length === 0 ? (
                    <p className="font-body text-[13px] text-ink-muted">No matching articles.</p>
                  ) : (
                    <div className="flex flex-col gap-1.5">
                      {matchingArticles.map((art) => (
                        <Link
                          key={art.slug}
                          href={`/news/${art.slug}`}
                          onClick={() => setSearchOpen(false)}
                          className="flex items-center justify-between p-2.5 rounded-[6px] hover:bg-warm-stone transition-colors"
                        >
                          <div className="min-w-0 pr-3">
                            <p className="font-title text-[13px] font-bold text-charcoal truncate">
                              {art.title}
                            </p>
                            <p className="font-body text-[12px] text-ink-muted">
                              {art.date} · {art.readTime}
                            </p>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-brand-burgundy shrink-0" aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

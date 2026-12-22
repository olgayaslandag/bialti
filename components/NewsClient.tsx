'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ARTICLES } from '@/lib/data';
import { ArchImage } from './ArchImage';
import { QuoteForm } from './QuoteForm';

const CATEGORIES = ['All', 'Bioclimatic', 'Glazing', 'Automation', 'Hospitality'] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

export function NewsClient() {
  const [category, setCategory] = useState<CategoryFilter>('All');

  const featured = ARTICLES.find((a) => a.featured) || ARTICLES[0];
  const gridArticles = ARTICLES.filter((a) => !a.featured);
  const filtered =
    category === 'All'
      ? gridArticles
      : gridArticles.filter((a) => a.category === category);

  return (
    <>
      {/* BREADCRUMB */}
      <div className="bg-warm-stone border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-3 flex items-center gap-2 font-label text-[12px] text-ink-muted">
          <Link href="/" className="hover:text-brand-burgundy transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-brand-burgundy font-semibold">News &amp; Blog</span>
        </div>
      </div>

      {/* PAGE HEADER & FEATURED ARTICLE */}
      <section className="py-12 lg:py-16 bg-white border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-10">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-[12px] font-semibold text-brand-burgundy uppercase tracking-[0.06em]">
              Architectural Journal
            </span>
            <h1 className="font-headline text-[34px] lg:text-[44px] leading-[1.15] font-extrabold text-charcoal uppercase text-balance">
              News &amp; Blog
            </h1>
            <p className="font-body text-[16px] leading-[1.6] text-ink-muted">
              Technical guides, architectural specification insights, and outdoor living engineering notes from BIALTI.
            </p>
          </div>

          {/* FEATURED ARTICLE */}
          <article className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-warm-stone rounded-[12px] border border-border-subtle overflow-hidden">
            <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[340px]">
              <ArchImage
                src={featured.image}
                alt={featured.imageAlt}
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>
            <div className="lg:col-span-5 p-8 flex flex-col justify-center gap-4">
              <div className="flex items-center gap-3 font-label text-[12px] font-semibold text-brand-burgundy uppercase tracking-[0.05em] tabular-nums">
                <span>Featured Guide</span>
                <span aria-hidden="true">·</span>
                <span>{featured.date}</span>
              </div>
              <h2 className="font-headline text-[24px] font-extrabold text-charcoal leading-snug text-balance">
                {featured.title}
              </h2>
              <p className="font-body text-[14px] leading-relaxed text-ink-muted">
                {featured.excerpt}
              </p>
              <div className="pt-2">
                <Link
                  href={`/news/${featured.slug}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[6px] bg-brand-burgundy text-white font-label text-[13px] font-bold uppercase tracking-[0.05em] hover:bg-brand-burgundy-dark transition-colors whitespace-nowrap"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ARTICLES GRID */}
      <section className="py-16 bg-warm-stone">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border-subtle pb-4">
            <h2 className="font-headline text-[24px] font-extrabold text-charcoal uppercase">
              Latest Publications
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              <div
                className="flex flex-wrap items-center gap-1 p-1 bg-white rounded-[8px] border border-border-subtle"
                role="group"
                aria-label="Filter articles by category"
              >
                {CATEGORIES.map((cat) => {
                  const active = category === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`px-3 py-1 rounded-[6px] font-label text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-warm-stone text-brand-burgundy'
                          : 'text-ink-muted hover:text-charcoal'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
              <span className="font-label text-[12px] font-semibold text-ink-muted uppercase tabular-nums">
                {filtered.length} {filtered.length === 1 ? 'Article' : 'Articles'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {filtered.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col justify-between bg-white rounded-[12px] border border-border-subtle overflow-hidden"
              >
                <div className="flex flex-col">
                  <Link href={`/news/${post.slug}`} className="block relative aspect-[16/10] overflow-hidden border-b border-border-subtle bg-warm-stone">
                    <ArchImage
                      src={post.image}
                      alt={post.imageAlt}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </Link>
                  <div className="p-6 flex flex-col gap-3">
                    <span className="font-label text-[11px] font-semibold text-brand-burgundy uppercase tabular-nums">
                      {post.date} · {post.readTime}
                    </span>
                    <h3 className="font-headline text-[18px] font-bold text-charcoal leading-snug">
                      <Link
                        href={`/news/${post.slug}`}
                        className="hover:text-brand-burgundy transition-colors"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    <p className="font-body text-[14px] leading-relaxed text-ink-muted">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <Link
                    href={`/news/${post.slug}`}
                    className="inline-flex items-center gap-1.5 font-label text-[13px] font-bold text-brand-burgundy uppercase tracking-[0.05em] hover:underline underline-offset-4"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <QuoteForm
        eyebrow="Technical Consultation"
        title="Planning an Outdoor Project?"
        description="Connect with BIALTI architects and structural engineers for custom CAD details, material samples, and project-specific pricing."
        buttonLabel="Request Consultation"
        surface="white"
        variant="compact"
      />
    </>
  );
}

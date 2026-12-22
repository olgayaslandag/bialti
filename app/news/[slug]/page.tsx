import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { ARTICLES, MEDIA } from '@/lib/data';
import { ArchImage } from '@/components/ArchImage';
import { QuoteForm } from '@/components/QuoteForm';

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export default async function BlogArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = ARTICLES.findIndex((a) => a.slug === slug);
  if (idx === -1) notFound();

  const article = ARTICLES[idx];
  const prevArticle = ARTICLES[(idx - 1 + ARTICLES.length) % ARTICLES.length];
  const nextArticle = ARTICLES[(idx + 1) % ARTICLES.length];
  const relatedArticles = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      {/* BREADCRUMB */}
      <div className="bg-warm-stone border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-3 flex flex-wrap items-center gap-2 font-label text-[12px] text-ink-muted">
          <Link href="/" className="hover:text-brand-burgundy transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/news" className="hover:text-brand-burgundy transition-colors">
            News &amp; Blog
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-brand-burgundy font-semibold truncate max-w-xs sm:max-w-md">
            {article.title}
          </span>
        </div>
      </div>

      {/* ARTICLE HEADER & HERO IMAGE */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3 font-label text-[12px] font-semibold text-brand-burgundy uppercase tracking-[0.05em] tabular-nums">
            <span>{article.category} Guide</span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="font-headline text-[32px] lg:text-[44px] leading-[1.16] font-extrabold text-charcoal text-balance">
            {article.title}
          </h1>

          <p className="font-body text-[16px] lg:text-[18px] leading-[1.6] text-ink-muted max-w-3xl">
            {article.lead}
          </p>

          <div className="relative aspect-[16/9] rounded-[12px] overflow-hidden border border-border-subtle mt-2 bg-warm-stone">
            <ArchImage
              src={article.image}
              alt={article.imageAlt}
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
          </div>
        </div>
      </section>

      {/* ARTICLE BODY + SIDEBAR */}
      <section className="pb-16 bg-white border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <article className="lg:col-span-8 flex flex-col gap-8 max-w-prose">
            {article.sections.map((section) => (
              <div key={section.heading} className="flex flex-col gap-3">
                <h2 className="font-headline text-[24px] font-extrabold text-charcoal">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="font-body text-[16px] leading-[1.7] text-ink-muted"
                  >
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="flex flex-col gap-3 pl-5 list-disc font-body text-[16px] leading-[1.65] text-ink-muted">
                    {section.bullets.map((b) => (
                      <li key={b.label}>
                        <strong className="text-charcoal font-semibold">{b.label}</strong>{' '}
                        {b.text}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            {/* Previous / Next Navigation */}
            <div className="pt-8 mt-4 border-t border-border-subtle grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href={`/news/${prevArticle.slug}`}
                className="flex flex-col gap-1 p-4 rounded-[12px] border border-border-subtle hover:border-brand-burgundy transition-colors"
              >
                <span className="font-label text-[11px] font-semibold text-ink-muted uppercase">
                  Previous Article
                </span>
                <span className="font-title text-[15px] font-bold text-charcoal leading-snug">
                  {prevArticle.title}
                </span>
              </Link>
              <Link
                href={`/news/${nextArticle.slug}`}
                className="flex flex-col gap-1 p-4 rounded-[12px] border border-border-subtle hover:border-brand-burgundy sm:text-right transition-colors"
              >
                <span className="font-label text-[11px] font-semibold text-ink-muted uppercase">
                  Next Article
                </span>
                <span className="font-title text-[15px] font-bold text-charcoal leading-snug">
                  {nextArticle.title}
                </span>
              </Link>
            </div>
          </article>

          {/* Sidebar Featured System */}
          <aside className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-warm-stone rounded-[12px] border border-border-subtle p-6 flex flex-col gap-4">
              <span className="font-label text-[11px] font-semibold text-brand-burgundy uppercase tracking-[0.06em]">
                Featured System
              </span>
              <div className="relative aspect-[16/10] rounded-[6px] overflow-hidden border border-border-subtle">
                <ArchImage
                  src={MEDIA.prodBioclimatic}
                  alt="Bioclimatic & Guillotine Integration"
                  sizes="360px"
                />
              </div>
              <h3 className="font-headline text-[18px] font-bold text-charcoal uppercase leading-snug">
                Bioclimatic &amp; Perimeter Glazing
              </h3>
              <p className="font-body text-[14px] leading-relaxed text-ink-muted">
                Pair BIALTI Bioclimatic roof systems with motorized guillotine glass for year-round architectural comfort.
              </p>
              <Link
                href="/products/bioclimatic"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[6px] bg-brand-burgundy text-white font-label text-[13px] font-bold uppercase tracking-[0.05em] hover:bg-brand-burgundy-dark transition-colors"
              >
                <span>Explore Product Group</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* RELATED ARTICLES */}
      <section className="py-16 bg-warm-stone border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-headline text-[24px] font-extrabold text-charcoal uppercase">
              Related Articles
            </h2>
            <Link
              href="/news"
              className="inline-flex items-center gap-1 font-label text-[13px] font-bold text-brand-burgundy uppercase hover:underline underline-offset-4 whitespace-nowrap"
            >
              <span>All Articles</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {relatedArticles.map((rel) => (
              <article
                key={rel.slug}
                className="flex flex-col justify-between bg-white rounded-[12px] border border-border-subtle p-6 gap-3"
              >
                <span className="font-label text-[11px] font-semibold text-brand-burgundy uppercase tabular-nums">
                  {rel.date}
                </span>
                <h3 className="font-headline text-[17px] font-bold text-charcoal leading-snug">
                  {rel.title}
                </h3>
                <Link
                  href={`/news/${rel.slug}`}
                  className="font-label text-[12px] font-bold text-brand-burgundy uppercase hover:underline underline-offset-4"
                >
                  Read Article
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <QuoteForm
        eyebrow="Free Project Survey"
        title="Ready to Enclose Your Terrace?"
        description="Request a technical evaluation for your balcony or terrace glazing project."
        buttonLabel="Request Free Quote"
        surface="white"
        variant="compact"
      />
    </>
  );
}

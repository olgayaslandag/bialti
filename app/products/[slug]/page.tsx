import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { PRODUCT_GROUPS } from '@/lib/data';
import { ArchImage } from '@/components/ArchImage';
import { QuoteForm } from '@/components/QuoteForm';

export function generateStaticParams() {
  return PRODUCT_GROUPS.map((g) => ({ slug: g.slug }));
}

export default async function ProductGroupPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const group = PRODUCT_GROUPS.find((g) => g.slug === slug);
  if (!group) notFound();

  const otherGroups = PRODUCT_GROUPS.filter((g) => g.slug !== group.slug);

  return (
    <>
      {/* BREADCRUMB */}
      <div className="bg-warm-stone border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-3 flex items-center gap-2 font-label text-[12px] text-ink-muted">
          <Link href="/" className="hover:text-brand-burgundy transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/#products" className="hover:text-brand-burgundy transition-colors">
            Products
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-brand-burgundy font-semibold">{group.name}</span>
        </div>
      </div>

      {/* PRODUCT GROUP HERO */}
      <section className="bg-charcoal text-on-charcoal py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="inline-flex items-center self-start px-3 py-1 rounded-[4px] bg-brand-burgundy text-white font-label text-[11px] font-semibold uppercase tracking-[0.06em]">
              PRODUCT GROUP · {group.number}
            </span>
            <h1 className="font-headline text-[34px] lg:text-[44px] leading-[1.15] font-extrabold text-white uppercase text-balance">
              {group.name}
            </h1>
            <p className="font-body text-[16px] leading-[1.6] text-charcoal-muted max-w-prose">
              {group.heroDescription}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#models"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[6px] bg-brand-burgundy text-white font-label text-[13px] font-bold uppercase tracking-[0.05em] hover:bg-brand-burgundy-dark transition-colors whitespace-nowrap"
              >
                <span>
                  Explore {group.models.length}{' '}
                  {group.models.length === 1 ? 'Model' : 'Models'}
                </span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#comparison"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-dark-outline text-on-charcoal font-label text-[13px] font-bold uppercase tracking-[0.05em] hover:border-white hover:text-white transition-colors whitespace-nowrap"
              >
                <span>Compare Specs</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] rounded-[12px] overflow-hidden border border-dark-outline-variant">
              <ArchImage
                src={group.heroImage}
                alt={group.heroImageAlt}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT GROUP -> MODELS */}
      <section id="models" className="py-16 lg:py-20 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border-subtle pb-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-[12px] font-semibold text-brand-burgundy uppercase tracking-[0.06em]">
                Systems In This Group
              </span>
              <h2 className="font-headline text-[28px] lg:text-[32px] font-extrabold text-charcoal uppercase">
                Select a {group.shortName} Model
              </h2>
            </div>
            <p className="font-body text-[14px] text-ink-muted max-w-md">
              Each system opens into its full technical specification sheet, CAD/BIM files, and RAL finish options.
            </p>
          </div>

          <div
            className={`grid grid-cols-1 ${
              group.models.length === 1
                ? 'md:grid-cols-1 max-w-xl'
                : group.models.length === 2
                  ? 'md:grid-cols-2'
                  : 'md:grid-cols-3'
            } gap-8 items-stretch`}
          >
            {group.models.map((model) => (
              <article
                key={model.slug}
                className="flex flex-col justify-between bg-white rounded-[12px] border border-border-subtle overflow-hidden"
              >
                <div className="flex flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-border-subtle bg-warm-stone">
                    <ArchImage
                      src={model.image}
                      alt={model.imageAlt}
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[14px] font-medium text-brand-burgundy">
                        {model.code}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-[6px] bg-warm-stone text-charcoal font-label text-[12px] uppercase">
                        {model.tag}
                      </span>
                    </div>
                    <h3 className="font-headline text-[18px] font-bold text-charcoal uppercase">
                      {model.name}
                    </h3>
                    <p className="font-body text-[14px] leading-relaxed text-ink-muted">
                      {model.summary}
                    </p>
                    <dl className="grid grid-cols-2 gap-3 pt-3 border-t border-border-subtle font-body text-[12px] tabular-nums">
                      <div className="flex flex-col gap-0.5">
                        <dt className="text-ink-muted">Max Span</dt>
                        <dd className="font-title text-[15px] font-bold text-charcoal">
                          {model.maxSpan}
                        </dd>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <dt className="text-ink-muted">Wind Rating</dt>
                        <dd className="font-title text-[15px] font-bold text-charcoal">
                          {model.windRating}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <Link
                    href={`/products/${group.slug}/${model.slug}`}
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 font-label text-[13px] font-bold uppercase tracking-[0.05em] transition-colors ${
                      model.featured
                        ? 'rounded-[6px] bg-brand-burgundy text-white hover:bg-brand-burgundy-dark'
                        : 'rounded-full border border-outline-soft bg-white text-charcoal hover:border-brand-burgundy hover:text-brand-burgundy'
                    }`}
                  >
                    <span>View Product Details</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MODEL COMPARISON MATRIX */}
      <section
        id="comparison"
        className="py-16 bg-warm-stone border-y border-border-subtle scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="font-label text-[12px] font-semibold text-brand-burgundy uppercase tracking-[0.06em]">
              Side-by-Side Specification
            </span>
            <h2 className="font-headline text-[24px] font-extrabold text-charcoal uppercase">
              Technical Comparison
            </h2>
          </div>

          <div className="overflow-x-auto bg-white rounded-[12px] border border-border-subtle">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border-subtle bg-warm-stone/60 font-label text-[12px] font-bold text-charcoal uppercase">
                  <th className="py-4 px-6">Specification</th>
                  {group.models.map((model, idx) => (
                    <th
                      key={model.slug}
                      className={`py-4 px-6 ${idx === 0 ? 'text-brand-burgundy' : ''}`}
                    >
                      {model.code}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle font-body text-[14px] text-charcoal tabular-nums">
                {group.comparisonRows.map((row) => (
                  <tr key={row.label}>
                    <td className="py-4 px-6 text-ink-muted">{row.label}</td>
                    {row.values.map((val, idx) => (
                      <td
                        key={`${row.label}-${idx}`}
                        className={`py-4 px-6 ${
                          idx === 0 ? 'font-title font-bold text-charcoal' : ''
                        }`}
                      >
                        {val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* OTHER PRODUCT GROUPS */}
      <section className="py-12 bg-white border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-5">
          <span className="font-label text-[12px] font-semibold text-ink-muted uppercase tracking-[0.06em]">
            Explore Other Product Groups
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {otherGroups.map((other) => (
              <Link
                key={other.slug}
                href={`/products/${other.slug}`}
                className="px-4 py-3 rounded-[6px] border border-border-subtle bg-warm-stone hover:border-brand-burgundy font-title text-[14px] font-bold text-charcoal hover:text-brand-burgundy transition-colors text-center flex items-center justify-center"
              >
                {other.shortName}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <QuoteForm
        eyebrow="Project Specification"
        title={`Request a ${group.shortName} Quote`}
        description={`Share your terrace dimensions or architectural drawings. Our engineers will recommend the right ${group.shortName} model and prepare a custom 3D survey.`}
        buttonLabel="Send Specification Request"
        surface="stone"
        variant="spec"
        defaultModel={group.models[0]?.code || ''}
      />
    </>
  );
}

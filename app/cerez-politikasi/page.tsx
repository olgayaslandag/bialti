import type { Metadata } from 'next';
import Link from 'next/link';
import { Cookie, ArrowRight } from 'lucide-react';
import { CookieResetButton } from '@/components/CookieResetButton';

export const metadata: Metadata = {
  title: 'Çerez Politikası | BIALTI Outdoor Solutions',
  description:
    'BIALTI Outdoor Solutions web sitesinde kullanılan çerez türleri, amaçları ve tercih yönetimi.',
};

const COOKIE_ROWS = [
  {
    name: 'bialti_cookie_consent',
    type: 'Zorunlu',
    duration: 'Kalıcı (Tarayıcı)',
    purpose: 'Çerez bildirimi onay veya ret tercihinizi hatırlayarak bildirimin tekrar gösterilmemesini sağlar.',
  },
  {
    name: 'bialti_lang',
    type: 'İşlevsel / Tercih',
    duration: 'Kalıcı (Tarayıcı)',
    purpose: 'Seçtiğiniz dil tercihini (TR, EN, DE, FR, AR, RU, NL) sonraki ziyaretlerinizde korur.',
  },
];

export default function CookiePolicyPage() {
  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-warm-stone border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-3 flex items-center gap-2 font-label text-[12px] text-ink-muted">
          <Link href="/" className="hover:text-brand-burgundy transition-colors">
            Ana Sayfa
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-brand-burgundy font-semibold">Çerez Politikası</span>
        </div>
      </div>

      {/* Hero Header */}
      <section className="bg-charcoal text-on-charcoal py-14 lg:py-16 border-b border-dark-outline-variant">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 flex flex-col gap-4">
          <span className="inline-flex items-center self-start gap-1.5 px-3 py-1 rounded-[4px] bg-brand-burgundy text-white font-label text-[11px] font-semibold uppercase tracking-[0.06em]">
            <Cookie className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Çerez &amp; Yerel Depolama</span>
          </span>
          <h1 className="font-display text-[32px] lg:text-[42px] leading-[1.15] font-extrabold text-white uppercase">
            Çerez Politikası
          </h1>
          <p className="font-body text-[15px] leading-[1.6] text-charcoal-muted max-w-2xl">
            Web sitemizin güvenli, hızlı ve tercihlerinize uygun şekilde çalışması için kullandığımız çerez ve yerel depolama kayıtları hakkında bilgiler.
          </p>
          <span className="font-label text-[11px] uppercase tracking-[0.05em] text-charcoal-muted tabular-nums">
            Son Güncelleme: Aralık 2026
          </span>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <article className="lg:col-span-8 flex flex-col gap-8">
            <div className="flex flex-col gap-3 pb-6 border-b border-border-subtle">
              <h2 className="font-headline text-[20px] font-extrabold text-charcoal">
                1. Çerez Nedir?
              </h2>
              <p className="font-body text-[15px] leading-[1.7] text-ink-muted">
                Çerezler (cookies) ve yerel depolama kayıtları, bir web sitesini ziyaret ettiğinizde tarayıcınız aracılığıyla cihazınızda saklanan küçük metin verileridir. Sitenin temel işlevlerini çalıştırmak ve dil veya gizlilik tercihlerinizi hatırlamak amacıyla kullanılır.
              </p>
            </div>

            <div className="flex flex-col gap-4 pb-6 border-b border-border-subtle">
              <h2 className="font-headline text-[20px] font-extrabold text-charcoal">
                2. Sitemizde Kullanılan Kayıtlar
              </h2>
              <div className="overflow-x-auto rounded-[12px] border border-border-subtle">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-warm-stone border-b border-border-subtle font-label text-[11px] font-bold uppercase tracking-[0.04em] text-charcoal">
                      <th className="py-3 px-4">Anahtar</th>
                      <th className="py-3 px-4">Tür</th>
                      <th className="py-3 px-4">Süre</th>
                      <th className="py-3 px-4">Kullanım Amacı</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-subtle font-body text-[13px] text-ink-muted">
                    {COOKIE_ROWS.map((row) => (
                      <tr key={row.name}>
                        <td className="py-3.5 px-4 font-mono text-[12px] text-brand-burgundy whitespace-nowrap">
                          {row.name}
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap text-charcoal">
                          {row.type}
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">{row.duration}</td>
                        <td className="py-3.5 px-4 leading-relaxed">{row.purpose}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <h2 className="font-headline text-[20px] font-extrabold text-charcoal">
                3. Çerez Tercihlerinizi Yönetme
              </h2>
              <p className="font-body text-[15px] leading-[1.7] text-ink-muted">
                Tarayıcınızın gizlilik ayarlarından dilediğiniz zaman çerezleri silebilir veya engelleyebilirsiniz. Aşağıdaki düğmeye tıklayarak BIALTI çerez bildirim tercihlerinizi hemen yeniden belirleyebilirsiniz.
              </p>
              <div className="pt-1">
                <CookieResetButton />
              </div>
            </div>
          </article>

          <aside className="lg:col-span-4 flex flex-col gap-5">
            <div className="bg-warm-stone rounded-[12px] border border-border-subtle p-6 flex flex-col gap-3">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.06em] text-brand-burgundy">
                İlgili Sayfa
              </span>
              <h3 className="font-headline text-[17px] font-bold text-charcoal uppercase">
                Gizlilik Politikası
              </h3>
              <p className="font-body text-[13px] leading-relaxed text-ink-muted">
                Kişisel verilerinizin işlenme amaçları ve KVKK kapsamındaki haklarınız için gizlilik politikamızı inceleyin.
              </p>
              <Link
                href="/gizlilik-politikasi"
                className="inline-flex items-center gap-1.5 font-label text-[12px] font-bold uppercase tracking-[0.04em] text-brand-burgundy hover:text-brand-burgundy-dark hover:underline underline-offset-4"
              >
                <span>Gizlilik Politikasını Gör</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

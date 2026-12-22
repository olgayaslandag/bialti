import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Gizlilik Politikası | BIALTI Outdoor Solutions',
  description:
    'BIALTI Outdoor Solutions gizlilik politikası, kişisel verilerin korunması (KVKK) ve veri güvenliği esasları.',
};

const SECTIONS = [
  {
    title: '1. Veri Sorumlusu ve Kapsam',
    paragraphs: [
      'BIALTI Outdoor Solutions (“BIALTI”) olarak ziyaretçilerimizin, müşterilerimizin ve iş ortaklarımızın kişisel verilerinin gizliliğine önem veriyoruz. Bu politika, web sitemizi ziyaret ettiğinizde, keşif/teklif formu gönderdiğinizde veya bizimle iletişime geçtiğinizde işlenen kişisel verilerin nasıl toplandığını, kullanıldığını ve korunduğunu açıklar.',
    ],
  },
  {
    title: '2. Toplanan Kişisel Veriler',
    paragraphs: [
      'Hizmetlerimizi sunabilmek ve taleplerinizi yanıtlayabilmek amacıyla yalnızca gerekli olan aşağıdaki veri kategorileri işlenebilir:',
    ],
    bullets: [
      'Kimlik ve iletişim bilgileri: Ad, soyad, e-posta adresi, telefon numarası ve firma adı.',
      'Proje ve talep bilgileri: Uygulama alanı ölçüleri, seçilen ürün grubu, konum ve proje notları.',
      'Teknik kullanım verileri: Tarayıcı tipi, dil tercihi ve çerez onay durumu gibi site güvenliğini sağlayan temel bilgiler.',
    ],
  },
  {
    title: '3. Verilerin İşlenme Amaçları',
    paragraphs: [
      'Toplanan veriler aşağıdaki amaçlarla sınırlı ve ölçülü şekilde işlenir:',
    ],
    bullets: [
      'Ücretsiz keşif, 3D projelendirme ve fiyat teklifi taleplerinin hazırlanması ve yanıtlanması.',
      'Satış sonrası teknik destek, garanti ve müşteri memnuniyeti süreçlerinin yürütülmesi.',
      'Web sitesinin güvenli, hızlı ve kullanıcı tercihlerine uygun biçimde çalışmasının sağlanması.',
      'Yasal yükümlülüklerin yerine getirilmesi ve olası uyuşmazlıkların çözümlenmesi.',
    ],
  },
  {
    title: '4. Çerezlerin Kullanımı',
    paragraphs: [
      'Web sitemizde güvenli çalışma ve dil/onay tercihlerinin hatırlanması amacıyla zorunlu çerezler ve yerel depolama kayıtları kullanılmaktadır. Çerez türleri ve tercih yönetimi hakkında ayrıntılı bilgi için Çerez Politikamızı inceleyebilirsiniz.',
    ],
  },
  {
    title: '5. Veri Güvenliği ve Saklama Süresi',
    paragraphs: [
      'Kişisel verileriniz; yetkisiz erişim, kayıp veya ifşaya karşı güncel teknik ve idari güvenlik önlemleriyle korunur. Veriler yalnızca ilgili mevzuatta öngörülen veya işleme amacının gerektirdiği süre boyunca saklanır; süre sonunda güvenli biçimde silinir veya anonimleştirilir.',
    ],
  },
  {
    title: '6. KVKK Kapsamındaki Haklarınız',
    paragraphs: [
      '6698 sayılı Kişisel Verilerin Korunması Kanunu’nun 11. maddesi uyarınca kişisel verilerinizin işlenip işlenmediğini öğrenme, bilgi talep etme, düzeltilmesini veya silinmesini isteme ve ilgili itiraz haklarınızı kullanabilirsiniz.',
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-warm-stone border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-3 flex items-center gap-2 font-label text-[12px] text-ink-muted">
          <Link href="/" className="hover:text-brand-burgundy transition-colors">
            Ana Sayfa
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-brand-burgundy font-semibold">Gizlilik Politikası</span>
        </div>
      </div>

      {/* Hero Header */}
      <section className="bg-charcoal text-on-charcoal py-14 lg:py-16 border-b border-dark-outline-variant">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 flex flex-col gap-4">
          <span className="inline-flex items-center self-start gap-1.5 px-3 py-1 rounded-[4px] bg-brand-burgundy text-white font-label text-[11px] font-semibold uppercase tracking-[0.06em]">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Kurumsal Politika &amp; KVKK</span>
          </span>
          <h1 className="font-display text-[32px] lg:text-[42px] leading-[1.15] font-extrabold text-white uppercase">
            Gizlilik Politikası
          </h1>
          <p className="font-body text-[15px] leading-[1.6] text-charcoal-muted max-w-2xl">
            BIALTI Outdoor Solutions web sitesini kullanan ziyaretçilerimizin kişisel verilerinin işlenmesi, korunması ve hakları hakkında bilgilendirme metni.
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
            {SECTIONS.map((section) => (
              <div
                key={section.title}
                className="flex flex-col gap-3 pb-6 border-b border-border-subtle last:border-b-0"
              >
                <h2 className="font-headline text-[20px] font-extrabold text-charcoal">
                  {section.title}
                </h2>
                {section.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="font-body text-[15px] leading-[1.7] text-ink-muted"
                  >
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="flex flex-col gap-2 pl-5 list-disc font-body text-[14px] leading-[1.65] text-ink-muted">
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </article>

          <aside className="lg:col-span-4 flex flex-col gap-5">
            <div className="bg-warm-stone rounded-[12px] border border-border-subtle p-6 flex flex-col gap-3">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.06em] text-brand-burgundy">
                İlgili Sayfa
              </span>
              <h3 className="font-headline text-[17px] font-bold text-charcoal uppercase">
                Çerez Politikası
              </h3>
              <p className="font-body text-[13px] leading-relaxed text-ink-muted">
                Zorunlu ve tercih çerezlerinin kullanım amacı ve tarayıcı ayarları hakkında detaylı bilgi alın.
              </p>
              <Link
                href="/cerez-politikasi"
                className="inline-flex items-center gap-1.5 font-label text-[12px] font-bold uppercase tracking-[0.04em] text-brand-burgundy hover:text-brand-burgundy-dark hover:underline underline-offset-4"
              >
                <span>Çerez Politikasını Gör</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="bg-white rounded-[12px] border border-border-subtle p-6 flex flex-col gap-2">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.06em] text-brand-burgundy">
                Başvuru &amp; İletişim
              </span>
              <p className="font-body text-[13px] text-ink-muted leading-relaxed">
                Akçaburgaz Mah. 3022. Sok. No:12
                <br />
                Esenyurt / İstanbul, Türkiye
              </p>
              <a
                href="mailto:info@bialti.com"
                className="font-label text-[13px] font-bold text-charcoal hover:text-brand-burgundy transition-colors"
              >
                info@bialti.com
              </a>
              <span className="font-body text-[13px] text-ink-muted tabular-nums">
                +90 (212) 674 15 12
              </span>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

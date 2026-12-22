'use client';

import React, { createContext, useContext, useSyncExternalStore } from 'react';

export type LangCode = 'TR' | 'EN' | 'DE' | 'FR' | 'AR' | 'RU' | 'NL';

export const LANGS: LangCode[] = ['TR', 'EN', 'DE', 'FR', 'AR', 'RU', 'NL'];

export const LANG_META: Record<LangCode, { flag: string; label: string }> = {
  TR: { flag: 'tr', label: 'Türkçe' },
  EN: { flag: 'gb', label: 'English' },
  DE: { flag: 'de', label: 'Deutsch' },
  FR: { flag: 'fr', label: 'Français' },
  AR: { flag: 'sa', label: 'العربية' },
  RU: { flag: 'ru', label: 'Русский' },
  NL: { flag: 'nl', label: 'Nederlands' },
};

type Dictionary = {
  navCorporate: string;
  navProducts: string;
  navProjects: string;
  navCatalog: string;
  navNews: string;
  navContact: string;
  getQuote: string;
  searchPlaceholder: string;
  freeProjectDesign: string;
  requestFreeQuote: string;
  home: string;
  viewAllProducts: string;
  exploreProduction: string;
  cookieAriaLabel: string;
  cookieTitle: string;
  cookieBodyStart: string;
  cookiePolicyLink: string;
  cookieBodyEnd: string;
  cookieReject: string;
  cookieAccept: string;
};

const TRANSLATIONS: Record<LangCode, Dictionary> = {
  EN: {
    navCorporate: 'CORPORATE',
    navProducts: 'PRODUCTS',
    navProjects: 'PROJECTS',
    navCatalog: 'CATALOG',
    navNews: 'NEWS',
    navContact: 'CONTACT',
    getQuote: 'GET A QUOTE',
    searchPlaceholder: 'Search systems, models, projects, or articles...',
    freeProjectDesign: 'FREE PROJECT DESIGN',
    requestFreeQuote: 'Request Free Quote',
    home: 'Home',
    viewAllProducts: 'View All Systems (8)',
    exploreProduction: 'Explore Production',
    cookieAriaLabel: 'Cookie notice',
    cookieTitle: 'We use cookies',
    cookieBodyStart:
      'We use essential cookies to keep our website secure and functioning properly. Learn more in our',
    cookiePolicyLink: 'Privacy Policy',
    cookieBodyEnd: '.',
    cookieReject: 'Decline',
    cookieAccept: 'Accept',
  },
  TR: {
    navCorporate: 'KURUMSAL',
    navProducts: 'ÜRÜNLER',
    navProjects: 'PROJELER',
    navCatalog: 'KATALOG',
    navNews: 'HABERLER',
    navContact: 'İLETİŞİM',
    getQuote: 'TEKLİF AL',
    searchPlaceholder: 'Sistem, model, proje veya makale ara...',
    freeProjectDesign: 'ÜCRETSİZ PROJELENDİRME',
    requestFreeQuote: 'Ücretsiz Teklif İste',
    home: 'Ana Sayfa',
    viewAllProducts: 'Tüm Sistemler (8)',
    exploreProduction: 'Üretimi Keşfet',
    cookieAriaLabel: 'Çerez bildirimi',
    cookieTitle: 'Çerezleri kullanıyoruz',
    cookieBodyStart:
      'Sitemizin güvenli ve doğru şekilde çalışması için gerekli çerezleri kullanıyoruz.',
    cookiePolicyLink: 'Gizlilik Politikası',
    cookieBodyEnd: ' hakkında bilgi alabilirsiniz.',
    cookieReject: 'Reddediyorum',
    cookieAccept: 'Onaylıyorum',
  },
  DE: {
    navCorporate: 'UNTERNEHMEN',
    navProducts: 'PRODUKTE',
    navProjects: 'PROJEKTE',
    navCatalog: 'KATALOG',
    navNews: 'NEWS',
    navContact: 'KONTAKT',
    getQuote: 'ANGEBOT',
    searchPlaceholder: 'Systeme, Modelle, Projekte oder Artikel suchen...',
    freeProjectDesign: 'KOSTENLOSE PLANUNG',
    requestFreeQuote: 'Angebot Anfordern',
    home: 'Startseite',
    viewAllProducts: 'Alle Systeme (8)',
    exploreProduction: 'Produktion Entdecken',
    cookieAriaLabel: 'Cookie-Hinweis',
    cookieTitle: 'Wir verwenden Cookies',
    cookieBodyStart:
      'Wir verwenden notwendige Cookies für die Sicherheit und Funktion unserer Website. Weitere Informationen finden Sie in unserer',
    cookiePolicyLink: 'Datenschutzerklärung',
    cookieBodyEnd: '.',
    cookieReject: 'Ablehnen',
    cookieAccept: 'Akzeptieren',
  },
  FR: {
    navCorporate: 'ENTREPRISE',
    navProducts: 'PRODUITS',
    navProjects: 'PROJETS',
    navCatalog: 'CATALOGUE',
    navNews: 'ACTUALITÉS',
    navContact: 'CONTACT',
    getQuote: 'DEVIS GRATUIT',
    searchPlaceholder: 'Rechercher des systèmes, modèles ou projets...',
    freeProjectDesign: 'ÉTUDE GRATUITE',
    requestFreeQuote: 'Demander un Devis',
    home: 'Accueil',
    viewAllProducts: 'Tous les Systèmes (8)',
    exploreProduction: 'Découvrir la Production',
    cookieAriaLabel: 'Avis sur les cookies',
    cookieTitle: 'Nous utilisons des cookies',
    cookieBodyStart:
      'Nous utilisons des cookies essentiels pour assurer la sécurité et le bon fonctionnement du site. Consultez notre',
    cookiePolicyLink: 'Politique de confidentialité',
    cookieBodyEnd: '.',
    cookieReject: 'Refuser',
    cookieAccept: 'Accepter',
  },
  AR: {
    navCorporate: 'الشركة',
    navProducts: 'المنتجات',
    navProjects: 'المشاريع',
    navCatalog: 'الكتالوج',
    navNews: 'الأخبار',
    navContact: 'اتصل بنا',
    getQuote: 'اطلب عرض سعر',
    searchPlaceholder: 'ابحث عن الأنظمة أو المشاريع أو المقالات...',
    freeProjectDesign: 'تصميم مجاني للمشروع',
    requestFreeQuote: 'اطلب عرض سعر مجاني',
    home: 'الرئيسية',
    viewAllProducts: 'عرض جميع الأنظمة (8)',
    exploreProduction: 'اكتشف الإنتاج',
    cookieAriaLabel: 'إشعار ملفات تعريف الارتباط',
    cookieTitle: 'نستخدم ملفات تعريف الارتباط',
    cookieBodyStart:
      'نستخدم ملفات تعريف الارتباط الضرورية لضمان أمان الموقع وعمله بشكل صحيح. يمكنك معرفة المزيد في',
    cookiePolicyLink: 'سياسة الخصوصية',
    cookieBodyEnd: '.',
    cookieReject: 'أرفض',
    cookieAccept: 'أوافق',
  },
  RU: {
    navCorporate: 'О КОМПАНИИ',
    navProducts: 'ПРОДУКЦИЯ',
    navProjects: 'ПРОЕКТЫ',
    navCatalog: 'КАТАЛОГ',
    navNews: 'НОВОСТИ',
    navContact: 'КОНТАКТЫ',
    getQuote: 'ЗАПРОСИТЬ ЦЕНУ',
    searchPlaceholder: 'Поиск систем, моделей, проектов или статей...',
    freeProjectDesign: 'БЕСПЛАТНЫЙ ПРОЕКТ',
    requestFreeQuote: 'Получить Расчёт',
    home: 'Главная',
    viewAllProducts: 'Все Системы (8)',
    exploreProduction: 'О Производстве',
    cookieAriaLabel: 'Уведомление о файлах cookie',
    cookieTitle: 'Мы используем файлы cookie',
    cookieBodyStart:
      'Мы используем необходимые файлы cookie для безопасной и корректной работы сайта. Подробнее в разделе',
    cookiePolicyLink: 'Политика конфиденциальности',
    cookieBodyEnd: '.',
    cookieReject: 'Отклонить',
    cookieAccept: 'Принять',
  },
  NL: {
    navCorporate: 'BEDRIJF',
    navProducts: 'PRODUCTEN',
    navProjects: 'PROJECTEN',
    navCatalog: 'CATALOGUS',
    navNews: 'NIEUWS',
    navContact: 'CONTACT',
    getQuote: 'OFFERTE',
    searchPlaceholder: 'Zoek systemen, modellen, projecten of artikelen...',
    freeProjectDesign: 'GRATIS ONTWERP',
    requestFreeQuote: 'Vraag Offerte Aan',
    home: 'Home',
    viewAllProducts: 'Alle Systemen (8)',
    exploreProduction: 'Ontdek Productie',
    cookieAriaLabel: 'Cookiemelding',
    cookieTitle: 'Wij gebruiken cookies',
    cookieBodyStart:
      'Wij gebruiken noodzakelijke cookies om onze website veilig en goed te laten werken. Lees meer in ons',
    cookiePolicyLink: 'Privacybeleid',
    cookieBodyEnd: '.',
    cookieReject: 'Weigeren',
    cookieAccept: 'Accepteren',
  },
};

type LanguageContextValue = {
  lang: LangCode;
  setLang: (code: LangCode) => void;
  t: Dictionary;
};

const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === 'bialti_lang') callback();
  };
  window.addEventListener('storage', handleStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener('storage', handleStorage);
  };
}

function getSnapshot(): LangCode {
  const saved = window.localStorage.getItem('bialti_lang') as LangCode | null;
  if (saved && TRANSLATIONS[saved]) return saved;
  return 'EN';
}

function getServerSnapshot(): LangCode {
  return 'EN';
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'EN',
  setLang: () => {},
  t: TRANSLATIONS.EN,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setLang = (code: LangCode) => {
    window.localStorage.setItem('bialti_lang', code);
    document.documentElement.lang = code.toLowerCase();
    listeners.forEach((cb) => cb());
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: TRANSLATIONS[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

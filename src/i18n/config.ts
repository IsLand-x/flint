export const LOCALES = ['en', 'de', 'fr', 'es', 'it', 'nl', 'pl', 'zh-cn'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export interface LocaleMeta {
  code: Locale;
  hreflang: string;
  ogLocale: string;
  nativeName: string;
  shortLabel: string;
  regionHint: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: {
    code: 'en',
    hreflang: 'en',
    ogLocale: 'en_US',
    nativeName: 'English',
    shortLabel: 'EN',
    regionHint: 'Europe & Global',
  },
  de: {
    code: 'de',
    hreflang: 'de',
    ogLocale: 'de_DE',
    nativeName: 'Deutsch',
    shortLabel: 'DE',
    regionHint: 'DE / AT / CH',
  },
  fr: {
    code: 'fr',
    hreflang: 'fr',
    ogLocale: 'fr_FR',
    nativeName: 'Français',
    shortLabel: 'FR',
    regionHint: 'FR / BE / CH',
  },
  es: {
    code: 'es',
    hreflang: 'es',
    ogLocale: 'es_ES',
    nativeName: 'Español',
    shortLabel: 'ES',
    regionHint: 'ES',
  },
  it: {
    code: 'it',
    hreflang: 'it',
    ogLocale: 'it_IT',
    nativeName: 'Italiano',
    shortLabel: 'IT',
    regionHint: 'IT',
  },
  nl: {
    code: 'nl',
    hreflang: 'nl',
    ogLocale: 'nl_NL',
    nativeName: 'Nederlands',
    shortLabel: 'NL',
    regionHint: 'NL / BE',
  },
  pl: {
    code: 'pl',
    hreflang: 'pl',
    ogLocale: 'pl_PL',
    nativeName: 'Polski',
    shortLabel: 'PL',
    regionHint: 'PL',
  },
  'zh-cn': {
    code: 'zh-cn',
    hreflang: 'zh-CN',
    ogLocale: 'zh_CN',
    nativeName: '简体中文',
    shortLabel: '中文',
    regionHint: 'CN',
  },
};

export const SITE_CONFIG = {
  brandName: 'Flint',
  fullTitleBrand: 'Flint — Windows App Launcher & Quick Look',
  githubUrl: 'https://github.com/IsLand-x/octo',
  releasesUrl: 'https://github.com/IsLand-x/octo/releases',
  version: '0.2.0',
  requirements: 'Windows 10 / Windows 11 (x64)',
};

/**
 * Build a trailing-slash localized path for a logical route (e.g. "", "alfred-alternative-windows", "benchmarks").
 */
export function localizePath(locale: Locale, slug = ''): string {
  const cleanSlug = slug.replace(/^\/+|\/+$/g, '');
  const prefix = locale === DEFAULT_LOCALE ? '' : `/${locale}`;
  return cleanSlug ? `${prefix}/${cleanSlug}/` : `${prefix}/`;
}

/**
 * Generate all hreflang alternate URLs + x-default for a given logical route slug.
 */
export function getHreflangLinks(site: URL, slug = '') {
  const origin = site.origin;
  const alternates = LOCALES.map((loc) => ({
    hreflang: LOCALE_META[loc].hreflang,
    href: `${origin}${localizePath(loc, slug)}`,
  }));
  alternates.push({
    hreflang: 'x-default',
    href: `${origin}${localizePath(DEFAULT_LOCALE, slug)}`,
  });
  return alternates;
}

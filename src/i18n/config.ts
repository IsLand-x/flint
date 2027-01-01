export const LOCALES = ['en', 'de', 'fr', 'es', 'it', 'nl', 'pl', 'pt', 'sv', 'zh-cn'] as const;
export const locales = LOCALES;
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
  pt: {
    code: 'pt',
    hreflang: 'pt-PT',
    ogLocale: 'pt_PT',
    nativeName: 'Português',
    shortLabel: 'PT',
    regionHint: 'PT',
  },
  sv: {
    code: 'sv',
    hreflang: 'sv-SE',
    ogLocale: 'sv_SE',
    nativeName: 'Svenska',
    shortLabel: 'SV',
    regionHint: 'SE',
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

export const localeLabels: Record<Locale, string> = {
  en: 'English',
  de: 'Deutsch',
  fr: 'Français',
  es: 'Español',
  it: 'Italiano',
  nl: 'Nederlands',
  pl: 'Polski',
  pt: 'Português',
  sv: 'Svenska',
  'zh-cn': '简体中文',
};

export const hreflangMap: Record<Locale, string> = {
  en: 'en',
  de: 'de',
  fr: 'fr',
  es: 'es',
  it: 'it',
  nl: 'nl',
  pl: 'pl',
  pt: 'pt-PT',
  sv: 'sv-SE',
  'zh-cn': 'zh-CN',
};

export const ogLocaleMap: Record<Locale, string> = {
  en: 'en_US',
  de: 'de_DE',
  fr: 'fr_FR',
  es: 'es_ES',
  it: 'it_IT',
  nl: 'nl_NL',
  pl: 'pl_PL',
  pt: 'pt_PT',
  sv: 'sv_SE',
  'zh-cn': 'zh_CN',
};

export const footerLegalLabels: Record<Locale, { privacy: string; license: string }> = {
  en: { privacy: 'Privacy Policy', license: 'License (EULA)' },
  de: { privacy: 'Datenschutz', license: 'Lizenz (EULA)' },
  fr: { privacy: 'Confidentialité', license: 'Licence (EULA)' },
  es: { privacy: 'Privacidad', license: 'Licencia (EULA)' },
  it: { privacy: 'Privacy', license: 'Licenza (EULA)' },
  nl: { privacy: 'Privacy', license: 'Licentie (EULA)' },
  pl: { privacy: 'Prywatność', license: 'Licencja (EULA)' },
  pt: { privacy: 'Privacidade', license: 'Licença (EULA)' },
  sv: { privacy: 'Integritet', license: 'Licens (EULA)' },
  'zh-cn': { privacy: '隐私政策', license: '许可协议 (EULA)' },
};

export const SITE_CONFIG = {
  brandName: 'Flint',
  fullTitleBrand: 'Flint — Windows App Launcher & Quick Look',
  publisherName: 'IsLand-x',
  githubUrl: 'https://github.com/IsLand-x/flint-releases',
  releasesUrl: 'https://github.com/IsLand-x/flint-releases/releases/latest',
  issuesUrl: 'https://github.com/IsLand-x/flint-releases/issues',
  privacyUrl: 'https://flint.island-x.autos/privacy/',
  licenseUrl: 'https://flint.island-x.autos/eula/',
  storeUrl: 'https://apps.microsoft.com/detail/9NWC4HLW19FV',
  scoopBucketUrl: 'https://github.com/IsLand-x/flint-releases',
  supportEmail: 'flint@island-x.autos',
  version: '0.3.0',
  requirements: 'Windows 10 / Windows 11 (x64)',
};

export const siteConfig = SITE_CONFIG;

/**
 * Normalized base prefix without trailing slash ("" for root domains, "/flint" for GitHub Pages subpaths).
 */
export function getBasePrefix(): string {
  const raw = import.meta.env.BASE_URL || '/';
  return raw === '/' ? '' : raw.replace(/\/+$/, '');
}

/**
 * Absolute canonical base URL including subpath when hosted under a subdirectory (e.g. "https://island-x.github.io/flint").
 */
export function getCanonicalBase(site: URL | undefined): string {
  const fallback = new URL('https://flint.island-x.autos');
  const origin = (site ?? fallback).origin;
  return `${origin}${getBasePrefix()}`;
}

/**
 * Resolve a static asset path under `public/` with the configured Astro `base`.
 */
export function assetPath(path: string): string {
  return `${getBasePrefix()}/${path.replace(/^\/+/, '')}`;
}

/**
 * Build a trailing-slash localized path for a logical route (e.g. "", "alfred-alternative-windows", "benchmarks").
 */
export function localizePath(locale: Locale, slug = ''): string {
  const cleanSlug = slug.replace(/^\/+|\/+$/g, '');
  const base = getBasePrefix();
  const localePrefix = locale === DEFAULT_LOCALE ? '' : `/${locale}`;
  return cleanSlug ? `${base}${localePrefix}/${cleanSlug}/` : `${base}${localePrefix}/`;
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

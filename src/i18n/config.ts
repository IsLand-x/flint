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
  publisherName: 'IsLand-x',
  githubUrl: 'https://github.com/IsLand-x/flint-releases',
  releasesUrl: 'https://github.com/IsLand-x/flint-releases/releases/latest',
  issuesUrl: 'https://github.com/IsLand-x/flint-releases/issues',
  privacyUrl: 'https://island-x.github.io/flint-releases/privacy.html',
  licenseUrl: 'https://island-x.github.io/flint-releases/license.html',
  storeUrl: 'https://apps.microsoft.com/detail/9NWC4HLW19FV',
  scoopBucketUrl: 'https://github.com/IsLand-x/flint-releases',
  supportEmail: 'help@island-x.autos',
  version: '0.2.1',
  requirements: 'Windows 10 / Windows 11 (x64)',
};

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

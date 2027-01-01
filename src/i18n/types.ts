export interface FeatureItem {
  tag: string;
  title: string;
  description: string;
}

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export interface ShortcutItem {
  keys: string[];
  action: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface ComparisonRow {
  criterion: string;
  flint: string;
  powertoys: string;
  raycast: string;
  flow: string;
}

export interface BenchmarkMetric {
  metric: string;
  target: string;
  note: string;
}

export interface Dictionary {
  nav: {
    home: string;
    comparison: string;
    benchmarks: string;
    download: string;
    github: string;
    languageLabel: string;
  };
  home: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    h1: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    installNote: string;
    demoQuery: string;
    demoHint: string;
    demoSectionLabel: string;
    demoItems: Array<{ icon: string; name: string; sub: string; badge: string }>;
    demoFooterOpen: string;
    demoFooterQuickLook: string;
    demoFooterActions: string;
    statsTitle: string;
    stats: StatItem[];
    featuresTitle: string;
    featuresSubtitle: string;
    bento: {
      quicklook: FeatureItem;
      bookmarks: FeatureItem;
      files: FeatureItem;
      clipboard: FeatureItem;
      buffer: FeatureItem;
      snippetsCalc: FeatureItem;
      universalActions: FeatureItem;
    };
    shortcutsTitle: string;
    shortcuts: ShortcutItem[];
    privacyTitle: string;
    privacyBody: string;
    privacyBullets: string[];
    faqTitle: string;
    faqs: FaqItem[];
    ctaTitle: string;
    ctaSubtitle: string;
  };
  comparison: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    h1: string;
    subtitle: string;
    tableHeaders: {
      criterion: string;
      flint: string;
      powertoys: string;
      raycast: string;
      flow: string;
    };
    rows: ComparisonRow[];
    whySwitchTitle: string;
    whySwitchCards: Array<{ title: string; body: string }>;
    backHome: string;
  };
  benchmarks: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    h1: string;
    subtitle: string;
    targetsTitle: string;
    metrics: BenchmarkMetric[];
    architectureTitle: string;
    architecturePoints: Array<{ title: string; body: string }>;
    reproduceTitle: string;
    reproduceIntro: string;
    checksumComment: string;
    backHome: string;
  };
  footer: {
    tagline: string;
    languagesHeading: string;
    linksHeading: string;
    githubReleases: string;
    privacy: string;
    license: string;
    support: string;
    licenseNote: string;
  };
}

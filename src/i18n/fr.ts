import type { Dictionary } from './types';

export const fr: Dictionary = {
  nav: {
    home: 'Aperçu',
    comparison: 'Comparer',
    benchmarks: 'Benchmarks',
    download: 'Télécharger',
    github: 'GitHub',
    languageLabel: 'Langue',
  },
  home: {
    metaTitle: 'Flint — Lanceur d’applications & Quick Look natif pour Windows 11 (Rust + GPUI)',
    metaDescription:
      'Lanceur Windows natif en Rust + GPUI avec Quick Look intégré, favoris de 10 navigateurs, recherche UFFS/Everything et presse-papiers. <30 ms, <30 Mo RAM, 100 % local.',
    eyebrow: 'Windows 10 & 11 · Rust + GPUI · 100 % Local',
    h1: 'Le lanceur Windows natif avec Quick Look intégré.',
    subtitle:
      'Réveil en <30 ms sous 30 Mo de RAM, touche Espace dans l’Explorateur pour prévisualiser sans verrouiller vos fichiers — 100 % local, sans compte ni abonnement.',
    primaryCta: 'Télécharger sur le Microsoft Store',
    secondaryCta: 'Comparer les alternatives',
    installNote: 'Gratuit · Mises à jour auto via Microsoft Store · Windows 10 & 11 (x64) · Zéro télémétrie',
    demoQuery: 'rapport',
    demoHint: 'Alt + Space',
    demoSectionLabel: 'Résultats instantanés · Frecency & Quick Look',
    demoItems: [
      { icon: 'QL', name: 'rapport-trimestriel.pdf', sub: 'UFFS · Appuyez sur Espace pour Quick Look WinRT natif', badge: 'Space' },
      { icon: 'BM', name: 'GitHub · Flint Releases', sub: 'Favoris Edge & Chrome · github.com/IsLand-x/flint-releases', badge: 'Alt+2' },
      { icon: 'CB', name: 'Historique du presse-papiers (Texte & Captures)', sub: 'Win + Alt + C · Double panneau, ignore les mots de passe', badge: 'Alt+3' },
      { icon: '=', name: '= 149 EUR in USD', sub: 'Calculatrice intégrée · Entrée pour copier', badge: 'Alt+4' },
    ],
    demoFooterOpen: 'Ouvrir',
    demoFooterQuickLook: 'Quick Look',
    demoFooterActions: 'Actions',
    statsTitle: 'Conçu pour une réactivité sous la milliseconde',
    stats: [
      { value: '< 30 ms', label: 'Réveil raccourci', detail: 'Fenêtre GPU DirectX 11 résidente' },
      { value: '< 16 ms', label: 'Frappe à l’image', detail: 'Architecture asynchrone non bloquante' },
      { value: '< 30 Mo', label: 'RAM au repos', detail: 'Zéro Electron, zéro WebView, zéro .NET' },
      { value: '100 %', label: 'Local d’abord', detail: 'Sans compte, sans télémétrie, portable' },
    ],
    featuresTitle: 'Tout ce qui manque de macOS sur Windows — en natif',
    featuresSubtitle:
      'Un seul binaire Rust qui réunit lanceur, Quick Look, presse-papiers et recherche de favoris.',
    bento: {
      quicklook: {
        tag: 'Quick Look intégré · Espace',
        title: 'Appuyez sur Espace pour tout prévisualiser — jusque dans l’Explorateur',
        description:
          'Quick Look façon macOS sans logiciel tiers : PDF (WinRT), Excel/CSV, Word & PowerPoint, Markdown, code coloré (syntect), images, audio/vidéo, archives ZIP et dossiers — sans jamais verrouiller vos fichiers.',
      },
      bookmarks: {
        tag: '10 navigateurs + Mémoire d’URL',
        title: 'Favoris unifiés & historique d’URL éphémère',
        description:
          'Cherche dans Edge, Chrome, Brave, Firefox, Vivaldi, Opera/GX, Zen, Dia, Ardia et Yandex. Les domaines saisis et URL localhost sont mémorisés avec expiration automatique configurable.',
      },
      files: {
        tag: 'Recherche triple moteur',
        title: 'UFFS, Everything (es.exe) & secours local',
        description:
          'Prend en charge UFFS (moteur NTFS MFT en Rust), voidtools Everything et un scan local automatique, plus la navigation de dossiers au clavier.',
      },
      clipboard: {
        tag: 'Presse-papiers double panneau',
        title: 'Historique Texte & Captures d’écran',
        description:
          'Win + Alt + C pour parcourir textes et captures en local, ignorer les gestionnaires de mots de passe et recoller avec Entrée.',
      },
      buffer: {
        tag: 'Workflow façon Alfred',
        title: 'Tampon de fichiers & Actions universelles',
        description:
          'Empilez des fichiers avec Alt + ↑ puis appuyez sur → pour ouvrir, afficher dans l’Explorateur, lancer un terminal ou copier les chemins.',
      },
      snippetsCalc: {
        tag: 'Snippets, Calcul & Système',
        title: 'Extraits dynamiques, calcul et commandes système',
        description:
          'Développez {date}, {time} et {clipboard}, calculez formules et conversions en ligne, ou lancez verrouillage, veille et arrêt programmé.',
      },
      i18nThemes: {
        tag: '6 langues & thèmes natifs',
        title: 'Interface européenne et chinoise intégrée',
        description:
          'Anglais, allemand, français, espagnol et chinois compilés dans le binaire avec détection système auto + thèmes Dark, Light, Nord et Catppuccin.',
      },
    },
    shortcutsTitle: 'Un seul jeu de raccourcis cohérent',
    shortcuts: [
      { keys: ['Alt', 'Space'], action: 'Afficher ou masquer Flint partout' },
      { keys: ['Space'], action: 'Quick Look dans l’Explorateur ou Flint' },
      { keys: ['Win', 'Alt', 'C'], action: 'Ouvrir l’historique du presse-papiers' },
      { keys: ['Alt', '1–9'], action: 'Exécuter directement un résultat' },
      { keys: ['Tab', '→'], action: 'Actions universelles ou complétion' },
      { keys: ['Alt', '↑'], action: 'Ajouter au tampon de fichiers' },
    ],
    privacyTitle: 'Sans compte. Sans télémétrie. Totalement portable.',
    privacyBody:
      'Votre lanceur voit vos apps, fichiers, favoris et presse-papiers. Flint garde 100 % de vos données strictement sur votre machine.',
    privacyBullets: [
      'Aucun compte cloud, aucun login obligatoire, aucun abonnement',
      'Installation dans %LOCALAPPDATA%\\Programs\\Flint sans droits admin',
      'Archive ZIP portable + SHA256SUMS.txt à chaque version',
      'Liste d’exclusion automatique des gestionnaires de mots de passe',
    ],
    faqTitle: 'Questions fréquentes',
    faqs: [
      {
        q: 'Quelle différence entre Flint, PowerToys Run et Raycast ?',
        a: 'Flint est écrit en Rust + GPUI (DirectX 11) pour viser <30 Mo de RAM et <30 ms de réveil, sans compte ni abonnement, avec Quick Look (Espace) et la recherche de favoris sur 10 navigateurs intégrés.',
      },
      {
        q: 'Quick Look fonctionne-t-il aussi dans l’Explorateur Windows ?',
        a: 'Oui. Sélectionnez un fichier dans l’Explorateur et appuyez sur Espace pour prévisualiser PDF, Office, code, images, vidéos et archives sans verrouiller le fichier.',
      },
      {
        q: 'Quels moteurs de recherche de fichiers sont supportés ?',
        a: 'UFFS (moteur NTFS MFT Rust), voidtools Everything (es.exe), et un repli automatique sur les dossiers locaux.',
      },
      {
        q: 'Faut-il des droits administrateur pour installer Flint ?',
        a: 'Non. L’installeur s’installe dans %LOCALAPPDATA%\\Programs\\Flint sans UAC, et un ZIP portable est fourni.',
      },
    ],
    ctaTitle: 'Passez à la vitesse supérieure sur Windows.',
    ctaSubtitle: 'Installez Flint v0.2.1 depuis le Microsoft Store pour les mises à jour automatiques, ou utilisez le ZIP portable ci-dessous.',
  },
  comparison: {
    metaTitle: 'Flint vs Raycast Windows, PowerToys Run & Flow Launcher — Comparatif',
    metaDescription:
      'Comparatif objectif des lanceurs Windows : Flint (Rust + GPUI) face à Raycast Windows, PowerToys Command Palette et Flow Launcher.',
    eyebrow: 'Comparatif des lanceurs Windows',
    h1: 'L’ergonomie de Raycast et Alfred sur Windows — en Rust natif.',
    subtitle:
      'Comparez Flint v0.2.1 à PowerToys Run / Command Palette, Raycast pour Windows et Flow Launcher.',
    tableHeaders: {
      criterion: 'Critère',
      flint: 'Flint',
      powertoys: 'PowerToys Run / CmdPal',
      raycast: 'Raycast Windows',
      flow: 'Flow Launcher',
    },
    rows: [
      { criterion: 'Architecture', flint: 'Rust + GPUI (DirectX 11)', powertoys: 'C# / .NET / WinUI', raycast: 'Natif + Cloud', flow: 'C# / WPF' },
      { criterion: 'RAM au repos', flint: '< 30 Mo', powertoys: '100–400+ Mo', raycast: '150–350+ Mo', flow: '~80–120 Mo' },
      { criterion: 'Quick Look (Espace)', flint: 'Intégré (PDF, Office, Code, Média)', powertoys: 'Outil Peek séparé', raycast: 'Pas dans l’Explorateur', flow: 'Plugin tiers' },
      { criterion: 'Favoris navigateurs', flint: '10 navigateurs + historique URL', powertoys: 'Via plugin', raycast: 'Via extensions', flow: 'Basique Edge/Chrome/Firefox' },
      { criterion: 'Moteur de fichiers', flint: 'UFFS + Everything + Local', powertoys: 'Windows Search / plugin', raycast: 'Indexation interne', flow: 'Everything' },
      { criterion: 'Compte & Abonnement', flint: 'Aucun · 100 % local', powertoys: 'Aucun (Microsoft)', raycast: 'Compte / Abonnement Pro', flow: 'Aucun · Open Source' },
      { criterion: 'ZIP Portable / Sans Admin', flint: 'Oui (Installeur + Portable)', powertoys: 'Installation système', raycast: 'Installeur standard', flow: 'Oui' },
    ],
    whySwitchTitle: 'Pourquoi passer à Flint',
    whySwitchCards: [
      { title: 'Depuis PowerToys Command Palette', body: 'Fini les lenteurs et la RAM qui grimpe. Flint reste sous 30 Mo sur DirectX 11 avec Quick Look intégré.' },
      { title: 'Depuis Raycast pour Windows', body: 'Tout reste 100 % local, sans connexion obligatoire, sans abonnement mensuel et avec un ZIP portable.' },
      { title: 'Depuis Flow Launcher', body: 'Rendu GPU 60/120 Hz fluide, Quick Look intégré sur 10+ formats et recherche UFFS + Everything.' },
    ],
    backHome: '← Retour à l’aperçu de Flint',
  },
  benchmarks: {
    metaTitle: 'Benchmarks Flint & Architecture Rust + GPUI',
    metaDescription:
      'Objectifs de performance et architecture de Flint sur Windows : réveil <30 ms, latence <16 ms, RAM <30 Mo.',
    eyebrow: 'Ingénierie & Performance',
    h1: 'Conçu pour une latence inférieure à une image.',
    subtitle:
      'Chaque choix technique dans Flint réduit le temps entre Alt + Espace et l’affichage de votre résultat.',
    targetsTitle: 'Objectifs de performance',
    metrics: [
      { metric: 'Temps de réveil', target: '< 30 ms', note: 'Fenêtre GPU résidente évitant tout démarrage à froid.' },
      { metric: 'Frappe vers image', target: '< 16 ms', note: 'Dans le budget 60 Hz ; generation_id écarte les requêtes périmées.' },
      { metric: 'RAM au repos', target: '< 30 Mo', note: 'Binaire Rust + DirectX 11 sans Chromium ni .NET.' },
      { metric: 'E/S bloquantes UI', target: '0 ms', note: 'UFFS, Everything, favoris et Quick Look isolés hors thread UI.' },
    ],
    architectureTitle: 'Comment Flint reste fluide en permanence',
    architecturePoints: [
      { title: 'Isolation stricte UI / Workers', body: 'Le thread GPUI n’effectue jamais d’accès disque synchrone. Chaque frappe incrémente generation_id.' },
      { title: 'WinRT & MediaFoundation natifs', body: 'Quick Look décode PDF (Windows.Data.Pdf), Excel (calamine) et code (syntect) sans verrouiller les fichiers.' },
      { title: 'Nucleo Fuzzy + Frecency', body: 'Combine le moteur nucleo haute vitesse avec un classement Frecency persistant localement.' },
    ],
    checksumComment: '# Ou vérifiez la somme de contrôle de l’installateur',
    reproduceTitle: 'Compiler et vérifier localement',
    reproduceIntro: 'Compilez Flint en Release sur Windows avec Rust (stable-x86_64-pc-windows-msvc) et VS Build Tools :',
    backHome: '← Retour à l’aperçu de Flint',
  },
  footer: {
    tagline: 'Lanceur d’applications & Quick Look natif pour Windows en Rust + GPUI. Rapide et 100 % local.',
    languagesHeading: 'Langues',
    linksHeading: 'Ressources',
    githubReleases: 'Versions GitHub', privacy: 'Confidentialité', license: 'Licence (EULA)', support: 'Assistance',
    licenseNote: 'Flint v0.2.1 pour Windows 10 & 11 (x64).',
  },
};

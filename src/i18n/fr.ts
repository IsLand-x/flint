import type { Dictionary } from './types';

export const fr: Dictionary = {
  nav: {
    home: 'Accueil',
    comparison: 'Comparer',
    benchmarks: 'Benchmarks',
    download: 'Télécharger',
    github: 'GitHub',
    languageLabel: 'Langue',
  },
  home: {
    metaTitle: 'Octo — Lanceur d’applications rapide pour Windows 11 (Alternative Spotlight & Alfred)',
    metaDescription:
      'Lanceur d’applications Windows natif en Rust + GPUI : réveil <30 ms, <30 Mo de RAM, recherche Everything, historique du presse-papiers, 100 % local et portable.',
    eyebrow: 'Rust + GPUI · DirectX 11 Natif · Windows 10 & 11',
    h1: 'Le lanceur d’applications instantané et local pour Windows.',
    subtitle:
      'Appuyez sur Alt + Espace pour lancer vos apps, chercher vos fichiers avec Everything, retrouver votre presse-papiers et calculer — en <30 ms, <30 Mo de RAM et sans compte cloud.',
    primaryCta: 'Télécharger pour Windows',
    secondaryCta: 'Comparer les alternatives',
    installNote: 'Gratuit · Sans droits administrateur · Archive ZIP portable & SHA-256 inclus',
    demoPlaceholder: 'Chercher apps, fichiers, presse-papiers, =calcul ou web…',
    demoHint: 'Alt + Space',
    demoItems: [
      { name: 'Visual Studio Code', sub: 'Application · Fréquence #1', badge: 'Alt+1' },
      { name: 'Everything : rapport-trimestriel.pdf', sub: 'C:\\Users\\Work\\Docs\\rapport-trimestriel.pdf', badge: 'Alt+2' },
      { name: '= 149 EUR in USD', sub: 'Calculatrice · Entrée pour copier', badge: 'Alt+3' },
      { name: 'Historique du presse-papiers (Texte & Captures)', sub: 'Win + Alt + C · Double panneau', badge: 'Alt+4' },
    ],
    statsTitle: 'Conçu pour une réactivité immédiate',
    stats: [
      { value: '< 30 ms', label: 'Réveil raccourci', detail: 'Fenêtre résidente DirectX 11' },
      { value: '< 16 ms', label: 'Frappe à l’image', detail: 'Indexation asynchrone sans blocage' },
      { value: '< 30 Mo', label: 'RAM au repos', detail: 'Zéro Electron, zéro WebView' },
      { value: '100 %', label: 'Local d’abord', detail: 'Sans compte, sans abonnement, ZIP portable' },
    ],
    featuresTitle: 'L’ergonomie d’Alfred et Spotlight — en natif sur Windows 11',
    featuresSubtitle:
      'Pensé pour les développeurs et utilisateurs clavier qui exigent rapidité, sobriété et confidentialité.',
    features: [
      {
        tag: 'Apps & Frecency',
        title: 'Recherche floue qui apprend vos habitudes',
        description:
          'Moteur fuzzy nucleo associé à un classement Frecency local pour retrouver vos outils quotidiens en deux touches.',
      },
      {
        tag: 'Fichiers & Dossiers',
        title: 'Everything (es.exe) + Navigation de dossiers',
        description:
          'S’intègre automatiquement à voidtools Everything pour une recherche NTFS instantanée, avec parcours de répertoires au clavier.',
      },
      {
        tag: 'Presse-papiers',
        title: 'Historique en double panneau',
        description:
          'Conserve textes et captures localement, ignore les gestionnaires de mots de passe et recolle dans la fenêtre active avec Entrée.',
      },
      {
        tag: 'Workflow',
        title: 'Tampon de fichiers & Actions universelles',
        description:
          'Empilez plusieurs fichiers avec Alt + ↑ puis appuyez sur → pour ouvrir, afficher dans l’Explorateur, lancer un terminal ou copier les chemins.',
      },
      {
        tag: 'Snippets & Calcul',
        title: 'Extraits dynamiques, calculatrice et unités',
        description:
          'Insérez {date}, {time} ou {clipboard} et évaluez maths, hexadécimal et conversions d’unités avec fend-core.',
      },
      {
        tag: 'Système & Thèmes',
        title: 'Commandes système & thèmes natifs',
        description:
          'Verrouiller, veille, arrêt programmé, vider la corbeille, rechargement TOML à chaud et thèmes Dark, Light, Nord, Catppuccin.',
      },
    ],
    shortcutsTitle: 'Des raccourcis cohérents et mémorisables',
    shortcuts: [
      { keys: ['Alt', 'Space'], action: 'Afficher ou masquer Octo partout' },
      { keys: ['Win', 'Alt', 'C'], action: 'Ouvrir l’historique du presse-papiers' },
      { keys: ['Alt', '1–9'], action: 'Exécuter directement un résultat' },
      { keys: ['Tab', '→'], action: 'Ouvrir les actions ou compléter un chemin' },
      { keys: ['Alt', '↑'], action: 'Ajouter au tampon de fichiers' },
      { keys: ['Esc'], action: 'Effacer, revenir ou masquer' },
    ],
    privacyTitle: 'Sans compte. Sans télémétrie. Totalement portable.',
    privacyBody:
      'Un lanceur voit vos applications, vos fichiers et votre presse-papiers. Octo garde toute votre configuration et votre historique strictement en local.',
    privacyBullets: [
      'Aucun compte cloud obligatoire ni abonnement mensuel',
      'Installation dans %LOCALAPPDATA% sans privilèges administrateur',
      'Version ZIP portable + fichier SHA256SUMS.txt',
      'Liste d’exclusion des gestionnaires de mots de passe intégrée',
    ],
    faqTitle: 'Questions fréquentes',
    faqs: [
      {
        q: 'Quelle est la différence entre Octo et PowerToys Run / Command Palette ?',
        a: 'Octo est écrit en Rust avec GPUI (DirectX 11) plutôt qu’en .NET/WinUI. Il vise moins de 30 Mo de RAM et moins de 30 ms de réveil, sans fuites mémoire, tout en intégrant presse-papiers, tampon de fichiers, snippets et Everything.',
      },
      {
        q: 'Octo remplace-t-il Spotlight ou Alfred sur Windows 11 ?',
        a: 'Oui. Octo apporte l’expérience clavier d’Alfred et de Spotlight macOS nativement sur Windows 10 et Windows 11.',
      },
      {
        q: 'Faut-il des droits administrateur ou un compte en ligne ?',
        a: 'Non. L’installeur s’installe pour l’utilisateur courant dans %LOCALAPPDATA%\\Programs\\Octo sans élévation UAC, et un ZIP portable est disponible.',
      },
      {
        q: 'Comment fonctionne la recherche de fichiers ?',
        a: 'Octo détecte automatiquement voidtools Everything (es.exe) et bascule automatiquement sur un scan local si Everything n’est pas présent.',
      },
    ],
    ctaTitle: 'Reprenez le contrôle de votre clavier Windows.',
    ctaSubtitle: 'Téléchargez l’installeur ou l’archive ZIP portable depuis GitHub Releases.',
  },
  comparison: {
    metaTitle: 'Octo vs PowerToys Run, Raycast Windows & Flow Launcher — Comparatif',
    metaDescription:
      'Comparatif objectif des lanceurs Windows : Octo (Rust + GPUI) face à PowerToys Command Palette, Raycast Windows et Flow Launcher.',
    eyebrow: 'Comparatif des lanceurs Windows',
    h1: 'L’alternative Alfred & Spotlight sur Windows — sans lourdeur.',
    subtitle:
      'Comparaison directe entre Octo, PowerToys Run / Command Palette, Raycast pour Windows et Flow Launcher.',
    tableHeaders: {
      criterion: 'Critère',
      octo: 'Octo',
      powertoys: 'PowerToys Run / CmdPal',
      raycast: 'Raycast Windows',
      flow: 'Flow Launcher',
    },
    rows: [
      {
        criterion: 'Architecture',
        octo: 'Rust + GPUI (DirectX 11)',
        powertoys: 'C# / .NET / WinUI',
        raycast: 'Natif + Plateforme Cloud',
        flow: 'C# / WPF',
      },
      {
        criterion: 'RAM au repos',
        octo: '< 30 Mo (objectif)',
        powertoys: '100–400+ Mo',
        raycast: '150–350+ Mo',
        flow: '~80–120 Mo',
      },
      {
        criterion: 'Compte & Abonnement',
        octo: 'Aucun · 100 % local',
        powertoys: 'Aucun (Microsoft)',
        raycast: 'Compte / Abonnement Pro',
        flow: 'Aucun · Open Source',
      },
      {
        criterion: 'ZIP Portable / Sans Admin',
        octo: 'Oui (Installeur + Portable)',
        powertoys: 'Installation système',
        raycast: 'Installeur standard',
        flow: 'Oui',
      },
      {
        criterion: 'Recherche Everything',
        octo: 'Intégrée (es.exe + secours)',
        powertoys: 'Plugin communautaire',
        raycast: 'Indexation intégrée',
        flow: 'Intégrée',
      },
      {
        criterion: 'Presse-papiers & Tampon',
        octo: 'Double panneau + Tampon',
        powertoys: 'Win+V séparé',
        raycast: 'Intégré',
        flow: 'Via plugin',
      },
    ],
    whySwitchTitle: 'Pourquoi passer à Octo',
    whySwitchCards: [
      {
        title: 'Depuis PowerToys Command Palette',
        body: 'Fini les lenteurs d’animation et la mémoire qui grimpe au fil de la journée. Octo reste ultra-léger sur GPU.',
      },
      {
        title: 'Depuis Raycast pour Windows',
        body: 'Aucune connexion obligatoire, aucun abonnement mensuel et une version ZIP portable prête à l’emploi.',
      },
      {
        title: 'Depuis Flow Launcher',
        body: 'Profitez d’un rendu GPU 60/120 Hz fluide, du tampon de fichiers façon Alfred et des actions universelles intégrées.',
      },
    ],
    backHome: '← Retour à la présentation d’Octo',
  },
  benchmarks: {
    metaTitle: 'Benchmarks Octo & Architecture Rust + GPUI',
    metaDescription:
      'Objectifs de performance et architecture d’Octo sur Windows : réveil <30 ms, latence <16 ms, RAM <30 Mo et recherche non bloquante.',
    eyebrow: 'Ingénierie & Performance',
    h1: 'Conçu pour une latence inférieure à une image.',
    subtitle:
      'Chaque choix technique d’Octo vise un seul objectif : réduire à quelques millisecondes le délai entre Alt + Espace et votre action.',
    targetsTitle: 'Objectifs de performance',
    metrics: [
      {
        metric: 'Temps de réveil',
        target: '< 30 ms',
        note: 'Fenêtre résidente masquée évitant tout démarrage à froid.',
      },
      {
        metric: 'Frappe vers image',
        target: '< 16 ms',
        note: 'Dans le budget 60 Hz ; generation_id annule les requêtes obsolètes.',
      },
      {
        metric: 'Mémoire au repos',
        target: '< 30 Mo',
        note: 'Binaire Rust natif DirectX 11 GPUI sans Chromium ni runtime .NET.',
      },
      {
        metric: 'E/S bloquantes sur l’UI',
        target: '0 ms',
        note: 'Scan de fichiers, Everything et registre isolés en arrière-plan.',
      },
    ],
    architectureTitle: 'Comment Octo reste fluide en permanence',
    architecturePoints: [
      {
        title: 'Isolation stricte UI / Workers',
        body: 'Le thread GPUI n’effectue jamais d’accès disque synchrone. Chaque frappe incrémente un generation_id pour écarter les résultats périmés.',
      },
      {
        title: 'Rendu GPU DirectX 11',
        body: 'Textes et interfaces rendus sur GPU avec gestion native du High-DPI et positionnement multi-écrans.',
      },
      {
        title: 'Fuzzy Matching Nucleo + Frecency',
        body: 'Algorithme nucleo ultra-rapide couplé à un score Frecency persistant en local.',
      },
    ],
    reproduceTitle: 'Compiler et vérifier localement',
    reproduceIntro:
      'Compilez Octo en mode Release sur Windows avec Rust (stable-x86_64-pc-windows-msvc) et VS Build Tools :',
    backHome: '← Retour à la présentation d’Octo',
  },
  footer: {
    tagline: 'Lanceur d’applications Windows natif en Rust + GPUI. Rapide, clavier d’abord et 100 % local.',
    languagesHeading: 'Langues',
    linksHeading: 'Ressources',
    licenseNote: 'Octo pour Windows 10 & 11 (x64).',
  },
};

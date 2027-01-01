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
      'Lanceur Windows natif en Rust + GPUI avec Quick Look (Espace), Actions universelles (Win+Alt+\\), favoris de 10 navigateurs, recherche NTFS UFFS et presse-papiers. <30 ms, <30 Mo RAM, 100 % local.',
    eyebrow: 'Windows 10 & 11 · Rust + GPUI · 100 % Local',
    h1: 'Le lanceur Windows natif avec Quick Look intégré.',
    subtitle:
      'Réveil en <30 ms sous 30 Mo de RAM : appuyez sur Espace dans l’Explorateur ou sur le Bureau pour tout prévisualiser sans attendre l’ouverture d’applications lourdes, et utilisez Win + Alt + \\ sur n’importe quel texte ou fichier sélectionné — 100 % local, sans compte.',
    primaryCta: 'Télécharger sur le Microsoft Store',
    secondaryCta: 'Comparer les alternatives',
    installNote: 'Gratuit · Mises à jour auto via Microsoft Store · Windows 10 & 11 (x64) · Zéro télémétrie',
    demoQuery: 'rapport',
    demoHint: 'Alt + Space',
    demoSectionLabel: 'Résultats instantanés · Frecency & Quick Look',
    demoItems: [
      { icon: 'QL', name: 'rapport-trimestriel.pdf', sub: 'UFFS · Appuyez sur Espace pour Quick Look WinRT instantané', badge: 'Space' },
      { icon: 'BM', name: 'GitHub · Flint Releases', sub: 'Favoris Edge & Chrome · github.com/IsLand-x/flint-releases', badge: 'Alt+2' },
      { icon: 'CB', name: 'Historique du presse-papiers (Texte & Captures)', sub: 'Win + Alt + C · Double panneau, ignore les mots de passe', badge: 'Alt+3' },
      { icon: '=', name: '= (240 * 1,20) / 12', sub: 'Calculatrice intégrée · 24 · Entrée pour copier', badge: 'Alt+4' },
    ],
    demoFooterOpen: 'Ouvrir',
    demoFooterQuickLook: 'Quick Look',
    demoFooterActions: 'Actions',
    statsTitle: 'Conçu pour une réactivité sous la milliseconde',
    stats: [
      { value: '< 30 ms', label: 'Réveil raccourci', detail: 'Fenêtre GPU DirectX 11 résidente' },
      { value: '< 16 ms', label: 'Frappe à l’image', detail: 'Architecture asynchrone dédiée' },
      { value: '< 30 Mo', label: 'RAM au repos', detail: 'Zéro Electron, zéro WebView, zéro .NET' },
      { value: '100 %', label: 'Local d’abord', detail: 'Sans compte, sans télémétrie, portable' },
    ],
    featuresTitle: 'Tout ce qui manque de macOS sur Windows — en natif',
    featuresSubtitle:
      'Un seul binaire Rust qui réunit lanceur, Quick Look, Actions universelles, presse-papiers et recherche de favoris.',
    bento: {
      quicklook: {
        tag: 'Quick Look intégré · Espace',
        title: 'Appuyez sur Espace dans l’Explorateur ou sur le Bureau — évitez 3 à 5 s de chargement',
        description:
          'Ne patientez plus devant Acrobat, Excel, Word, Premiere, un outil ZIP ou un IDE juste pour consulter un fichier. Appuyez sur Espace pour afficher instantanément PDF (WinRT), Excel/CSV, Word & PowerPoint, code coloré (syntect), Markdown, images, audio/vidéo, archives, dossiers et raccourcis .lnk — puis parcourez vos fichiers au vol avec ↑ / ↓ sans fermer l’aperçu.',
      },
      bookmarks: {
        tag: '10 navigateurs + Mémoire d’URL',
        title: 'Favoris unifiés & historique d’URL éphémère',
        description:
          'Cherche dans Edge, Chrome, Brave, Firefox, Vivaldi, Opera/GX, Zen, Dia, Ardia et Yandex. Les domaines saisis et URL localhost sont mémorisés avec expiration automatique configurable.',
      },
      files: {
        tag: 'UFFS NTFS MFT + Index intégré',
        title: 'Recherche disque instantanée & explorateur ~ / \\',
        description:
          'Associe UFFS (moteur open-source NTFS MFT en Rust) à l’indexeur local sans configuration de Flint et à la navigation interactive ~ / \\ — une recherche sur tout le disque en moins d’une milliseconde sans installer d’utilitaire tiers.',
      },
      clipboard: {
        tag: 'Presse-papiers double panneau',
        title: 'Historique Texte & Captures d’écran',
        description:
          'Win + Alt + C pour parcourir textes et captures en local, ignorer les gestionnaires de mots de passe et recoller directement avec Entrée.',
      },
      buffer: {
        tag: 'Workflow par lots façon Alfred',
        title: 'Tampon de fichiers & Actions rapides',
        description:
          'Empilez plusieurs fichiers avec Alt + ↑ puis appuyez sur → pour tout ouvrir, afficher dans l’Explorateur, lancer un terminal, copier les chemins ou exécuter en administrateur.',
      },
      snippetsCalc: {
        tag: 'Snippets, Calcul & Système',
        title: 'Extraits dynamiques, calcul et commandes système',
        description:
          'Développez {date}, {time} et {clipboard} via ;snip, évaluez fonctions scientifiques, hex/binaire et expressions à virgule décimale en ligne, ou lancez mise en veille, redémarrage et arrêt programmé.',
      },
      universalActions: {
        tag: 'Raccourci global · Win + Alt + \\',
        title: 'Actions universelles sur le texte et les fichiers sélectionnés',
        description:
          'Surlignez du texte dans un navigateur, un éditeur ou un chat — ou sélectionnez un fichier sur le Bureau ou dans l’Explorateur — puis appuyez sur Win + Alt + \\ pour agir aussitôt : rechercher sur Google, GitHub ou Wikipédia, ouvrir une URL ou un chemin local, calculer une expression, lancer Quick Look, ouvrir un terminal dans ce dossier ou copier le résultat sans aller-retour.',
      },
    },
    shortcutsTitle: 'Un seul jeu de raccourcis cohérent partout sous Windows',
    shortcuts: [
      { keys: ['Alt', 'Space'], action: 'Afficher ou masquer Flint partout' },
      { keys: ['Space'], action: 'Quick Look dans l’Explorateur ou sur le Bureau (↑ / ↓ pour défiler)' },
      { keys: ['Win', 'Alt', '\\'], action: 'Actions universelles sur le texte ou fichier sélectionné depuis toute app' },
      { keys: ['Win', 'Alt', 'C'], action: 'Ouvrir l’historique double panneau texte & captures' },
      { keys: ['Tab', '→'], action: 'Ouvrir les Actions universelles dans Flint ou compléter un chemin' },
      { keys: ['Alt', '↑'], action: 'Ajouter des fichiers au tampon (File Buffer)' },
      { keys: [';snip'], action: 'Insérer un snippet dynamique ({date}, {time}, {clipboard})' },
      { keys: ['Alt', '1–9'], action: 'Exécuter directement un résultat visible' },
    ],
    privacyTitle: 'Sans compte. Sans télémétrie. Totalement portable.',
    privacyBody:
      'Votre lanceur voit vos apps, fichiers, favoris et presse-papiers. Flint garde 100 % de vos données strictement sur votre machine.',
    privacyBullets: [
      'Aucun compte cloud, aucun login obligatoire, aucun abonnement',
      'Installation dans %LOCALAPPDATA%\\Programs\\Flint sans droits admin',
      'Archive ZIP portable + SHA256SUMS.txt à chaque version',
      'Exclusion automatique des gestionnaires de mots de passe',
    ],
    faqTitle: 'Questions fréquentes',
    faqs: [
      {
        q: 'Quelle différence entre Flint, PowerToys Run et Raycast ?',
        a: 'Flint est écrit en Rust + GPUI (DirectX 11) pour rester sous 30 Mo de RAM et <30 ms de réveil, sans compte ni abonnement, tout en intégrant Quick Look (Espace), les Actions universelles globales (Win + Alt + \\) et les favoris de 10 navigateurs.',
      },
      {
        q: 'Quick Look fonctionne-t-il directement dans l’Explorateur Windows et sur le Bureau ?',
        a: 'Oui. Sélectionnez n’importe quel fichier dans l’Explorateur ou sur le Bureau et appuyez sur Espace pour prévisualiser instantanément PDF, Excel/Word/PowerPoint, code coloré, Markdown, images, audio/vidéo, archives ZIP et raccourcis .lnk — sans attendre 3 à 5 secondes le démarrage d’un logiciel lourd, tout en passant d’un fichier à l’autre avec ↑ / ↓.',
      },
      {
        q: 'Comment Flint recherche-t-il mes fichiers sans outil tiers ?',
        a: 'Flint associe UFFS (moteur open-source NTFS MFT en Rust offrant une recherche disque sous la milliseconde) à son indexeur de dossiers intégré prêt à l’emploi et au navigateur interactif ~ / \\ — aucun logiciel externe à installer.',
      },
      {
        q: 'Faut-il des droits administrateur pour installer Flint ?',
        a: 'Non. L’installeur s’installe dans %LOCALAPPDATA%\\Programs\\Flint sans UAC, et un ZIP portable est fourni.',
      },
    ],
    ctaTitle: 'Passez à la vitesse supérieure sur Windows.',
    ctaSubtitle: 'Installez Flint v0.3.0 depuis le Microsoft Store pour les mises à jour automatiques, ou utilisez le ZIP portable ci-dessous.',
  },
  comparison: {
    metaTitle: 'Flint vs Raycast Windows, PowerToys Run & Flow Launcher — Comparatif',
    metaDescription:
      'Comparatif objectif des lanceurs Windows : Flint (Rust + GPUI) face à Raycast Windows, PowerToys Command Palette et Flow Launcher.',
    eyebrow: 'Comparatif des lanceurs Windows',
    h1: 'L’ergonomie de Raycast et Alfred sur Windows — en Rust natif.',
    subtitle:
      'Comparez Flint v0.3.0 à PowerToys Run / Command Palette, Raycast pour Windows et Flow Launcher sur la RAM, Quick Look, les Actions universelles Win + Alt + \\, les favoris et la confidentialité.',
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
      { criterion: 'Quick Look (Espace)', flint: 'Intégré (15+ formats, défilement ↑/↓)', powertoys: 'Outil Peek séparé', raycast: 'Pas dans l’Explorateur', flow: 'Plugin tiers' },
      { criterion: 'Actions universelles (Texte & Fichiers)', flint: 'Win + Alt + \\ global + Tampon de fichiers', powertoys: 'Aucun raccourci de sélection global', raycast: 'Commandes texte (sans tampon)', flow: 'Aucun raccourci de sélection global' },
      { criterion: 'Favoris navigateurs', flint: '10 navigateurs + mémoire URL', powertoys: 'Via plugin', raycast: 'Via extensions', flow: 'Basique Edge/Chrome/Firefox' },
      { criterion: 'Moteur de fichiers', flint: 'UFFS (Rust NTFS MFT) + Index intégré + ~ / \\', powertoys: 'Windows Search / plugin', raycast: 'Indexation interne', flow: 'Index Windows / outil externe' },
      { criterion: 'Compte, Thèmes & Langues', flint: 'Sans compte · 6 thèmes · 11 langues UI', powertoys: 'Aucun (Microsoft)', raycast: 'Compte / Abonnement Pro', flow: 'Aucun · Open Source' },
      { criterion: 'ZIP Portable / Sans Admin', flint: 'Oui (Installeur + Portable)', powertoys: 'Installation système', raycast: 'Installeur standard', flow: 'Oui' },
    ],
    whySwitchTitle: 'Pourquoi passer à Flint',
    whySwitchCards: [
      { title: 'Depuis PowerToys Command Palette', body: 'Fini les lenteurs et les 300+ Mo de RAM. Flint reste sous 30 Mo sur DirectX 11 avec Quick Look, presse-papiers et Actions universelles Win + Alt + \\.' },
      { title: 'Depuis Raycast pour Windows', body: 'Retrouvez les Actions universelles Win + Alt + \\ et le tampon de fichiers d’Alfred en restant 100 % local, sans compte, sans abonnement et en ZIP portable.' },
      { title: 'Depuis Flow Launcher', body: 'Rendu GPU 60/120 Hz DirectX 11, Quick Look Espace sur 15+ formats avec navigation ↑/↓ et recherche disque UFFS NTFS MFT sans configuration.' },
    ],
    backHome: '← Retour à l’aperçu de Flint',
  },
  benchmarks: {
    metaTitle: 'Benchmarks Flint & Architecture Rust + GPUI',
    metaDescription:
      'Objectifs de performance et architecture de Flint sur Windows : réveil <30 ms, latence <16 ms, RAM <30 Mo, Quick Look instantané et 0 ms d’E/S UI.',
    eyebrow: 'Ingénierie & Performance',
    h1: 'Conçu pour une latence inférieure à une image.',
    subtitle:
      'Chaque choix technique dans Flint réduit le temps entre Alt + Espace, Espace ou Win + Alt + \\ et l’affichage de votre résultat.',
    targetsTitle: 'Objectifs de performance',
    metrics: [
      { metric: 'Temps de réveil', target: '< 30 ms', note: 'Fenêtre GPU résidente évitant tout démarrage à froid.' },
      { metric: 'Frappe vers image', target: '< 16 ms', note: 'Dans le budget 60 Hz ; generation_id écarte les requêtes périmées.' },
      { metric: 'RAM au repos', target: '< 30 Mo', note: 'Binaire Rust + DirectX 11 sans Chromium ni .NET.' },
      { metric: 'E/S disque sur thread UI', target: '0 ms', note: 'Requêtes UFFS MFT, index local, favoris et décodage Quick Look hors thread UI.' },
    ],
    architectureTitle: 'Comment Flint reste fluide en permanence',
    architecturePoints: [
      { title: 'Isolation stricte UI / Workers', body: 'Le thread GPUI n’effectue jamais d’accès disque synchrone. Chaque frappe incrémente generation_id.' },
      { title: 'Décodage direct WinRT & MediaFoundation', body: 'Quick Look décode PDF (Windows.Data.Pdf), feuilles Excel (calamine), médias (MediaFoundation) et code (syntect) en quelques millisecondes sans lancer d’application lourde, tout en suivant ↑ / ↓ en direct.' },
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
    licenseNote: 'Flint v0.3.0 pour Windows 10 & 11 (x64).',
  },
};

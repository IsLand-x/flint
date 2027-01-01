import type { Dictionary } from './types';

export const de: Dictionary = {
  nav: {
    home: 'Übersicht',
    comparison: 'Vergleich',
    benchmarks: 'Benchmarks',
    download: 'Download',
    github: 'GitHub',
    languageLabel: 'Sprache',
  },
  home: {
    metaTitle: 'Flint — Schneller App Launcher & Quick Look für Windows 11 (Rust + GPUI)',
    metaDescription:
      'Nativer Windows-Launcher in Rust + GPUI mit Explorer-Quick-Look (Leertaste), Universellen Aktionen (Win+Alt+\\), 10-Browser-Lesezeichen, UFFS-NTFS-Suche und Zwischenablage-Verlauf. <30 ms, <30 MB RAM, 100 % lokal.',
    eyebrow: 'Windows 10 & 11 · Rust + GPUI · 100 % Lokal',
    h1: 'Der native Windows-Launcher mit integriertem Quick Look.',
    subtitle:
      'Unter 30 ms Startzeit und <30 MB RAM: Drücke die Leertaste im Explorer oder auf dem Desktop für sofortige Dateivorschau ohne langsame App-Starts und nutze Win + Alt + \\ direkt auf markiertem Text oder Dateien – 100 % lokal ohne Cloud-Konto.',
    primaryCta: 'Aus dem Microsoft Store laden',
    secondaryCta: 'Alternativen vergleichen',
    installNote: 'Kostenlos · Automatische Updates im Microsoft Store · Windows 10 & 11 (x64) · Keine Telemetrie',
    demoQuery: 'bericht',
    demoHint: 'Alt + Space',
    demoSectionLabel: 'Sofort-Ergebnisse · Frecency & Quick Look',
    demoItems: [
      { icon: 'QL', name: 'quartalsbericht.pdf', sub: 'UFFS · Leertaste für sofortiges WinRT Quick Look', badge: 'Space' },
      { icon: 'BM', name: 'GitHub · Flint Releases', sub: 'Edge- & Chrome-Lesezeichen · github.com/IsLand-x/flint-releases', badge: 'Alt+2' },
      { icon: 'CB', name: 'Zwischenablage-Verlauf (Text & Screenshots)', sub: 'Win + Alt + C · Zweispaltig, ignoriert Passwortmanager', badge: 'Alt+3' },
      { icon: '=', name: '= (240 * 1,19) / 12', sub: 'Inline-Rechner · 23.8 · Enter kopiert das Ergebnis', badge: 'Alt+4' },
    ],
    demoFooterOpen: 'Öffnen',
    demoFooterQuickLook: 'Quick Look',
    demoFooterActions: 'Aktionen',
    statsTitle: 'Entwickelt für Sub-Frame-Tempo',
    stats: [
      { value: '< 30 ms', label: 'Hotkey-Reaktion', detail: 'Residentes DirectX-11-GPU-Fenster' },
      { value: '< 16 ms', label: 'Taste bis Frame', detail: 'Asynchrone Worker-Architektur' },
      { value: '< 30 MB', label: 'RAM im Leerlauf', detail: 'Kein Electron, kein WebView, kein .NET' },
      { value: '100 %', label: 'Lokal & Privat', detail: 'Kein Konto, keine Telemetrie, portabel' },
    ],
    featuresTitle: 'Alles, was Windows-Power-User von macOS vermissen – nativ umgesetzt',
    featuresSubtitle:
      'Ein einziges kompiliertes Rust-Binary für Launcher, Quick Look, Universelle Aktionen, Zwischenablage und Lesezeichen-Suche.',
    bento: {
      quicklook: {
        tag: 'Integriertes Quick Look · Leertaste',
        title: 'Leertaste im Explorer oder auf dem Desktop – keine 3–5 s Wartezeit auf schwere Apps',
        description:
          'Warte nicht mehr sekundenlang auf Acrobat, Excel, Word, Premiere, ZIP-Tools oder eine IDE, nur um kurz in eine Datei zu schauen. Ein Druck auf die Leertaste zeigt PDFs (WinRT), Excel/CSV, Word & PowerPoint, Syntax-Code (syntect), Markdown, Bilder, Audio/Video, Archive, Ordner und .lnk-Verknüpfungen sofort an – mit ↑ / ↓ blätterst du nahtlos durch den gesamten Ordner.',
      },
      bookmarks: {
        tag: '10 Browser + URL-Kurzzeitgedächtnis',
        title: 'Einheitliche Lesezeichen & temporäre URLs',
        description:
          'Durchsucht Lesezeichen von Edge, Chrome, Brave, Firefox, Vivaldi, Opera/GX, Zen, Dia, Ardia und Yandex. Eingegebene Domains und localhost-URLs werden mit einstellbarem Ablauf automatisch gemerkt.',
      },
      files: {
        tag: 'UFFS NTFS-MFT + Integrierter Index',
        title: 'Sofortige Laufwerkssuche & interaktiver ~ / \\ Ordner-Browser',
        description:
          'Kombiniert UFFS (Open-Source-Rust-Engine für NTFS-MFT) mit Flints sofort einsatzbereitem lokalem Ordner-Indexer und schneller ~ / \\ Pfadnavigation – Sub-Millisekunden-Suche über die gesamte Festplatte ganz ohne Drittanbieter-Tools.',
      },
      clipboard: {
        tag: 'Zweispaltige Zwischenablage',
        title: 'Text- & Screenshot-Verlauf',
        description:
          'Mit Win + Alt + C kopierte Texte und Screenshots lokal durchsuchen, Passwortmanager automatisch ausschließen und per Enter direkt wieder einfügen.',
      },
      buffer: {
        tag: 'Alfred-Batch-Workflow',
        title: 'Dateipuffer & Launcher-Aktionen',
        description:
          'Sammle mehrere Dateien aus verschiedenen Ordnern mit Alt + ↑ und führe per → Stapelaktionen aus: öffnen, im Explorer zeigen, Terminal starten, Pfade kopieren oder als Admin starten.',
      },
      snippetsCalc: {
        tag: 'Snippets, Rechner & System',
        title: 'Dynamische Textbausteine, Mathe & Befehle',
        description:
          '{date}, {time} und {clipboard} per ;snip erweitern, wissenschaftliche Formeln, Hex/Binär und Dezimalkomma-Ausdrücke inline berechnen oder Ruhezustand, Neustart und zeitgesteuertes Herunterfahren auslösen.',
      },
      universalActions: {
        tag: 'Globaler Auswahl-Hotkey · Win + Alt + \\',
        title: 'Universelle Aktionen für markierten Text & Explorer-Dateien',
        description:
          'Markiere beliebigen Text im Browser, Editor oder Chat – oder wähle eine Datei auf dem Desktop bzw. im Explorer – und drücke Win + Alt + \\: direkt bei Google, GitHub oder Wikipedia suchen, URLs und lokale Pfade öffnen, Rechenausdrücke auswerten, per Quick Look ansehen, ein Terminal im Ordner öffnen oder Ergebnisse ohne Copy-Paste-Umwege übernehmen.',
      },
    },
    shortcutsTitle: 'Eine durchgängige Tastatursteuerung für ganz Windows',
    shortcuts: [
      { keys: ['Alt', 'Space'], action: 'Flint jederzeit ein- oder ausblenden' },
      { keys: ['Space'], action: 'Quick Look im Explorer oder auf dem Desktop (↑ / ↓ wechselt Datei)' },
      { keys: ['Win', 'Alt', '\\'], action: 'Universelle Aktionen für markierten Text oder Explorer-Datei aus jeder App' },
      { keys: ['Win', 'Alt', 'C'], action: 'Zweispaltigen Text- & Screenshot-Verlauf öffnen' },
      { keys: ['Tab', '→'], action: 'Universelle Aktionen in Flint öffnen oder Pfad vervollständigen' },
      { keys: ['Alt', '↑'], action: 'Dateien für Stapelaktionen in den Dateipuffer legen' },
      { keys: [';snip'], action: 'Dynamische Snippets erweitern ({date}, {time}, {clipboard})' },
      { keys: ['Alt', '1–9'], action: 'Sichtbaren Treffer direkt starten' },
    ],
    privacyTitle: 'Ohne Konto. Ohne Telemetrie. Vollständig portabel.',
    privacyBody:
      'Dein Launcher sieht Apps, Dateien, Lesezeichen und Zwischenablage. Flint speichert 100 % deiner Konfiguration und Verläufe ausschließlich lokal auf deinem PC.',
    privacyBullets: [
      'Kein Cloud-Konto, kein Login-Zwang, kein monatliches Abo',
      'Installation in %LOCALAPPDATA%\\Programs\\Flint ohne Admin-Rechte',
      'Eigenständiges Portable ZIP + SHA256SUMS.txt bei jedem Release',
      'Automatische Fenster-Auschlussliste für Passwortmanager in der Zwischenablage',
    ],
    faqTitle: 'Häufige Fragen (FAQ)',
    faqs: [
      {
        q: 'Was unterscheidet Flint von PowerToys Run / Command Palette und Raycast?',
        a: 'Flint ist in reinem Rust + GPUI (DirectX 11) geschrieben, benötigt <30 MB RAM und <30 ms Reaktionszeit ohne Cloud-Konto oder Abo – und bringt Explorer-Quick-Look per Leertaste, globale Universelle Aktionen (Win + Alt + \\) sowie 10-Browser-Lesezeichen ab Werk mit.',
      },
      {
        q: 'Funktioniert Quick Look auch direkt im Windows-Explorer und auf dem Desktop?',
        a: 'Ja. Wähle eine Datei im Explorer oder auf dem Desktop und drücke die Leertaste, um PDFs, Excel/Word/PowerPoint, Code mit Syntax-Highlighting, Markdown, Bilder, Audio/Video, ZIP-Archive und .lnk-Verknüpfungen sofort anzusehen – ohne 3–5 Sekunden auf schwere Programme zu warten. Mit ↑ / ↓ wechselst du bei geöffnetem Vorschaufenster direkt zur nächsten Datei.',
      },
      {
        q: 'Wie durchsucht Flint meine Laufwerke ohne Drittanbieter-Programme?',
        a: 'Flint kombiniert UFFS (Open-Source-Rust-Engine für NTFS-MFT in Sub-Millisekunden) mit einem integrierten, sofort startklaren Ordner-Indexer und interaktiver ~ / \\ Ordnernavigation – ganz ohne zusätzliche Suchprogramme installieren zu müssen.',
      },
      {
        q: 'Brauche ich Administratorrechte zur Installation?',
        a: 'Nein. Der Installer installiert benutzerbezogen unter %LOCALAPPDATA%\\Programs\\Flint ohne UAC-Abfrage; zusätzlich gibt es eine portable ZIP-Version.',
      },
    ],
    ctaTitle: 'Hol dir das Maximum aus deiner Windows-Tastatur.',
    ctaSubtitle: 'Installiere Flint v0.3.0 über den Microsoft Store mit automatischen Updates oder lade unten das Portable ZIP.',
  },
  comparison: {
    metaTitle: 'Flint vs. Raycast Windows, PowerToys Run & Flow Launcher — Vergleich',
    metaDescription:
      'Objektiver Vergleich von Windows-Launchern: Flint (Rust + GPUI) vs. Raycast für Windows, PowerToys Command Palette und Flow Launcher.',
    eyebrow: 'Windows-Launcher im Vergleich',
    h1: 'Raycast- & Alfred-Komfort für Windows – nativ in Rust.',
    subtitle:
      'So schlägt sich Flint v0.3.0 gegen PowerToys Run / Command Palette, Raycast für Windows und Flow Launcher bei RAM, Quick Look, Win + Alt + \\ Aktionen, Lesezeichen und Datenschutz.',
    tableHeaders: {
      criterion: 'Kriterium',
      flint: 'Flint',
      powertoys: 'PowerToys Run / CmdPal',
      raycast: 'Raycast Windows',
      flow: 'Flow Launcher',
    },
    rows: [
      {
        criterion: 'Technologie',
        flint: 'Rust + GPUI (DirectX 11)',
        powertoys: 'C# / .NET / WinUI',
        raycast: 'Nativ + Cloud-Plattform',
        flow: 'C# / WPF',
      },
      {
        criterion: 'RAM-Ziel im Leerlauf',
        flint: '< 30 MB',
        powertoys: '100–400+ MB',
        raycast: '150–350+ MB',
        flow: '~80–120 MB',
      },
      {
        criterion: 'Quick Look (Leertaste)',
        flint: 'Integriert (15+ Formate, ↑/↓ Wechsel)',
        powertoys: 'Separates Peek-Tool',
        raycast: 'Keine Explorer-Vorschau',
        flow: 'Nur per Plugin',
      },
      {
        criterion: 'Universelle Aktionen (Text & Dateien)',
        flint: 'Global per Win + Alt + \\ + Dateipuffer',
        powertoys: 'Kein globaler Auswahl-Hotkey',
        raycast: 'Textbefehle (kein Dateipuffer)',
        flow: 'Kein globaler Auswahl-Hotkey',
      },
      {
        criterion: 'Browser-Lesezeichen',
        flint: '10 Browser + URL-Gedächtnis',
        powertoys: 'Per Plugin',
        raycast: 'Per Erweiterungen',
        flow: 'Basis Edge/Chrome/Firefox',
      },
      {
        criterion: 'Dateisuche',
        flint: 'UFFS (Rust NTFS-MFT) + Ordner-Index + ~ / \\',
        powertoys: 'Windows-Suche / Plugin',
        raycast: 'Eigene Indexierung',
        flow: 'Windows-Index / Zusatztool',
      },
      {
        criterion: 'Konto, Themes & Sprachen',
        flint: 'Kein Konto · 6 Themes · 11 UI-Sprachen',
        powertoys: 'Keins (Microsoft)',
        raycast: 'Konto / Pro-Abo',
        flow: 'Keins · Open Source',
      },
      {
        criterion: 'Portable / Ohne Admin',
        flint: 'Ja (Installer + Portable)',
        powertoys: 'Systemweite Installation',
        raycast: 'Standard-Installer',
        flow: 'Ja',
      },
    ],
    whySwitchTitle: 'Warum Power-User zu Flint wechseln',
    whySwitchCards: [
      {
        title: 'Von PowerToys Command Palette',
        body: 'Keine trägen Animationen und keine 300+ MB RAM-Belegung. Flint bleibt unter 30 MB und vereint Explorer-Quick-Look, Zwischenablage und Win + Alt + \\ Aktionen.',
      },
      {
        title: 'Von Raycast für Windows',
        body: 'Echte Alfred-Workflows mit Win + Alt + \\ auf markiertem Text & Dateien sowie Dateipuffer – 100 % lokal ohne Login-Zwang, ohne Abo und als Portable ZIP.',
      },
      {
        title: 'Von Flow Launcher',
        body: 'Flüssiges 60/120-Hz-DirectX-11-Rendering, integriertes Quick Look für 15+ Formate mit ↑/↓-Navigation und sofort startklare UFFS-NTFS-MFT-Suche.',
      },
    ],
    backHome: '← Zurück zur Flint-Übersicht',
  },
  benchmarks: {
    metaTitle: 'Flint Benchmarks & Rust + GPUI Architektur',
    metaDescription:
      'Leistungsziele und Architektur von Flint unter Windows: <30 ms Aufwachzeit, <16 ms Eingabelatenz, <30 MB RAM, verzögerungsfreies Quick Look und 0 ms UI-I/O.',
    eyebrow: 'Technik & Performance',
    h1: 'Gebaut für Latenz unter einem Frame.',
    subtitle:
      'Jede Architekturentscheidung in Flint optimiert die Millisekunden zwischen Alt + Leertaste, Leertaste oder Win + Alt + \\ und dem gerenderten Frame.',
    targetsTitle: 'Architektur- & Leistungsziele',
    metrics: [
      { metric: 'Hotkey-Aufwachzeit', target: '< 30 ms', note: 'Verstecktes Resident-Fenster vermeidet Kaltstarts.' },
      { metric: 'Taste bis Frame', target: '< 16 ms', note: 'Im 60-Hz-Budget; generation_id verwirft veraltete Treffer sofort.' },
      { metric: 'RAM im Leerlauf', target: '< 30 MB', note: 'Kompiliertes Rust + DirectX 11 ohne Chromium oder .NET.' },
      { metric: 'UI-Thread Datei-I/O', target: '0 ms', note: 'UFFS-MFT-Suche, Ordner-Index, Lesezeichen und Quick Look laufen komplett asynchron.' },
    ],
    architectureTitle: 'Warum Flint unter Last flüssig bleibt',
    architecturePoints: [
      {
        title: 'Strikte UI-/Worker-Trennung',
        body: 'Der GPUI-Renderthread führt nie synchrone Datei-I/O aus. Jeder Tastenanschlag erhöht eine generation_id.',
      },
      {
        title: 'Direktes WinRT- & MediaFoundation-Quick-Look',
        body: 'Quick Look rendert PDFs per Windows.Data.Pdf, Tabellen per calamine, Medien per MediaFoundation und Code per syntect in Millisekunden – statt 3–5 s auf schwere Apps zu warten, inklusive flüssigem ↑ / ↓ Dateiwechsel.',
      },
      {
        title: 'Nucleo-Fuzzy-Matcher + Frecency',
        body: 'Kombiniert den extrem schnellen nucleo-Matcher mit lokaler Frecency-Sortierung über Apps, Dateien und Lesezeichen.',
      },
    ],
    checksumComment: '# Alternativ die Prüfsumme des Installers verifizieren',
    reproduceTitle: 'Lokal bauen & prüfen',
    reproduceIntro:
      'Kompiliere Flint auf Windows direkt mit Rust (stable-x86_64-pc-windows-msvc) und VS Build Tools:',
    backHome: '← Zurück zur Flint-Übersicht',
  },
  footer: {
    tagline: 'Nativer Windows-App-Launcher & Quick Look in Rust + GPUI. Schnell, tastaturzentriert und lokal.',
    languagesHeading: 'Sprachen',
    linksHeading: 'Ressourcen',
    githubReleases: 'GitHub Releases', privacy: 'Datenschutz', license: 'Lizenz (EULA)', support: 'Support',
    licenseNote: 'Flint v0.3.0 für Windows 10 & 11 (x64).',
  },
};

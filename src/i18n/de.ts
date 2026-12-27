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
      'Nativer Windows-Launcher in Rust + GPUI mit integriertem Quick Look, 10-Browser-Lesezeichen, UFFS/Everything-Suche und Zwischenablage-Verlauf. <30 ms, <30 MB RAM, 100 % lokal.',
    eyebrow: 'Windows 10 & 11 · Rust + GPUI · 100 % Lokal',
    h1: 'Der native Windows-Launcher mit integriertem Quick Look.',
    subtitle:
      'Unter 30 ms Startzeit und <30 MB RAM, Leertaste im Explorer für Sofort-Vorschau ohne Dateisperre – 100 % lokal ohne Cloud-Konto oder Abo.',
    primaryCta: 'Aus dem Microsoft Store laden',
    secondaryCta: 'Alternativen vergleichen',
    installNote: 'Kostenlos · Automatische Updates im Microsoft Store · Windows 10 & 11 (x64) · Keine Telemetrie',
    demoQuery: 'bericht',
    demoHint: 'Alt + Space',
    demoSectionLabel: 'Sofort-Ergebnisse · Frecency & Quick Look',
    demoItems: [
      { icon: 'QL', name: 'quartalsbericht.pdf', sub: 'UFFS · Leertaste für natives WinRT Quick Look', badge: 'Space' },
      { icon: 'BM', name: 'GitHub · Flint Releases', sub: 'Edge- & Chrome-Lesezeichen · github.com/IsLand-x/flint-releases', badge: 'Alt+2' },
      { icon: 'CB', name: 'Zwischenablage-Verlauf (Text & Screenshots)', sub: 'Win + Alt + C · Zweispaltig, ignoriert Passwortmanager', badge: 'Alt+3' },
      { icon: '=', name: '= 149 EUR in CHF', sub: 'Inline-Rechner · Enter kopiert das Ergebnis', badge: 'Alt+4' },
    ],
    demoFooterOpen: 'Öffnen',
    demoFooterQuickLook: 'Quick Look',
    demoFooterActions: 'Aktionen',
    statsTitle: 'Entwickelt für Sub-Frame-Tempo',
    stats: [
      { value: '< 30 ms', label: 'Hotkey-Reaktion', detail: 'Residentes DirectX-11-GPU-Fenster' },
      { value: '< 16 ms', label: 'Taste bis Frame', detail: 'Blockierungsfreie Worker-Architektur' },
      { value: '< 30 MB', label: 'RAM im Leerlauf', detail: 'Kein Electron, kein WebView, kein .NET' },
      { value: '100 %', label: 'Lokal & Privat', detail: 'Kein Konto, keine Telemetrie, portabel' },
    ],
    featuresTitle: 'Alles, was Windows-Power-User von macOS vermissen – nativ umgesetzt',
    featuresSubtitle:
      'Ein einziges kompiliertes Rust-Binary für Launcher, Quick Look, Zwischenablage und Lesezeichen-Suche.',
    bento: {
      quicklook: {
        tag: 'Integriertes Quick Look · Leertaste',
        title: 'Leertaste drücken für Sofort-Vorschau – direkt im Explorer',
        description:
          'Natives macOS-Quick-Look ohne Zusatz-App: Vorschau für PDFs (WinRT), Excel/CSV, Word & PowerPoint, Markdown, Syntax-Code (syntect), Bilder, Audio/Video, ZIP-Archive und Ordner – ohne Dateien je zu sperren.',
      },
      bookmarks: {
        tag: '10 Browser + URL-Kurzzeitgedächtnis',
        title: 'Einheitliche Lesezeichen & temporäre URLs',
        description:
          'Durchsucht Lesezeichen von Edge, Chrome, Brave, Firefox, Vivaldi, Opera/GX, Zen, Dia, Ardia und Yandex. Eingegebene Domains und localhost-URLs werden mit einstellbarem Ablauf automatisch gemerkt.',
      },
      files: {
        tag: 'Dreifach-Dateisuche',
        title: 'UFFS, Everything (es.exe) & lokaler Fallback',
        description:
          'Unterstützt Rust NTFS-MFT-Indexierung (UFFS), voidtools Everything sowie automatischen lokalen Ordner-Scan – inklusive Tastatur-Ordnernavigation.',
      },
      clipboard: {
        tag: 'Zweispaltige Zwischenablage',
        title: 'Text- & Screenshot-Verlauf',
        description:
          'Mit Win + Alt + C kopierte Texte und Screenshots lokal durchsuchen, Passwortmanager automatisch ausschließen und per Enter einfügen.',
      },
      buffer: {
        tag: 'Alfred-Workflow',
        title: 'Dateipuffer & Universelle Aktionen',
        description:
          'Mehrere Dateien mit Alt + ↑ sammeln und per → öffnen, im Explorer zeigen, im Terminal starten, Pfade kopieren oder als Admin ausführen.',
      },
      snippetsCalc: {
        tag: 'Snippets, Rechner & System',
        title: 'Dynamische Textbausteine, Mathe & Befehle',
        description:
          '{date}, {time} und {clipboard} automatisch erweitern, Formeln und Einheiten inline berechnen oder Sperren, Ruhezustand und zeitgesteuertes Herunterfahren auslösen.',
      },
      i18nThemes: {
        tag: '6 Sprachen & native Designs',
        title: 'Europäische & chinesische Oberfläche ab Werk',
        description:
          'Englisch, Deutsch, Französisch, Spanisch sowie Chinesisch direkt einkompiliert mit automatischer Systemerkennung plus Dark, Light, Nord und Catppuccin.',
      },
    },
    shortcutsTitle: 'Eine durchgängige Tastatursteuerung',
    shortcuts: [
      { keys: ['Alt', 'Space'], action: 'Flint jederzeit ein- oder ausblenden' },
      { keys: ['Space'], action: 'Quick Look im Explorer oder in Flint' },
      { keys: ['Win', 'Alt', 'C'], action: 'Zwischenablage-Verlauf öffnen' },
      { keys: ['Alt', '1–9'], action: 'Sichtbaren Treffer direkt starten' },
      { keys: ['Tab', '→'], action: 'Aktionen öffnen oder Pfad ergänzen' },
      { keys: ['Alt', '↑'], action: 'Datei in den Dateipuffer legen' },
    ],
    privacyTitle: 'Ohne Konto. Ohne Telemetrie. Vollständig portabel.',
    privacyBody:
      'Dein Launcher sieht Apps, Dateien, Lesezeichen und Zwischenablage. Flint speichert 100 % deiner Konfiguration und Verläufe ausschließlich lokal auf deinem PC.',
    privacyBullets: [
      'Kein Cloud-Konto, kein Login-Zwang, kein monatliches Abo',
      'Installation in %LOCALAPPDATA%\\Programs\\Flint ohne Admin-Rechte',
      'Eigenständiges Portable ZIP + SHA256SUMS.txt bei jedem Release',
      'Automatische Sperrliste für Passwortmanager in der Zwischenablage',
    ],
    faqTitle: 'Häufige Fragen (FAQ)',
    faqs: [
      {
        q: 'Was unterscheidet Flint von PowerToys Run / Command Palette und Raycast?',
        a: 'Flint ist in reinem Rust + GPUI (DirectX 11) geschrieben, zielt auf <30 MB RAM und <30 ms Reaktion ohne Konto oder Abo – und integriert Quick Look per Leertaste sowie 10-Browser-Lesezeichen ab Werk.',
      },
      {
        q: 'Funktioniert Quick Look auch direkt im Windows-Explorer?',
        a: 'Ja. Markiere eine beliebige Datei im Explorer und drücke die Leertaste für sofortige Vorschau von PDF, Office, Code, Bildern, Medien und Archiven – ohne Dateisperre.',
      },
      {
        q: 'Welche Dateisuchmaschinen unterstützt Flint?',
        a: 'Flint unterstützt UFFS (Open-Source Rust NTFS-MFT), voidtools Everything (es.exe) und fällt automatisch auf lokale Verzeichnisse zurück.',
      },
      {
        q: 'Brauche ich Administratorrechte zur Installation?',
        a: 'Nein. Der Installer installiert benutzerbezogen unter %LOCALAPPDATA%\\Programs\\Flint ohne UAC-Abfrage; zusätzlich gibt es eine portable ZIP-Version.',
      },
    ],
    ctaTitle: 'Hol dir das Maximum aus deiner Windows-Tastatur.',
    ctaSubtitle: 'Installiere Flint v0.2.1 über den Microsoft Store mit automatischen Updates oder lade unten das Portable ZIP.',
  },
  comparison: {
    metaTitle: 'Flint vs. Raycast Windows, PowerToys Run & Flow Launcher — Vergleich',
    metaDescription:
      'Objektiver Vergleich von Windows-Launchern: Flint (Rust + GPUI) vs. Raycast für Windows, PowerToys Command Palette und Flow Launcher.',
    eyebrow: 'Windows-Launcher im Vergleich',
    h1: 'Raycast- & Alfred-Komfort für Windows – nativ in Rust.',
    subtitle:
      'So schlägt sich Flint v0.2.1 gegen PowerToys Run / Command Palette, Raycast für Windows und Flow Launcher.',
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
        flint: 'Integriert (PDF, Office, Code, Medien)',
        powertoys: 'Separates Peek-Tool',
        raycast: 'Keine Explorer-Vorschau',
        flow: 'Nur per Plugin',
      },
      {
        criterion: 'Browser-Lesezeichen',
        flint: '10 Browser + URL-Verlauf',
        powertoys: 'Per Plugin',
        raycast: 'Per Erweiterungen',
        flow: 'Basis Edge/Chrome/Firefox',
      },
      {
        criterion: 'Dateisuche',
        flint: 'UFFS + Everything + Lokal',
        powertoys: 'Windows-Suche / Plugin',
        raycast: 'Eigene Indexierung',
        flow: 'Everything',
      },
      {
        criterion: 'Konto & Abo',
        flint: 'Keins · 100 % lokal',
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
        body: 'Keine trägen Animationen und keine Speicherlecks. Flint bleibt unter 30 MB und bringt Quick Look & Zwischenablage direkt mit.',
      },
      {
        title: 'Von Raycast für Windows',
        body: 'Alle Daten bleiben 100 % lokal – ohne Login-Zwang, ohne monatliches Abo und mit echter Portable-ZIP-Option.',
      },
      {
        title: 'Von Flow Launcher',
        body: 'Flüssiges 60/120-Hz-GPU-Rendering, integriertes Quick Look für 10+ Formate und UFFS + Everything Suche.',
      },
    ],
    backHome: '← Zurück zur Flint-Übersicht',
  },
  benchmarks: {
    metaTitle: 'Flint Benchmarks & Rust + GPUI Architektur',
    metaDescription:
      'Leistungsziele und Architektur von Flint unter Windows: <30 ms Aufwachzeit, <16 ms Eingabelatenz, <30 MB RAM.',
    eyebrow: 'Technik & Performance',
    h1: 'Gebaut für Latenz unter einem Frame.',
    subtitle:
      'Jede Architekturentscheidung in Flint optimiert die Millisekunden zwischen Alt + Leertaste und dem gerenderten Ergebnis.',
    targetsTitle: 'Architektur- & Leistungsziele',
    metrics: [
      { metric: 'Hotkey-Aufwachzeit', target: '< 30 ms', note: 'Verstecktes Resident-Fenster vermeidet Kaltstarts.' },
      { metric: 'Taste bis Frame', target: '< 16 ms', note: 'Im 60-Hz-Budget; generation_id verwirft veraltete Treffer sofort.' },
      { metric: 'RAM im Leerlauf', target: '< 30 MB', note: 'Kompiliertes Rust + DirectX 11 ohne Chromium oder .NET.' },
      { metric: 'Blockierende UI-I/O', target: '0 ms', note: 'UFFS, Everything, Lesezeichen und Quick Look laufen asynchron.' },
    ],
    architectureTitle: 'Warum Flint unter Last flüssig bleibt',
    architecturePoints: [
      {
        title: 'Strikte UI-/Worker-Trennung',
        body: 'Der GPUI-Renderthread führt nie synchrone Datei-I/O aus. Jeder Tastenanschlag erhöht eine generation_id.',
      },
      {
        title: 'Natives WinRT & MediaFoundation',
        body: 'Quick Look dekodiert PDFs per Windows.Data.Pdf, Tabellen per calamine und Code per syntect ohne Dateisperren.',
      },
      {
        title: 'Nucleo-Fuzzy-Matcher + Frecency',
        body: 'Kombiniert den extrem schnellen nucleo-Matcher mit lokaler Frecency-Sortierung über Apps und Lesezeichen.',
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
    licenseNote: 'Flint v0.2.1 für Windows 10 & 11 (x64).',
  },
};

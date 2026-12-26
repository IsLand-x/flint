import type { Dictionary } from './types';

export const de: Dictionary = {
  nav: {
    home: 'Startseite',
    comparison: 'Vergleich',
    benchmarks: 'Benchmarks',
    download: 'Download',
    github: 'GitHub',
    languageLabel: 'Sprache',
  },
  home: {
    metaTitle: 'Octo — Schneller App Launcher für Windows 11 (Spotlight & Alfred Alternative)',
    metaDescription:
      'Ultraschneller Windows-App-Launcher in Rust + GPUI: <30 ms Startzeit, <30 MB RAM, Everything-Dateisuche, Zwischenablage-Verlauf, 100 % lokal, ohne Konto & portabel.',
    eyebrow: 'Rust + GPUI · DirectX 11 Nativ · Windows 10 & 11',
    h1: 'Der pfeilschnelle, lokale App-Launcher für Windows.',
    subtitle:
      'Drücke Alt + Leertaste, um Programme zu starten, Dateien mit Everything zu finden, die Zwischenablage zu durchsuchen und zu rechnen – mit <30 ms Reaktionszeit, <30 MB RAM und ohne Cloud-Konto.',
    primaryCta: 'Für Windows herunterladen',
    secondaryCta: 'Alternativen vergleichen',
    installNote: 'Kostenlos · Ohne Admin-Rechte · Portable ZIP & SHA-256-Prüfsummen inklusive',
    demoPlaceholder: 'Apps, Dateien, Zwischenablage, =Rechner oder Web suchen…',
    demoHint: 'Alt + Space',
    demoItems: [
      { name: 'Visual Studio Code', sub: 'Anwendung · Frecency #1', badge: 'Alt+1' },
      { name: 'Everything: quartalsbericht.pdf', sub: 'C:\\Users\\Work\\Docs\\quartalsbericht.pdf', badge: 'Alt+2' },
      { name: '= 149 EUR in CHF', sub: 'Rechner · Enter kopiert Ergebnis', badge: 'Alt+3' },
      { name: 'Zwischenablage-Verlauf (Text & Screenshots)', sub: 'Win + Alt + C · Zweispaltige Vorschau', badge: 'Alt+4' },
    ],
    statsTitle: 'Entwickelt für verzögerungsfreies Arbeiten',
    stats: [
      { value: '< 30 ms', label: 'Hotkey-Reaktion', detail: 'Sofortiges Einblenden per DirectX 11' },
      { value: '< 16 ms', label: 'Eingabe bis Frame', detail: 'Asynchrone Hintergrund-Suche' },
      { value: '< 30 MB', label: 'RAM im Leerlauf', detail: 'Kein Electron, kein WebView, kein Ballast' },
      { value: '100 %', label: 'Lokal & Privat', detail: 'Kein Konto, kein Abo, auch als Portable ZIP' },
    ],
    featuresTitle: 'Spotlight- und Alfred-Komfort – nativ für Windows 11',
    featuresSubtitle:
      'Für Entwickler und Power-User in DACH und Europa, die Tempo, Kontrolle und Datenschutz schätzen.',
    features: [
      {
        tag: 'Start & Frecency',
        title: 'Lernende Fuzzy-App-Suche',
        description:
          'Dank nucleo-Fuzzy-Matching und lokaler Frecency-Sortierung stehen deine wichtigsten Programme nach zwei Tastenanschlägen ganz oben.',
      },
      {
        tag: 'Dateien & Ordner',
        title: 'Everything (es.exe) + Ordner-Navigation',
        description:
          'Erkennt voidtools Everything automatisch für sekundenschnelle NTFS-Suche – inklusive Tastatur-Ordnernavigation und Platzhaltern.',
      },
      {
        tag: 'Zwischenablage',
        title: 'Zweispaltiger Zwischenablage-Verlauf',
        description:
          'Speichert Texte und Screenshots lokal, ignoriert Passwortmanager automatisch und fügt Treffer per Enter direkt wieder ein.',
      },
      {
        tag: 'Workflow',
        title: 'Dateipuffer & Universelle Aktionen',
        description:
          'Sammle Dateien per Alt + ↑ im Puffer und öffne per → Aktionen wie Explorer, Terminal, Pfad kopieren oder als Administrator starten.',
      },
      {
        tag: 'Snippets & Rechner',
        title: 'Textbausteine, Rechner & Einheiten',
        description:
          'Erweitere Platzhalter wie {date}, {time} oder {clipboard} und berechne Formeln, Hex-Werte oder Einheiten direkt über fend-core.',
      },
      {
        tag: 'System & Themes',
        title: 'Systembefehle & native Designs',
        description:
          'Sperren, Ruhezustand, zeitgesteuertes Herunterfahren, Papierkorb leeren sowie Dark-, Light-, Nord- und Catppuccin-Themes per TOML.',
      },
    ],
    shortcutsTitle: 'Eine durchgängige Tastatursteuerung',
    shortcuts: [
      { keys: ['Alt', 'Space'], action: 'Octo jederzeit ein- oder ausblenden' },
      { keys: ['Win', 'Alt', 'C'], action: 'Zwischenablage-Verlauf öffnen' },
      { keys: ['Alt', '1–9'], action: 'Treffer direkt ausführen' },
      { keys: ['Tab', '→'], action: 'Aktionen öffnen oder Pfad vervollständigen' },
      { keys: ['Alt', '↑'], action: 'Eintrag in den Dateipuffer legen' },
      { keys: ['Esc'], action: 'Eingabe leeren, zurück oder schließen' },
    ],
    privacyTitle: 'Ohne Konto. Ohne Telemetrie. Vollständig portabel.',
    privacyBody:
      'Ein App-Launcher sieht jede geöffnete Anwendung und jeden kopierten Text. Octo speichert Konfiguration, Verlauf und Nutzungsdaten ausschließlich lokal auf deinem PC.',
    privacyBullets: [
      'Kein Cloud-Konto, kein Login-Zwang, kein monatliches Abo',
      'Installation in %LOCALAPPDATA% komplett ohne Administratorrechte',
      'Portable ZIP-Version + SHA256SUMS.txt für nachvollziehbare Prüfung',
      'Automatische Sperrliste für Passwortmanager im Zwischenablage-Verlauf',
    ],
    faqTitle: 'Häufige Fragen (FAQ)',
    faqs: [
      {
        q: 'Was unterscheidet Octo von PowerToys Run / Command Palette?',
        a: 'Octo ist nativ in Rust mit GPUI (DirectX 11) entwickelt statt in .NET/WinUI. Es zielt auf unter 30 MB RAM und unter 30 ms Reaktionszeit ohne Speicherlecks – inklusive Zwischenablage-Verlauf, Dateipuffer, Snippets und Everything-Anbindung.',
      },
      {
        q: 'Eignet sich Octo als Spotlight- oder Alfred-Alternative unter Windows 11?',
        a: 'Ja. Octo überträgt das schnelle Tastatur-Workflow-Gefühl von Alfred und macOS Spotlight nativ auf Windows 10 und Windows 11.',
      },
      {
        q: 'Brauche ich Admin-Rechte oder ein Online-Konto?',
        a: 'Nein. Der Installer richtet Octo benutzerbezogen unter %LOCALAPPDATA%\\Programs\\Octo ein. Zusätzlich gibt es ein portables ZIP-Archiv auf GitHub Releases.',
      },
      {
        q: 'Wie funktioniert die Dateisuche?',
        a: 'Octo erkennt voidtools Everything (es.exe) automatisch. Ist Everything nicht installiert, greift Octo nahtlos auf einen lokalen Verzeichnis-Scan zurück.',
      },
    ],
    ctaTitle: 'Hol dir Geschwindigkeit zurück auf Windows.',
    ctaSubtitle: 'Lade den kompakten Installer oder die portable ZIP-Version direkt über GitHub Releases.',
  },
  comparison: {
    metaTitle: 'Octo vs. PowerToys Run, Raycast Windows & Flow Launcher — Vergleich',
    metaDescription:
      'Objektiver Vergleich von Windows-Launchern: Octo (Rust + GPUI) vs. PowerToys Command Palette, Raycast für Windows und Flow Launcher bei RAM, Tempo und Datenschutz.',
    eyebrow: 'Windows-Launcher im Vergleich',
    h1: 'Die schlanke Alfred- & Spotlight-Alternative für Windows.',
    subtitle:
      'So schlägt sich Octo gegen PowerToys Run / Command Palette, Raycast für Windows und Flow Launcher bei Speicherverbrauch, Tempo und lokalem Datenschutz.',
    tableHeaders: {
      criterion: 'Kriterium',
      octo: 'Octo',
      powertoys: 'PowerToys Run / CmdPal',
      raycast: 'Raycast Windows',
      flow: 'Flow Launcher',
    },
    rows: [
      {
        criterion: 'Technologie',
        octo: 'Rust + GPUI (DirectX 11)',
        powertoys: 'C# / .NET / WinUI',
        raycast: 'Nativ + Cloud-Plattform',
        flow: 'C# / WPF',
      },
      {
        criterion: 'RAM im Leerlauf',
        octo: '< 30 MB Zielwert',
        powertoys: '100–400+ MB',
        raycast: '150–350+ MB',
        flow: '~80–120 MB',
      },
      {
        criterion: 'Konto & Abo',
        octo: 'Keins · 100 % lokal',
        powertoys: 'Keins (Microsoft)',
        raycast: 'Konto / Pro-Abo',
        flow: 'Keins · Open Source',
      },
      {
        criterion: 'Portable / Ohne Admin',
        octo: 'Ja (Installer + Portable)',
        powertoys: 'Systemweite Installation',
        raycast: 'Standard-Installer',
        flow: 'Ja',
      },
      {
        criterion: 'Everything-Suche',
        octo: 'Integriert (es.exe + Fallback)',
        powertoys: 'Per Community-Plugin',
        raycast: 'Eigene Indexierung',
        flow: 'Integriert',
      },
      {
        criterion: 'Zwischenablage & Puffer',
        octo: 'Zweispaltig + Dateipuffer',
        powertoys: 'Getrenntes Win+V',
        raycast: 'Integriert',
        flow: 'Per Plugin',
      },
    ],
    whySwitchTitle: 'Warum Power-User zu Octo wechseln',
    whySwitchCards: [
      {
        title: 'Von PowerToys Command Palette',
        body: 'Keine trägen Animationen und keine Speicherlecks über mehrere hundert Megabyte. Octo bleibt dauerhaft schlank.',
      },
      {
        title: 'Von Raycast für Windows',
        body: 'Volle Datenhoheit ohne Login-Pflicht, ohne monatliches Abo und mit echter Portable-ZIP-Option.',
      },
      {
        title: 'Von Flow Launcher',
        body: 'Flüssige GPU-Darstellung mit 60/120 Hz, Alfred-ähnlicher Dateipuffer und universelle Aktionen ab Werk.',
      },
    ],
    backHome: '← Zurück zur Octo-Übersicht',
  },
  benchmarks: {
    metaTitle: 'Octo Benchmarks & Rust + GPUI Architektur',
    metaDescription:
      'Leistungsziele und Architektur von Octo unter Windows: <30 ms Aufwachzeit, <16 ms Eingabelatenz, <30 MB RAM im Leerlauf und blockierungsfreie Suche.',
    eyebrow: 'Technik & Performance',
    h1: 'Gebaut für Reaktionszeiten unter einem Frame.',
    subtitle:
      'Jede Architekturentscheidung in Octo optimiert die Millisekunden zwischen Alt + Leertaste und dem ausgeführten Befehl.',
    targetsTitle: 'Architektur- & Leistungsziele',
    metrics: [
      {
        metric: 'Hotkey-Aufwachzeit',
        target: '< 30 ms',
        note: 'Verstecktes Resident-Fenster vermeidet jeden Kaltstart.',
      },
      {
        metric: 'Taste bis Bildausgabe',
        target: '< 16 ms',
        note: 'Im 60-Hz-Budget; generation_id verwirft veraltete Suchergebnisse sofort.',
      },
      {
        metric: 'Speicher im Leerlauf',
        target: '< 30 MB',
        note: 'Kompiliertes Rust-Binary mit DirectX 11 GPUI – ohne Chromium oder .NET.',
      },
      {
        metric: 'Blockierende UI-I/O',
        target: '0 ms',
        note: 'Dateiscans, Everything-Abfragen und Registry-Zugriffe laufen komplett asynchron.',
      },
    ],
    architectureTitle: 'Warum Octo auch unter Last flüssig bleibt',
    architecturePoints: [
      {
        title: 'Strikte UI-/Worker-Trennung',
        body: 'Der GPUI-Thread führt niemals blockierende Datei- oder Prozessaufrufe aus. Jeder Tastenanschlag erhöht eine generation_id.',
      },
      {
        title: 'DirectX-11-GPU-Rendering',
        body: 'GPUI zeichnet Schriften und Oberflächen direkt auf der Grafikkarte – scharf bei High-DPI und auf Multi-Monitor-Setups.',
      },
      {
        title: 'Nucleo-Fuzzy-Matcher + Frecency',
        body: 'Nutzt den extrem schnellen nucleo-Matcher kombiniert mit zeitlich gewichteter lokaler Frecency.',
      },
    ],
    reproduceTitle: 'Lokal selbst bauen & prüfen',
    reproduceIntro:
      'Kompiliere Octo auf Windows direkt aus dem Quellcode mit Rust (stable-x86_64-pc-windows-msvc) und VS Build Tools:',
    backHome: '← Zurück zur Octo-Übersicht',
  },
  footer: {
    tagline: 'Nativer Windows-App-Launcher in Rust + GPUI. Schnell, tastaturzentriert und lokal.',
    languagesHeading: 'Sprachen',
    linksHeading: 'Ressourcen',
    licenseNote: 'Octo für Windows 10 & 11 (x64).',
  },
};

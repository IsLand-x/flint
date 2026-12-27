import type { Dictionary } from './types';

export const it: Dictionary = {
  nav: {
    home: 'Panoramica',
    comparison: 'Confronto',
    benchmarks: 'Benchmark',
    download: 'Download',
    github: 'GitHub',
    languageLabel: 'Lingua',
  },
  home: {
    metaTitle: 'Flint — Launcher di applicazioni e Quick Look nativo per Windows 11 (Rust + GPUI)',
    metaDescription:
      'Launcher Windows nativo in Rust + GPUI con Quick Look integrato, segnalibri di 10 browser, ricerca UFFS/Everything e cronologia appunti. <30 ms, <30 MB RAM, 100% locale.',
    eyebrow: 'Windows 10 e 11 · Rust + GPUI · 100% Locale',
    h1: 'Il launcher nativo per Windows con Quick Look integrato.',
    subtitle:
      'Si apre in <30 ms con meno di 30 MB di RAM, premi Spazio in Esplora file per l’anteprima senza bloccare i file — 100% locale, senza account né abbonamenti.',
    primaryCta: 'Scarica dal Microsoft Store',
    secondaryCta: 'Confronta le alternative',
    installNote: 'Gratuito · Aggiornamenti automatici via Microsoft Store · Windows 10 e 11 (x64) · Zero telemetria',
    demoQuery: 'report',
    demoHint: 'Alt + Space',
    demoSectionLabel: 'Risultati istantanei · Frecency e Quick Look',
    demoItems: [
      { icon: 'QL', name: 'report-trimestrale.pdf', sub: 'UFFS · Premi Spazio per Quick Look WinRT nativo', badge: 'Space' },
      { icon: 'BM', name: 'GitHub · Flint Releases', sub: 'Segnalibri Edge e Chrome · github.com/IsLand-x/flint-releases', badge: 'Alt+2' },
      { icon: 'CB', name: 'Cronologia appunti (Testo e screenshot)', sub: 'Win + Alt + C · Doppio pannello, salta password manager', badge: 'Alt+3' },
      { icon: '=', name: '= 149 EUR in USD', sub: 'Calcolatrice inline · Invio per copiare', badge: 'Alt+4' },
    ],
    demoFooterOpen: 'Apri',
    demoFooterQuickLook: 'Quick Look',
    demoFooterActions: 'Azioni',
    statsTitle: 'Progettato per velocità sub-frame',
    stats: [
      { value: '< 30 ms', label: 'Risveglio rapido', detail: 'Finestra GPU DirectX 11 residente' },
      { value: '< 16 ms', label: 'Tasto a fotogramma', detail: 'Architettura worker non bloccante' },
      { value: '< 30 MB', label: 'RAM a riposo', detail: 'Zero Electron, zero WebView, zero .NET' },
      { value: '100%', label: 'Solo in locale', detail: 'Nessun account, nessuna telemetria, portatile' },
    ],
    featuresTitle: 'Tutto ciò che manca di macOS su Windows — in nativo',
    featuresSubtitle:
      'Un unico binario Rust che unisce launcher, Quick Look, cronologia appunti e ricerca segnalibri.',
    bento: {
      quicklook: {
        tag: 'Quick Look integrato · Spazio',
        title: 'Premi Spazio per l’anteprima — anche in Esplora file',
        description:
          'Quick Look in stile macOS senza app extra: PDF (WinRT), Excel/CSV, Word e PowerPoint, Markdown, codice evidenziato (syntect), immagini, audio/video, ZIP e cartelle — senza bloccare mai i file.',
      },
      bookmarks: {
        tag: '10 browser + Memoria URL',
        title: 'Segnalibri unificati e URL temporanei',
        description:
          'Cerca tra Edge, Chrome, Brave, Firefox, Vivaldi, Opera/GX, Zen, Dia, Ardia e Yandex. I domini digitati e localhost restano in memoria con scadenza configurabile.',
      },
      files: {
        tag: 'Ricerca triplo motore',
        title: 'UFFS, Everything (es.exe) e fallback locale',
        description:
          'Supporta UFFS (motore NTFS MFT in Rust), voidtools Everything e scansione locale automatica, più navigazione cartelle da tastiera.',
      },
      clipboard: {
        tag: 'Appunti a doppio pannello',
        title: 'Cronologia testo e screenshot',
        description:
          'Premi Win + Alt + C per sfogliare testi e screenshot in locale, escludere i password manager e incollare con Invio.',
      },
      buffer: {
        tag: 'Workflow stile Alfred',
        title: 'File Buffer e Azioni Universali',
        description:
          'Raccogli più file con Alt + ↑ e premi → per aprire, mostrare in Esplora file, aprire un terminale o copiare i percorsi.',
      },
      snippetsCalc: {
        tag: 'Snippet, Calcolo e Sistema',
        title: 'Segnaposto dinamici, matematica e comandi',
        description:
          'Espandi {date}, {time} e {clipboard}, calcola formule e unità inline o esegui blocco, sospensione e spegnimento programmato.',
      },
      i18nThemes: {
        tag: '6 lingue e temi nativi',
        title: 'Interfaccia europea e cinese pronta all’uso',
        description:
          'Inglese, tedesco, francese, spagnolo e cinese compilati nel binario con rilevamento automatico + temi Dark, Light, Nord e Catppuccin.',
      },
    },
    shortcutsTitle: 'Un’unica mappa di scorciatoie coerente',
    shortcuts: [
      { keys: ['Alt', 'Space'], action: 'Mostra o nascondi Flint ovunque' },
      { keys: ['Space'], action: 'Quick Look in Esplora file o Flint' },
      { keys: ['Win', 'Alt', 'C'], action: 'Apri la cronologia appunti' },
      { keys: ['Alt', '1–9'], action: 'Esegui subito un risultato visibile' },
      { keys: ['Tab', '→'], action: 'Azioni universali o completamento' },
      { keys: ['Alt', '↑'], action: 'Aggiungi al File Buffer' },
    ],
    privacyTitle: 'Nessun account. Nessuna telemetria. Completamente portatile.',
    privacyBody:
      'Il tuo launcher vede app, file, segnalibri e appunti. Flint conserva il 100% dei dati esclusivamente sul tuo computer.',
    privacyBullets: [
      'Nessun account cloud, nessun login obbligatorio, nessun abbonamento',
      'Installazione in %LOCALAPPDATA%\\Programs\\Flint senza diritti admin',
      'Archivio ZIP portatile + SHA256SUMS.txt in ogni release',
      'Lista di esclusione automatica per i password manager',
    ],
    faqTitle: 'Domande frequenti',
    faqs: [
      {
        q: 'Come si distingue Flint da PowerToys Run e Raycast?',
        a: 'Flint è scritto in Rust + GPUI (DirectX 11), punta a <30 MB di RAM e <30 ms di risposta senza account né abbonamenti, con Quick Look (Spazio) e segnalibri di 10 browser integrati.',
      },
      {
        q: 'Quick Look funziona anche in Esplora file di Windows?',
        a: 'Sì. Seleziona un file in Esplora file e premi Spazio per l’anteprima di PDF, Office, codice, immagini, media e ZIP senza bloccare il file.',
      },
      {
        q: 'Quali motori di ricerca file supporta Flint?',
        a: 'UFFS (motore NTFS MFT Rust), voidtools Everything (es.exe) e scansione locale automatica.',
      },
      {
        q: 'Servono diritti di amministratore per installare Flint?',
        a: 'No. Si installa in %LOCALAPPDATA%\\Programs\\Flint senza UAC ed è disponibile anche come ZIP portatile.',
      },
    ],
    ctaTitle: 'Potenzia la tastiera di Windows oggi stesso.',
    ctaSubtitle: 'Installa Flint v0.2.1 dal Microsoft Store per gli aggiornamenti automatici, oppure scarica lo ZIP portatile qui sotto.',
  },
  comparison: {
    metaTitle: 'Flint vs Raycast Windows, PowerToys Run e Flow Launcher — Confronto',
    metaDescription: 'Confronto oggettivo dei launcher Windows: Flint (Rust + GPUI) contro Raycast Windows, PowerToys Command Palette e Flow Launcher.',
    eyebrow: 'Confronto Launcher Windows',
    h1: 'Ergonomia Raycast e Alfred per Windows — nativamente in Rust.',
    subtitle: 'Confronta Flint v0.2.1 con PowerToys Run / Command Palette, Raycast per Windows e Flow Launcher.',
    tableHeaders: { criterion: 'Criterio', flint: 'Flint', powertoys: 'PowerToys Run / CmdPal', raycast: 'Raycast Windows', flow: 'Flow Launcher' },
    rows: [
      { criterion: 'Tecnologia', flint: 'Rust + GPUI (DirectX 11)', powertoys: 'C# / .NET / WinUI', raycast: 'Nativo + Cloud', flow: 'C# / WPF' },
      { criterion: 'RAM a riposo', flint: '< 30 MB', powertoys: '100–400+ MB', raycast: '150–350+ MB', flow: '~80–120 MB' },
      { criterion: 'Quick Look (Spazio)', flint: 'Integrato (PDF, Office, Codice)', powertoys: 'Tool Peek separato', raycast: 'Assente in Esplora file', flow: 'Plugin esterno' },
      { criterion: 'Segnalibri browser', flint: '10 browser + cronologia URL', powertoys: 'Via plugin', raycast: 'Via estensioni', flow: 'Base Edge/Chrome/Firefox' },
      { criterion: 'Ricerca file', flint: 'UFFS + Everything + Locale', powertoys: 'Windows Search / plugin', raycast: 'Indicizzazione interna', flow: 'Everything' },
      { criterion: 'Account e Abbonamento', flint: 'Nessuno · 100% locale', powertoys: 'Nessuno (Microsoft)', raycast: 'Account / Piano Pro', flow: 'Nessuno · Open Source' },
      { criterion: 'ZIP Portatile / No Admin', flint: 'Sì (Installer + Portatile)', powertoys: 'Installazione di sistema', raycast: 'Installer standard', flow: 'Sì' },
    ],
    whySwitchTitle: 'Perché passare a Flint',
    whySwitchCards: [
      { title: 'Da PowerToys Command Palette', body: 'Niente animazioni lente né RAM fuori controllo. Flint resta sotto 30 MB con Quick Look integrato.' },
      { title: 'Da Raycast per Windows', body: '100% locale senza login obbligatorio, senza abbonamento mensile e con ZIP portatile.' },
      { title: 'Da Flow Launcher', body: 'Fluidità GPU 60/120 Hz, Quick Look nativo su 10+ formati e ricerca UFFS + Everything.' },
    ],
    backHome: '← Torna alla panoramica di Flint',
  },
  benchmarks: {
    metaTitle: 'Benchmark Flint e Architettura Rust + GPUI',
    metaDescription: 'Obiettivi prestazionali e architettura di Flint su Windows: <30 ms apertura, <16 ms tasto, <30 MB RAM.',
    eyebrow: 'Ingegneria e Prestazioni',
    h1: 'Progettato per latenza inferiore a un fotogramma.',
    subtitle: 'Ogni scelta architetturale in Flint ottimizza i millisecondi tra Alt + Spazio e il risultato renderizzato.',
    targetsTitle: 'Obiettivi prestazionali',
    metrics: [
      { metric: 'Latenza di risveglio', target: '< 30 ms', note: 'Finestra GPU residente senza avvii a freddo.' },
      { metric: 'Tasto a fotogramma', target: '< 16 ms', note: 'Budget 60 Hz; generation_id scarta query obsolete.' },
      { metric: 'RAM a riposo', target: '< 30 MB', note: 'Binario Rust + DirectX 11 senza Chromium né .NET.' },
      { metric: 'I/O bloccante UI', target: '0 ms', note: 'UFFS, Everything, segnalibri e Quick Look girano in background.' },
    ],
    architectureTitle: 'Come Flint resta fluido sotto carico',
    architecturePoints: [
      { title: 'Isolamento rigoroso UI / Worker', body: 'Il thread GPUI non esegue mai I/O sincrono su disco. Ogni tasto incrementa generation_id.' },
      { title: 'WinRT e MediaFoundation nativi', body: 'Quick Look decodifica PDF (Windows.Data.Pdf), fogli (calamine) e codice (syntect) senza bloccare file.' },
      { title: 'Nucleo Fuzzy + Frecency', body: 'Motore nucleo ad alte prestazioni combinato con Frecency locale.' },
    ],
    checksumComment: '# Oppure verifica il checksum del programma di installazione',
    reproduceTitle: 'Compila e verifica in locale',
    reproduceIntro: 'Compila Flint in Release su Windows con Rust (stable-x86_64-pc-windows-msvc) e VS Build Tools:',
    backHome: '← Torna alla panoramica di Flint',
  },
  footer: {
    tagline: 'Launcher di applicazioni e Quick Look nativo per Windows in Rust + GPUI. Veloce e 100% locale.',
    languagesHeading: 'Lingue',
    linksHeading: 'Risorse',
    githubReleases: 'Versioni su GitHub', privacy: 'Privacy', license: 'Licenza (EULA)', support: 'Supporto',
    licenseNote: 'Flint v0.2.1 per Windows 10 e 11 (x64).',
  },
};

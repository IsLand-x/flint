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
      'Launcher Windows nativo in Rust + GPUI con Quick Look (Spazio), Azioni Universali (Win+Alt+\\), segnalibri di 10 browser, ricerca NTFS UFFS e cronologia appunti. <30 ms, <30 MB RAM, 100% locale.',
    eyebrow: 'Windows 10 e 11 · Rust + GPUI · 100% Locale',
    h1: 'Il launcher nativo per Windows con Quick Look integrato.',
    subtitle:
      'Si apre in <30 ms con meno di 30 MB di RAM: premi Spazio in Esplora file o sul Desktop per l’anteprima istantanea senza attendere l’avvio di app pesanti, e usa Win + Alt + \\ su qualsiasi testo o file selezionato — 100% locale, senza account.',
    primaryCta: 'Scarica dal Microsoft Store',
    secondaryCta: 'Confronta le alternative',
    installNote: 'Gratuito · Aggiornamenti automatici via Microsoft Store · Windows 10 e 11 (x64) · Zero telemetria',
    demoQuery: 'report',
    demoHint: 'Alt + Space',
    demoSectionLabel: 'Risultati istantanei · Frecency e Quick Look',
    demoItems: [
      { icon: 'QL', name: 'report-trimestrale.pdf', sub: 'UFFS · Premi Spazio per Quick Look WinRT istantaneo', badge: 'Space' },
      { icon: 'BM', name: 'GitHub · Flint Releases', sub: 'Segnalibri Edge e Chrome · github.com/IsLand-x/flint-releases', badge: 'Alt+2' },
      { icon: 'CB', name: 'Cronologia appunti (Testo e screenshot)', sub: 'Win + Alt + C · Doppio pannello, salta password manager', badge: 'Alt+3' },
      { icon: '=', name: '= (240 * 1,22) / 12', sub: 'Calcolatrice inline · 24.4 · Invio per copiare', badge: 'Alt+4' },
    ],
    demoFooterOpen: 'Apri',
    demoFooterQuickLook: 'Quick Look',
    demoFooterActions: 'Azioni',
    statsTitle: 'Progettato per velocità sub-frame',
    stats: [
      { value: '< 30 ms', label: 'Risveglio rapido', detail: 'Finestra GPU DirectX 11 residente' },
      { value: '< 16 ms', label: 'Tasto a fotogramma', detail: 'Architettura worker asincrona' },
      { value: '< 30 MB', label: 'RAM a riposo', detail: 'Zero Electron, zero WebView, zero .NET' },
      { value: '100%', label: 'Solo in locale', detail: 'Nessun account, nessuna telemetria, portatile' },
    ],
    featuresTitle: 'Tutto ciò che manca di macOS su Windows — in nativo',
    featuresSubtitle:
      'Un unico binario Rust che unisce launcher, Quick Look, Azioni Universali, cronologia appunti e ricerca segnalibri.',
    bento: {
      quicklook: {
        tag: 'Quick Look integrato · Spazio',
        title: 'Premi Spazio in Esplora file o sul Desktop — evita 3–5 s di avvio delle app',
        description:
          'Basta aspettare che Acrobat, Excel, Word, Premiere, gestori ZIP o un IDE si avviino solo per dare un’occhiata a un file. Premi Spazio per visualizzare all’istante PDF (WinRT), Excel/CSV, Word e PowerPoint, codice evidenziato (syntect), Markdown, immagini, audio/video, archivi, cartelle e collegamenti .lnk — e scorri i file al volo con ↑ / ↓ mentre Quick Look resta aperto.',
      },
      bookmarks: {
        tag: '10 browser + Memoria URL',
        title: 'Segnalibri unificati e URL temporanei',
        description:
          'Cerca tra Edge, Chrome, Brave, Firefox, Vivaldi, Opera/GX, Zen, Dia, Ardia e Yandex. I domini digitati e localhost restano in memoria con scadenza configurabile.',
      },
      files: {
        tag: 'UFFS NTFS MFT + Indice integrato',
        title: 'Ricerca istantanea su disco e navigazione cartelle ~ / \\',
        description:
          'Unisce UFFS (motore open-source NTFS MFT in Rust) all’indicizzatore di cartelle integrato a zero configurazione di Flint e alla navigazione rapida con ~ e \\ — ricerca sull’intero disco sotto il millisecondo senza installare software esterni.',
      },
      clipboard: {
        tag: 'Appunti a doppio pannello',
        title: 'Cronologia testo e screenshot',
        description:
          'Premi Win + Alt + C per sfogliare testi e screenshot in locale, escludere i password manager e incollare direttamente con Invio.',
      },
      buffer: {
        tag: 'Workflow batch stile Alfred',
        title: 'File Buffer e azioni nel launcher',
        description:
          'Raccogli più file con Alt + ↑ e premi → per aprirli insieme, mostrarli in Esplora file, aprire un terminale, copiare i percorsi o eseguirli come amministratore.',
      },
      snippetsCalc: {
        tag: 'Snippet, Calcolo e Sistema',
        title: 'Segnaposto dinamici, matematica e comandi',
        description:
          'Espandi {date}, {time} e {clipboard} con ;snip, calcola funzioni scientifiche, hex/binario ed espressioni con virgola decimale inline o avvia sospensione, riavvio e spegnimento programmato.',
      },
      universalActions: {
        tag: 'Scorciatoia globale · Win + Alt + \\',
        title: 'Azioni Universali su testo e file selezionati',
        description:
          'Evidenzia qualsiasi testo nel browser, nell’editor o in chat — oppure seleziona un file sul Desktop o in Esplora file — e premi Win + Alt + \\ per agire subito: cerca su Google, GitHub o Wikipedia, apri URL o percorsi locali, calcola espressioni matematiche, apri Quick Look, avvia un terminale in quella cartella o copia risultati formattati senza fare copia-incolla avanti e indietro.',
      },
    },
    shortcutsTitle: 'Un’unica mappa di scorciatoie coerente in tutto Windows',
    shortcuts: [
      { keys: ['Alt', 'Space'], action: 'Mostra o nascondi Flint ovunque' },
      { keys: ['Space'], action: 'Quick Look in Esplora file o sul Desktop (↑ / ↓ cambia file)' },
      { keys: ['Win', 'Alt', '\\'], action: 'Azioni Universali su testo o file selezionato da qualsiasi app' },
      { keys: ['Win', 'Alt', 'C'], action: 'Apri la cronologia appunti a doppio pannello' },
      { keys: ['Tab', '→'], action: 'Azioni Universali in Flint o completamento percorso' },
      { keys: ['Alt', '↑'], action: 'Aggiungi file al File Buffer per azioni multiple' },
      { keys: [';snip'], action: 'Espandi snippet dinamici ({date}, {time}, {clipboard})' },
      { keys: ['Alt', '1–9'], action: 'Esegui subito un risultato visibile' },
    ],
    privacyTitle: 'Nessun account. Nessuna telemetria. Completamente portatile.',
    privacyBody:
      'Il tuo launcher vede app, file, segnalibri e appunti. Flint conserva il 100% dei dati esclusivamente sul tuo computer.',
    privacyBullets: [
      'Nessun account cloud, nessun login obbligatorio, nessun abbonamento',
      'Installazione in %LOCALAPPDATA%\\Programs\\Flint senza diritti admin',
      'Archivio ZIP portatile + SHA256SUMS.txt in ogni release',
      'Lista di esclusione automatica per le finestre dei password manager',
    ],
    faqTitle: 'Domande frequenti',
    faqs: [
      {
        q: 'Come si distingue Flint da PowerToys Run e Raycast?',
        a: 'Flint è scritto in Rust + GPUI (DirectX 11), punta a <30 MB di RAM e <30 ms di risposta senza account né abbonamenti, e integra Quick Look (Spazio), Azioni Universali globali (Win + Alt + \\) e segnalibri di 10 browser.',
      },
      {
        q: 'Quick Look funziona direttamente in Esplora file e sul Desktop di Windows?',
        a: 'Sì. Seleziona un file in Esplora file o sul Desktop e premi Spazio per l’anteprima immediata di PDF, Excel/Word/PowerPoint, codice evidenziato, Markdown, immagini, audio/video, archivi ZIP e collegamenti .lnk — senza aspettare 3–5 secondi l’apertura di app pesanti, scorrendo i file in tempo reale con ↑ / ↓.',
      },
      {
        q: 'Come cerca i file Flint senza strumenti di terze parti?',
        a: 'Flint abbina UFFS (motore open-source NTFS MFT in Rust con ricerca su tutto il disco sotto il millisecondo) al suo indicizzatore locale integrato a zero configurazione e alla navigazione interattiva ~ / \\ — senza installare utility esterne.',
      },
      {
        q: 'Servono diritti di amministratore per installare Flint?',
        a: 'No. Si installa in %LOCALAPPDATA%\\Programs\\Flint senza UAC ed è disponibile anche come ZIP portatile.',
      },
    ],
    ctaTitle: 'Potenzia la tastiera di Windows oggi stesso.',
    ctaSubtitle: 'Installa Flint v0.3.0 dal Microsoft Store per gli aggiornamenti automatici, oppure scarica lo ZIP portatile qui sotto.',
  },
  comparison: {
    metaTitle: 'Flint vs Raycast Windows, PowerToys Run e Flow Launcher — Confronto',
    metaDescription: 'Confronto oggettivo dei launcher Windows: Flint (Rust + GPUI) contro Raycast Windows, PowerToys Command Palette e Flow Launcher.',
    eyebrow: 'Confronto Launcher Windows',
    h1: 'Ergonomia Raycast e Alfred per Windows — nativamente in Rust.',
    subtitle: 'Confronta Flint v0.3.0 con PowerToys Run / Command Palette, Raycast per Windows e Flow Launcher su RAM, Quick Look, Azioni Universali Win + Alt + \\, segnalibri e privacy.',
    tableHeaders: { criterion: 'Criterio', flint: 'Flint', powertoys: 'PowerToys Run / CmdPal', raycast: 'Raycast Windows', flow: 'Flow Launcher' },
    rows: [
      { criterion: 'Tecnologia', flint: 'Rust + GPUI (DirectX 11)', powertoys: 'C# / .NET / WinUI', raycast: 'Nativo + Cloud', flow: 'C# / WPF' },
      { criterion: 'RAM a riposo', flint: '< 30 MB', powertoys: '100–400+ MB', raycast: '150–350+ MB', flow: '~80–120 MB' },
      { criterion: 'Quick Look (Spazio)', flint: 'Integrato (15+ formati, scorri ↑/↓)', powertoys: 'Tool Peek separato', raycast: 'Assente in Esplora file', flow: 'Plugin esterno' },
      { criterion: 'Azioni Universali (Testo e File)', flint: 'Win + Alt + \\ globale + File Buffer', powertoys: 'Nessuna scorciatoia globale', raycast: 'Comandi testo (senza File Buffer)', flow: 'Nessuna scorciatoia globale' },
      { criterion: 'Segnalibri browser', flint: '10 browser + memoria URL', powertoys: 'Via plugin', raycast: 'Via estensioni', flow: 'Base Edge/Chrome/Firefox' },
      { criterion: 'Ricerca file', flint: 'UFFS (Rust NTFS MFT) + Indice integrato + ~ / \\', powertoys: 'Windows Search / plugin', raycast: 'Indicizzazione interna', flow: 'Indice Windows / tool esterno' },
      { criterion: 'Account, Temi e Lingue', flint: 'Nessun account · 6 temi · 11 lingue UI', powertoys: 'Nessuno (Microsoft)', raycast: 'Account / Piano Pro', flow: 'Nessuno · Open Source' },
      { criterion: 'ZIP Portatile / No Admin', flint: 'Sì (Installer + Portatile)', powertoys: 'Installazione di sistema', raycast: 'Installer standard', flow: 'Sì' },
    ],
    whySwitchTitle: 'Perché passare a Flint',
    whySwitchCards: [
      { title: 'Da PowerToys Command Palette', body: 'Niente animazioni lente né 300+ MB di RAM. Flint resta sotto 30 MB con Quick Look, appunti e Azioni Universali Win + Alt + \\.' },
      { title: 'Da Raycast per Windows', body: 'Azioni Universali Win + Alt + \\ e File Buffer in stile Alfred restando 100% locale, senza login obbligatorio, senza abbonamento e con ZIP portatile.' },
      { title: 'Da Flow Launcher', body: 'Fluidità GPU DirectX 11 a 60/120 Hz, Quick Look su 15+ formati con ↑/↓ e ricerca disco NTFS MFT con UFFS pronta all’uso.' },
    ],
    backHome: '← Torna alla panoramica di Flint',
  },
  benchmarks: {
    metaTitle: 'Benchmark Flint e Architettura Rust + GPUI',
    metaDescription: 'Obiettivi prestazionali e architettura di Flint su Windows: <30 ms apertura, <16 ms tasto, <30 MB RAM, Quick Look istantaneo e 0 ms I/O su UI.',
    eyebrow: 'Ingegneria e Prestazioni',
    h1: 'Progettato per latenza inferiore a un fotogramma.',
    subtitle: 'Ogni scelta architetturale in Flint ottimizza i millisecondi tra Alt + Spazio, Spazio o Win + Alt + \\ e il risultato renderizzato.',
    targetsTitle: 'Obiettivi prestazionali',
    metrics: [
      { metric: 'Latenza di risveglio', target: '< 30 ms', note: 'Finestra GPU residente senza avvii a freddo.' },
      { metric: 'Tasto a fotogramma', target: '< 16 ms', note: 'Budget 60 Hz; generation_id scarta query obsolete.' },
      { metric: 'RAM a riposo', target: '< 30 MB', note: 'Binario Rust + DirectX 11 senza Chromium né .NET.' },
      { metric: 'I/O disco sul thread UI', target: '0 ms', note: 'Query UFFS MFT, indice cartelle, segnalibri e Quick Look girano su thread dedicati.' },
    ],
    architectureTitle: 'Come Flint resta fluido sotto carico',
    architecturePoints: [
      { title: 'Isolamento rigoroso UI / Worker', body: 'Il thread GPUI non esegue mai I/O sincrono su disco. Ogni tasto incrementa generation_id.' },
      { title: 'Decodifica diretta WinRT e MediaFoundation', body: 'Quick Look decodifica PDF (Windows.Data.Pdf), fogli Excel (calamine), media (MediaFoundation) e codice (syntect) in millisecondi senza aprire app pesanti, seguendo ↑ / ↓ in tempo reale.' },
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
    licenseNote: 'Flint v0.3.0 per Windows 10 e 11 (x64).',
  },
};

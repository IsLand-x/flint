import type { Dictionary } from './types';

export const it: Dictionary = {
  nav: {
    home: 'Home',
    comparison: 'Confronto',
    benchmarks: 'Benchmark',
    download: 'Download',
    github: 'GitHub',
    languageLabel: 'Lingua',
  },
  home: {
    metaTitle: 'Octo — Launcher di applicazioni veloce per Windows 11 (Alternativa Spotlight e Alfred)',
    metaDescription:
      'Launcher nativo per Windows in Rust + GPUI: apertura <30 ms, <30 MB di RAM, ricerca file con Everything, cronologia appunti, 100% locale e portatile.',
    eyebrow: 'Rust + GPUI · DirectX 11 Nativo · Windows 10 e 11',
    h1: 'Il launcher di applicazioni istantaneo e locale per Windows.',
    subtitle:
      'Premi Alt + Spazio per aprire app, cercare file con Everything, recuperare gli appunti e calcolare — in <30 ms, <30 MB di RAM e senza alcun account cloud.',
    primaryCta: 'Scarica per Windows',
    secondaryCta: 'Confronta le alternative',
    installNote: 'Gratuito · Senza diritti di amministratore · ZIP portatile e checksum SHA-256 inclusi',
    demoPlaceholder: 'Cerca app, file, appunti, =calcoli o web…',
    demoHint: 'Alt + Space',
    demoItems: [
      { name: 'Visual Studio Code', sub: 'Applicazione · Frecency #1', badge: 'Alt+1' },
      { name: 'Everything: report-trimestrale.pdf', sub: 'C:\\Users\\Work\\Docs\\report-trimestrale.pdf', badge: 'Alt+2' },
      { name: '= 149 EUR in USD', sub: 'Calcolatrice · Invio per copiare', badge: 'Alt+3' },
      { name: 'Cronologia appunti (Testo e screenshot)', sub: 'Win + Alt + C · Doppio pannello', badge: 'Alt+4' },
    ],
    statsTitle: 'Progettato per zero latenza',
    stats: [
      { value: '< 30 ms', label: 'Risveglio rapido', detail: 'Finestra residente su DirectX 11' },
      { value: '< 16 ms', label: 'Tasto a fotogramma', detail: 'Indicizzazione asincrona senza blocchi' },
      { value: '< 30 MB', label: 'RAM a riposo', detail: 'Zero Electron, zero WebView' },
      { value: '100%', label: 'Solo in locale', detail: 'Nessun account, nessun abbonamento, ZIP portatile' },
    ],
    featuresTitle: 'La comodità di Alfred e Spotlight — nativa su Windows 11',
    featuresSubtitle:
      'Pensato per sviluppatori e utenti da tastiera che cercano velocità, controllo e privacy.',
    features: [
      {
        tag: 'App e Frecency',
        title: 'Ricerca fuzzy che impara le tue abitudini',
        description:
          'Motore nucleo fuzzy con ordinamento Frecency persistente in locale per aprire le app quotidiane in due tasti.',
      },
      {
        tag: 'File e cartelle',
        title: 'Everything (es.exe) + Navigazione cartelle',
        description:
          'Rileva automaticamente voidtools Everything per ricerche NTFS istantanee e navigazione cartelle da tastiera.',
      },
      {
        tag: 'Appunti',
        title: 'Cronologia appunti a doppio pannello',
        description:
          'Salva testi e screenshot in locale, esclude i password manager e incolla subito nella finestra precedente con Invio.',
      },
      {
        tag: 'Workflow',
        title: 'File Buffer e Azioni Universali',
        description:
          'Raccogli più file con Alt + ↑ e premi → per aprire, mostrare in Esplora file, avviare il terminale o copiare i percorsi.',
      },
      {
        tag: 'Snippet e Calcolo',
        title: 'Snippet dinamici, calcolatrice e unità',
        description:
          'Espandi {date}, {time} o {clipboard} e calcola espressioni, basi numeriche e conversioni di unità con fend-core.',
      },
      {
        tag: 'Sistema e Temi',
        title: 'Comandi di sistema e temi nativi',
        description:
          'Blocca, sospendi, spegnimento programmato, svuota cestino, ricarica TOML a caldo e temi Dark, Light, Nord e Catppuccin.',
      },
    ],
    shortcutsTitle: 'Scorciatoie coerenti e immediate',
    shortcuts: [
      { keys: ['Alt', 'Space'], action: 'Mostra o nascondi Octo ovunque' },
      { keys: ['Win', 'Alt', 'C'], action: 'Apri la cronologia appunti' },
      { keys: ['Alt', '1–9'], action: 'Esegui subito un risultato visibile' },
      { keys: ['Tab', '→'], action: 'Apri azioni o completa il percorso' },
      { keys: ['Alt', '↑'], action: 'Aggiungi al File Buffer' },
      { keys: ['Esc'], action: 'Pulisci, torna indietro o nascondi' },
    ],
    privacyTitle: 'Nessun account. Nessuna telemetria. Completamente portatile.',
    privacyBody:
      'Il launcher vede ogni app che apri e ogni testo che copi. Octo mantiene configurazione, cronologia e statistiche solo sul tuo PC.',
    privacyBullets: [
      'Nessun account cloud obbligatorio né abbonamento mensile',
      'Installazione in %LOCALAPPDATA% senza privilegi di amministratore',
      'Edizione ZIP portatile + SHA256SUMS.txt verificabile',
      'Lista di esclusione automatica per i password manager',
    ],
    faqTitle: 'Domande frequenti',
    faqs: [
      {
        q: 'In cosa differisce Octo da PowerToys Run / Command Palette?',
        a: 'Octo è scritto in Rust con GPUI (DirectX 11) invece di .NET/WinUI. Punta a meno di 30 MB di RAM e meno di 30 ms di apertura senza memory leak, includendo appunti, File Buffer, snippet ed Everything.',
      },
      {
        q: 'Octo è una buona alternativa a Spotlight o Alfred su Windows 11?',
        a: 'Sì. Porta l’ergonomia da tastiera di Alfred e macOS Spotlight in modo nativo su Windows 10 e Windows 11.',
      },
      {
        q: 'Servono permessi di amministratore o un account online?',
        a: 'No. Si installa in %LOCALAPPDATA%\\Programs\\Octo senza UAC ed è disponibile anche in formato ZIP portatile.',
      },
      {
        q: 'Come funziona la ricerca file?',
        a: 'Octo rileva voidtools Everything (es.exe) automaticamente e passa alla scansione locale se Everything non è installato.',
      },
    ],
    ctaTitle: 'Riprendi il controllo della tastiera su Windows.',
    ctaSubtitle: 'Scarica il programma di installazione o lo ZIP portatile da GitHub Releases.',
  },
  comparison: {
    metaTitle: 'Octo vs PowerToys Run, Raycast Windows e Flow Launcher — Confronto',
    metaDescription:
      'Confronto oggettivo dei launcher Windows: Octo (Rust + GPUI) contro PowerToys Command Palette, Raycast Windows e Flow Launcher.',
    eyebrow: 'Confronto Launcher Windows',
    h1: 'Alternativa ad Alfred e Spotlight per Windows — senza zavorra.',
    subtitle:
      'Come si comporta Octo rispetto a PowerToys Run / Command Palette, Raycast per Windows e Flow Launcher.',
    tableHeaders: {
      criterion: 'Criterio',
      octo: 'Octo',
      powertoys: 'PowerToys Run / CmdPal',
      raycast: 'Raycast Windows',
      flow: 'Flow Launcher',
    },
    rows: [
      {
        criterion: 'Tecnologia',
        octo: 'Rust + GPUI (DirectX 11)',
        powertoys: 'C# / .NET / WinUI',
        raycast: 'Nativo + Piattaforma Cloud',
        flow: 'C# / WPF',
      },
      {
        criterion: 'RAM a riposo',
        octo: '< 30 MB target',
        powertoys: '100–400+ MB',
        raycast: '150–350+ MB',
        flow: '~80–120 MB',
      },
      {
        criterion: 'Account e Abbonamento',
        octo: 'Nessuno · 100% locale',
        powertoys: 'Nessuno (Microsoft)',
        raycast: 'Account / Piano Pro',
        flow: 'Nessuno · Open Source',
      },
      {
        criterion: 'ZIP Portatile / No Admin',
        octo: 'Sì (Installer + Portatile)',
        powertoys: 'Installazione di sistema',
        raycast: 'Installer standard',
        flow: 'Sì',
      },
      {
        criterion: 'Ricerca Everything',
        octo: 'Integrata (es.exe + fallback)',
        powertoys: 'Plugin community',
        raycast: 'Indicizzazione integrata',
        flow: 'Integrata',
      },
      {
        criterion: 'Appunti e File Buffer',
        octo: 'Doppio pannello + Buffer',
        powertoys: 'Win+V separato',
        raycast: 'Integrato',
        flow: 'Tramite plugin',
      },
    ],
    whySwitchTitle: 'Perché scegliere Octo',
    whySwitchCards: [
      {
        title: 'Da PowerToys Command Palette',
        body: 'Niente animazioni pesanti né consumo crescente di RAM. Octo resta leggero e renderizza su GPU.',
      },
      {
        title: 'Da Raycast per Windows',
        body: 'Dati 100% locali senza login obbligatorio, senza abbonamenti mensili e con ZIP portatile.',
      },
      {
        title: 'Da Flow Launcher',
        body: 'Fluidità GPU 60/120 Hz con DirectX 11, File Buffer in stile Alfred e azioni universali integrate.',
      },
    ],
    backHome: '← Torna alla panoramica di Octo',
  },
  benchmarks: {
    metaTitle: 'Benchmark Octo e Architettura Rust + GPUI',
    metaDescription:
      'Obiettivi di prestazioni e architettura di Octo su Windows: <30 ms apertura, <16 ms latenza tasto, <30 MB RAM.',
    eyebrow: 'Ingegneria e Prestazioni',
    h1: 'Progettato per una latenza inferiore a un fotogramma.',
    subtitle:
      'Ogni scelta architetturale in Octo ottimizza i millisecondi tra Alt + Spazio e l’esecuzione del comando.',
    targetsTitle: 'Obiettivi prestazionali',
    metrics: [
      {
        metric: 'Latenza di risveglio',
        target: '< 30 ms',
        note: 'Finestra residente nascosta senza avvii a freddo.',
      },
      {
        metric: 'Tasto a fotogramma',
        target: '< 16 ms',
        note: 'Nel budget 60 Hz; generation_id scarta subito query obsolete.',
      },
      {
        metric: 'Memoria a riposo',
        target: '< 30 MB',
        note: 'Binario Rust nativo DirectX 11 GPUI senza Chromium né .NET.',
      },
      {
        metric: 'I/O bloccante su UI',
        target: '0 ms',
        note: 'Scansione file, Everything e registro eseguiti fuori dal thread UI.',
      },
    ],
    architectureTitle: 'Come Octo resta fluido sotto carico',
    architecturePoints: [
      {
        title: 'Isolamento rigoroso UI / Worker',
        body: 'Il thread GPUI non esegue mai I/O sincrono su disco. Ogni tasto incrementa generation_id.',
      },
      {
        title: 'Rendering GPU DirectX 11',
        body: 'Testo e componenti disegnati su GPU con High-DPI nitido e supporto multi-monitor.',
      },
      {
        title: 'Nucleo Fuzzy + Frecency',
        body: 'Motore nucleo ad alte prestazioni unito a Frecency locale persistente.',
      },
    ],
    reproduceTitle: 'Compila e verifica in locale',
    reproduceIntro:
      'Compila il binario Release su Windows con Rust (stable-x86_64-pc-windows-msvc) e VS Build Tools:',
    backHome: '← Torna alla panoramica di Octo',
  },
  footer: {
    tagline: 'Launcher di applicazioni nativo per Windows in Rust + GPUI. Veloce, da tastiera e locale.',
    languagesHeading: 'Lingue',
    linksHeading: 'Risorse',
    licenseNote: 'Octo per Windows 10 e 11 (x64).',
  },
};

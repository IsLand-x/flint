import type { Dictionary } from './types';

export const nl: Dictionary = {
  nav: {
    home: 'Home',
    comparison: 'Vergelijk',
    benchmarks: 'Benchmarks',
    download: 'Download',
    github: 'GitHub',
    languageLabel: 'Taal',
  },
  home: {
    metaTitle: 'Octo — Snelle App Launcher voor Windows 11 (Spotlight & Alfred Alternatief)',
    metaDescription:
      'Ultrasnelle native Windows app launcher in Rust + GPUI: <30 ms opstart, <30 MB RAM, Everything-bestandszoekfunctie, klembordgeschiedenis, 100% lokaal en portable.',
    eyebrow: 'Rust + GPUI · DirectX 11 Native · Windows 10 & 11',
    h1: 'De razendsnelle, lokale app launcher voor Windows.',
    subtitle:
      'Druk op Alt + Spatie om apps te starten, bestanden te zoeken met Everything, je klembord terug te halen en te rekenen — met <30 ms reactietijd, <30 MB RAM en zonder cloudaccount.',
    primaryCta: 'Download voor Windows',
    secondaryCta: 'Vergelijk alternatieven',
    installNote: 'Gratis · Geen adminrechten nodig · Portable ZIP & SHA-256-checksummen inbegrepen',
    demoPlaceholder: 'Zoek apps, bestanden, klembord, =rekenen of web…',
    demoHint: 'Alt + Space',
    demoItems: [
      { name: 'Visual Studio Code', sub: 'Applicatie · Frecency #1', badge: 'Alt+1' },
      { name: 'Everything: kwartaalrapport.pdf', sub: 'C:\\Users\\Work\\Docs\\kwartaalrapport.pdf', badge: 'Alt+2' },
      { name: '= 149 EUR in USD', sub: 'Rekenmachine · Enter om te kopiëren', badge: 'Alt+3' },
      { name: 'Klembordgeschiedenis (Tekst & screenshots)', sub: 'Win + Alt + C · Dubbel paneel', badge: 'Alt+4' },
    ],
    statsTitle: 'Gebouwd voor spiergeheugen zonder vertraging',
    stats: [
      { value: '< 30 ms', label: 'Sneltoets-reactie', detail: 'Verborgen venster op DirectX 11' },
      { value: '< 16 ms', label: 'Toets tot beeld', detail: 'Asynchrone achtergrondindexering' },
      { value: '< 30 MB', label: 'RAM in rust', detail: 'Geen Electron, geen WebView' },
      { value: '100%', label: 'Lokaal eerst', detail: 'Geen account, geen abonnement, portable ZIP' },
    ],
    featuresTitle: 'Het gemak van Alfred en Spotlight — native op Windows 11',
    featuresSubtitle:
      'Ontwikkeld voor developers en toetsenbordgebruikers die snelheid, controle en privacy willen.',
    features: [
      {
        tag: 'Apps & Frecency',
        title: 'Fuzzy zoeken dat met je meeleert',
        description:
          'Aangedreven door nucleo fuzzy matching en lokale frecency-ranking zodat je dagelijkse apps bovenaan staan.',
      },
      {
        tag: 'Bestanden & Mappen',
        title: 'Everything (es.exe) + Mapnavigatie',
        description:
          'Detecteert voidtools Everything automatisch voor directe NTFS-zoekresultaten, plus mapnavigatie via het toetsenbord.',
      },
      {
        tag: 'Klembord',
        title: 'Klembordgeschiedenis met voorbeeldpaneel',
        description:
          'Bewaart tekst en screenshots lokaal, slaat wachtwoordmanagers over en plakt met Enter direct terug.',
      },
      {
        tag: 'Workflow',
        title: 'File Buffer & Universele Acties',
        description:
          'Verzamel bestanden met Alt + ↑ en druk op → om te openen, in Verkenner te tonen, een terminal te starten of paden te kopiëren.',
      },
      {
        tag: 'Snippets & Rekenen',
        title: 'Dynamische snippets, rekenmachine & eenheden',
        description:
          'Breid {date}, {time} of {clipboard} uit en reken formules of eenheden direct uit met fend-core.',
      },
      {
        tag: 'Systeem & Thema’s',
        title: 'Systeemcommando’s & native thema’s',
        description:
          'Vergrendelen, slaapstand, gepland afsluiten, prullenbak legen, hot-reload TOML-config en Dark, Light, Nord & Catppuccin.',
      },
    ],
    shortcutsTitle: 'Eén consistente toetsenbordindeling',
    shortcuts: [
      { keys: ['Alt', 'Space'], action: 'Octo overal tonen of verbergen' },
      { keys: ['Win', 'Alt', 'C'], action: 'Klembordgeschiedenis openen' },
      { keys: ['Alt', '1–9'], action: 'Zichtbaar resultaat direct starten' },
      { keys: ['Tab', '→'], action: 'Acties openen of pad aanvullen' },
      { keys: ['Alt', '↑'], action: 'Item toevoegen aan File Buffer' },
      { keys: ['Esc'], action: 'Wissen, stap terug of verbergen' },
    ],
    privacyTitle: 'Geen account. Geen telemetrie. Volledig portable.',
    privacyBody:
      'Een launcher ziet elke app die je opent en alles wat je kopieert. Octo bewaart alle instellingen en geschiedenis uitsluitend lokaal.',
    privacyBullets: [
      'Geen verplicht cloudaccount of maandelijks abonnement',
      'Installatie in %LOCALAPPDATA% zonder administratorrechten',
      'Portable ZIP-editie + SHA256SUMS.txt voor verificatie',
      'Automatische uitsluitingslijst voor wachtwoordmanagers',
    ],
    faqTitle: 'Veelgestelde vragen',
    faqs: [
      {
        q: 'Hoe verschilt Octo van PowerToys Run / Command Palette?',
        a: 'Octo is geschreven in Rust met GPUI (DirectX 11) in plaats van .NET/WinUI. Het mikt op onder 30 MB RAM en onder 30 ms reactietijd zonder geheugenlekken, met ingebouwde klembordgeschiedenis, File Buffer, snippets en Everything.',
      },
      {
        q: 'Werkt Octo als Spotlight- of Alfred-alternatief op Windows 11?',
        a: 'Ja. Octo brengt de snelle toetsenbordergonomie van Alfred en macOS Spotlight native naar Windows 10 en 11.',
      },
      {
        q: 'Heb ik adminrechten of een online account nodig?',
        a: 'Nee. De installer installeert per gebruiker in %LOCALAPPDATA%\\Programs\\Octo zonder UAC, en er is ook een portable ZIP.',
      },
      {
        q: 'Hoe werkt bestandszoeken?',
        a: 'Octo gebruikt automatisch voidtools Everything (es.exe) en valt terug op lokaal scannen als Everything niet is geïnstalleerd.',
      },
    ],
    ctaTitle: 'Haal het maximale uit je Windows-toetsenbord.',
    ctaSubtitle: 'Download het installatiebestand of de portable ZIP via GitHub Releases.',
  },
  comparison: {
    metaTitle: 'Octo vs PowerToys Run, Raycast Windows & Flow Launcher — Vergelijking',
    metaDescription:
      'Objectieve vergelijking van Windows app launchers: Octo (Rust + GPUI) vs PowerToys Command Palette, Raycast voor Windows en Flow Launcher.',
    eyebrow: 'Windows Launcher Vergelijking',
    h1: 'Alfred- & Spotlight-alternatief voor Windows — zonder ballast.',
    subtitle:
      'Zo presteert Octo naast PowerToys Run / Command Palette, Raycast voor Windows en Flow Launcher.',
    tableHeaders: {
      criterion: 'Kenmerk',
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
        raycast: 'Native + Cloudplatform',
        flow: 'C# / WPF',
      },
      {
        criterion: 'RAM in rust',
        octo: '< 30 MB doel',
        powertoys: '100–400+ MB',
        raycast: '150–350+ MB',
        flow: '~80–120 MB',
      },
      {
        criterion: 'Account & Abonnement',
        octo: 'Geen · 100% lokaal',
        powertoys: 'Geen (Microsoft)',
        raycast: 'Account / Pro-abonnement',
        flow: 'Geen · Open Source',
      },
      {
        criterion: 'Portable ZIP / Geen Admin',
        octo: 'Ja (Installer + Portable)',
        powertoys: 'Systeeminstallatie',
        raycast: 'Standaard installer',
        flow: 'Ja',
      },
      {
        criterion: 'Everything-zoekfunctie',
        octo: 'Ingebouwd (es.exe + fallback)',
        powertoys: 'Via community-plugin',
        raycast: 'Eigen indexering',
        flow: 'Ingebouwd',
      },
      {
        criterion: 'Klembord & File Buffer',
        octo: 'Dubbel paneel + Buffer',
        powertoys: 'Aparte Win+V',
        raycast: 'Ingebouwd',
        flow: 'Via plugin',
      },
    ],
    whySwitchTitle: 'Waarom gebruikers overstappen op Octo',
    whySwitchCards: [
      {
        title: 'Van PowerToys Command Palette',
        body: 'Geen trage animaties of oplopend geheugengebruik. Octo blijft licht en tekent direct op de GPU.',
      },
      {
        title: 'Van Raycast voor Windows',
        body: 'Volledig lokaal zonder verplichte login, zonder maandelijks abonnement en met portable ZIP.',
      },
      {
        title: 'Van Flow Launcher',
        body: 'Vloeiende 60/120 Hz GPU-rendering, Alfred-stijl File Buffer en universele acties standaard ingebouwd.',
      },
    ],
    backHome: '← Terug naar Octo overzicht',
  },
  benchmarks: {
    metaTitle: 'Octo Benchmarks & Rust + GPUI Architectuur',
    metaDescription:
      'Prestatiedoelen en architectuur van Octo op Windows: <30 ms reactietijd, <16 ms toetslatentie, <30 MB RAM.',
    eyebrow: 'Engineering & Prestaties',
    h1: 'Gebouwd voor sub-frame latentie op Windows.',
    subtitle:
      'Elke technische keuze in Octo verkleint de milliseconden tussen Alt + Spatie en je actie.',
    targetsTitle: 'Prestatiedoelen',
    metrics: [
      {
        metric: 'Sneltoets-reactie',
        target: '< 30 ms',
        note: 'Verborgen resident venster voorkomt koude opstart.',
      },
      {
        metric: 'Toets tot beeld',
        target: '< 16 ms',
        note: 'Binnen 60 Hz framebudget; generation_id negeert verouderde queries.',
      },
      {
        metric: 'Geheugen in rust',
        target: '< 30 MB',
        note: 'Gecompileerde Rust-binary met DirectX 11 GPUI zonder Chromium of .NET.',
      },
      {
        metric: 'Blokkerende UI-I/O',
        target: '0 ms',
        note: 'Bestandsscans, Everything en register draaien op achtergrondthreads.',
      },
    ],
    architectureTitle: 'Hoe Octo altijd vloeiend blijft',
    architecturePoints: [
      {
        title: 'Strikte UI / Worker-scheiding',
        body: 'De GPUI-renderthread doet nooit synchrone schijf-I/O. Elke toetsaanslag verhoogt generation_id.',
      },
      {
        title: 'DirectX 11 GPU-rendering',
        body: 'Scherpe High-DPI tekst en multi-monitor plaatsing direct op de GPU.',
      },
      {
        title: 'Nucleo Fuzzy + Frecency',
        body: 'Hoge doorvoer nucleo-matcher gecombineerd met lokale frecency-ranking.',
      },
    ],
    reproduceTitle: 'Zelf lokaal bouwen & testen',
    reproduceIntro:
      'Bouw Octo in Release-modus op Windows met Rust (stable-x86_64-pc-windows-msvc) en VS Build Tools:',
    backHome: '← Terug naar Octo overzicht',
  },
  footer: {
    tagline: 'Native Windows app launcher in Rust + GPUI. Snel, toetsenbord-eerst en lokaal.',
    languagesHeading: 'Talen',
    linksHeading: 'Bronnen',
    licenseNote: 'Octo voor Windows 10 & 11 (x64).',
  },
};

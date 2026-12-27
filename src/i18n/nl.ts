import type { Dictionary } from './types';

export const nl: Dictionary = {
  nav: {
    home: 'Overzicht',
    comparison: 'Vergelijk',
    benchmarks: 'Benchmarks',
    download: 'Download',
    github: 'GitHub',
    languageLabel: 'Taal',
  },
  home: {
    metaTitle: 'Flint — Native Windows 11 App Launcher & Quick Look (Rust + GPUI)',
    metaDescription:
      'Razendsnelle Windows launcher in Rust + GPUI met ingebouwde Quick Look, bladwijzers uit 10 browsers, UFFS/Everything zoekfunctie en klembordgeschiedenis. <30 ms, <30 MB RAM, 100% lokaal.',
    eyebrow: 'Windows 10 & 11 · Rust + GPUI · 100% Lokaal',
    h1: 'De native Windows-launcher met ingebouwde Quick Look.',
    subtitle:
      'Opent in <30 ms met minder dan 30 MB RAM, druk op Spatie in Verkenner voor directe preview zonder bestanden te vergrendelen — 100% lokaal, zonder account of abonnement.',
    primaryCta: 'Download via Microsoft Store',
    secondaryCta: 'Vergelijk alternatieven',
    installNote: 'Gratis · Automatische updates via Microsoft Store · Windows 10 & 11 (x64) · Geen telemetrie',
    demoQuery: 'rapport',
    demoHint: 'Alt + Space',
    demoSectionLabel: 'Directe resultaten · Frecency & Quick Look',
    demoItems: [
      { icon: 'QL', name: 'kwartaalrapport.pdf', sub: 'UFFS · Druk op Spatie voor native WinRT Quick Look', badge: 'Space' },
      { icon: 'BM', name: 'GitHub · Flint Releases', sub: 'Edge & Chrome bladwijzers · github.com/IsLand-x/flint-releases', badge: 'Alt+2' },
      { icon: 'CB', name: 'Klembordgeschiedenis (Tekst & screenshots)', sub: 'Win + Alt + C · Dubbel paneel, slaat wachtwoordmanagers over', badge: 'Alt+3' },
      { icon: '=', name: '= 149 EUR in USD', sub: 'Inline rekenmachine · Enter om te kopiëren', badge: 'Alt+4' },
    ],
    demoFooterOpen: 'Openen',
    demoFooterQuickLook: 'Quick Look',
    demoFooterActions: 'Acties',
    statsTitle: 'Gebouwd voor sub-frame snelheid',
    stats: [
      { value: '< 30 ms', label: 'Sneltoets-reactie', detail: 'Resident DirectX 11 GPU-venster' },
      { value: '< 16 ms', label: 'Toets tot beeld', detail: 'Niet-blokkerende worker-architectuur' },
      { value: '< 30 MB', label: 'RAM in rust', detail: 'Geen Electron, geen WebView, geen .NET' },
      { value: '100%', label: 'Lokaal eerst', detail: 'Geen account, geen telemetrie, portable' },
    ],
    featuresTitle: 'Alles wat Windows-gebruikers missen van macOS — native gebouwd',
    featuresSubtitle:
      'Eén gecompileerde Rust-binary die je launcher, Quick Look, klembordbeheer en bladwijzerzoekfunctie vervangt.',
    bento: {
      quicklook: {
        tag: 'Ingebouwde Quick Look · Spatie',
        title: 'Druk op Spatie voor directe preview — ook in Verkenner',
        description:
          'Native macOS-stijl Quick Look zonder extra app: PDF’s (WinRT), Excel/CSV, Word & PowerPoint, Markdown, syntax-code (syntect), afbeeldingen, audio/video, ZIP en mappen — zonder bestanden te vergrendelen.',
      },
      bookmarks: {
        tag: '10 browsers + Slim URL-geheugen',
        title: 'Geünificeerde bladwijzers & tijdelijke URL’s',
        description:
          'Doorzoekt Edge, Chrome, Brave, Firefox, Vivaldi, Opera/GX, Zen, Dia, Ardia en Yandex. Ingetypte domeinen en localhost-URL’s worden onthouden met instelbare vervaltijd.',
      },
      files: {
        tag: 'Drievoudige bestandszoekmotor',
        title: 'UFFS, Everything (es.exe) & lokale fallback',
        description:
          'Ondersteunt Rust NTFS MFT-indexering (UFFS), voidtools Everything en automatische lokale mapscan plus toetsenbordnavigatie.',
      },
      clipboard: {
        tag: 'Dubbel-paneel klembord',
        title: 'Tekst- & screenshotgeschiedenis',
        description:
          'Druk op Win + Alt + C om tekst en screenshots lokaal te bekijken, wachtwoordmanagers uit te sluiten en direct terug te plakken.',
      },
      buffer: {
        tag: 'Alfred-stijl workflow',
        title: 'File Buffer & Universele Acties',
        description:
          'Verzamel meerdere bestanden met Alt + ↑ en druk op → om te openen, in Verkenner te tonen, een terminal te starten of paden te kopiëren.',
      },
      snippetsCalc: {
        tag: 'Snippets, Rekenen & Systeem',
        title: 'Dynamische snippets, rekenmachine & systeemcommando’s',
        description:
          'Breid {date}, {time} en {clipboard} uit, reken formules en eenheden inline uit of activeer vergrendelen, slaapstand en gepland afsluiten.',
      },
      i18nThemes: {
        tag: '6 talen & native thema’s',
        title: 'Europese & Chinese interface standaard ingebouwd',
        description:
          'Engels, Duits, Frans, Spaans en Chinees direct gecompileerd met automatische systeemdetectie plus Dark, Light, Nord en Catppuccin.',
      },
    },
    shortcutsTitle: 'Eén consistente toetsenbordindeling',
    shortcuts: [
      { keys: ['Alt', 'Space'], action: 'Flint overal tonen of verbergen' },
      { keys: ['Space'], action: 'Quick Look in Verkenner of Flint' },
      { keys: ['Win', 'Alt', 'C'], action: 'Klembordgeschiedenis openen' },
      { keys: ['Alt', '1–9'], action: 'Zichtbaar resultaat direct starten' },
      { keys: ['Tab', '→'], action: 'Universele acties of pad aanvullen' },
      { keys: ['Alt', '↑'], action: 'Bestand toevoegen aan File Buffer' },
    ],
    privacyTitle: 'Geen account. Geen telemetrie. Volledig portable.',
    privacyBody:
      'Een launcher ziet elke app, elk bestand en elke kopie. Flint bewaart 100% van je gegevens uitsluitend lokaal op je eigen pc.',
    privacyBullets: [
      'Geen cloudaccount, geen inlogmuur, geen maandelijks abonnement',
      'Installatie in %LOCALAPPDATA%\\Programs\\Flint zonder adminrechten',
      'Zelfstandige Portable ZIP + SHA256SUMS.txt bij elke release',
      'Automatische uitsluitingslijst voor wachtwoordmanagers',
    ],
    faqTitle: 'Veelgestelde vragen',
    faqs: [
      {
        q: 'Hoe verschilt Flint van PowerToys Run en Raycast?',
        a: 'Flint is geschreven in puur Rust + GPUI (DirectX 11), mikt op <30 MB RAM en <30 ms opstart zonder account of abonnement, en bevat standaard Explorer Quick Look (Spatie) en 10-browser bladwijzers.',
      },
      {
        q: 'Werkt Quick Look ook in Windows Verkenner?',
        a: 'Ja. Selecteer een bestand in Verkenner en druk op Spatie voor directe preview van PDF, Office, code, afbeeldingen, media en ZIP zonder vergrendeling.',
      },
      {
        q: 'Welke zoekmotoren voor bestanden worden ondersteund?',
        a: 'UFFS (open-source Rust NTFS MFT), voidtools Everything (es.exe) en automatische lokale mapscan.',
      },
      {
        q: 'Heb ik administratorrechten nodig om Flint te installeren?',
        a: 'Nee. De installer installeert in %LOCALAPPDATA%\\Programs\\Flint zonder UAC, en er is ook een portable ZIP.',
      },
    ],
    ctaTitle: 'Upgrade je Windows-toetsenbord vandaag nog.',
    ctaSubtitle: 'Installeer Flint v0.2.1 via de Microsoft Store voor automatische updates, of kies hieronder voor de portable ZIP.',
  },
  comparison: {
    metaTitle: 'Flint vs Raycast Windows, PowerToys Run & Flow Launcher — Vergelijking',
    metaDescription: 'Objectieve vergelijking van Windows app launchers: Flint (Rust + GPUI) vs Raycast Windows, PowerToys Command Palette en Flow Launcher.',
    eyebrow: 'Windows Launcher Vergelijking',
    h1: 'Raycast- & Alfred-ergonomie voor Windows — native in Rust.',
    subtitle: 'Vergelijk Flint v0.2.1 met PowerToys Run / Command Palette, Raycast voor Windows en Flow Launcher.',
    tableHeaders: { criterion: 'Kenmerk', flint: 'Flint', powertoys: 'PowerToys Run / CmdPal', raycast: 'Raycast Windows', flow: 'Flow Launcher' },
    rows: [
      { criterion: 'Technologie', flint: 'Rust + GPUI (DirectX 11)', powertoys: 'C# / .NET / WinUI', raycast: 'Native + Cloud', flow: 'C# / WPF' },
      { criterion: 'RAM in rust', flint: '< 30 MB', powertoys: '100–400+ MB', raycast: '150–350+ MB', flow: '~80–120 MB' },
      { criterion: 'Quick Look (Spatie)', flint: 'Ingebouwd (PDF, Office, Code)', powertoys: 'Aparte Peek-tool', raycast: 'Geen Verkenner-preview', flow: 'Externe plugin' },
      { criterion: 'Browserbladwijzers', flint: '10 browsers + URL-geschiedenis', powertoys: 'Via plugin', raycast: 'Via extensies', flow: 'Basis Edge/Chrome/Firefox' },
      { criterion: 'Bestandszoekmotor', flint: 'UFFS + Everything + Lokaal', powertoys: 'Windows Search / plugin', raycast: 'Eigen indexering', flow: 'Everything' },
      { criterion: 'Account & Abonnement', flint: 'Geen · 100% lokaal', powertoys: 'Geen (Microsoft)', raycast: 'Account / Pro-abonnement', flow: 'Geen · Open Source' },
      { criterion: 'Portable ZIP / Geen Admin', flint: 'Ja (Installer + Portable)', powertoys: 'Systeeminstallatie', raycast: 'Standaard installer', flow: 'Ja' },
    ],
    whySwitchTitle: 'Waarom gebruikers overstappen op Flint',
    whySwitchCards: [
      { title: 'Van PowerToys Command Palette', body: 'Geen trage animaties of oplopend RAM-gebruik. Flint blijft onder 30 MB met ingebouwde Quick Look.' },
      { title: 'Van Raycast voor Windows', body: '100% lokaal zonder verplichte login, zonder maandelijks abonnement en met portable ZIP.' },
      { title: 'Van Flow Launcher', body: 'Vloeiende 60/120 Hz GPU-rendering, Quick Look voor 10+ formaten en UFFS + Everything.' },
    ],
    backHome: '← Terug naar Flint overzicht',
  },
  benchmarks: {
    metaTitle: 'Flint Benchmarks & Rust + GPUI Architectuur',
    metaDescription: 'Prestatiedoelen en architectuur van Flint op Windows: <30 ms reactietijd, <16 ms toetslatentie, <30 MB RAM.',
    eyebrow: 'Engineering & Prestaties',
    h1: 'Gebouwd voor sub-frame latentie op Windows.',
    subtitle: 'Elke technische keuze in Flint verkleint de milliseconden tussen Alt + Spatie en het gerenderde beeld.',
    targetsTitle: 'Prestatiedoelen',
    metrics: [
      { metric: 'Sneltoets-reactie', target: '< 30 ms', note: 'Verborgen resident GPU-venster voorkomt koude opstart.' },
      { metric: 'Toets tot beeld', target: '< 16 ms', note: 'Binnen 60 Hz budget; generation_id negeert oude queries.' },
      { metric: 'RAM in rust', target: '< 30 MB', note: 'Gecompileerde Rust + DirectX 11 binary zonder Chromium of .NET.' },
      { metric: 'Blokkerende UI-I/O', target: '0 ms', note: 'UFFS, Everything, bladwijzers en Quick Look draaien op achtergrondthreads.' },
    ],
    architectureTitle: 'Hoe Flint altijd vloeiend blijft',
    architecturePoints: [
      { title: 'Strikte UI / Worker-scheiding', body: 'De GPUI-renderthread doet nooit synchrone schijf-I/O. Elke toets verhoogt generation_id.' },
      { title: 'Native WinRT & MediaFoundation', body: 'Quick Look decodeert PDF (Windows.Data.Pdf), spreadsheets (calamine) en code (syntect) zonder lock.' },
      { title: 'Nucleo Fuzzy + Frecency', body: 'Hoge doorvoer nucleo-matcher gecombineerd met lokale frecency-ranking.' },
    ],
    checksumComment: '# Of verifieer de checksum van het installatieprogramma',
    reproduceTitle: 'Zelf lokaal bouwen & testen',
    reproduceIntro: 'Bouw Flint in Release-modus op Windows met Rust (stable-x86_64-pc-windows-msvc) en VS Build Tools:',
    backHome: '← Terug naar Flint overzicht',
  },
  footer: {
    tagline: 'Native Windows app launcher & Quick Look in Rust + GPUI. Snel en 100% lokaal.',
    languagesHeading: 'Talen',
    linksHeading: 'Bronnen',
    githubReleases: 'GitHub-releases', privacy: 'Privacy', license: 'Licentie (EULA)', support: 'Ondersteuning',
    licenseNote: 'Flint v0.2.1 voor Windows 10 & 11 (x64).',
  },
};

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
      'Razendsnelle Windows launcher in Rust + GPUI met Verkenner Quick Look (Spatie), Universele Acties (Win+Alt+\\), bladwijzers uit 10 browsers, UFFS NTFS-zoekfunctie en klembordgeschiedenis. <30 ms, <30 MB RAM, 100% lokaal.',
    eyebrow: 'Windows 10 & 11 · Rust + GPUI · 100% Lokaal',
    h1: 'De native Windows-launcher met ingebouwde Quick Look.',
    subtitle:
      'Opent in <30 ms met minder dan 30 MB RAM: druk op Spatie in Verkenner of op het Bureaublad voor directe preview zonder op zware apps te wachten, en gebruik Win + Alt + \\ direct op geselecteerde tekst of bestanden — 100% lokaal, zonder account.',
    primaryCta: 'Download via Microsoft Store',
    secondaryCta: 'Vergelijk alternatieven',
    installNote: 'Gratis · Automatische updates via Microsoft Store · Windows 10 & 11 (x64) · Geen telemetrie',
    demoQuery: 'rapport',
    demoHint: 'Alt + Space',
    demoSectionLabel: 'Directe resultaten · Frecency & Quick Look',
    demoItems: [
      { icon: 'QL', name: 'kwartaalrapport.pdf', sub: 'UFFS · Druk op Spatie voor directe WinRT Quick Look', badge: 'Space' },
      { icon: 'BM', name: 'GitHub · Flint Releases', sub: 'Edge & Chrome bladwijzers · github.com/IsLand-x/flint-releases', badge: 'Alt+2' },
      { icon: 'CB', name: 'Klembordgeschiedenis (Tekst & screenshots)', sub: 'Win + Alt + C · Dubbel paneel, slaat wachtwoordmanagers over', badge: 'Alt+3' },
      { icon: '=', name: '= (240 * 1,21) / 12', sub: 'Inline rekenmachine · 24.2 · Enter om te kopiëren', badge: 'Alt+4' },
    ],
    demoFooterOpen: 'Openen',
    demoFooterQuickLook: 'Quick Look',
    demoFooterActions: 'Acties',
    statsTitle: 'Gebouwd voor sub-frame snelheid',
    stats: [
      { value: '< 30 ms', label: 'Sneltoets-reactie', detail: 'Resident DirectX 11 GPU-venster' },
      { value: '< 16 ms', label: 'Toets tot beeld', detail: 'Asynchrone worker-architectuur' },
      { value: '< 30 MB', label: 'RAM in rust', detail: 'Geen Electron, geen WebView, geen .NET' },
      { value: '100%', label: 'Lokaal eerst', detail: 'Geen account, geen telemetrie, portable' },
    ],
    featuresTitle: 'Alles wat Windows-gebruikers missen van macOS — native gebouwd',
    featuresSubtitle:
      'Eén gecompileerde Rust-binary die je launcher, Quick Look, Universele Acties, klembordbeheer en bladwijzerzoekfunctie vervangt.',
    bento: {
      quicklook: {
        tag: 'Ingebouwde Quick Look · Spatie',
        title: 'Druk op Spatie in Verkenner of Bureaublad — bespaar 3–5 s opstarttijd',
        description:
          'Wacht niet meer op Acrobat, Excel, Word, Premiere, ZIP-tools of een IDE om snel één bestand te controleren. Druk op Spatie om PDF’s (WinRT), Excel/CSV, Word & PowerPoint, syntax-code (syntect), Markdown, afbeeldingen, audio/video, archieven, mappen en .lnk-snelkoppelingen direct te bekijken — en blader vloeiend met ↑ / ↓ door je bestanden terwijl Quick Look openblijft.',
      },
      bookmarks: {
        tag: '10 browsers + Slim URL-geheugen',
        title: 'Geünificeerde bladwijzers & tijdelijke URL’s',
        description:
          'Doorzoekt Edge, Chrome, Brave, Firefox, Vivaldi, Opera/GX, Zen, Dia, Ardia en Yandex. Ingetypte domeinen en localhost-URL’s worden onthouden met instelbare vervaltijd.',
      },
      files: {
        tag: 'UFFS NTFS MFT + Ingebouwde index',
        title: 'Directe schijfzoekfunctie & interactieve ~ / \\ mapbrowser',
        description:
          'Combineert UFFS (open-source Rust NTFS MFT-engine) met Flints ingebouwde map-indexer zonder configuratie en snelle ~ / \\ padnavigatie — zoek in minder dan een milliseconde over je hele schijf zonder externe GUI-tools te installeren.',
      },
      clipboard: {
        tag: 'Dubbel-paneel klembord',
        title: 'Tekst- & screenshotgeschiedenis',
        description:
          'Druk op Win + Alt + C om tekst en screenshots lokaal te bekijken, wachtwoordmanagers uit te sluiten en met Enter direct terug te plakken.',
      },
      buffer: {
        tag: 'Alfred-stijl batch-workflow',
        title: 'File Buffer & acties in de launcher',
        description:
          'Verzamel meerdere bestanden met Alt + ↑ en druk op → om ze samen te openen, in Verkenner te tonen, een terminal te starten, paden te kopiëren of als admin uit te voeren.',
      },
      snippetsCalc: {
        tag: 'Snippets, Rekenen & Systeem',
        title: 'Dynamische snippets, rekenmachine & systeemcommando’s',
        description:
          'Breid {date}, {time} en {clipboard} uit via ;snip, bereken wetenschappelijke functies, hex/binair en kommagetallen inline of activeer slaapstand, herstart en gepland afsluiten.',
      },
      universalActions: {
        tag: 'Globale selectie-sneltoets · Win + Alt + \\',
        title: 'Universele Acties op geselecteerde tekst & bestanden',
        description:
          'Selecteer tekst in je browser, editor of chat — of klik een bestand aan op het Bureaublad of in Verkenner — en druk op Win + Alt + \\ om direct te handelen: zoeken op Google, GitHub of Wikipedia, URL’s of lokale paden openen, sommen uitrekenen, bekijken met Quick Look, een terminal in die map openen of opgemaakte resultaten kopiëren zonder heen-en-weer gekopieer.',
      },
    },
    shortcutsTitle: 'Eén consistente toetsenbordindeling in heel Windows',
    shortcuts: [
      { keys: ['Alt', 'Space'], action: 'Flint overal tonen of verbergen' },
      { keys: ['Space'], action: 'Quick Look in Verkenner of op het Bureaublad (↑ / ↓ wisselt bestand)' },
      { keys: ['Win', 'Alt', '\\'], action: 'Universele Acties op geselecteerde tekst of Verkenner-bestand vanuit elke app' },
      { keys: ['Win', 'Alt', 'C'], action: 'Dubbel-paneel klembord- & screenshotgeschiedenis openen' },
      { keys: ['Tab', '→'], action: 'Universele Acties in Flint openen of pad aanvullen' },
      { keys: ['Alt', '↑'], action: 'Bestanden toevoegen aan File Buffer voor batch-acties' },
      { keys: [';snip'], action: 'Dynamische snippets uitbreiden ({date}, {time}, {clipboard})' },
      { keys: ['Alt', '1–9'], action: 'Zichtbaar resultaat direct starten' },
    ],
    privacyTitle: 'Geen account. Geen telemetrie. Volledig portable.',
    privacyBody:
      'Een launcher ziet elke app, elk bestand en elke kopie. Flint bewaart 100% van je gegevens uitsluitend lokaal op je eigen pc.',
    privacyBullets: [
      'Geen cloudaccount, geen inlogmuur, geen maandelijks abonnement',
      'Installatie in %LOCALAPPDATA%\\Programs\\Flint zonder adminrechten',
      'Zelfstandige Portable ZIP + SHA256SUMS.txt bij elke release',
      'Automatische venster-uitsluiting voor wachtwoordmanagers',
    ],
    faqTitle: 'Veelgestelde vragen',
    faqs: [
      {
        q: 'Hoe verschilt Flint van PowerToys Run en Raycast?',
        a: 'Flint is geschreven in puur Rust + GPUI (DirectX 11), gebruikt <30 MB RAM en ontwaakt in <30 ms zonder account of abonnement, en bevat standaard Verkenner Quick Look (Spatie), globale Universele Acties (Win + Alt + \\) en bladwijzers uit 10 browsers.',
      },
      {
        q: 'Werkt Quick Look ook direct in Windows Verkenner en op het Bureaublad?',
        a: 'Ja. Selecteer een bestand in Verkenner of op het Bureaublad en druk op Spatie voor directe preview van PDF, Excel/Word/PowerPoint, code met syntax-highlighting, Markdown, afbeeldingen, audio/video, ZIP-archieven en .lnk-snelkoppelingen — zonder 3 tot 5 seconden te wachten op zware apps, terwijl je met ↑ / ↓ direct door je bestanden bladert.',
      },
      {
        q: 'Hoe doorzoekt Flint mijn schijven zonder externe programma’s?',
        a: 'Flint combineert UFFS (open-source Rust NTFS MFT-engine voor sub-milliseconde schijfzoekopdrachten) met een ingebouwde map-indexer zonder configuratie en interactieve ~ / \\ mapnavigatie — zonder extra zoekprogramma’s te installeren.',
      },
      {
        q: 'Heb ik administratorrechten nodig om Flint te installeren?',
        a: 'Nee. De installer installeert in %LOCALAPPDATA%\\Programs\\Flint zonder UAC, en er is ook een portable ZIP.',
      },
    ],
    ctaTitle: 'Upgrade je Windows-toetsenbord vandaag nog.',
    ctaSubtitle: 'Installeer Flint v0.3.0 via de Microsoft Store voor automatische updates, of kies hieronder voor de portable ZIP.',
  },
  comparison: {
    metaTitle: 'Flint vs Raycast Windows, PowerToys Run & Flow Launcher — Vergelijking',
    metaDescription: 'Objectieve vergelijking van Windows app launchers: Flint (Rust + GPUI) vs Raycast Windows, PowerToys Command Palette en Flow Launcher.',
    eyebrow: 'Windows Launcher Vergelijking',
    h1: 'Raycast- & Alfred-ergonomie voor Windows — native in Rust.',
    subtitle: 'Vergelijk Flint v0.3.0 met PowerToys Run / Command Palette, Raycast voor Windows en Flow Launcher op geheugen, Quick Look, Win + Alt + \\ Universele Acties, bladwijzers en privacy.',
    tableHeaders: { criterion: 'Kenmerk', flint: 'Flint', powertoys: 'PowerToys Run / CmdPal', raycast: 'Raycast Windows', flow: 'Flow Launcher' },
    rows: [
      { criterion: 'Technologie', flint: 'Rust + GPUI (DirectX 11)', powertoys: 'C# / .NET / WinUI', raycast: 'Native + Cloud', flow: 'C# / WPF' },
      { criterion: 'RAM in rust', flint: '< 30 MB', powertoys: '100–400+ MB', raycast: '150–350+ MB', flow: '~80–120 MB' },
      { criterion: 'Quick Look (Spatie)', flint: 'Ingebouwd (15+ formaten, ↑/↓ bladeren)', powertoys: 'Aparte Peek-tool', raycast: 'Geen Verkenner-preview', flow: 'Externe plugin' },
      { criterion: 'Universele Acties (Tekst & Bestanden)', flint: 'Globaal Win + Alt + \\ + File Buffer', powertoys: 'Geen globale selectie-sneltoets', raycast: 'Tekstcommando’s (geen File Buffer)', flow: 'Geen globale selectie-sneltoets' },
      { criterion: 'Browserbladwijzers', flint: '10 browsers + URL-geheugen', powertoys: 'Via plugin', raycast: 'Via extensies', flow: 'Basis Edge/Chrome/Firefox' },
      { criterion: 'Bestandszoekmotor', flint: 'UFFS (Rust NTFS MFT) + Ingebouwde index + ~ / \\', powertoys: 'Windows Search / plugin', raycast: 'Eigen indexering', flow: 'Windows-index / externe tool' },
      { criterion: 'Account, Thema’s & Talen', flint: 'Geen account · 6 thema’s · 11 UI-talen', powertoys: 'Geen (Microsoft)', raycast: 'Account / Pro-abonnement', flow: 'Geen · Open Source' },
      { criterion: 'Portable ZIP / Geen Admin', flint: 'Ja (Installer + Portable)', powertoys: 'Systeeminstallatie', raycast: 'Standaard installer', flow: 'Ja' },
    ],
    whySwitchTitle: 'Waarom gebruikers overstappen op Flint',
    whySwitchCards: [
      { title: 'Van PowerToys Command Palette', body: 'Geen trage animaties of 300+ MB RAM-gebruik. Flint blijft onder 30 MB met Quick Look, klembord en Win + Alt + \\ Universele Acties.' },
      { title: 'Van Raycast voor Windows', body: 'Krijg Alfred-stijl Win + Alt + \\ Universele Acties en File Buffer volledig lokaal — zonder verplichte login, zonder abonnement en met portable ZIP.' },
      { title: 'Van Flow Launcher', body: 'Vloeiende 60/120 Hz DirectX 11 GPU-rendering, Spatie Quick Look voor 15+ formaten met ↑/↓ en directe UFFS NTFS MFT-zoekfunctie.' },
    ],
    backHome: '← Terug naar Flint overzicht',
  },
  benchmarks: {
    metaTitle: 'Flint Benchmarks & Rust + GPUI Architectuur',
    metaDescription: 'Prestatiedoelen en architectuur van Flint op Windows: <30 ms reactietijd, <16 ms toetslatentie, <30 MB RAM, directe Quick Look en 0 ms UI-I/O.',
    eyebrow: 'Engineering & Prestaties',
    h1: 'Gebouwd voor sub-frame latentie op Windows.',
    subtitle: 'Elke technische keuze in Flint verkleint de milliseconden tussen Alt + Spatie, Spatie of Win + Alt + \\ en het gerenderde beeld.',
    targetsTitle: 'Prestatiedoelen',
    metrics: [
      { metric: 'Sneltoets-reactie', target: '< 30 ms', note: 'Verborgen resident GPU-venster voorkomt koude opstart.' },
      { metric: 'Toets tot beeld', target: '< 16 ms', note: 'Binnen 60 Hz budget; generation_id negeert oude queries.' },
      { metric: 'RAM in rust', target: '< 30 MB', note: 'Gecompileerde Rust + DirectX 11 binary zonder Chromium of .NET.' },
      { metric: 'Schijf-I/O op UI-thread', target: '0 ms', note: 'UFFS MFT-queries, map-index, bladwijzers en Quick Look draaien op achtergrondthreads.' },
    ],
    architectureTitle: 'Hoe Flint altijd vloeiend blijft',
    architecturePoints: [
      { title: 'Strikte UI / Worker-scheiding', body: 'De GPUI-renderthread doet nooit synchrone schijf-I/O. Elke toets verhoogt generation_id.' },
      { title: 'Directe WinRT & MediaFoundation Quick Look', body: 'Quick Look decodeert PDF (Windows.Data.Pdf), spreadsheets (calamine), media (MediaFoundation) en code (syntect) in milliseconden zonder zware apps op te starten, inclusief live ↑ / ↓ wisselen.' },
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
    licenseNote: 'Flint v0.3.0 voor Windows 10 & 11 (x64).',
  },
};

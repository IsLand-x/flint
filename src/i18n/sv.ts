import type { Dictionary } from './types';

export const sv: Dictionary = {
  nav: {
    home: 'Översikt',
    comparison: 'Jämför',
    benchmarks: 'Prestanda',
    download: 'Ladda ner',
    github: 'GitHub',
    languageLabel: 'Språk',
  },
  home: {
    metaTitle: 'Flint — Snabb programstartare & snabbgranskning (Quick Look) för Windows 11 (Rust + GPUI)',
    metaDescription:
      'Tangentbordsstyrd programstartare för Windows i Rust + GPUI med snabbgranskning i Utforskaren (Mellanslag), universella åtgärder (Win+Alt+\\), bokmärken från 10 webbläsare, UFFS NTFS-sökning och urklippshistorik. <30 ms, <30 MB RAM, 100 % lokalt och ingen telemetri.',
    eyebrow: 'Windows 10 & 11 · Rust + GPUI · 100 % Lokalt',
    h1: 'Den inbyggda programstartaren för Windows med direkt snabbgranskning.',
    subtitle:
      'Vaknar på <30 ms under 30 MB RAM: tryck Mellanslag i Utforskaren eller på Skrivbordet för direkt snabbgranskning av filer utan att vänta på tunga program, och tryck Win + Alt + \\ för att agera på markerad text eller fil — 100 % lokalt, helt utan molnkonto.',
    primaryCta: 'Hämta från Microsoft Store',
    secondaryCta: 'Jämför alternativ',
    installNote: 'Gratis · Automatiska uppdateringar via Microsoft Store · Windows 10 & 11 (x64) · Ingen telemetri',
    demoQuery: 'rapport',
    demoHint: 'Alt + Space',
    demoSectionLabel: 'Direkta träffar · Frecency & snabbgranskning',
    demoItems: [
      { icon: 'QL', name: 'kvartalsrapport.pdf', sub: 'UFFS · Tryck Mellanslag för direkt WinRT-snabbgranskning', badge: 'Space' },
      { icon: 'BM', name: 'GitHub · Flint Releases', sub: 'Vivaldi-, Firefox- & Edge-bokmärken · github.com/IsLand-x/flint-releases', badge: 'Alt+2' },
      { icon: 'CB', name: 'Urklippshistorik (Text & skärmbilder)', sub: 'Win + Alt + C · Dubbelpanel, hoppar över lösenordshanterare', badge: 'Alt+3' },
      { icon: '=', name: '= (240 * 1,25) / 12', sub: 'Inbyggd kalkylator · 25 · Enter kopierar svaret', badge: 'Alt+4' },
    ],
    demoFooterOpen: 'Öppna',
    demoFooterQuickLook: 'Quick Look',
    demoFooterActions: 'Åtgärder',
    statsTitle: 'Konstruerad för svarstider under en bildruta',
    stats: [
      { value: '< 30 ms', label: 'Snabbtangent-väckning', detail: 'Resident DirectX 11 GPU-fönster' },
      { value: '< 16 ms', label: 'Tangent till bildruta', detail: 'Asynkron bakgrundsarkitektur' },
      { value: '< 30 MB', label: 'RAM i viloläge', detail: 'Ingen Electron, ingen WebView, inget .NET' },
      { value: '100 %', label: 'Lokalt först', detail: 'Inget konto, ingen telemetri, portabel' },
    ],
    featuresTitle: 'All macOS-snabbhet som krävande Windows-användare saknar — byggd helt nativt',
    featuresSubtitle:
      'En enda kompilerad Rust-binär som ersätter programstartare, snabbgranskning (Quick Look), universella åtgärder, urklippshistorik och bokmärkessökning.',
    bento: {
      quicklook: {
        tag: 'Inbyggd snabbgranskning · Mellanslag',
        title: 'Tryck Mellanslag i Utforskaren eller på Skrivbordet — slipp 3–5 s programstart',
        description:
          'Sluta vänta på att Acrobat, Excel, Word, Premiere, ZIP-verktyg eller en IDE ska kallstarta bara för att kolla en fil. Tryck Mellanslag för omedelbar snabbgranskning av PDF (WinRT), Excel/CSV, Word & PowerPoint, syntaxmarkerad kod (syntect), Markdown, bilder, ljud/video, arkiv, mappar och .lnk-genvägar — och bläddra direkt vidare med ↑ / ↓ medan förhandsvisningen hålls öppen.',
      },
      bookmarks: {
        tag: '10 webbläsare + Smart URL-minne',
        title: 'Samlade bokmärken & tillfälliga webbadresser',
        description:
          'Sök bokmärken över Edge, Chrome, Brave, Firefox, Vivaldi, Opera/GX, Zen, Dia, Ardia och Yandex. Inskrivna domäner och localhost-adresser sparas tillfälligt med valfri automatisk utgångstid.',
      },
      files: {
        tag: 'UFFS NTFS MFT + Inbyggt mappindex',
        title: 'Omedelbar disksökning & interaktiv ~ / \\ mappbläddrare',
        description:
          'Förenar UFFS (öppen källkod i Rust för NTFS MFT) med Flints förkonfigurerade lokala mappindexerare och snabb ~ / \\ sökvägsnavigering — sök över hela disken på under en millisekund utan att installera externa sökprogram.',
      },
      clipboard: {
        tag: 'Urklipp i dubbelpanel',
        title: 'Text- & skärmbildshistorik',
        description:
          'Tryck Win + Alt + C för att bläddra bland kopierad text och skärmbilder lokalt, automatiskt utesluta lösenordshanterare och klistra in direkt med Enter.',
      },
      buffer: {
        tag: 'Alfred-liknande batchflöde',
        title: 'Filbuffert & snabbåtgärder',
        description:
          'Samla flera filer från olika mappar med Alt + ↑ och tryck → för att öppna alla samtidigt, visa i Utforskaren, öppna en terminal, kopiera sökvägar eller köra som administratör.',
      },
      snippetsCalc: {
        tag: 'Textmallar, Kalkylator & System',
        title: 'Dynamiska platshållare, matte & systemkommandon',
        description:
          'Expandera {date}, {time} och {clipboard} med ;snip, beräkna vetenskaplig matematik, hex/binärt och uttryck med decimalkomma direkt i sökfältet, eller trigga strömsparläge, omstart och schemalagd avstängning.',
      },
      universalActions: {
        tag: 'Global markeringstangent · Win + Alt + \\',
        title: 'Universella åtgärder för markerad text & filer',
        description:
          'Markera valfri text i webbläsaren, kodeditorn eller chatten — eller välj en fil på Skrivbordet eller i Utforskaren — och tryck Win + Alt + \\ för att agera direkt: sök med Ecosia, Qwant, Startpage, DuckDuckGo, Google, GitHub eller Wikipedia, öppna URL:er och lokala sökvägar, beräkna uttryck, öppna snabbgranskning, starta en terminal i mappen eller kopiera formaterade svar utan krångligt klipp-och-klistra.',
      },
    },
    shortcutsTitle: 'En konsekvent kortkommandokarta i hela Windows',
    shortcuts: [
      { keys: ['Alt', 'Space'], action: 'Visa eller dölj Flint var som helst' },
      { keys: ['Space'], action: 'Snabbgranskning (Quick Look) i Utforskaren eller på Skrivbordet (↑ / ↓ byter fil)' },
      { keys: ['Win', 'Alt', '\\'], action: 'Universella åtgärder på markerad text eller fil från valfritt program' },
      { keys: ['Win', 'Alt', 'C'], action: 'Öppna urklipps- och skärmbildshistorik i dubbelpanel' },
      { keys: ['Tab', '→'], action: 'Öppna universella åtgärder i Flint eller komplettera sökväg' },
      { keys: ['Alt', '↑'], action: 'Lägg filer i filbufferten för batchåtgärder' },
      { keys: [';snip'], action: 'Expandera dynamiska textmallar ({date}, {time}, {clipboard})' },
      { keys: ['Alt', '1–9'], action: 'Starta valfri synlig träff direkt' },
    ],
    privacyTitle: 'Inga konton. Ingen telemetri. Helt portabel och GDPR-vänlig.',
    privacyBody:
      'Din programstartare hanterar appar, filer, bokmärken och urklipp varje dag. Flint behåller 100 % av dina inställningar, din urklippshistorik och din Frecency-statistik strikt på din egen dator — med inbyggt stöd för europeiska integritetsvänliga sökmotorer (Ecosia, Qwant, Startpage och DuckDuckGo).',
    privacyBullets: [
      'Inget molnkonto, inget inloggningskrav, ingen månadsprenumeration',
      'Installeras i %LOCALAPPDATA%\\Programs\\Flint utan administratörsrättigheter',
      'Fristående portabel ZIP + SHA256SUMS.txt vid varje utgåva',
      'Automatisk filtrering av lösenordshanterare för tryggt urklipp',
    ],
    faqTitle: 'Vanliga frågor',
    faqs: [
      {
        q: 'Hur skiljer sig Flint från PowerToys Run / Command Palette och Raycast?',
        a: 'Flint är skrivet i ren Rust + GPUI (DirectX 11) med <30 MB RAM i viloläge och <30 ms väckning, helt utan molnkonto eller prenumeration. Direkt ur lådan ingår snabbgranskning med Mellanslag i Utforskaren, globala universella åtgärder (Win + Alt + \\), bokmärkessökning för 10 webbläsare och 11 inbyggda gränssnittsspråk (inklusive svenska).',
      },
      {
        q: 'Fungerar snabbgranskning (Quick Look) direkt i Utforskaren och på Skrivbordet?',
        a: 'Ja. Markera valfri fil i Utforskaren eller på Skrivbordet och tryck Mellanslag för omedelbar förhandsvisning av PDF, Excel/Word/PowerPoint, kod med syntaxmarkering, Markdown, bilder, ljud/video, ZIP-arkiv och .lnk-genvägar — du slipper vänta 3–5 sekunder på tunga program och kan bläddra direkt mellan filer med ↑ / ↓.',
      },
      {
        q: 'Hur söker Flint igenom mina hårddiskar utan tredjepartsverktyg?',
        a: 'Flint kombinerar UFFS (en öppen Rust-motor för NTFS MFT med disksökning under en millisekund) med en inbyggd, förkonfigurerad lokal mappindexerare och interaktiv ~ / \\ mappbläddring — helt utan att du behöver installera externa sökverktyg.',
      },
      {
        q: 'Behöver jag administratörsrättigheter för att installera Flint?',
        a: 'Nej. Installationsfilen installerar per användare under %LOCALAPPDATA%\\Programs\\Flint utan UAC-dialoger, och ett portabelt ZIP-arkiv ingår i varje version.',
      },
    ],
    ctaTitle: 'Snabb, nativ och helt din egen.',
    ctaSubtitle: 'Installera Flint v0.3.0 från Microsoft Store för automatiska uppdateringar, eller hämta den fristående portabla ZIP-filen nedan.',
  },
  comparison: {
    metaTitle: 'Flint vs Raycast Windows, PowerToys Run & Flow Launcher — Jämförelse',
    metaDescription:
      'Objektiv jämförelse av programstartare för Windows: Flint (Rust + GPUI) mot Raycast för Windows, PowerToys Command Palette och Flow Launcher.',
    eyebrow: 'Jämförelse av programstartare för Windows',
    h1: 'Ergonomin från Raycast och Alfred på Windows — nativt i Rust.',
    subtitle:
      'Jämför Flint v0.3.0 med PowerToys Run / Command Palette, Raycast för Windows och Flow Launcher kring minnesbruk, snabbgranskning med Mellanslag, universella åtgärder (Win + Alt + \\), bokmärken och integritet.',
    tableHeaders: {
      criterion: 'Funktion',
      flint: 'Flint',
      powertoys: 'PowerToys Run / CmdPal',
      raycast: 'Raycast Windows',
      flow: 'Flow Launcher',
    },
    rows: [
      {
        criterion: 'Teknikstack',
        flint: 'Rust + GPUI (DirectX 11)',
        powertoys: 'C# / .NET / WinUI',
        raycast: 'Nativ + Molnplattform',
        flow: 'C# / WPF',
      },
      {
        criterion: 'RAM-mål i viloläge',
        flint: '< 30 MB',
        powertoys: '100–400+ MB',
        raycast: '150–350+ MB',
        flow: '~80–120 MB',
      },
      {
        criterion: 'Snabbgranskning (Mellanslag)',
        flint: 'Inbyggd (15+ format, ↑/↓ direktbyte)',
        powertoys: 'Separat Peek-verktyg',
        raycast: 'Saknas i Utforskaren',
        flow: 'Via tredjepartsplugin',
      },
      {
        criterion: 'Universella åtgärder (Text & filer)',
        flint: 'Globalt Win + Alt + \\ + Filbuffert',
        powertoys: 'Ingen global markeringstangent',
        raycast: 'Textkommandon (ingen filbuffert)',
        flow: 'Ingen global markeringstangent',
      },
      {
        criterion: 'Webbläsarbokmärken',
        flint: '10 webbläsare + URL-minne',
        powertoys: 'Via plugin',
        raycast: 'Via tillägg',
        flow: 'Grundläggande Edge/Chrome/Firefox',
      },
      {
        criterion: 'Filsökmotor',
        flint: 'UFFS (Rust NTFS MFT) + Mappindex + ~ / \\',
        powertoys: 'Windows Search / plugin',
        raycast: 'Egen indexering',
        flow: 'Windows-index / externt verktyg',
      },
      {
        criterion: 'Konto, teman & språk',
        flint: 'Inget konto · 6 teman · 11 inbyggda språk',
        powertoys: 'Inget konto (Microsoft)',
        raycast: 'Konto / Pro-prenumeration',
        flow: 'Inget konto · Öppen källkod',
      },
      {
        criterion: 'Portabel ZIP / Utan Admin',
        flint: 'Ja (Installerare + Portabel)',
        powertoys: 'Systemomfattande installation',
        raycast: 'Standardinstallerare',
        flow: 'Ja',
      },
    ],
    whySwitchTitle: 'Varför avancerade användare byter till Flint',
    whySwitchCards: [
      {
        title: 'Från PowerToys Command Palette',
        body: 'Slipp sega animationer och 300+ MB minnesläckage. Flint håller sig under 30 MB på DirectX 11 och samlar snabbgranskning i Utforskaren, urklippshistorik och universella åtgärder via Win + Alt + \\.',
      },
      {
        title: 'Från Raycast för Windows',
        body: 'Få universella åtgärder i Alfred-klass (Win + Alt + \\) och filbuffert samtidigt som varje sökning, bokmärke och urklipp stannar 100 % lokalt — utan inloggningskrav, utan prenumeration och som portabel ZIP.',
      },
      {
        title: 'Från Flow Launcher',
        body: 'Uppgradera till mjuk 60/120 Hz DirectX 11 GPU-rendering, inbyggd snabbgranskning med Mellanslag för 15+ format med ↑/↓-bläddring och blixtsnabb UFFS NTFS MFT-disksökning direkt ur lådan.',
      },
    ],
    backHome: '← Tillbaka till Flint-översikten',
  },
  benchmarks: {
    metaTitle: 'Flint Prestandamål & Rust + GPUI-arkitektur',
    metaDescription:
      'Arkitektur och prestandamål för Flint på Windows: <30 ms väckning, <16 ms tangent-till-bildruta, <30 MB RAM i viloläge, omedelbar snabbgranskning och 0 ms disk-I/O på UI-tråden.',
    eyebrow: 'Teknik & Prestanda',
    h1: 'Byggt för latens under en bildruta på Windows.',
    subtitle:
      'Varje arkitekturval i Flint minimerar millisekunderna mellan att du trycker Alt + Mellanslag, Mellanslag eller Win + Alt + \\ och att den färdiga bildrutan visas.',
    targetsTitle: 'Tekniska prestandamål',
    metrics: [
      {
        metric: 'Snabbtangent-väckning',
        target: '< 30 ms',
        note: 'Dolt resident GPUI-fönster eliminerar kallstart av processen.',
      },
      {
        metric: 'Tangent till bildruta',
        target: '< 16 ms',
        note: 'Rymmer 60 Hz-budgeten; generation_id kastar föråldrade sökningar direkt.',
      },
      {
        metric: 'Resident minne i viloläge',
        target: '< 30 MB',
        note: 'Kompilerad Rust + DirectX 11-binär — helt utan Chromium- eller .NET-overhead.',
      },
      {
        metric: 'Disk-I/O på UI-tråden',
        target: '0 ms',
        note: 'UFFS MFT-sökningar, lokalt mappindex, bokmärkesläsning och snabbgranskning körs helt utanför UI-tråden.',
      },
    ],
    architectureTitle: 'Så behåller Flint farten under belastning',
    architecturePoints: [
      {
        title: 'Strikt isolering mellan UI och Workers',
        body: 'GPUI-renderingstråden utför aldrig synkron disk-I/O eller blockerande anrop. Varje tangenttryckning räknar upp ett generation_id som avbryter inaktuella frågor.',
      },
      {
        title: 'Direkt WinRT- & MediaFoundation-snabbgranskning',
        body: 'Quick Look avkodar PDF via Windows.Data.Pdf, kalkylblad via calamine, media via MediaFoundation och kod via syntect direkt i processen — förhandsvisning på millisekunder i stället för 3–5 sekunders väntan på tunga appar, med direkt ↑ / ↓-filbyte.',
      },
      {
        title: 'Nucleo Fuzzy-matchning + Frecency',
        body: 'Kombinerar Helix högpresterande nucleo-matcher med lokalt sparad, tidsviktad Frecency-rankning över appar, filer, bokmärken och kommandon.',
      },
    ],
    checksumComment: '# Eller verifiera kontrollsumman (SHA-256) för installeraren',
    reproduceTitle: 'Bygg och verifiera lokalt',
    reproduceIntro:
      'Kompilera en release-binär av Flint på Windows med Rust (stable-x86_64-pc-windows-msvc) och VS Build Tools:',
    backHome: '← Tillbaka till Flint-översikten',
  },
  footer: {
    tagline: 'Nativ programstartare & snabbgranskning (Quick Look) för Windows byggd i Rust + GPUI. Snabb, tangentbordsstyrd och 100 % lokal.',
    languagesHeading: 'Språk',
    linksHeading: 'Resurser',
    githubReleases: 'GitHub Releases',
    privacy: 'Integritet',
    license: 'Licens (EULA)',
    support: 'Support',
    licenseNote: 'Flint v0.3.0 för Windows 10 & 11 (x64).',
  },
};

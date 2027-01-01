import type { Dictionary } from './types';

export const pl: Dictionary = {
  nav: {
    home: 'Przegląd',
    comparison: 'Porównanie',
    benchmarks: 'Wydajność',
    download: 'Pobierz',
    github: 'GitHub',
    languageLabel: 'Język',
  },
  home: {
    metaTitle: 'Flint — Natywny launcher aplikacji i Quick Look dla Windows 11 (Rust + GPUI)',
    metaDescription:
      'Natywny launcher dla Windows w Rust + GPUI z podglądem Quick Look (Spacja), Uniwersalnymi Akcjami (Win+Alt+\\), zakładkami z 10 przeglądarek, wyszukiwaniem NTFS UFFS i historią schowka. <30 ms, <30 MB RAM, w 100% lokalny.',
    eyebrow: 'Windows 10 i 11 · Rust + GPUI · 100% Lokalnie',
    h1: 'Natywny launcher dla Windows z wbudowanym Quick Look.',
    subtitle:
      'Wybudza się w <30 ms przy <30 MB RAM: naciśnij Spację w Eksploratorze lub na Pulpicie, aby natychmiast podejrzeć plik bez czekania na ciężkie aplikacje, i użyj Win + Alt + \\ na dowolnym zaznaczonym tekście lub pliku — w 100% lokalnie, bez konta.',
    primaryCta: 'Pobierz z Microsoft Store',
    secondaryCta: 'Porównaj alternatywy',
    installNote: 'Darmowy · Automatyczne aktualizacje przez Microsoft Store · Windows 10 i 11 (x64) · Zero telemetrii',
    demoQuery: 'raport',
    demoHint: 'Alt + Space',
    demoSectionLabel: 'Natychmiastowe wyniki · Frecency i Quick Look',
    demoItems: [
      { icon: 'QL', name: 'raport-kwartalny.pdf', sub: 'UFFS · Naciśnij Spację dla błyskawicznego WinRT Quick Look', badge: 'Space' },
      { icon: 'BM', name: 'GitHub · Flint Releases', sub: 'Zakładki Edge i Chrome · github.com/IsLand-x/flint-releases', badge: 'Alt+2' },
      { icon: 'CB', name: 'Historia schowka (Tekst i zrzuty ekranu)', sub: 'Win + Alt + C · Dwupanelowy podgląd, pomija menedżery haseł', badge: 'Alt+3' },
      { icon: '=', name: '= (240 * 1,23) / 12', sub: 'Kalkulator inline · 24.6 · Enter kopiuje wynik', badge: 'Alt+4' },
    ],
    demoFooterOpen: 'Otwórz',
    demoFooterQuickLook: 'Quick Look',
    demoFooterActions: 'Akcje',
    statsTitle: 'Zaprojektowany pod szybkość poniżej jednej klatki',
    stats: [
      { value: '< 30 ms', label: 'Wybudzanie skrótem', detail: 'Rezydentne okno GPU DirectX 11' },
      { value: '< 16 ms', label: 'Klawisz do klatki', detail: 'Asynchroniczna architektura wątków' },
      { value: '< 30 MB', label: 'RAM w spoczynku', detail: 'Bez Electrona, WebView i .NET' },
      { value: '100%', label: 'W pełni lokalny', detail: 'Bez konta, bez telemetrii, portable' },
    ],
    featuresTitle: 'Wszystko, czego brakuje z macOS na Windows — natywnie',
    featuresSubtitle:
      'Jeden skompilowany plik Rust łączący launcher, Quick Look, Uniwersalne Akcje, historię schowka i wyszukiwanie zakładek.',
    bento: {
      quicklook: {
        tag: 'Wbudowany Quick Look · Spacja',
        title: 'Naciśnij Spację w Eksploratorze lub na Pulpicie — bez 3–5 s czekania na ciężkie programy',
        description:
          'Koniec z czekaniem na start Acrobata, Excela, Worda, Premiere, narzędzi ZIP czy IDE tylko po to, by sprawdzić jeden plik. Spacja natychmiast pokazuje PDF (WinRT), Excel/CSV, Word i PowerPoint, podświetlany kod (syntect), Markdown, obrazy, audio/wideo, archiwa, foldery oraz skróty .lnk — a strzałki ↑ / ↓ płynnie przełączają kolejne pliki bez zamykania podglądu.',
      },
      bookmarks: {
        tag: '10 przeglądarek + Pamięć URL',
        title: 'Wspólne zakładki i tymczasowa historia URL',
        description:
          'Przeszukuje Edge, Chrome, Brave, Firefox, Vivaldi, Opera/GX, Zen, Dia, Ardia i Yandex. Wpisane domeny i localhost są zapamiętywane z konfigurowalnym czasem wygasania.',
      },
      files: {
        tag: 'UFFS NTFS MFT + Wbudowany indeks',
        title: 'Błyskawiczne wyszukiwanie na dysku i nawigacja ~ / \\',
        description:
          'Łączy silnik UFFS (open-source Rust NTFS MFT) z bezobsługowym lokalnym indeksem folderów Flint oraz interaktywną przeglądarką ścieżek ~ i \\ — wyszukiwanie na całym dysku poniżej milisekundy bez instalowania zewnętrznych programów.',
      },
      clipboard: {
        tag: 'Dwupanelowy schowek',
        title: 'Historia tekstu i zrzutów ekranu',
        description:
          'Naciśnij Win + Alt + C, aby lokalnie przeglądać tekst i zrzuty, pomijać menedżery haseł i wklejać bezpośrednio klawiszem Enter.',
      },
      buffer: {
        tag: 'Workflow wsadowy w stylu Alfreda',
        title: 'Bufor plików i akcje w launcherze',
        description:
          'Zbieraj wiele plików skrótem Alt + ↑, a potem naciśnij → aby otworzyć je razem, pokazać w Eksploratorze, uruchomić terminal, skopiować ścieżki lub uruchomić jako administrator.',
      },
      snippetsCalc: {
        tag: 'Snippety, Kalkulator i System',
        title: 'Dynamiczne wstawki, obliczenia i komendy',
        description:
          'Rozwijaj {date}, {time} i {clipboard} przez ;snip, obliczaj funkcje naukowe, hex/binarne i wyrażenia z przecinkiem dziesiętnym w locie lub uruchamiaj uśpienie, restart i planowane wyłączanie.',
      },
      universalActions: {
        tag: 'Globalny skrót zaznaczenia · Win + Alt + \\',
        title: 'Uniwersalne Akcje na zaznaczonym tekście i plikach',
        description:
          'Zaznacz dowolny tekst w przeglądarce, edytorze lub czacie — albo wybierz plik na Pulpicie czy w Eksploratorze — i naciśnij Win + Alt + \\, aby działać od razu: szukaj w Google, GitHub lub Wikipedii, otwieraj adresy URL i ścieżki lokalne, obliczaj wyrażenia matematyczne, włącz Quick Look, otwórz terminal w tym folderze lub skopiuj wynik bez ręcznego kopiuj-wklej.',
      },
    },
    shortcutsTitle: 'Jeden spójny zestaw skrótów w całym Windows',
    shortcuts: [
      { keys: ['Alt', 'Space'], action: 'Pokaż lub ukryj Flint wszędzie' },
      { keys: ['Space'], action: 'Quick Look w Eksploratorze lub na Pulpicie (↑ / ↓ zmienia plik)' },
      { keys: ['Win', 'Alt', '\\'], action: 'Uniwersalne Akcje dla zaznaczonego tekstu lub pliku z dowolnej aplikacji' },
      { keys: ['Win', 'Alt', 'C'], action: 'Otwórz dwupanelową historię schowka i zrzutów' },
      { keys: ['Tab', '→'], action: 'Uniwersalne Akcje w Flint lub uzupełnienie ścieżki' },
      { keys: ['Alt', '↑'], action: 'Dodaj pliki do bufora (File Buffer) do operacji zbiorczych' },
      { keys: [';snip'], action: 'Rozwiń dynamiczne snippety ({date}, {time}, {clipboard})' },
      { keys: ['Alt', '1–9'], action: 'Uruchom widoczny wynik od razu' },
    ],
    privacyTitle: 'Bez konta. Bez telemetrii. W pełni przenośny.',
    privacyBody:
      'Launcher widzi Twoje aplikacje, pliki, zakładki i schowek. Flint trzyma 100% danych wyłącznie lokalnie na Twoim komputerze.',
    privacyBullets: [
      'Bez konta w chmurze, bez logowania i bez miesięcznego abonamentu',
      'Instalacja w %LOCALAPPDATA%\\Programs\\Flint bez uprawnień admina',
      'Samodzielny Portable ZIP + SHA256SUMS.txt w każdym wydaniu',
      'Automatyczne wykluczanie okien menedżerów haseł',
    ],
    faqTitle: 'Najczęstsze pytania',
    faqs: [
      {
        q: 'Czym Flint różni się od PowerToys Run i Raycast?',
        a: 'Flint powstał w czystym Rust + GPUI (DirectX 11), zużywa <30 MB RAM i wybudza się w <30 ms bez konta i subskrypcji, a od razu po instalacji oferuje Quick Look pod Spacją, globalne Uniwersalne Akcje (Win + Alt + \\) oraz zakładki z 10 przeglądarek.',
      },
      {
        q: 'Czy Quick Look działa bezpośrednio w Eksploratorze Windows i na Pulpicie?',
        a: 'Tak. Zaznacz plik w Eksploratorze lub na Pulpicie i naciśnij Spację, aby od razu podejrzeć PDF, Excel/Word/PowerPoint, kod z podświetlaniem składni, Markdown, obrazy, audio/wideo, archiwa ZIP oraz skróty .lnk — bez czekania 3–5 sekund na uruchomienie ciężkich programów i z płynnym przełączaniem plików klawiszami ↑ / ↓.',
      },
      {
        q: 'Jak Flint przeszukuje dyski bez zewnętrznych narzędzi?',
        a: 'Flint łączy UFFS (open-source’owy silnik Rust NTFS MFT do wyszukiwania na całym dysku poniżej milisekundy) z wbudowanym, bezkonfiguracyjnym indekserem folderów oraz interaktywną nawigacją ~ / \\ — bez konieczności instalowania dodatkowych aplikacji.',
      },
      {
        q: 'Czy potrzebuję uprawnień administratora do instalacji Flint?',
        a: 'Nie. Instaluje się w %LOCALAPPDATA%\\Programs\\Flint bez UAC, dostępny jest też Portable ZIP.',
      },
    ],
    ctaTitle: 'Ulepsz swoją klawiaturę w Windows już dziś.',
    ctaSubtitle: 'Zainstaluj Flint v0.3.0 z Microsoft Store z automatycznymi aktualizacjami lub pobierz Portable ZIP poniżej.',
  },
  comparison: {
    metaTitle: 'Flint vs Raycast Windows, PowerToys Run i Flow Launcher — Porównanie',
    metaDescription: 'Rzeczowe porównanie launcherów dla Windows: Flint (Rust + GPUI) vs Raycast Windows, PowerToys Command Palette i Flow Launcher.',
    eyebrow: 'Porównanie launcherów Windows',
    h1: 'Ergonomia Raycasta i Alfreda w Windows — natywnie w Rust.',
    subtitle: 'Porównaj Flint v0.3.0 z PowerToys Run / Command Palette, Raycast dla Windows i Flow Launcher pod kątem pamięci, Quick Look, Uniwersalnych Akcji Win + Alt + \\, zakładek i prywatności.',
    tableHeaders: { criterion: 'Kryterium', flint: 'Flint', powertoys: 'PowerToys Run / CmdPal', raycast: 'Raycast Windows', flow: 'Flow Launcher' },
    rows: [
      { criterion: 'Technologia', flint: 'Rust + GPUI (DirectX 11)', powertoys: 'C# / .NET / WinUI', raycast: 'Natywny + Cloud', flow: 'C# / WPF' },
      { criterion: 'RAM w spoczynku', flint: '< 30 MB', powertoys: '100–400+ MB', raycast: '150–350+ MB', flow: '~80–120 MB' },
      { criterion: 'Quick Look (Spacja)', flint: 'Wbudowany (15+ formatów, przełączanie ↑/↓)', powertoys: 'Osobne narzędzie Peek', raycast: 'Brak w Eksploratorze', flow: 'Wtyczka zewnętrzna' },
      { criterion: 'Uniwersalne Akcje (Tekst i Pliki)', flint: 'Globalny Win + Alt + \\ + Bufor plików', powertoys: 'Brak globalnego skrótu zaznaczenia', raycast: 'Komendy tekstu (brak bufora plików)', flow: 'Brak globalnego skrótu zaznaczenia' },
      { criterion: 'Zakładki przeglądarek', flint: '10 przeglądarek + pamięć URL', powertoys: 'Przez wtyczkę', raycast: 'Przez rozszerzenia', flow: 'Podstawowe Edge/Chrome/Firefox' },
      { criterion: 'Wyszukiwanie plików', flint: 'UFFS (Rust NTFS MFT) + Wbudowany indeks + ~ / \\', powertoys: 'Windows Search / wtyczka', raycast: 'Własne indeksowanie', flow: 'Indeks Windows / zewnętrzne narzędzie' },
      { criterion: 'Konto, motywy i języki', flint: 'Bez konta · 6 motywów · 11 języków UI', powertoys: 'Brak (Microsoft)', raycast: 'Konto / Plan Pro', flow: 'Brak · Open Source' },
      { criterion: 'Portable ZIP / Bez Admina', flint: 'Tak (Instalator + Portable)', powertoys: 'Instalacja systemowa', raycast: 'Standardowy instalator', flow: 'Tak' },
    ],
    whySwitchTitle: 'Dlaczego użytkownicy wybierają Flint',
    whySwitchCards: [
      { title: 'Z PowerToys Command Palette', body: 'Bez ociężałych animacji i 300+ MB RAM. Flint zostaje poniżej 30 MB z wbudowanym Quick Look, schowkiem i akcjami Win + Alt + \\.' },
      { title: 'Z Raycast dla Windows', body: 'Uniwersalne Akcje Win + Alt + \\ i Bufor plików rodem z Alfreda w 100% lokalnie — bez logowania, bez abonamentu i z wersją Portable ZIP.' },
      { title: 'Z Flow Launcher', body: 'Płynność GPU DirectX 11 60/120 Hz, Quick Look pod Spacją dla 15+ formatów z ↑/↓ i bezobsługowe wyszukiwanie dyskowe UFFS NTFS MFT.' },
    ],
    backHome: '← Powrót do przeglądu Flint',
  },
  benchmarks: {
    metaTitle: 'Wydajność Flint i architektura Rust + GPUI',
    metaDescription: 'Cele wydajnościowe i architektura Flint dla Windows: <30 ms wybudzania, <16 ms klawisz, <30 MB RAM, błyskawiczny Quick Look i 0 ms I/O w wątku UI.',
    eyebrow: 'Inżynieria i Wydajność',
    h1: 'Zbudowany pod opóźnienie poniżej jednej klatki.',
    subtitle: 'Każda decyzja architektoniczna w Flint skraca czas między Alt + Spacja, Spacją lub Win + Alt + \\ a gotową klatką.',
    targetsTitle: 'Cele wydajnościowe',
    metrics: [
      { metric: 'Czas wybudzania', target: '< 30 ms', note: 'Rezydentne okno GPU eliminuje zimny start.' },
      { metric: 'Klawisz do klatki', target: '< 16 ms', note: 'Budżet 60 Hz; generation_id odrzuca stare zapytania.' },
      { metric: 'RAM w spoczynku', target: '< 30 MB', note: 'Natywny plik Rust + DirectX 11 bez Chromium i .NET.' },
      { metric: 'I/O dysku na wątku UI', target: '0 ms', note: 'Zapytania UFFS MFT, indeks folderów, zakładki i Quick Look działają w tle.' },
    ],
    architectureTitle: 'Jak Flint utrzymuje płynność pod obciążeniem',
    architecturePoints: [
      { title: 'Ścisła izolacja UI / Workerów', body: 'Wątek GPUI nigdy nie wykonuje synchronicznego I/O dysku. Każdy klawisz zwiększa generation_id.' },
      { title: 'Bezpośrednie dekodowanie WinRT i MediaFoundation', body: 'Quick Look renderuje PDF (Windows.Data.Pdf), arkusze (calamine), multimedia (MediaFoundation) i kod (syntect) w milisekundach bez uruchamiania ciężkich aplikacji, śledząc zmianę wyboru ↑ / ↓ na żywo.' },
      { title: 'Nucleo Fuzzy + Frecency', body: 'Szybki matcher nucleo połączony z lokalnym rankingiem Frecency.' },
    ],
    checksumComment: '# Możesz też zweryfikować sumę kontrolną instalatora',
    reproduceTitle: 'Zbuduj i zweryfikuj lokalnie',
    reproduceIntro: 'Skompiluj Flint w trybie Release na Windows za pomocą Rust (stable-x86_64-pc-windows-msvc) i VS Build Tools:',
    backHome: '← Powrót do przeglądu Flint',
  },
  footer: {
    tagline: 'Natywny launcher aplikacji i Quick Look dla Windows w Rust + GPUI. Szybki i w 100% lokalny.',
    languagesHeading: 'Języki',
    linksHeading: 'Zasoby',
    githubReleases: 'Wydania GitHub', privacy: 'Prywatność', license: 'Licencja (EULA)', support: 'Pomoc',
    licenseNote: 'Flint v0.3.0 dla Windows 10 i 11 (x64).',
  },
};

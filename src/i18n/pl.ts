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
      'Natywny launcher dla Windows w Rust + GPUI z wbudowanym Quick Look, zakładkami z 10 przeglądarek, wyszukiwaniem UFFS/Everything i historią schowka. <30 ms, <30 MB RAM, w 100% lokalny.',
    eyebrow: 'Windows 10 i 11 · Rust + GPUI · 100% Lokalnie',
    h1: 'Natywny launcher dla Windows z wbudowanym Quick Look.',
    subtitle:
      'Wybudza się w <30 ms przy <30 MB RAM, Spacja w Eksploratorze daje podgląd pliku bez jego blokowania — w 100% lokalnie, bez konta i subskrypcji.',
    primaryCta: 'Pobierz z Microsoft Store',
    secondaryCta: 'Porównaj alternatywy',
    installNote: 'Darmowy · Automatyczne aktualizacje przez Microsoft Store · Windows 10 i 11 (x64) · Zero telemetrii',
    demoQuery: 'raport',
    demoHint: 'Alt + Space',
    demoSectionLabel: 'Natychmiastowe wyniki · Frecency i Quick Look',
    demoItems: [
      { icon: 'QL', name: 'raport-kwartalny.pdf', sub: 'UFFS · Naciśnij Spację dla natywnego WinRT Quick Look', badge: 'Space' },
      { icon: 'BM', name: 'GitHub · Flint Releases', sub: 'Zakładki Edge i Chrome · github.com/IsLand-x/flint-releases', badge: 'Alt+2' },
      { icon: 'CB', name: 'Historia schowka (Tekst i zrzuty ekranu)', sub: 'Win + Alt + C · Dwupanelowy podgląd, pomija menedżery haseł', badge: 'Alt+3' },
      { icon: '=', name: '= 149 EUR in PLN', sub: 'Kalkulator inline · Enter kopiuje wynik', badge: 'Alt+4' },
    ],
    demoFooterOpen: 'Otwórz',
    demoFooterQuickLook: 'Quick Look',
    demoFooterActions: 'Akcje',
    statsTitle: 'Zaprojektowany pod szybkość poniżej jednej klatki',
    stats: [
      { value: '< 30 ms', label: 'Wybudzanie skrótem', detail: 'Rezydentne okno GPU DirectX 11' },
      { value: '< 16 ms', label: 'Klawisz do klatki', detail: 'Nieblokująca architektura wątków' },
      { value: '< 30 MB', label: 'RAM w spoczynku', detail: 'Bez Electrona, WebView i .NET' },
      { value: '100%', label: 'W pełni lokalny', detail: 'Bez konta, bez telemetrii, portable' },
    ],
    featuresTitle: 'Wszystko, czego brakuje z macOS na Windows — natywnie',
    featuresSubtitle:
      'Jeden skompilowany plik Rust łączący launcher, Quick Look, historię schowka i wyszukiwanie zakładek.',
    bento: {
      quicklook: {
        tag: 'Wbudowany Quick Look · Spacja',
        title: 'Naciśnij Spację, aby podejrzeć plik — prosto w Eksploratorze',
        description:
          'Quick Look w stylu macOS bez osobnych aplikacji: PDF (WinRT), Excel/CSV, Word i PowerPoint, Markdown, podświetlany kod (syntect), obrazy, audio/wideo, archiwa ZIP i foldery — bez blokowania plików.',
      },
      bookmarks: {
        tag: '10 przeglądarek + Pamięć URL',
        title: 'Wspólne zakładki i tymczasowa historia URL',
        description:
          'Przeszukuje Edge, Chrome, Brave, Firefox, Vivaldi, Opera/GX, Zen, Dia, Ardia i Yandex. Wpisane domeny i localhost są zapamiętywane z konfigurowalnym czasem wygasania.',
      },
      files: {
        tag: 'Potrójny silnik plików',
        title: 'UFFS, Everything (es.exe) i lokalny fallback',
        description:
          'Obsługuje indeksowanie Rust NTFS MFT (UFFS), voidtools Everything oraz automatyczne skanowanie lokalne, plus nawigację po folderach klawiaturą.',
      },
      clipboard: {
        tag: 'Dwupanelowy schowek',
        title: 'Historia tekstu i zrzutów ekranu',
        description:
          'Naciśnij Win + Alt + C, aby lokalnie przeglądać tekst i zrzuty, pomijać menedżery haseł i wklejać klawiszem Enter.',
      },
      buffer: {
        tag: 'Workflow w stylu Alfreda',
        title: 'Bufor plików i Uniwersalne Akcje',
        description:
          'Dodawaj wiele plików skrótem Alt + ↑, a potem naciśnij → aby otworzyć, pokazać w Eksploratorze, uruchomić terminal lub skopiować ścieżki.',
      },
      snippetsCalc: {
        tag: 'Snippety, Kalkulator i System',
        title: 'Dynamiczne wstawki, obliczenia i komendy',
        description:
          'Rozwijaj {date}, {time} i {clipboard}, licz wyrażenia i jednostki w locie lub uruchamiaj blokowanie, uśpienie i planowane wyłączanie.',
      },
      i18nThemes: {
        tag: '6 języków i natywne motywy',
        title: 'Europejski i chiński interfejs od razu po instalacji',
        description:
          'Angielski, niemiecki, francuski, hiszpański i chiński wbudowane w plik binarny z automatycznym wykrywaniem systemu + Dark, Light, Nord i Catppuccin.',
      },
    },
    shortcutsTitle: 'Jeden spójny zestaw skrótów',
    shortcuts: [
      { keys: ['Alt', 'Space'], action: 'Pokaż lub ukryj Flint wszędzie' },
      { keys: ['Space'], action: 'Quick Look w Eksploratorze lub Flint' },
      { keys: ['Win', 'Alt', 'C'], action: 'Otwórz historię schowka' },
      { keys: ['Alt', '1–9'], action: 'Uruchom widoczny wynik od razu' },
      { keys: ['Tab', '→'], action: 'Uniwersalne akcje lub uzupełnienie ścieżki' },
      { keys: ['Alt', '↑'], action: 'Dodaj plik do bufora' },
    ],
    privacyTitle: 'Bez konta. Bez telemetrii. W pełni przenośny.',
    privacyBody:
      'Launcher widzi Twoje aplikacje, pliki, zakładki i schowek. Flint trzyma 100% danych wyłącznie lokalnie na Twoim komputerze.',
    privacyBullets: [
      'Bez konta w chmurze, bez logowania i bez miesięcznego abonamentu',
      'Instalacja w %LOCALAPPDATA%\\Programs\\Flint bez uprawnień admina',
      'Samodzielny Portable ZIP + SHA256SUMS.txt w każdym wydaniu',
      'Automatyczna lista wykluczeń dla menedżerów haseł',
    ],
    faqTitle: 'Najczęstsze pytania',
    faqs: [
      {
        q: 'Czym Flint różni się od PowerToys Run i Raycast?',
        a: 'Flint powstał w czystym Rust + GPUI (DirectX 11), celuje w <30 MB RAM i <30 ms bez konta i subskrypcji, a do tego zawiera wbudowany Quick Look (Spacja) i zakładki z 10 przeglądarek.',
      },
      {
        q: 'Czy Quick Look działa także w Eksploratorze plików Windows?',
        a: 'Tak. Zaznacz plik w Eksploratorze i naciśnij Spację, aby podejrzeć PDF, Office, kod, obrazy, wideo i ZIP bez blokowania pliku.',
      },
      {
        q: 'Jakie silniki wyszukiwania plików obsługuje Flint?',
        a: 'UFFS (open-source Rust NTFS MFT), voidtools Everything (es.exe) oraz automatyczne skanowanie lokalnych folderów.',
      },
      {
        q: 'Czy potrzebuję uprawnień administratora do instalacji Flint?',
        a: 'Nie. Instaluje się w %LOCALAPPDATA%\\Programs\\Flint bez UAC, dostępny jest też Portable ZIP.',
      },
    ],
    ctaTitle: 'Ulepsz swoją klawiaturę w Windows już dziś.',
    ctaSubtitle: 'Zainstaluj Flint v0.2.1 z Microsoft Store z automatycznymi aktualizacjami lub pobierz Portable ZIP poniżej.',
  },
  comparison: {
    metaTitle: 'Flint vs Raycast Windows, PowerToys Run i Flow Launcher — Porównanie',
    metaDescription: 'Rzeczowe porównanie launcherów dla Windows: Flint (Rust + GPUI) vs Raycast Windows, PowerToys Command Palette i Flow Launcher.',
    eyebrow: 'Porównanie launcherów Windows',
    h1: 'Ergonomia Raycasta i Alfreda w Windows — natywnie w Rust.',
    subtitle: 'Porównaj Flint v0.2.1 z PowerToys Run / Command Palette, Raycast dla Windows i Flow Launcher.',
    tableHeaders: { criterion: 'Kryterium', flint: 'Flint', powertoys: 'PowerToys Run / CmdPal', raycast: 'Raycast Windows', flow: 'Flow Launcher' },
    rows: [
      { criterion: 'Technologia', flint: 'Rust + GPUI (DirectX 11)', powertoys: 'C# / .NET / WinUI', raycast: 'Natywny + Cloud', flow: 'C# / WPF' },
      { criterion: 'RAM w spoczynku', flint: '< 30 MB', powertoys: '100–400+ MB', raycast: '150–350+ MB', flow: '~80–120 MB' },
      { criterion: 'Quick Look (Spacja)', flint: 'Wbudowany (PDF, Office, Kod)', powertoys: 'Osobne narzędzie Peek', raycast: 'Brak w Eksploratorze', flow: 'Wtyczka zewnętrzna' },
      { criterion: 'Zakładki przeglądarek', flint: '10 przeglądarek + historia URL', powertoys: 'Przez wtyczkę', raycast: 'Przez rozszerzenia', flow: 'Podstawowe Edge/Chrome/Firefox' },
      { criterion: 'Wyszukiwanie plików', flint: 'UFFS + Everything + Lokalne', powertoys: 'Windows Search / wtyczka', raycast: 'Własne indeksowanie', flow: 'Everything' },
      { criterion: 'Konto i subskrypcja', flint: 'Brak · 100% lokalny', powertoys: 'Brak (Microsoft)', raycast: 'Konto / Plan Pro', flow: 'Brak · Open Source' },
      { criterion: 'Portable ZIP / Bez Admina', flint: 'Tak (Instalator + Portable)', powertoys: 'Instalacja systemowa', raycast: 'Standardowy instalator', flow: 'Tak' },
    ],
    whySwitchTitle: 'Dlaczego użytkownicy wybierają Flint',
    whySwitchCards: [
      { title: 'Z PowerToys Command Palette', body: 'Bez ociężałych animacji i wycieków RAM. Flint zostaje poniżej 30 MB z wbudowanym Quick Look.' },
      { title: 'Z Raycast dla Windows', body: '100% lokalnie bez logowania, bez abonamentu i z wersją Portable ZIP.' },
      { title: 'Z Flow Launcher', body: 'Płynność GPU 60/120 Hz, natywny Quick Look dla 10+ formatów i UFFS + Everything.' },
    ],
    backHome: '← Powrót do przeglądu Flint',
  },
  benchmarks: {
    metaTitle: 'Wydajność Flint i architektura Rust + GPUI',
    metaDescription: 'Cele wydajnościowe i architektura Flint dla Windows: <30 ms wybudzania, <16 ms klawisz, <30 MB RAM.',
    eyebrow: 'Inżynieria i Wydajność',
    h1: 'Zbudowany pod opóźnienie poniżej jednej klatki.',
    subtitle: 'Każda decyzja architektoniczna w Flint skraca czas między Alt + Spacja a gotową klatką.',
    targetsTitle: 'Cele wydajnościowe',
    metrics: [
      { metric: 'Czas wybudzania', target: '< 30 ms', note: 'Rezydentne okno GPU eliminuje zimny start.' },
      { metric: 'Klawisz do klatki', target: '< 16 ms', note: 'Budżet 60 Hz; generation_id odrzuca stare zapytania.' },
      { metric: 'RAM w spoczynku', target: '< 30 MB', note: 'Natywny plik Rust + DirectX 11 bez Chromium i .NET.' },
      { metric: 'Blokujące I/O UI', target: '0 ms', note: 'UFFS, Everything, zakładki i Quick Look działają w tle.' },
    ],
    architectureTitle: 'Jak Flint utrzymuje płynność pod obciążeniem',
    architecturePoints: [
      { title: 'Ścisła izolacja UI / Workerów', body: 'Wątek GPUI nigdy nie wykonuje synchronicznego I/O dysku. Każdy klawisz zwiększa generation_id.' },
      { title: 'Natywne WinRT i MediaFoundation', body: 'Quick Look dekoduje PDF (Windows.Data.Pdf), arkusze (calamine) i kod (syntect) bez blokowania plików.' },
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
    licenseNote: 'Flint v0.2.1 dla Windows 10 i 11 (x64).',
  },
};

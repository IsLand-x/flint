import type { Dictionary } from './types';

export const pl: Dictionary = {
  nav: {
    home: 'Start',
    comparison: 'Porównanie',
    benchmarks: 'Wydajność',
    download: 'Pobierz',
    github: 'GitHub',
    languageLabel: 'Język',
  },
  home: {
    metaTitle: 'Octo — Szybki launcher aplikacji dla Windows 11 (Alternatywa Spotlight i Alfred)',
    metaDescription:
      'Natywny launcher aplikacji dla Windows w Rust + GPUI: wybudzanie <30 ms, <30 MB RAM, wyszukiwanie Everything, historia schowka, w 100% lokalny i portable.',
    eyebrow: 'Rust + GPUI · Natywny DirectX 11 · Windows 10 i 11',
    h1: 'Błyskawiczny, lokalny launcher aplikacji dla Windows.',
    subtitle:
      'Naciśnij Alt + Spacja, aby uruchamiać programy, szukać plików przez Everything, wracać do historii schowka i liczyć — w <30 ms, <30 MB RAM i bez konta w chmurze.',
    primaryCta: 'Pobierz dla Windows',
    secondaryCta: 'Porównaj alternatywy',
    installNote: 'Darmowy · Bez uprawnień administratora · Wersja Portable ZIP i sumy SHA-256',
    demoPlaceholder: 'Szukaj aplikacji, plików, schowka, =kalkulatora lub sieci…',
    demoHint: 'Alt + Space',
    demoItems: [
      { name: 'Visual Studio Code', sub: 'Aplikacja · Frecency #1', badge: 'Alt+1' },
      { name: 'Everything: raport-kwartalny.pdf', sub: 'C:\\Users\\Work\\Docs\\raport-kwartalny.pdf', badge: 'Alt+2' },
      { name: '= 149 EUR in PLN', sub: 'Kalkulator · Enter kopiuje wynik', badge: 'Alt+3' },
      { name: 'Historia schowka (Tekst i zrzuty ekranu)', sub: 'Win + Alt + C · Dwupanelowy podgląd', badge: 'Alt+4' },
    ],
    statsTitle: 'Stworzony z myślą o pamięci mięśniowej bez opóźnień',
    stats: [
      { value: '< 30 ms', label: 'Czas wybudzania', detail: 'Ukryte okno rezydentne na DirectX 11' },
      { value: '< 16 ms', label: 'Klawisz do klatki', detail: 'Nieblokujące indeksowanie w tle' },
      { value: '< 30 MB', label: 'RAM w spoczynku', detail: 'Bez Electrona i bez WebView' },
      { value: '100%', label: 'Lokalnie', detail: 'Bez konta, bez subskrypcji, Portable ZIP' },
    ],
    featuresTitle: 'Wygoda Alfreda i Spotlight — natywnie na Windows 11',
    featuresSubtitle:
      'Zaprojektowany dla programistów i zaawansowanych użytkowników ceniących szybkość i prywatność.',
    features: [
      {
        tag: 'Aplikacje i Frecency',
        title: 'Wyszukiwanie rozmyte, które uczy się nawyków',
        description:
          'Silnik nucleo połączony z lokalnym rankingiem Frecency sprawia, że codzienne programy są zawsze na samej górze.',
      },
      {
        tag: 'Pliki i foldery',
        title: 'Everything (es.exe) + Nawigacja po katalogach',
        description:
          'Automatycznie wykrywa voidtools Everything do natychmiastowego wyszukiwania NTFS oraz obsługuje przeglądanie folderów klawiaturą.',
      },
      {
        tag: 'Schowek',
        title: 'Dwupanelowa historia schowka',
        description:
          'Zapisuje tekst i zrzuty lokalnie, pomija menedżery haseł i wkleja wybrany wpis do poprzedniego okna klawiszem Enter.',
      },
      {
        tag: 'Workflow',
        title: 'Bufor plików i Uniwersalne Akcje',
        description:
          'Dodawaj pliki skrótem Alt + ↑, a potem naciśnij → aby otworzyć, pokazać w Eksploratorze, uruchomić terminal lub skopiować ścieżki.',
      },
      {
        tag: 'Snippety i Kalkulator',
        title: 'Dynamiczne snippety, kalkulator i jednostki',
        description:
          'Rozwijaj {date}, {time} lub {clipboard} i licz wyrażenia matematyczne oraz konwersje jednostek z fend-core.',
      },
      {
        tag: 'System i Motywy',
        title: 'Komendy systemowe i natywne motywy',
        description:
          'Blokowanie, uśpienie, planowane wyłączanie, opróżnianie kosza, przeładowanie TOML oraz motywy Dark, Light, Nord i Catppuccin.',
      },
    ],
    shortcutsTitle: 'Spójny zestaw skrótów klawiszowych',
    shortcuts: [
      { keys: ['Alt', 'Space'], action: 'Pokaż lub ukryj Octo w dowolnym miejscu' },
      { keys: ['Win', 'Alt', 'C'], action: 'Otwórz historię schowka' },
      { keys: ['Alt', '1–9'], action: 'Uruchom widoczny wynik od razu' },
      { keys: ['Tab', '→'], action: 'Otwórz akcje lub uzupełnij ścieżkę' },
      { keys: ['Alt', '↑'], action: 'Dodaj element do bufora plików' },
      { keys: ['Esc'], action: 'Wyczyść, cofnij lub ukryj' },
    ],
    privacyTitle: 'Bez konta. Bez telemetrii. W pełni przenośny.',
    privacyBody:
      'Launcher widzi każdą otwieraną aplikację i każdy kopiowany tekst. Octo przechowuje konfigurację i historię wyłącznie lokalnie na Twoim komputerze.',
    privacyBullets: [
      'Brak wymaganego konta w chmurze i brak abonamentu',
      'Instalacja w %LOCALAPPDATA% bez uprawnień administratora',
      'Wersja Portable ZIP + plik SHA256SUMS.txt do weryfikacji',
      'Automatyczna lista wykluczeń dla menedżerów haseł',
    ],
    faqTitle: 'Najczęstsze pytania',
    faqs: [
      {
        q: 'Czym Octo różni się od PowerToys Run / Command Palette?',
        a: 'Octo powstał w Rust + GPUI (DirectX 11) zamiast .NET/WinUI. Celuje w poniżej 30 MB RAM i poniżej 30 ms wybudzania bez wycieków pamięci, oferując wbudowany schowek, bufor plików, snippety i Everything.',
      },
      {
        q: 'Czy Octo sprawdzi się jako alternatywa dla Spotlight lub Alfreda na Windows 11?',
        a: 'Tak. Przenosi szybkość i ergonomię znaną z Alfreda i macOS Spotlight natywnie na Windows 10 i Windows 11.',
      },
      {
        q: 'Czy potrzebuję uprawnień administratora lub konta?',
        a: 'Nie. Instalator instaluje aplikację w %LOCALAPPDATA%\\Programs\\Octo bez UAC, dostępny jest też samodzielny ZIP portable.',
      },
      {
        q: 'Jak działa wyszukiwanie plików?',
        a: 'Octo automatycznie korzysta z voidtools Everything (es.exe), a gdy Everything nie jest zainstalowane, przełącza się na lokalne skanowanie katalogów.',
      },
    ],
    ctaTitle: 'Odzyskaj kontrolę nad klawiaturą w Windows.',
    ctaSubtitle: 'Pobierz instalator lub archiwum Portable ZIP z GitHub Releases.',
  },
  comparison: {
    metaTitle: 'Octo vs PowerToys Run, Raycast Windows i Flow Launcher — Porównanie',
    metaDescription:
      'Rzeczowe porównanie launcherów dla Windows: Octo (Rust + GPUI) vs PowerToys Command Palette, Raycast dla Windows i Flow Launcher.',
    eyebrow: 'Porównanie launcherów Windows',
    h1: 'Alternatywa dla Alfreda i Spotlight na Windows — bez narzutu.',
    subtitle:
      'Jak Octo wypada na tle PowerToys Run / Command Palette, Raycast dla Windows oraz Flow Launcher.',
    tableHeaders: {
      criterion: 'Kryterium',
      octo: 'Octo',
      powertoys: 'PowerToys Run / CmdPal',
      raycast: 'Raycast Windows',
      flow: 'Flow Launcher',
    },
    rows: [
      {
        criterion: 'Technologia',
        octo: 'Rust + GPUI (DirectX 11)',
        powertoys: 'C# / .NET / WinUI',
        raycast: 'Natywny + Platforma Cloud',
        flow: 'C# / WPF',
      },
      {
        criterion: 'RAM w spoczynku',
        octo: '< 30 MB cel',
        powertoys: '100–400+ MB',
        raycast: '150–350+ MB',
        flow: '~80–120 MB',
      },
      {
        criterion: 'Konto i subskrypcja',
        octo: 'Brak · 100% lokalny',
        powertoys: 'Brak (Microsoft)',
        raycast: 'Konto / Plan Pro',
        flow: 'Brak · Open Source',
      },
      {
        criterion: 'Portable ZIP / Bez Admina',
        octo: 'Tak (Instalator + Portable)',
        powertoys: 'Instalacja systemowa',
        raycast: 'Standardowy instalator',
        flow: 'Tak',
      },
      {
        criterion: 'Wyszukiwanie Everything',
        octo: 'Wbudowane (es.exe + fallback)',
        powertoys: 'Wtyczka społeczności',
        raycast: 'Własne indeksowanie',
        flow: 'Wbudowane',
      },
      {
        criterion: 'Schowek i Bufor plików',
        octo: 'Dwupanelowy + Bufor',
        powertoys: 'Osobne Win+V',
        raycast: 'Wbudowane',
        flow: 'Przez wtyczkę',
      },
    ],
    whySwitchTitle: 'Dlaczego użytkownicy wybierają Octo',
    whySwitchCards: [
      {
        title: 'Z PowerToys Command Palette',
        body: 'Koniec z ociężałymi animacjami i rosnącym zużyciem RAM. Octo pozostaje lekkie i renderuje na GPU.',
      },
      {
        title: 'Z Raycast dla Windows',
        body: 'Dane w 100% lokalne bez wymaganego logowania, bez abonamentu i z wersją Portable ZIP.',
      },
      {
        title: 'Z Flow Launcher',
        body: 'Płynność GPU 60/120 Hz, bufor plików w stylu Alfreda i uniwersalne akcje od razu po uruchomieniu.',
      },
    ],
    backHome: '← Powrót do strony głównej Octo',
  },
  benchmarks: {
    metaTitle: 'Wydajność Octo i architektura Rust + GPUI',
    metaDescription:
      'Cele wydajnościowe i architektura Octo dla Windows: <30 ms wybudzania, <16 ms opóźnienia, <30 MB RAM.',
    eyebrow: 'Inżynieria i Wydajność',
    h1: 'Zbudowany z myślą o opóźnieniu poniżej jednej klatki.',
    subtitle:
      'Każda decyzja architektoniczna w Octo skraca czas między naciśnięciem Alt + Spacja a wykonaniem akcji.',
    targetsTitle: 'Cele wydajnościowe',
    metrics: [
      {
        metric: 'Czas wybudzania',
        target: '< 30 ms',
        note: 'Ukryte okno rezydentne eliminuje zimny start procesu.',
      },
      {
        metric: 'Klawisz do klatki',
        target: '< 16 ms',
        note: 'W budżecie 60 Hz; generation_id natychmiast odrzuca nieaktualne wyniki.',
      },
      {
        metric: 'Pamięć w spoczynku',
        target: '< 30 MB',
        note: 'Natywny plik binarny Rust + DirectX 11 GPUI bez Chromium i .NET.',
      },
      {
        metric: 'Blokujące I/O wątku UI',
        target: '0 ms',
        note: 'Skanowanie plików, Everything i rejestr działają wyłącznie w tle.',
      },
    ],
    architectureTitle: 'Jak Octo utrzymuje płynność pod obciążeniem',
    architecturePoints: [
      {
        title: 'Ścisła izolacja UI / Workerów',
        body: 'Wątek GPUI nigdy nie wykonuje synchronicznego I/O dysku. Każde naciśnięcie klawisza zwiększa generation_id.',
      },
      {
        title: 'Renderowanie GPU DirectX 11',
        body: 'Ostry tekst High-DPI i inteligentne pozycjonowanie na wielu monitorach.',
      },
      {
        title: 'Nucleo Fuzzy + Frecency',
        body: 'Szybki matcher nucleo połączony z lokalnie zapisywanym rankingiem Frecency.',
      },
    ],
    reproduceTitle: 'Zbuduj i zweryfikuj lokalnie',
    reproduceIntro:
      'Skompiluj wydanie Release na Windows używając Rust (stable-x86_64-pc-windows-msvc) i VS Build Tools:',
    backHome: '← Powrót do strony głównej Octo',
  },
  footer: {
    tagline: 'Natywny launcher aplikacji dla Windows w Rust + GPUI. Szybki, klawiaturowy i lokalny.',
    languagesHeading: 'Języki',
    linksHeading: 'Zasoby',
    licenseNote: 'Octo dla Windows 10 i 11 (x64).',
  },
};
